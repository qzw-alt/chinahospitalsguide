// Generate llms.txt and llms-full.txt.
//
// Why this exists: llms.txt is the file LLM crawlers read, and every price in the
// hand-written version was wrong — heart valve 2.7x overstated, CAR-T 3x
// understated, CABG and spine overstated, LASIK missing its per-eye unit. Counts
// were stale too (Conditions 17 vs 21, Treatments 6 vs 17). A wrong price in this
// file does not just sit there; it becomes the number an AI assistant quotes back
// to a patient as "what China Hospitals Guide publishes".
//
// So the numeric sections are generated from the same _data files the pages render,
// and the prose sections deliberately carry no prices at all — one canonical figure
// per topic, in the one place it is maintained.
//
// Writes the _site copy only (the build never modifies the source tree). Runs after eleventy.
const fs = require('fs');
const path = require('path');

const conditions = require('../_data/conditions.js');
const procedures = require('../_data/procedures.js');
const costGuides = require('../_data/costGuides.js');
const accessReport = require('../_data/accessReport.js');

const { url: SITE, host } = require('./site-facts');
const { createBlogUrlResolver } = require('./urls');

const blogUrls = createBlogUrlResolver({
  exists: (rel) => fs.existsSync(path.join(__dirname, '..', 'blog', rel)),
});
const blogHref = (slug) => blogUrls.href(slug) || `/blog/${slug}`;

// A condition's headline figure is the first cost entry that carries a number.
// Entries like "case-specific" are skipped rather than rendered as a price.
const headline = (c) => {
  const t = (c.typicalCosts || []).find((x) => typeof x.price === 'string' && x.price.includes('$'));
  if (!t) return '';
  const perEye = /per eye/i.test(t.procedure) || /per eye/i.test(t.note || '') ? ' per eye' : '';
  return `: ${t.price}${perEye}`;
};

const usd = (r) => (r && r.low && r.high ? `$${r.low.toLocaleString('en-US')}–$${r.high.toLocaleString('en-US')}` : '');

const conditionLines = conditions
  .map((c) => `- [${c.name}](${SITE}/conditions/${c.slug}/)${headline(c)}`)
  .join('\n');

const procedureLines = procedures
  .map((p) => `- [${p.name}](${SITE}${p.link})${usd(p.overall_price_range_usd) ? ': ' + usd(p.overall_price_range_usd) : ''}`)
  .join('\n');

const imagingLines = costGuides
  .map((g) => `- [${g.name}](${SITE}/cost-guides/${g.slug}/): public ${g.publicFee} · coordinated ${g.coordinatedFee}`)
  .join('\n');

// China vs US, taken from the same condition entries the comparison pages use.
const VS = [
  ['knee-replacement', 'Knee Replacement Cost', 'blog/knee-replacement-cost-china.html'],
  ['hip-replacement', 'Hip Replacement Cost', 'blog/hip-replacement-cost-china.html'],
  ['coronary-artery-disease', 'Heart Surgery Cost', 'blog/heart-surgery-cost-china.html'],
  ['spine-surgery', 'Spine Surgery Cost', 'blog/spine-surgery-cost-china.html'],
];
const vsLines = VS.map(([slug, label, href]) => {
  const c = conditions.find((x) => x.slug === slug);
  const t = (c.typicalCosts || []).find((x) => typeof x.price === 'string' && x.price.includes('$'));
  const us = (t && /vs\s+(\$[^;]*?in the US)/i.exec(t.note || '')) ? ` vs ${/vs\s+(\$[^;]*in the US)/i.exec(t.note)[1]}` : '';
  return `- [${label}](${SITE}/${href}): ${t ? t.price : ''} in China${us ? ' — ' + us.replace(/^ vs /, 'vs ') : ''}.`;
}).join('\n');

const datasets = `## Open Datasets & Citable Data

- [China Medical Tourism Statistics 2026](${SITE}/china-medical-tourism-statistics/): every published figure on inbound medical tourism in China — for each one, the body that published it, the definition it counts, and where the figures contradict each other. Includes treatment price ranges for ${procedures.length} procedures.
- [China Hospital Access Report 2026](${SITE}/hospital-access-report-2026/): the ${accessReport.total}-hospital directory we work from — ${accessReport.cityTotal} cities, row-level sourcing, and what we deliberately leave out.
- [Hospital directory CSV](${SITE}/downloads/china-top-hospitals-2026.csv): ${accessReport.total} rows, spreadsheet-ready, free to reuse with attribution.
- [Statistics CSV](${SITE}/downloads/china-medical-tourism-statistics-2026.csv): each figure with a source column and a "what it counts" column.
- [Hospital JSON](${SITE}/api/v1/hospitals.json): the machine-readable directory the site renders from.`;

