import {
  collection,
  getDocs,
  doc,
  addDoc,
  query,
  where,
  limit,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase';
import {
  sanitizePublicUrl,
  safeGetStorageItem,
  safeSetStorageItem
} from '../utils/security';

// Canonical fallback data from local files
import { PROJECTS as fallbackProjects, PROJECTS_DATA_VERSION } from '../data/projects';
import { DEFAULT_WORK_SECTION } from '../data/workSection';
import { SERVICES as fallbackServices, PRICING_PACKAGES as fallbackPricing } from '../data/services';
import { FOUNDERS as fallbackFounders, CORE_TEAM as fallbackCoreTeam, VALUES as fallbackValues } from '../data/team';
import { REVIEWS as fallbackReviews } from '../data/reviews';
import { FAQS as fallbackFaqs, PROCESS_STEPS as fallbackProcessSteps } from '../data/faq';

export function isPrototypeProject(project) {
  return Boolean(project && project.projectType === 'prototype');
}

export function filterStandardProjects(list = []) {
  return Array.isArray(list) ? list.filter((p) => !isPrototypeProject(p)) : [];
}

export function filterPrototypeProjects(list = []) {
  return Array.isArray(list) ? list.filter((p) => isPrototypeProject(p)) : [];
}

function sortProjectsList(projects) {
  return [...projects].sort((a, b) => {
    const orderA = typeof a.order === 'number' ? a.order : 999;
    const orderB = typeof b.order === 'number' ? b.order : 999;
    if (orderA !== orderB) return orderA - orderB;
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return 0;
  });
}

function mergeProjectWithCanonical(remoteDoc, canonicalDoc) {
  if (!canonicalDoc) return remoteDoc;
  if (!remoteDoc) return canonicalDoc;

  const remoteVersion = Number(remoteDoc.dataVersion || 1);
  const canonicalVersion = Number(canonicalDoc.dataVersion || PROJECTS_DATA_VERSION || 2);

  // If Firestore still holds an older prototype/v1 sync, prefer verified canonical data
  // while preserving any live admin-linked reviewRefId or real verified quote.
  if (remoteVersion < canonicalVersion) {
    return {
      ...canonicalDoc,
      ...(remoteDoc.reviewRefId ? { reviewRefId: remoteDoc.reviewRefId } : {}),
      ...(remoteDoc.verifiedClient && remoteDoc.quote && !String(remoteDoc.quote).includes('Sample placeholder')
        ? { quote: remoteDoc.quote, author: remoteDoc.author || canonicalDoc.author }
        : {})
    };
  }

  // Firestore doc is current (v2+): Admin Panel edits are authoritative (including empty/cleared fields)
  return {
    ...canonicalDoc,
    ...remoteDoc,
    id: remoteDoc.id || canonicalDoc.id
  };
}

function sanitizeProjectRecord(project) {
  if (!project || typeof project !== 'object') return project;

  const playStoreUrls = Array.isArray(project.playStoreUrls)
    ? project.playStoreUrls
        .map((entry) => ({
          ...entry,
          url: sanitizePublicUrl(entry?.url, { allowRelative: false })
        }))
        .filter((entry) => Boolean(entry.url))
    : project.playStoreUrls;

  const gallery = Array.isArray(project.gallery)
    ? project.gallery
        .map((slide) => ({
          ...slide,
          url: sanitizePublicUrl(slide?.url, { allowRelative: true })
        }))
        .filter((slide) => Boolean(slide.url))
    : project.gallery;

  return {
    ...project,
    liveUrl: sanitizePublicUrl(project.liveUrl, { allowRelative: false }),
    coverImage: sanitizePublicUrl(project.coverImage, { allowRelative: true }),
    image: sanitizePublicUrl(project.image, { allowRelative: true }),
    videoUrl: sanitizePublicUrl(project.videoUrl, { allowRelative: true }),
    playStoreUrls,
    gallery
  };
}

// Apps currently in Google Play Closed Testing (Beta) — strip pre-launch Play links
// from older v2 Firestore records until explicitly upgraded to v3+ on public Play release.
const CLOSED_TESTING_PROJECT_IDS = new Set(['consistency', 'why-use']);
const LIVE_PLAY_PRODUCT_IDS = new Set(['wakeup-bell']);

function applyCanonicalFieldSafeguards(project, canonical) {
  if (!canonical) return project;
  const merged = {
    ...project,
    security: project.security || canonical.security || null
  };

  if (LIVE_PLAY_PRODUCT_IDS.has(project.id) && Number(project.dataVersion || 2) < 3) {
    return {
      ...merged,
      liveUrl: project.liveUrl || canonical.liveUrl,
      playStoreUrls:
        Array.isArray(project.playStoreUrls) && project.playStoreUrls.length > 0
          ? project.playStoreUrls
          : canonical.playStoreUrls,
      testingNotice: '',
      verificationStatus: canonical.verificationStatus,
      badgeText: canonical.badgeText,
      cardKindLabel: canonical.cardKindLabel,
      location: canonical.location,
      platforms: canonical.platforms
    };
  }

  if (CLOSED_TESTING_PROJECT_IDS.has(project.id) && Number(project.dataVersion || 2) < 3) {
    return {
      ...merged,
      liveUrl: project.liveUrl || canonical.liveUrl,
      playStoreUrls: [],
      testingNotice: canonical.testingNotice,
      verificationStatus: canonical.verificationStatus,
      badgeText: canonical.badgeText,
      cardKindLabel: canonical.cardKindLabel,
      location: canonical.location,
      platforms: canonical.platforms
    };
  }

  return merged;
}

function resolveProjectsSnapshot(docs) {
  if (!docs || docs.length === 0) {
    return { projects: fallbackProjects.map(sanitizeProjectRecord), authoritative: false };
  }

  const remoteItems = docs.map((d) => ({ id: d.id, ...d.data() }));
  const remoteStandard = remoteItems.filter((item) => !isPrototypeProject(item));
  const publishedPrototypes = sortProjectsList(
    remoteItems.filter((item) => isPrototypeProject(item) && (item.status || 'Published') === 'Published')
  ).map(sanitizeProjectRecord);

  const canonicalVersion = Number(PROJECTS_DATA_VERSION || 2);
  const hasCurrentDbData = remoteStandard.some((item) => Number(item.dataVersion || 1) >= canonicalVersion);

  // Once the Admin Panel has synced/saved v2+ standard case studies in Firestore, treat Firestore
  // as the 100% authoritative database source (edits, Cloudinary images, drafts & deletions reflect live),
  // while preserving canonical security metadata, closed-testing safeguards, and published prototypes.
  if (hasCurrentDbData) {
    const canonicalMap = new Map(fallbackProjects.map((p) => [p.id, p]));
    const liveStandard = remoteStandard
      .filter((p) => (p.status || 'Published') === 'Published')
      .map((p) => applyCanonicalFieldSafeguards(p, canonicalMap.get(p.id)));
    return {
      projects: [...sortProjectsList(liveStandard).map(sanitizeProjectRecord), ...publishedPrototypes],
      authoritative: true
    };
  }

  // Legacy v1 prototype Firestore docs (or Firestore currently holds only Prototypes tab items):
  // keep verified canonical case studies intact while still streaming live published Prototypes.
  const canonicalMap = new Map(fallbackProjects.map((p) => [p.id, p]));
  const mergedMap = new Map(fallbackProjects.map((p) => [p.id, p]));
  remoteStandard.forEach((remote) => {
    const canonical = canonicalMap.get(remote.id);
    mergedMap.set(remote.id, mergeProjectWithCanonical(remote, canonical));
  });

  const mergedStandard = Array.from(mergedMap.values()).filter(
    (p) => (p.status || 'Published') === 'Published'
  );
  return {
    projects: [...sortProjectsList(mergedStandard).map(sanitizeProjectRecord), ...publishedPrototypes],
    authoritative: false
  };
}

/**
 * Fetch all published projects from Firestore (authoritative once v2+ docs exist).
 */
export async function getPublishedProjects() {
  if (!db) return fallbackProjects.map(sanitizeProjectRecord);
  try {
    const q = query(
      collection(db, 'projects'),
      where('status', '==', 'Published')
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      return resolveProjectsSnapshot(snap.docs).projects;
    }
  } catch (err) {
    console.warn('[LeoVantage] Falling back to static projects:', err.message);
  }
  return fallbackProjects.map(sanitizeProjectRecord);
}

// Shared live Firestore caches so multiple components/pages share ONE listener with 0ms route transitions
function createSharedLiveStore(initialValue, attachUpstream) {
  let currentValue = initialValue;
  let hasServerSnapshot = false;
  let lastSig = '';
  let upstreamUnsub = null;
  let idleCleanupTimer = null;
  const subscribers = new Set();

  const notifyAll = (nextVal) => {
    let nextSig = '';
    try {
      nextSig = JSON.stringify(nextVal);
    } catch {
      nextSig = String(Date.now());
    }
    if (hasServerSnapshot && nextSig === lastSig) return;
    lastSig = nextSig;
    hasServerSnapshot = true;
    currentValue = nextVal;
    subscribers.forEach((fn) => {
      try {
        fn(currentValue);
      } catch {
        // Ignore subscriber error
      }
    });
  };

  const subscribe = (callback) => {
    if (idleCleanupTimer) {
      clearTimeout(idleCleanupTimer);
      idleCleanupTimer = null;
    }

    subscribers.add(callback);
    // Deliver cached snapshot immediately if already loaded
    if (hasServerSnapshot) {
      callback(currentValue);
    }

    if (!upstreamUnsub) {
      upstreamUnsub = attachUpstream(notifyAll);
    }

    return () => {
      subscribers.delete(callback);
      if (subscribers.size === 0 && upstreamUnsub) {
        // Keep stream warm briefly during SPA route switches
        idleCleanupTimer = setTimeout(() => {
          if (subscribers.size === 0 && upstreamUnsub) {
            upstreamUnsub();
            upstreamUnsub = null;
          }
          idleCleanupTimer = null;
        }, 8000);
      }
    };
  };

  return { subscribe, getValue: () => currentValue };
}

const projectsLiveStore = createSharedLiveStore(
  { projects: fallbackProjects, authoritative: false },
  (emit) => {
    if (!db) {
      emit({ projects: fallbackProjects, authoritative: false });
      return () => {};
    }
    const q = query(collection(db, 'projects'), where('status', '==', 'Published'));
    return onSnapshot(
      q,
      (snap) => emit(resolveProjectsSnapshot(snap.docs)),
      (err) => {
        console.warn('[LeoVantage] Live projects listener fallback:', err.message);
        emit({ projects: fallbackProjects, authoritative: false });
      }
    );
  }
);

const workSectionLiveStore = createSharedLiveStore(DEFAULT_WORK_SECTION, (emit) => {
  if (!db) {
    emit(DEFAULT_WORK_SECTION);
    return () => {};
  }
  return onSnapshot(
    doc(db, 'site_settings', 'general'),
    (snap) => {
      const remoteWork = snap.exists() ? snap.data()?.workSection : null;
      emit(
        remoteWork && typeof remoteWork === 'object'
          ? { ...DEFAULT_WORK_SECTION, ...remoteWork }
          : DEFAULT_WORK_SECTION
      );
    },
    () => emit(DEFAULT_WORK_SECTION)
  );
});

const servicesLiveStore = createSharedLiveStore(
  { services: fallbackServices, pricing: fallbackPricing },
  (emit) => {
    if (!db) {
      emit({ services: fallbackServices, pricing: fallbackPricing });
      return () => {};
    }
    let latestServices = fallbackServices;
    let latestPricing = fallbackPricing;

    const sQuery = query(
      collection(db, 'services'),
      where('status', '==', 'Published'),
      where('visibility', '==', true)
    );
    const pQuery = query(collection(db, 'pricing_packages'), where('status', '==', 'Published'));

    const unsubServices = onSnapshot(
      sQuery,
      (snap) => {
        latestServices = !snap.empty
          ? sortByOrder(snap.docs.map((d) => normalizeServiceDoc({ id: d.id, ...d.data() })))
          : fallbackServices;
        emit({ services: latestServices, pricing: latestPricing });
      },
      (err) => {
        console.warn('[LeoVantage] Live services listener fallback:', err.message);
        latestServices = fallbackServices;
        emit({ services: latestServices, pricing: latestPricing });
      }
    );

    const unsubPricing = onSnapshot(
      pQuery,
      (snap) => {
        latestPricing = !snap.empty
          ? sortByOrder(snap.docs.map((d) => normalizePricingDoc({ id: d.id, ...d.data() })))
          : fallbackPricing;
        emit({ services: latestServices, pricing: latestPricing });
      },
      (err) => {
        console.warn('[LeoVantage] Live pricing listener fallback:', err.message);
        latestPricing = fallbackPricing;
        emit({ services: latestServices, pricing: latestPricing });
      }
    );

    return () => {
      unsubServices();
      unsubPricing();
    };
  }
);

/**
 * Real-time subscription to Published projects (shared singleton stream).
 */
export function subscribePublishedProjects(callback) {
  return projectsLiveStore.subscribe((state) => callback(state.projects));
}

/**
 * Fetch a single published project by its slug/id using a Published-filtered query
 * to avoid Firestore permission errors on missing or draft document IDs.
 */
export async function getProjectBySlug(slug) {
  const staticMatch = fallbackProjects.find((p) => p.id === slug) || null;
  if (!slug) return null;
  if (!db) return sanitizeProjectRecord(staticMatch);
  try {
    const projects = await getPublishedProjects();
    const found = projects.find((p) => p.id === slug);
    if (found) return found;
  } catch (err) {
    console.warn(`[LeoVantage] Project ${slug} fetch failed, checking static:`, err.message);
  }
  return sanitizeProjectRecord(staticMatch);
}

/**
 * Real-time subscription to a single published project by slug (shares the singleton stream).
 */
export function subscribeProjectBySlug(slug, callback) {
  const staticMatch = fallbackProjects.find((p) => p.id === slug) || null;
  if (!slug) {
    callback(null);
    return () => {};
  }

  return projectsLiveStore.subscribe(({ projects, authoritative }) => {
    const found = projects.find((p) => p.id === slug) || null;
    if (found) {
      callback(found);
    } else {
      callback(authoritative ? null : staticMatch);
    }
  });
}

/**
 * Real-time subscription to editable Projects Section global settings (shared singleton stream).
 */
export function subscribeWorkSectionConfig(callback) {
  return workSectionLiveStore.subscribe(callback);
}

const LEGACY_PROTOTYPE_REVIEW_IDS = new Set([
  'rev-1',
  'rev-2',
  'rev-3',
  'rev-4',
  'rev-5',
  'rev-6',
  'rev-7',
  'rev-8',
  'rev-9',
  'rev-10'
]);

const LEGACY_PROTOTYPE_REVIEW_NAMES = new Set([
  'anand kapoor',
  'sneha mehta',
  'vikram joshi',
  'rohan deshmukh',
  'manish nair',
  'siddharth sen',
  'radhika gupta',
  'dr. k. swaminathan',
  'tanmay bhattacharya',
  'liam campbell',
  'rajesh sharma',
  'priya desai',
  'vikram singh',
  'meera nair',
  'karan malhotra',
  'rohan verma',
  'neha gupta',
  'amit patel'
]);

const LEGACY_PROTOTYPE_REVIEW_TERMS = [
  'pid academy',
  'vp product, nextstep',
  'nextstep academy',
  'student retention jumped by 35%',
  'cut administrative queries by 70%',
  'hisaab',
  'boltshift',
  'spherix',
  'medicore',
  'savor bistro',
  'haven realty',
  'aura botanicals',
  'pulse media',
  'pulse city daily',
  'global client',
  'silicon valley engineering team',
  'checkout conversion jumped',
  'sample placeholder'
];

export function isLegacyPrototypeReview(rev) {
  if (!rev) return false;
  const id = String(rev.id || '').trim().toLowerCase();
  if (LEGACY_PROTOTYPE_REVIEW_IDS.has(id)) return true;
  const name = String(rev.name || '').trim().toLowerCase();
  if (LEGACY_PROTOTYPE_REVIEW_NAMES.has(name)) return true;
  const combined = `${rev.role || ''} ${rev.project || ''} ${rev.quote || ''}`.toLowerCase();
  return LEGACY_PROTOTYPE_REVIEW_TERMS.some((term) => combined.includes(term));
}

function filterValidReviews(list = []) {
  return list.filter((rev) => !isLegacyPrototypeReview(rev));
}

/**
 * Resolve a published client review linked to a case study
 * either by explicit reviewRefId or matching project slug/title (excluding legacy prototypes).
 */
export async function getReviewForProject(project) {
  if (!project) return null;
  const targetSlug = String(project.id || '').toLowerCase();
  const targetParent = String(project.parentProjectId || '').toLowerCase();
  const targetTitle = String(project.title || '').toLowerCase();

  const findMatch = (list) =>
    list.find((rev) => {
      if (isLegacyPrototypeReview(rev)) return false;
      const rSlug = String(rev.projectSlug || '').toLowerCase();
      if (rSlug && (rSlug === targetSlug || (targetParent && rSlug === targetParent))) {
        return true;
      }
      const rp = String(rev.project || '').toLowerCase();
      if (!rp) return false;
      return (
        rp === targetSlug ||
        rp === targetTitle ||
        (targetTitle.length >= 6 && rp.includes(targetTitle)) ||
        (rp.length >= 6 && targetTitle.includes(rp))
      );
    }) || null;

  if (db) {
    try {
      const rQuery = query(
        collection(db, 'reviews'),
        where('status', '==', 'Published')
      );
      const rSnap = await getDocs(rQuery);
      const cleanRemote = filterValidReviews(rSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
      if (project.reviewRefId) {
        const refId = String(project.reviewRefId);
        const linked = cleanRemote.find((r) => r.id === refId);
        if (linked) return linked;
      }
      const remoteMatch = findMatch(cleanRemote);
      if (remoteMatch) return remoteMatch;
    } catch (err) {
      console.warn('[LeoVantage] Project review lookup skipped:', err.message);
    }
  }

  return findMatch(fallbackReviews);
}

function sortByOrder(items) {
  return [...items].sort((a, b) => {
    const orderA = typeof a.order === 'number' ? a.order : parseInt(a.number, 10) || 999;
    const orderB = typeof b.order === 'number' ? b.order : parseInt(b.number, 10) || 999;
    return orderA - orderB;
  });
}

function normalizeServiceDoc(remoteDoc) {
  const fallbackMatch = fallbackServices.find((s) => s.id === remoteDoc.id);
  const rawImage = remoteDoc.image || fallbackMatch?.image || '';
  return {
    ...fallbackMatch,
    ...remoteDoc,
    id: remoteDoc.id,
    image: sanitizePublicUrl(rawImage, { allowRelative: true }),
    deliverables: Array.isArray(remoteDoc.deliverables)
      ? remoteDoc.deliverables
      : fallbackMatch?.deliverables || []
  };
}

function normalizePricingDoc(remoteDoc) {
  const fallbackMatch = fallbackPricing.find((p) => p.id === remoteDoc.id);
  return {
    ...fallbackMatch,
    ...remoteDoc,
    id: remoteDoc.id,
    features: Array.isArray(remoteDoc.features) ? remoteDoc.features : fallbackMatch?.features || [],
    btnText: remoteDoc.btnText || fallbackMatch?.btnText || 'GET STARTED',
    btnClass:
      remoteDoc.btnClass ||
      (remoteDoc.featured ? 'btn-pill-mint' : fallbackMatch?.btnClass || 'btn-pill-dark')
  };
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
      where('status', '==', 'Published'),
      where('visibility', '==', true)
    );
    const sSnap = await getDocs(sQuery);
    if (!sSnap.empty) {
      services = sortByOrder(sSnap.docs.map((d) => normalizeServiceDoc({ id: d.id, ...d.data() })));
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
      pricing = sortByOrder(pSnap.docs.map((d) => normalizePricingDoc({ id: d.id, ...d.data() })));
    }
  } catch (err) {
    console.warn('[LeoVantage] Falling back to static pricing:', err.message);
  }

  return { services, pricing };
}

