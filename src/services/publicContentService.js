import { 
  collection, 
  getDocs, 
  doc, 
  getDoc, 
  addDoc, 
  query, 
  where, 
  onSnapshot,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../firebase';

// Canonical fallback data from local files
import { PROJECTS as fallbackProjects } from '../data/projects';
import { SERVICES as fallbackServices, PRICING_PACKAGES as fallbackPricing } from '../data/services';
import { FOUNDERS as fallbackFounders, CORE_TEAM as fallbackCoreTeam, VALUES as fallbackValues } from '../data/team';
import { REVIEWS as fallbackReviews } from '../data/reviews';
import { FAQS as fallbackFaqs, PROCESS_STEPS as fallbackProcessSteps } from '../data/faq';

/**
 * Fetch all published projects from Firestore.
 * Fallbacks safely to static data if Firestore is offline, empty, or uninitialized.
 */
export async function getPublishedProjects() {
  if (!db) return fallbackProjects;
  try {
    const q = query(
      collection(db, 'projects'),
      where('status', '==', 'Published')
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      const projects = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      // Sort by order or featured
      projects.sort((a, b) => {
        if (a.order !== undefined && b.order !== undefined) return a.order - b.order;
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
      });
      return projects;
    }
  } catch (err) {
    console.warn('[LeoVantage] Falling back to static projects:', err.message);
  }
  return fallbackProjects;
}

/**
 * Fetch a single published project by its slug/id.
 */
export async function getProjectBySlug(slug) {
  const staticMatch = fallbackProjects.find((p) => p.id === slug) || null;
  if (!db) return staticMatch;
  try {
    const docRef = doc(db, 'projects', slug);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists() && docSnap.data().status === 'Published') {
      return { id: docSnap.id, ...docSnap.data() };
    }
  } catch (err) {
    console.warn(`[LeoVantage] Project ${slug} fetch failed, checking static:`, err.message);
  }
  return staticMatch;
}

/**
 * Resolve a published client review linked to a case study
 * either by explicit reviewRefId or matching project title/slug.
 */
export async function getReviewForProject(project) {
  if (!db || !project) return null;
  try {
    if (project.reviewRefId) {
      const refSnap = await getDoc(doc(db, 'reviews', String(project.reviewRefId)));
      if (refSnap.exists() && refSnap.data().status === 'Published') {
        return { id: refSnap.id, ...refSnap.data() };
      }
    }
    const rQuery = query(
      collection(db, 'reviews'),
      where('status', '==', 'Published')
    );
    const rSnap = await getDocs(rQuery);
    const targetSlug = String(project.id || '').toLowerCase();
    const targetTitle = String(project.title || '').toLowerCase();
    const match = rSnap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .find((rev) => {
        const rp = String(rev.project || '').toLowerCase();
        if (!rp) return false;
        return (
          rp === targetSlug ||
          rp === targetTitle ||
          (targetSlug && rp.includes(targetSlug.split('-')[0])) ||
          (rp.length >= 4 && targetTitle.includes(rp))
        );
      });
    return match || null;
  } catch (err) {
    console.warn('[LeoVantage] Project review lookup skipped:', err.message);
    return null;
  }
}

/**
 * Fetch published services and pricing packages.
 */
export async function getPublishedServices() {
  let services = fallbackServices;
  let pricing = fallbackPricing;

  if (!db) return { services, pricing };

  try {
    const sQuery = query(
      collection(db, 'services'),
      where('status', '==', 'Published')
    );
    const sSnap = await getDocs(sQuery);
    if (!sSnap.empty) {
      services = sSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      services.sort((a, b) => (a.order || 0) - (b.order || 0));
    }
  } catch (err) {
    console.warn('[LeoVantage] Falling back to static services:', err.message);
  }

  try {
    const pQuery = query(
      collection(db, 'pricing_packages'),
      where('status', '==', 'Published')
    );
    const pSnap = await getDocs(pQuery);
    if (!pSnap.empty) {
      pricing = pSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      pricing.sort((a, b) => (a.order || 0) - (b.order || 0));
    }
  } catch (err) {
    console.warn('[LeoVantage] Falling back to static pricing:', err.message);
  }

  return { services, pricing };
}

/**
 * Fetch published team members (founders & core team).
 */
export async function getPublishedTeam() {
  if (!db) {
    return {
      founders: fallbackFounders,
      coreTeam: fallbackCoreTeam,
      values: fallbackValues
    };
  }

  try {
    const tQuery = query(
      collection(db, 'team_members'),
      where('status', '==', 'Published')
    );
    const tSnap = await getDocs(tQuery);
    if (!tSnap.empty) {
      const allMembers = tSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      allMembers.sort((a, b) => (a.order || 0) - (b.order || 0));

      const founders = allMembers.filter((m) => m.isFounder === true);
      const coreTeam = allMembers.filter((m) => !m.isFounder);

      return {
        founders: founders.length > 0 ? founders : fallbackFounders,
        coreTeam: coreTeam.length > 0 ? coreTeam : fallbackCoreTeam,
        values: fallbackValues
      };
    }
  } catch (err) {
    console.warn('[LeoVantage] Falling back to static team:', err.message);
  }
  return {
    founders: fallbackFounders,
    coreTeam: fallbackCoreTeam,
    values: fallbackValues
  };
}