const txt = `# China Hospitals Guide

> An independent medical tourism resource helping international patients find appropriate hospitals in China — surgery costs, hospital rankings, and a free case review followed by fixed-price coordination and specialist-review services.

China Hospitals Guide (${host}) publishes research-based guides on medical treatment costs, hospital rankings, and practical advice for international patients seeking healthcare in China. All content is written and updated by the founder, a medical tourism consultant. We are not affiliated with any hospital and take no hospital commission — recommendations are based on medical need, not referral fees. Figures are refreshed as new hospital rankings and pricing data are released.

> **Disclaimer:** China Hospitals Guide is an independent coordination service — not a hospital or medical provider. We do not give medical advice or guarantee treatment outcomes. Prices, wait times, and visa rules change; confirm with the hospital and the relevant authorities before acting.

## Structured Directories — Conditions, Treatments & Imaging Costs

### Conditions (${conditions.length}) — disease pages with cost ranges, top hospitals & FAQ

${conditionLines}

### Treatments (${procedures.length}) — procedure-level cost, hospitals & recovery

${procedureLines}

### Imaging Cost Guides (${costGuides.length}) — public fee vs coordinated price

${imagingLines}

${datasets}

## Core Guides — Surgery Costs & Hospital Rankings

- [LASIK Eye Surgery in China 2026](${SITE}${blogHref('lasik-eye-surgery-china-2026')}): SMILE vs Femto-LASIK vs ICL, top eye hospitals, safety, and recovery timeline.
- [Plastic Surgery in China 2026](${SITE}${blogHref('plastic-surgery-china-guide-2026')}): rhinoplasty, double eyelid, breast augmentation, liposuction — top hospitals in Beijing, Shanghai, and Guangzhou.
- [China Hospital Rankings 2026](${SITE}${blogHref('china-hospital-rankings-2026')}): Fudan University rankings — A++++ elite tier, top hospitals by specialty (orthopedics, cardiology, oncology, neurosurgery), and by city.
- [Cataract Surgery in China](${SITE}${blogHref('cataract-surgery-china')}): IOL types, premium multifocal and toric options, and top eye hospitals.
- [Hair Transplant in China 2026](${SITE}${blogHref('hair-transplant-china-2026')}): FUE vs DHI, cost per graft, and clinics.
- [Breast Augmentation in China 2026](${SITE}${blogHref('breast-augmentation-china-2026')}): implant types, technique choices, and top hospitals.

## Procedure Cost Comparisons — China vs USA

${vsLines}
- [Full Cost Comparison](${SITE}/cost-comparison.html): across all major procedures.

## Hospital Match Service

- [How It Works](${SITE}/how-it-works.html): 3-step process — submit case, choose support level, arrive with appointments ready.
- [Pricing](${SITE}/pricing.html): free case review; Hospital Acceptance Check ($199) — we contact two hospitals and deliver both written answers in English; MDT Review ($499), a multidisciplinary panel of hospital specialists; Full Journey Management ($649). Paid via PayPal with published refund terms.
- [Start Free Case Review](${SITE}/contact.html): no-commitment consultation.

## Patient Resources

- [Medical Visa Guide](${SITE}${blogHref('china-medical-visa-guide-2026')}): which visa applies, invitation letters, and the application process. Note: China has no dedicated medical visa.
- [JCI Accredited Hospitals in China](${SITE}${blogHref('jci-accredited-hospitals-china')}): hospitals recorded as JCI-accredited, with our sourcing caveats.
- [How to Choose a Hospital](${SITE}${blogHref('how-to-choose-hospital-china-guide')}): step-by-step evaluation framework for international patients.
- [Patient Stories](${SITE}/stories/): experiences from international patients treated in China.

## Practical Guides — Visa, Payment, Insurance & Apps

- [Visa Guide](${SITE}/visa-guide.html): transit visa-free, unilateral visa-free, and the S2 and L visas, plus hospital invitation letters.
- [Payment Guide](${SITE}/payment-guide.html): WeChat Pay and Alipay with a foreign card, cash, and how hospital billing works.
- [Insurance Guide](${SITE}/insurance-guide.html): Bupa/MSH/Allianz direct billing vs reimbursement, pre-authorisation, and reimbursement documents.
- [Apps & Booking Guide](${SITE}/apps-guide.html): essential apps for foreigners and how to book an appointment at a Chinese public hospital.

## About & Trust

- [About Us](${SITE}/about.html): independent, no hospital affiliations, no hospital commission.
- [Contact](${SITE}/contact.html): WhatsApp, Telegram, email, and phone support.
- [Free Case Review](${SITE}/contact.html): tell us your case — we respond within 24 hours.
`;

// llms-full.txt carries the same directory data plus the statistics page's figures,
// so a crawler that reads only one file still gets the sourced numbers.
const stats = require('../_data/marketStats.js');
const statsLines = stats.figures
  .map((f) => `- ${f.value} — ${f.metric} (${f.scope}, ${f.year}). Evidence: ${f.tier}. Source: ${f.source}${f.sourceUrl ? ` — ${f.sourceUrl}` : ''}`)
  .join('\n');

const full = `${txt}
## Published Figures on Inbound Medical Tourism in China

Each line names what the figure actually counts and who published it. A figure labelled "attributed" is one we could not retrieve the underlying report for.

${statsLines}

## What the published record does not contain

${stats.gaps.map((g) => `- **${g.label}.** ${g.detail}`).join('\n')}
`;

// The build writes only the site output; it never modifies the source tree.
if (!fs.existsSync('_site')) {
  console.error('generate-llms: _site not found — run eleventy first');
  process.exit(1);
}
const write = (name, body) => fs.writeFileSync(path.join('_site', name), body);
write('llms.txt', txt);
write('llms-full.txt', full);

console.log(
  `llms.txt: ${conditions.length} conditions, ${procedures.length} treatments, ${costGuides.length} imaging guides, ${stats.figures.length} market figures`
);
