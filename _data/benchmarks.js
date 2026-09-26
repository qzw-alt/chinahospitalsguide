// China vs Singapore on PUBLISHED benchmarks — one column ours, one column a
// government's own bill statistics.
//
// This replaced a five-row China/US/Singapore table whose US and Singapore columns
// were indicative ranges we carried with no retrievable source. On a page whose
// whole point is "we publish what we can source", an unsourced column sitting next
// to a sourced one is the one thing that cannot stay.
//
// China ranges are pulled from _data/treatmentPrices.js (itself derived from the
// condition guides), so no price here is retyped.
//
// Why only two rows — both reasons are published on the page, not hidden here:
//   • hip replacement: the MOH code that matches (SB723H) is the AUGMENTATION
//     variant — extra implants or bone grafts. Using it for a routine hip would
//     overstate the cost, so the row is left out rather than made to look tidy.
//   • heart valve: MOH publishes no private-hospital bill figure for it, only
//     public ward classes, which are subsidised prices for Singapore Citizens and
//     therefore meaningless for an international self-pay patient.
//
// Singapore figures were read from the MOH pages linked below and are medians of
// ACTUAL TRANSACTED BILLS, GST-inclusive, before insurance. They are in Singapore
// dollars — the currency MOH publishes — and we do not convert them, because a
// converted figure would silently acquire an exchange rate we cannot date.

const treatmentPrices = require('./treatmentPrices.js');

const chinaFor = (slug) => {
  const row = treatmentPrices.find((r) => r.slug === slug);
  if (!row) throw new Error(`benchmarks: no China price for slug "${slug}"`);
  return { price: row.price, href: row.href, procedure: row.procedure };
};

const MOH = 'https://www.moh.gov.sg/managing-expenses/bills-and-fee-benchmarks/cost-financing/';

module.exports = {
  updated: '2026-09-26',
  mohIndex: MOH,
  source:
    'Singapore Ministry of Health, hospital bill benchmarks (Table of Surgical Procedures)',
  currencyNote:
    'Singapore figures are median total hospital bills published by MOH, in Singapore dollars — the currency MOH publishes them in. They are inclusive of GST and shown before insurance payouts. We do not convert them.',

  rows: [
    {
      code: 'SD742H',
      treatment: 'Coronary artery bypass graft (CABG)',
      china: chinaFor('coronary-artery-disease'),
      singapore: 'S$112,977',
      singaporeRange: 'S$100,656–S$122,421',
      url: 'https://www.moh.gov.sg/managing-expenses/bills-and-fee-benchmarks/cost-financing/tosp-sd742h-bill-information/',
    },
    {
      code: 'SB810K',
      treatment: 'Total knee replacement (unilateral)',
      china: chinaFor('knee-replacement'),
      singapore: 'S$43,138',
      singaporeRange: 'S$36,895–S$48,590',
      url: 'https://www.moh.gov.sg/managing-expenses/bills-and-fee-benchmarks/cost-financing/tosp-sb810k-bill-information/',
    },
  ],

  omitted: [
    {
      treatment: 'Hip replacement',
      why:
        'The MOH code for a primary total hip replacement with augmentation (SB723H) covers extra implants or bone grafts, so its S$57,900 median describes a more complex case than a routine hip. We would rather omit the row than overstate it.',
    },
    {
      treatment: 'Heart valve replacement',
      why:
        'MOH publishes bill figures for valve surgery only by public ward class. Those are subsidised prices for Singapore Citizens and say nothing about what an international self-pay patient is charged.',
    },
  ],

  usNote:
    'There is no US column because the United States publishes no national self-pay price benchmark for these procedures. The figures usually quoted are commercial-insurance allowed amounts or Medicare payments — not the price a self-paying international patient is billed. Comparing a Chinese self-pay bill with an American insurance payment would not be a comparison.',
};
