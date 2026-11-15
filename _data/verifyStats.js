// Derived from the hospital directory at build time — every figure in the
// "how this directory is checked" block comes from here, not from prose.
const hospitals = require('./hospitals.js');
const list = Array.isArray(hospitals) ? hospitals : (hospitals.hospitals || hospitals.default || []);
const withTrust = list.filter(h => h.trust);
const dates = withTrust.map(h => h.trust.last_verified).filter(Boolean).sort();

module.exports = {
  total: list.length,
  grade3a: list.filter(h => h.grade_3a).length,
  international: list.filter(h => h.international).length,
  highConfidence: withTrust.filter(h => typeof h.trust.score === 'number' && h.trust.score >= 0.9).length,
  crossChecked: withTrust.filter(h => (h.trust.cross_validated || []).length >= 3).length,
  cities: new Set(list.map(h => h.city)).size,
  firstVerified: dates[0] || '',
  lastVerified: dates[dates.length - 1] || '',
};
