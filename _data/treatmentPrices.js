// The headline price table for the statistics page, DERIVED from _data/conditions.js.
//
// Derived, never retyped. Each row names a procedure and a selector; the range and
// the link come from the condition guide that publishes them, so the table on this
// page and the ranges on the condition pages cannot drift apart. If a selector
// stops matching because the source data was edited, the row silently falls back to
// that condition's first priced procedure rather than rendering a stale figure.

const conditions = require('./conditions.js');

// slug → substring of the procedure we want to show. Chosen to prefer a named
// operation over a generic "X cancer treatment" range, so the table stays
// comparable row to row.
const SELECTORS = {
  'coronary-artery-disease': 'Bypass',
  'heart-valve-disease': 'valve replacement',
  'lung-cancer': 'Lobectomy',
  'breast-cancer': 'Breast surgery',
  'liver-cancer': 'resection',
  'stomach-cancer': 'Gastrectomy',
  'colorectal-cancer': 'surgery',
  'cervical-cancer': 'hysterectomy',
  'brain-tumor': 'Craniotomy',
  'knee-replacement': 'Knee replacement',
  'hip-replacement': 'Hip replacement',
  'spine-surgery': 'Spinal fusion',
  'parkinsons-disease': 'bilateral DBS',
  'epilepsy': 'resection',
  'ivf': 'IVF cycle',
  'lasik': 'LASIK',
  'cataract': 'Cataract surgery',
  'dental-implants': 'implant',
  'car-t-therapy': 'CAR-T',
  'stroke-rehab': 'thrombectomy',
};

// Order the table by the order of the condition list, so it groups sensibly
// (cancers together, then orthopedics, then the rest).
const isPriced = (t) => t && typeof t.price === 'string' && t.price.includes('$');

// "per knee; vs $35,000–$50,000 in the US" → "per knee;". The US figure is shown
// in its own column on the page; leaving it in the note would read as if the China
// range covered it.
const stripUsComparison = (note) =>
  String(note || '')
    .replace(/\s*vs\s+\$[^;]*?in the US\.?/i, '')
    .replace(/[;\s]+$/, '')
    .trim();

module.exports = conditions
  .filter((c) => SELECTORS[c.slug])
  .map((c) => {
    const entries = (c.typicalCosts || []).filter(isPriced);
    const want = SELECTORS[c.slug].toLowerCase();
    const chosen =
      entries.find((t) => t.procedure.toLowerCase().includes(want)) || entries[0];
    if (!chosen) return null;
    return {
      slug: c.slug,
      condition: c.name,
      procedure: chosen.procedure,
      price: chosen.price,
      // The note often carries a US comparison we publish elsewhere on the site.
      // It is shown separately from the range so the China figure is never read
      // as including it.
      note: stripUsComparison(chosen.note),
      href: `/conditions/${c.slug}/`,
    };
  })
  .filter(Boolean);