const sanitizeText = (val, maxLen) =>
  Array.from(String(val || ''))
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return code === 9 || code === 10 || code === 13 || (code >= 32 && code !== 127);
    })
    .join('')
    .trim()
    .slice(0, maxLen);

function sortPublishedReviews(reviews) {
  return [...reviews].sort((a, b) => {
    const orderA = typeof a.order === 'number' ? a.order : 9999;
    const orderB = typeof b.order === 'number' ? b.order : 9999;
    if (orderA !== orderB) return orderA - orderB;
    const timeA = a.createdAt?.seconds || (a.submittedAt ? new Date(a.submittedAt).getTime() / 1000 : 0);
    const timeB = b.createdAt?.seconds || (b.submittedAt ? new Date(b.submittedAt).getTime() / 1000 : 0);
    return timeB - timeA;
  });
}

export function computeReviewStats(reviews = []) {
  const total = reviews.length;
  if (total === 0) {
    return {
      score: '0.0',
      count: 0,
      fiveStarPct: '0%',
      fourStarPct: '0%',
      threeStarPct: '0%'
    };
  }

  let sum = 0;
  let five = 0;
  let four = 0;
  let threeOrLess = 0;

  reviews.forEach((r) => {
    const stars = Math.min(5, Math.max(1, parseInt(r.stars, 10) || 5));
    sum += stars;
    if (stars === 5) five++;
    else if (stars === 4) four++;
    else threeOrLess++;
  });

  return {
    score: (sum / total).toFixed(1),
    count: total,
    fiveStarPct: `${Math.round((five / total) * 100)}%`,
    fourStarPct: `${Math.round((four / total) * 100)}%`,
    threeStarPct: `${Math.round((threeOrLess / total) * 100)}%`
  };
}

/**
 * Fetch published reviews directly from Firebase Firestore.
 */
export async function getPublishedReviews() {
  if (!db) return fallbackReviews;

  try {
    const rQuery = query(
      collection(db, 'reviews'),
      where('status', '==', 'Published')
    );
    const rSnap = await getDocs(rQuery);
    const reviews = rSnap.docs.map((d) => ({ ...d.data(), id: d.id }));
    return sortPublishedReviews(reviews);
  } catch (err) {
    console.warn('[LeoVantage] Unable to load reviews from Firebase:', err.message);
    return [];
  }
}

/**
 * Real-time subscription to Published reviews in Firebase Firestore.
 */
export function subscribePublishedReviews(callback, onError) {
  if (!db) {
    callback(fallbackReviews);
    return () => {};
  }

  const rQuery = query(
    collection(db, 'reviews'),
    where('status', '==', 'Published')
  );

  return onSnapshot(
    rQuery,
    (snap) => {
      const reviews = snap.docs.map((d) => ({ ...d.data(), id: d.id }));
      callback(sortPublishedReviews(reviews));
    },
    (err) => {
      console.warn('[LeoVantage] Live reviews listener error:', err.message);
      if (onError) onError(err);
      callback([]);
    }
  );
}

/**
 * Submit a client review to Firestore with Pending status for Admin moderation.
 * Matches firestore.rules isValidReviewCreate() strictly.
 */
export async function submitClientReview(reviewData) {
  if (!db) {
    throw new Error('Review service is temporarily unavailable. Please try again later.');
  }

  const name = sanitizeText(reviewData.name, 100);
  const designation = sanitizeText(reviewData.designation, 60);
  const business = sanitizeText(reviewData.business, 60);
  const rawRole = sanitizeText(reviewData.role, 120);
  const role = rawRole || [designation, business].filter(Boolean).join(', ');
  const project = sanitizeText(reviewData.project, 100);
  const quote = sanitizeText(reviewData.quote, 1200);
  const stars = parseInt(reviewData.stars, 10);

  if (name.length < 2) {
    throw new Error('Please enter your name (at least 2 characters).');
  }
  if (role.length < 2) {
    throw new Error('Please enter your role and business or service name.');
  }
  if (project.length < 2) {
    throw new Error('Please mention the project or service we worked on.');
  }
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
    throw new Error('Please select a star rating between 1 and 5.');
  }
  if (quote.length < 10) {
    throw new Error('Please write at least 10 characters in your review description.');
  }

  // Client rate-limit cooldown
  const lastKey = 'lvws_last_review_at';
  const lastTime = localStorage.getItem(lastKey);
  const now = Date.now();
  if (lastTime && now - parseInt(lastTime, 10) < 30000) {
    const waitSec = Math.ceil((30000 - (now - parseInt(lastTime, 10))) / 1000);
    throw new Error(`Please wait ${waitSec} seconds before submitting another review.`);
  }

  const words = name.split(/\s+/).filter(Boolean);
  const initials = (
    words.length >= 2
      ? `${words[0][0]}${words[words.length - 1][0]}`
      : name.slice(0, 2)
  )
    .toUpperCase()
    .slice(0, 6);

  const formattedQuote = quote.startsWith('"') && quote.endsWith('"') ? quote : `"${quote}"`;

  const payload = {
    name,
    role: role.slice(0, 120),
    project: project.toUpperCase().slice(0, 100),
    stars,
    quote: formattedQuote.slice(0, 1200),
    initials,
    status: 'Pending',
    createdAt: serverTimestamp(),
    submittedAt: new Date().toISOString().slice(0, 40),
    source: 'Website Review Form'
  };

  const docRef = await addDoc(collection(db, 'reviews'), payload);
  localStorage.setItem(lastKey, now.toString());

  return { id: docRef.id, success: true };
}