/**
 * Real-time subscription to Published & visible services + pricing packages (shared singleton stream).
 */
export function subscribePublishedServices(callback) {
  return servicesLiveStore.subscribe(callback);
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
      where('status', '==', 'Published'),
      where('visibility', '==', true)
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
 * Fetch published reviews directly from Firebase Firestore (excluding legacy prototypes).
 */
export async function getPublishedReviews() {
  if (!db) return fallbackReviews;

  try {
    const rQuery = query(
      collection(db, 'reviews'),
      where('status', '==', 'Published')
    );
    const rSnap = await getDocs(rQuery);
    const reviews = filterValidReviews(rSnap.docs.map((d) => ({ ...d.data(), id: d.id })));
    return sortPublishedReviews(reviews.length > 0 ? reviews : fallbackReviews);
  } catch (err) {
    console.warn('[LeoVantage] Unable to load reviews from Firebase:', err.message);
    return fallbackReviews;
  }
}

/**
 * Real-time subscription to Published reviews in Firebase Firestore (excluding legacy prototypes).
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
      const reviews = filterValidReviews(snap.docs.map((d) => ({ ...d.data(), id: d.id })));
      callback(sortPublishedReviews(reviews.length > 0 ? reviews : fallbackReviews));
    },
    (err) => {
      console.warn('[LeoVantage] Live reviews listener error:', err.message);
      if (onError) onError(err);
      callback(fallbackReviews);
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

  // Silent honeypot trip: acknowledge without persisting bot submissions
  if (String(reviewData?.companyWebsite || '').trim() !== '') {
    return { id: 'ignored', success: true };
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

  // Client rate-limit cooldown (with Tracking Prevention fallback)
  const lastKey = 'lvws_last_review_at';
  const lastTime = safeGetStorageItem(lastKey);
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
  safeSetStorageItem(lastKey, now.toString());
  notifyAdminBackgroundPush('review', docRef.id);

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
    const heroQuery = query(
      collection(db, 'site_hero'),
      where('visibility', '==', true),
      limit(1)
    );
    const heroSnap = await getDocs(heroQuery);
    if (!heroSnap.empty) {
      const heroData = heroSnap.docs[0].data() || {};
      return {
        ...heroData,
        videoUrl: sanitizePublicUrl(heroData.videoUrl, { allowRelative: true }),
        ctaPrimaryUrl: sanitizePublicUrl(heroData.ctaPrimaryUrl, { allowRelative: true }),
        ctaSecondaryUrl: sanitizePublicUrl(heroData.ctaSecondaryUrl, { allowRelative: true })
      };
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

  // Silent honeypot trip: acknowledge without persisting bot submissions
  if (String(briefData?.companyWebsite || '').trim() !== '') {
    return { id: 'ignored', success: true };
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
  const rawEmail = sanitizeField(email, 254).toLowerCase();
  const rawPhone = sanitizeField(phone, 60);
  const trimmedService = sanitizeField(service, 100);
  const trimmedMessage = sanitizeField(message, 2500);

  if (trimmedName.length < 2 || trimmedName.length > 100) {
    throw new Error('Please provide your name (2 to 100 characters).');
  }

  if (rawEmail.length > 120) {
    throw new Error('Email address must be 120 characters or fewer.');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(rawEmail)) {
    throw new Error('Please enter a valid work email address.');
  }

  if (rawPhone.length > 30) {
    throw new Error('Phone number must be 30 characters or fewer.');
  }

  if (trimmedService.length < 2) {
    throw new Error('Please select the service required for your project.');
  }

  if (trimmedMessage.length < 10) {
    throw new Error('Please provide at least 10 characters in your project details.');
  }

  // Rate Limiting Protection (Client Cooldown with Tracking Prevention fallback)
  const lastSubKey = 'lvws_last_inquiry_at';
  const lastSubTime = safeGetStorageItem(lastSubKey);
  const now = Date.now();
  if (lastSubTime && now - parseInt(lastSubTime, 10) < 30000) {
    const waitSec = Math.ceil((30000 - (now - parseInt(lastSubTime, 10))) / 1000);
    throw new Error(`Please wait ${waitSec} seconds before submitting another inquiry.`);
  }

  const payload = {
    name: trimmedName,
    email: rawEmail,
    phone: rawPhone,
    service: trimmedService,
    budget: sanitizeField(budget, 80),
    timeline: sanitizeField(timeline || 'Immediately (Within 3 weeks)', 80),
    message: trimmedMessage,
    status: 'New',
    createdAt: serverTimestamp(),
    submittedAt: new Date().toISOString().slice(0, 40),
    source: 'Website Contact Page'
  };

  const docRef = await addDoc(collection(db, 'inquiries'), payload);
  safeSetStorageItem(lastSubKey, now.toString());
  notifyAdminBackgroundPush('inquiry', docRef.id);

  return { id: docRef.id, success: true };
}

/**
 * Best-effort non-blocking trigger for /api/notify-admin so Admin Panel phones
 * receive real-time lock-screen Web Push notifications immediately on submission.
 */
function notifyAdminBackgroundPush(type, docId) {
  if (typeof fetch !== 'function' || !docId) return;
  try {
    fetch('/api/notify-admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, docId }),
      keepalive: true
    }).catch(() => {});
  } catch {
    // Never interrupt public visitor submission flow
  }
}
