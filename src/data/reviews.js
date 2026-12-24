/**
 * Client Reviews Fallback Data
 *
 * NOTE: All previous fictional/placeholder reviews (Hisaab, Boltshift, Aura,
 * Savor, Haven, MediCore, Pulse, Spherix AI, Anand Kapoor, Sneha Mehta, etc.)
 * have been removed to protect brand credibility and Google Schema accuracy.
 *
 * Real verified client reviews are managed live via Firebase Firestore
 * in the LeoVantage Admin Panel (ReviewsView) and submitted via /reviews#write-review.
 */
export const REVIEWS = [];

export const RATING_SUMMARY = {
  score: '—',
  reviewsCount: '0',
  fiveStarPct: '0%',
  fourStarPct: '0%',
  threeStarPct: '0%'
};
