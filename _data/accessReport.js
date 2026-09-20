// Findings for the annual hospital-access report, computed from the hospital
// directory so the page and the CSV download can never drift apart.
//
// Framing note: this is NOT a hospital quality index. We have no defensible way to
// rank clinical quality, and trust.score in the source data is our own verification
// confidence — publishing it as a quality ranking would be dressing a self-made
// number up as an authority. Everything below is either an objective, externally
// checkable fact (accreditation, published ranking, geography) or an explicitly
// labelled statement about our own directory.

const hospitals = require('./hospitals.js');
const conditions = require('./conditions.js');

// Tags that are not clinical specialties — they'd swamp the depth counts.
const NON_CLINICAL = new Set(['general', 'all-specialties', 'international', 'vip-services', 'military']);
const specialtiesOf = (h) => (h.tags || []).filter((t) => !NON_CLINICAL.has(t));

// Eight hospitals carry only non-clinical tags — they are the comprehensive
// centres (PUMCH, West China, Ruijin). An empty cell would read as missing data,
// so label them for what they are instead.
const specialtiesLabel = (h) => {
  const s = specialtiesOf(h);
  return s.length ? s.join('; ') : 'Comprehensive';
};

const CLUSTERS = [
  { label: 'Cancer', tags: ['oncology', 'cancer-surgery', 'radiotherapy'] },
  { label: 'Cardiac', tags: ['cardiology', 'heart-surgery'] },
  { label: 'Neuroscience', tags: ['neurosurgery', 'neurology'] },
  { label: 'Orthopedics', tags: ['orthopedics', 'joint-replacement', 'spine-surgery', 'sports-medicine'] },
  { label: 'Fertility', tags: ['fertility', 'obstetrics', 'prenatal-diagnosis', 'gynecology'] },
  { label: 'Traditional Chinese Medicine', tags: ['tcm'] },
  { label: 'Ophthalmology', tags: ['ophthalmology', 'cataract', 'lasik'] },
  { label: 'Dentistry', tags: ['dental', 'oral-surgery', 'cosmetic-dental'] },
];

const total = hospitals.length;

// ── Where the depth sits ──────────────────────────────────────
const cityCount = {};
for (const h of hospitals) cityCount[h.city] = (cityCount[h.city] || 0) + 1;
const cities = Object.entries(cityCount)
  .map(([city, count]) => ({ city, count, pct: (count / total) * 100 }))
  .sort((a, b) => b.count - a.count || a.city.localeCompare(b.city));
const top3 = cities.slice(0, 3).reduce((n, c) => n + c.count, 0);

// ── Which specialties have the deepest bench ──────────────────
const clusters = CLUSTERS.map((c) => {
  const set = new Set(c.tags);
  const matched = hospitals.filter((h) => specialtiesOf(h).some((t) => set.has(t)));
  return { label: c.label, count: matched.length, pct: (matched.length / total) * 100 };
}).sort((a, b) => b.count - a.count);

// ── Hospitals our condition shortlists route to most often ────
// Our own recommendation logic aggregated — labelled as such, not as a ranking
// of clinical quality.
const recommend = {};
for (const cond of conditions) {
  for (const h of cond.hospitals || []) {
    if (!recommend[h.id]) recommend[h.id] = { name: h.name, city: h.city, conditions: [] };
    recommend[h.id].conditions.push(cond.name);
  }
}
const mostRouted = Object.values(recommend)
  .sort((a, b) => b.conditions.length - a.conditions.length || a.name.localeCompare(b.name))
  .slice(0, 10);

// ── Accreditation: deliberately NOT published ─────────────────
// The source data carries a jci boolean gathered from the open web when the
// directory was first assembled — it is our note, not a verified accreditation
// register, and most rows have not been re-checked since April 2026. Publishing
// "No" against a named hospital would be asserting a fact about a third party
// that we cannot stand behind. The field is excluded from the page and the CSV
// until it is sourced row-by-row against JCI's own directory.

// ── What we were able to record, and when ─────────────────────
const recordedDates = hospitals.map((h) => h.trust && h.trust.last_verified).filter(Boolean).sort();
const coverage = {
  total,
  withRank: hospitals.filter((h) => h.rank).length,
  grade3a: hospitals.filter((h) => h.grade_3a === true).length,
  international: hospitals.filter((h) => h.international === true).length,
  firstRecorded: recordedDates[0],
  lastRecorded: recordedDates[recordedDates.length - 1],
};

// ── Full table (also the CSV source) ──────────────────────────

// One position string carries an accreditation claim ("JCI Accredited"). This edition
// publishes no accreditation claims at all — including inside other fields, where
// nobody would think to look for one.
const withoutAccreditationClaim = (rank) =>
  String(rank || '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s && !/jci|accredit/i.test(s))
    .join(', ');

const rows = hospitals
  .map((h) => ({
    name: h.name,
    nameZh: h.name_zh || '',
    city: h.city,
    district: h.district || '',
    rank: withoutAccreditationClaim(h.rank),
    specialties: specialtiesLabel(h),
    grade3a: h.grade_3a === true ? 'Yes' : 'No',
    international: h.international === true ? 'Yes' : 'No',
    website: h.website || '',
    lastRecorded: (h.trust && h.trust.last_verified) || '',
  }))
  .sort((a, b) => a.city.localeCompare(b.city) || a.name.localeCompare(b.name));

module.exports = {
  edition: 2026,
  total,
  cities,
  cityTotal: cities.length,
  top3,
  top3Pct: (top3 / total) * 100,
  clusters,
  mostRouted,
  coverage,
  rows,
  conditionCount: conditions.length,
};