/**
 * Fetch published FAQs and process steps.
 */
export async function getPublishedFaqsAndProcess() {
  let faqs = fallbackFaqs;
  let process = fallbackProcessSteps;

  if (!db) return { faqs, process };

  try {
    const fQuery = query(
      collection(db, 'faqs'),
      where('status', '==', 'Published')
    );
    const fSnap = await getDocs(fQuery);
    if (!fSnap.empty) {
      faqs = fSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      faqs.sort((a, b) => (a.order || 0) - (b.order || 0));
    }
  } catch (err) {
    console.warn('[LeoVantage] Falling back to static FAQs:', err.message);
  }

  try {
    const pQuery = query(
      collection(db, 'process_steps'),
      where('status', '==', 'Published')
    );
    const pSnap = await getDocs(pQuery);
    if (!pSnap.empty) {
      process = pSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      process.sort((a, b) => (a.order || 0) - (b.order || 0));
    }
  } catch (err) {
    console.warn('[LeoVantage] Falling back to static process steps:', err.message);
  }

  return { faqs, process };
}

/**
 * Fetch hero content customization.
 */
export async function getSiteHero() {
  if (!db) return null;

  try {
    const heroSnap = await getDoc(doc(db, 'site_hero', 'main'));
    if (heroSnap.exists() && heroSnap.data().visibility !== false) {
      return heroSnap.data();
    }
  } catch (err) {
    console.warn('[LeoVantage] Using default hero:', err.message);
  }
  return null;
}

/**
 * Submit an inquiry to Firestore with validation and anti-spam measures.
 * Conforms strictly to firestore.rules requirements.
 */
export async function submitContactInquiry(briefData) {
  if (!db) {
    throw new Error('Database service is temporarily unavailable. Please email us at info@leovantagewebstudio.com');
  }

  const { name, email, phone, service, budget, timeline, message } = briefData;

  // Validation & Sanitization
  const sanitizeField = (val, maxLen) =>
    Array.from(String(val || ''))
      .filter((ch) => {
        const code = ch.charCodeAt(0);
        return code === 9 || code === 10 || code === 13 || (code >= 32 && code !== 127);
      })
      .join('')
      .trim()
      .slice(0, maxLen);

  const trimmedName = sanitizeField(name, 100);
  const trimmedEmail = sanitizeField(email, 120).toLowerCase();
  const trimmedService = sanitizeField(service, 100);

  if (trimmedName.length < 2 || trimmedName.length > 100) {
    throw new Error('Please provide your name (2 to 100 characters).');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    throw new Error('Please enter a valid work email address.');
  }

  if (!trimmedService) {
    throw new Error('Please select the service required for your project.');
  }

  // Rate Limiting Protection (Client Cooldown)
  const lastSubKey = 'lvws_last_inquiry_at';
  const lastSubTime = localStorage.getItem(lastSubKey);
  const now = Date.now();
  if (lastSubTime && now - parseInt(lastSubTime, 10) < 30000) {
    const waitSec = Math.ceil((30000 - (now - parseInt(lastSubTime, 10))) / 1000);
    throw new Error(`Please wait ${waitSec} seconds before submitting another inquiry.`);
  }

  const payload = {
    name: trimmedName,
    email: trimmedEmail,
    phone: sanitizeField(phone, 30),
    service: trimmedService,
    budget: sanitizeField(budget, 80),
    timeline: sanitizeField(timeline || 'Immediately (Within 3 weeks)', 80),
    message: sanitizeField(message, 2500),
    status: 'New',
    createdAt: serverTimestamp(),
    submittedAt: new Date().toISOString().slice(0, 40),
    source: 'Website Contact Page'
  };

  const docRef = await addDoc(collection(db, 'inquiries'), payload);
  localStorage.setItem(lastSubKey, now.toString());

  return { id: docRef.id, success: true };
}
