import crypto from 'node:crypto';
import { setVapidDetails, sendNotification } from 'web-push';

const DOC_ID_PATTERN = /^[A-Za-z0-9_-]{6,80}$/;
const MAX_DOC_AGE_MS = 15 * 60 * 1000;

let cachedAccessToken = '';
let cachedAccessTokenExpiry = 0;

function base64UrlEncode(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(String(input), 'utf8');
  return buf
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function getServiceAccountConfig(env) {
  const rawJson = String(env.FIREBASE_SERVICE_ACCOUNT_JSON || '').trim();
  if (rawJson) {
    try {
      const parsed = JSON.parse(rawJson);
      if (parsed.project_id && parsed.client_email && parsed.private_key) {
        return {
          projectId: String(parsed.project_id).trim(),
          clientEmail: String(parsed.client_email).trim(),
          privateKey: String(parsed.private_key).replace(/\\n/g, '\n')
        };
      }
    } catch {
      // Fall through to individual env vars
    }
  }

  const projectId = String(env.FIREBASE_PROJECT_ID || env.VITE_FIREBASE_PROJECT_ID || '').trim();
  const clientEmail = String(env.FIREBASE_CLIENT_EMAIL || '').trim();
  const privateKey = String(env.FIREBASE_PRIVATE_KEY || '')
    .trim()
    .replace(/^["']|["']$/g, '')
    .replace(/\\n/g, '\n');

  if (projectId && clientEmail && privateKey) {
    return { projectId, clientEmail, privateKey };
  }
  return null;
}

function getVapidConfig(env) {
  const publicKey = String(env.VAPID_PUBLIC_KEY || '').trim();
  const privateKey = String(env.VAPID_PRIVATE_KEY || '').trim();
  const subject = String(env.VAPID_SUBJECT || 'mailto:info@leovantagewebstudio.com').trim();
  return {
    publicKey,
    privateKey,
    subject,
    configured: Boolean(publicKey && privateKey)
  };
}

async function getServiceAccountAccessToken(saConfig) {
  const nowSec = Math.floor(Date.now() / 1000);
  if (cachedAccessToken && cachedAccessTokenExpiry - 120 > nowSec) {
    return cachedAccessToken;
  }

  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claimSet = base64UrlEncode(
    JSON.stringify({
      iss: saConfig.clientEmail,
      scope: 'https://www.googleapis.com/auth/datastore',
      aud: 'https://oauth2.googleapis.com/token',
      iat: nowSec,
      exp: nowSec + 3600
    })
  );

  const signingInput = `${header}.${claimSet}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signingInput);
  signer.end();
  const signature = base64UrlEncode(signer.sign(saConfig.privateKey));
  const assertion = `${signingInput}.${signature}`;

  const tokenResp = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion
    })
  });

  if (!tokenResp.ok) {
    throw new Error(`Google OAuth token exchange failed (${tokenResp.status})`);
  }

  const tokenData = await tokenResp.json();
  cachedAccessToken = String(tokenData.access_token || '');
  cachedAccessTokenExpiry = nowSec + Number(tokenData.expires_in || 3600);
  return cachedAccessToken;
}

function fromFirestoreValue(val) {
  if (!val || typeof val !== 'object') return null;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('timestampValue' in val) return val.timestampValue;
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) {
    const items = val.arrayValue?.values || [];
    return items.map(fromFirestoreValue);
  }
  if ('mapValue' in val) {
    const fields = val.mapValue?.fields || {};
    const out = {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = fromFirestoreValue(v);
    }
    return out;
  }
  return null;
}

function toFirestoreValue(val) {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    if (Number.isInteger(val)) return { integerValue: String(val) };
    return { doubleValue: val };
  }
  if (typeof val === 'string') return { stringValue: val };
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map(toFirestoreValue) } };
  }
  if (typeof val === 'object') {
    const fields = {};
    for (const [k, v] of Object.entries(val)) {
      if (v !== undefined) fields[k] = toFirestoreValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

async function fetchFirestoreDoc(projectId, token, docPath) {
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${docPath}`;
  const resp = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (resp.status === 404) return null;
  if (!resp.ok) {
    throw new Error(`Firestore read failed (${resp.status}) for ${docPath}`);
  }
  const raw = await resp.json();
  return {
    createTime: raw.createTime || '',
    data: fromFirestoreValue({ mapValue: { fields: raw.fields || {} } }) || {}
  };
}

async function patchFirestoreFields(projectId, token, docPath, fieldsObj) {
  const maskParams = Object.keys(fieldsObj)
    .map((k) => `updateMask.fieldPaths=${encodeURIComponent(k)}`)
    .join('&');
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${docPath}?${maskParams}`;
  const fields = {};
  for (const [k, v] of Object.entries(fieldsObj)) {
    fields[k] = toFirestoreValue(v);
  }
  await fetch(url, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ fields })
  });
}

function buildPushMessage(type, docId, docData) {
  if (type === 'review') {
    const name = String(docData.name || 'Client').slice(0, 60);
    const stars = Math.min(5, Math.max(1, Number(docData.stars) || 5));
    const project = String(docData.project || 'Website Review').slice(0, 60);
    const quote = String(docData.quote || '').slice(0, 110);
    return {
      id: `rev-${docId}`,
      tag: `rev-${docId}`,
      kind: 'review',
      title: `Pending Review Approval: ${name}`,
      body: `${stars}★ • ${project}${quote ? ` — ${quote}` : ''}`.slice(0, 210),
      view: 'reviews',
      itemId: docId,
      timestamp: Date.now()
    };
  }

  const name = String(docData.name || 'Website Lead').slice(0, 60);
  const service = String(docData.service || 'Project Brief').slice(0, 60);
  const budget = String(docData.budget || '').slice(0, 40);
  const message = String(docData.message || '').slice(0, 100);
  return {
    id: `inq-${docId}`,
    tag: `inq-${docId}`,
    kind: 'inquiry',
    title: `New Inquiry: ${name}`,
    body: `${service}${budget ? ` • ${budget}` : ''}${message ? ` — ${message}` : ''}`.slice(0, 210),
    view: 'inquiries',
    itemId: docId,
    timestamp: Date.now()
  };
}

/**
 * Vercel Serverless Function: POST /api/notify-admin
 *
 * Triggered immediately after a public visitor submits a Contact Inquiry or Client Review.
 * Anti-spoof verified: reads the real document directly from Firestore using a Service Account,
 * enforces freshness + single-delivery lock (`pushNotifiedAt`), and dispatches high-urgency
 * W3C Web Push notifications to all linked Admin Panel devices (waking locked Android phones!).
 */
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const type = body?.type === 'review' ? 'review' : body?.type === 'inquiry' ? 'inquiry' : '';
  const docId = String(body?.docId || '').trim();

  if (!type || !DOC_ID_PATTERN.test(docId)) {
    return res.status(400).json({ error: 'Invalid notification payload.' });
  }

  const vapid = getVapidConfig(process.env);
  const sa = getServiceAccountConfig(process.env);

  if (!vapid.configured || !sa) {
    // Graceful non-error response so public submissions never break before Vercel env setup
    return res.status(200).json({
      ok: false,
      configured: false,
      message: 'Background push env vars not configured yet.'
    });
  }

  try {
    const accessToken = await getServiceAccountAccessToken(sa);
    const collectionName = type === 'review' ? 'reviews' : 'inquiries';
    const docPath = `${collectionName}/${encodeURIComponent(docId)}`;

    const verifiedDoc = await fetchFirestoreDoc(sa.projectId, accessToken, docPath);
    if (!verifiedDoc) {
      return res.status(404).json({ error: 'Submission record not found.' });
    }

    const docData = verifiedDoc.data || {};
    const expectedStatus = type === 'review' ? 'Pending' : 'New';
    if (String(docData.status || '') !== expectedStatus) {
      return res.status(200).json({ ok: false, skipped: 'status-mismatch' });
    }

    // Prevent replay spam of the same submission ID
    if (docData.pushNotifiedAt) {
      return res.status(200).json({ ok: true, alreadySent: true });
    }

    // Only dispatch push for recently created documents (anti-replay)
    if (verifiedDoc.createTime) {
      const ageMs = Date.now() - Date.parse(verifiedDoc.createTime);
      if (!Number.isNaN(ageMs) && ageMs > MAX_DOC_AGE_MS) {
        return res.status(200).json({ ok: false, skipped: 'expired-record' });
      }
    }

    // Mark pushNotifiedAt immediately so concurrent duplicate calls never double-send
    await patchFirestoreFields(sa.projectId, accessToken, docPath, {
      pushNotifiedAt: new Date().toISOString()
    }).catch(() => {});

    const subsDoc = await fetchFirestoreDoc(
      sa.projectId,
      accessToken,
      'site_settings/admin_push_subscriptions'
    );
    const subscriptionsMap =
      subsDoc?.data?.subscriptions && typeof subsDoc.data.subscriptions === 'object'
        ? subsDoc.data.subscriptions
        : {};

    const entries = Object.entries(subscriptionsMap).filter(
      ([, sub]) => sub && typeof sub.endpoint === 'string' && sub.keys?.p256dh && sub.keys?.auth
    );

    if (entries.length === 0) {
      return res.status(200).json({ ok: true, sent: 0, totalDevices: 0 });
    }

    setVapidDetails(vapid.subject, vapid.publicKey, vapid.privateKey);
    const pushPayload = JSON.stringify(buildPushMessage(type, docId, docData));

    let sent = 0;
    let failed = 0;
    const expiredKeys = [];

    await Promise.all(
      entries.map(async ([deviceKey, sub]) => {
        try {
          await sendNotification(
            {
              endpoint: sub.endpoint,
              keys: {
                p256dh: sub.keys.p256dh,
                auth: sub.keys.auth
              }
            },
            pushPayload,
            {
              TTL: 3600,
              urgency: 'high',
              vapidDetails: {
                subject: vapid.subject,
                publicKey: vapid.publicKey,
                privateKey: vapid.privateKey
              }
            }
          );
          sent += 1;
        } catch (err) {
          failed += 1;
          const code = err?.statusCode || 0;
          if (code === 404 || code === 410) {
            expiredKeys.push(deviceKey);
          }
        }
      })
    );

    if (expiredKeys.length > 0) {
      const cleaned = { ...subscriptionsMap };
      expiredKeys.forEach((k) => delete cleaned[k]);
      await patchFirestoreFields(
        sa.projectId,
        accessToken,
        'site_settings/admin_push_subscriptions',
        {
          subscriptions: cleaned,
          updatedAtMs: Date.now()
        }
      ).catch(() => {});
    }

    return res.status(200).json({
      ok: true,
      sent,
      failed,
      pruned: expiredKeys.length,
      totalDevices: entries.length
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err?.message || 'Background push dispatch failed.'
    });
  }
}
