// Inject cross-content links between blog articles (topic interlinking) + treatments
// Run during build (on _site/). Every blog article gets 2-3 related-article links so
// no page is an orphan (fixes weak internal linking → low crawl frequency).
const fs = require('fs');
const path = require('path');

// ── Topic groups (slug → group). Same-group articles interlink. ──
const blogGroups = {
  cancer: [
    'cancer-treatment-china-2026', 'cancer-treatment-cost-china', 'best-cancer-hospitals-china-2026',
    'thyroid-cancer-treatment-china-2026', 'lung-cancer-treatment-china-2026',
    'liver-treatment-china', 'bone-marrow-transplant-china', 'hepatobiliary-surgery-china-wu-mengchao',
    'proton-therapy-china-2026', '2026-07-18-iza-bren-esophageal-cancer-china',
    '2026-08-05-senaparib-ovarian-cancer-pharmanovia-license-china',
    '2026-08-06-ivonescimab-egfr-lung-cancer-fda-decision-november-2026',
    '2026-08-09-leads-biolabs-opamtistomig-mss-crc-ind-china',
    '2026-08-10-tinengotinib-bile-duct-cancer-fgfr2-resistance-china',
    '2026-08-17-oncolytic-virus-h101-ankerui-china',
    '2026-09-03-foreigners-china-cancer-treatment-medical-tourism',
    'tangdu-procedure-spleen-preserving-pancreatectomy-2026',
  ],
  'car-t': [
    'car-t-therapy-china-2026', 'car-t-therapy-hospitals-china-2026', 'car-t-clinical-trials-china-2026',
    'car-t-cost-china-2026', 'car-t-lymphoma-china-cost', 'car-t-multiple-myeloma-china', 'solid-tumor-car-t-china',
    '2026-08-07-in-vivo-car-t-liver-cancer-cellorigin-walvax-gpc3',
    '2026-08-17-gastric-cancer-car-t-satri-cel-china',
    '2026-08-31-solid-tumor-car-t-first-international-patient-china',
    'car-t-indonesia-vietnam-china',
  ],
  cardiac: [
    'cardiac-bypass-surgery-china-2026', 'heart-surgery-cost-china', 'best-cardiac-surgery-hospitals-china-2026',
    'china-vs-singapore-heart-surgery-cost',
  ],
  orthopedic: [
    'knee-replacement-surgery-china-2026', 'knee-replacement-cost-china', 'hip-replacement-cost-china',
    'spine-surgery-cost-china', 'orthopedic-surgery-china-2026', 'rotator-cuff-surgery-china-2026',
    'china-orthopedic-hospital-rankings-2026', 'fuzhou-orthopedic-hospital-rankings-2026',
    '3d-printed-implants-china', '2026-08-13-chinese-3d-printed-pelvic-implant-lahore-pakistan',
  ],
  neuro: [
    'deep-brain-stimulation-china-2026', 'epilepsy-treatment-china', 'neurosurgery-brain-tumor-china-2026',
    'neurosurgery-cost-china',
    '2026-08-11-china-brain-computer-interface-vein-implant-stairmed',
  ],
  cosmetic: [
    'plastic-surgery-china-guide-2026', 'hair-transplant-china-2026', 'hair-transplant-china-quality-2026', 'breast-augmentation-china-2026',
    'beijing-liposuction-hospitals-2026', 'microsurgery-replantation-china',
  ],
  dental: [
    'dental-implants-china', 'dental-tourism-china-2026', 'all-on-four-dental-implants-china', 'dental-tourism-china-guide',
  ],
  eye: [
    'cataract-surgery-china', 'lasik-eye-surgery-china-2026', 'lasik-smile-surgery-china', 'ophthalmology-china-volume-expertise',
  ],
  fertility: [
    'ivf-cost-china-2026', 'ivf-fertility-treatment-china-2026',
    'giving-birth-china-american-parents', 'endometriosis-surgery-china-2026',
  ],
  'stem-cell': [
    'stem-cell-therapy-china-2026', 'stem-cell-therapy-china-cost-2026', 'stem-cell-therapy-china-access',
    'crispr-gene-therapy-china-clinical-trials',
  ],
  'weight-loss': [
    'weight-loss-surgery-china-2026', 'gastric-sleeve-surgery-china-2026',
  ],
  checkup: [
    'health-checkup-china-2026', 'health-screening-china-cost-2026',
  ],
  tcm: [
    'tcm-traditional-chinese-medicine-guide', 'acupuncture-treatment-china-2026', 'baduanjin-eight-brocade-complete-guide',
    'integrated-chinese-western-medicine-china', '2026-07-27-electroacupuncture-facial-paralysis-gentle-current-china-rct-2026',
    '2026-07-28-tcm-going-global-shufeng-jiedu-germany-ai-workflow',
    '2026-07-29-china-tcm-five-year-plan-2026-2030-international-patients',
    '2026-08-03-sanfu-paste-tcm-asthma-allergic-rhinitis-2026',
    '2026-08-04-tcm-mid-air-first-aid-neiguan-paris-beijing-flight',
  ],
  tourism: [
    'japan-china-medical-tourism-2026', 'hainan-tcm-wellness-tourism-2026', 'guangzhou-medical-tourism-guide',
    'china-visa-free-medical-tourism-2026', 'wellness-cities-china-2026', 'why-medical-tourists-choose-china-over-thailand',
    '2026-08-08-boao-lecheng-600-first-in-china-therapies-tcm-wellness',
  ],
  city: [
    'hospitals-in-beijing-for-international-patients', 'hospitals-in-chengdu-for-international-patients',
    'hospitals-in-guangzhou-for-international-patients', 'hospitals-in-shanghai-for-international-patients',
    'hospitals-in-shenzhen-for-international-patients', 'hospitals-in-xian-for-international-patients',
    'how-to-see-a-doctor-in-beijing-as-a-foreigner', 'how-to-see-a-doctor-in-guangzhou-as-a-foreigner',
    'how-to-see-a-doctor-in-shanghai-as-a-foreigner', 'how-to-see-a-doctor-in-shenzhen-as-a-foreigner',
  ],
  guide: [
    'choose-hospital-china-guide', 'how-to-choose-hospital-china-guide', 'choose-hospital-china',
    'medical-guide-seeking-treatment-china', 'how-to-book-hospital-appointment-china',
    'china-medical-visa-guide-2026', 'cost-comparison-procedures',
    'china-vs-usa-medical-costs-2026', 'how-to-prepare-medical-travel-china',
    'foreigners-guide-healthcare-china', 'best-hospitals-china-international-patients',
    'top-10-questions-medical-tourism-china', 'why-choose-medical-tourism-agency-china',
    'why-international-patients-choose-china-medical-treatment-2026',
    'china-hospital-rankings-2026', 'medical-device-certification-singapore-vs-china-2026',
  ],
  transplant: [
    'organ-transplant-china-cost-access', 'kidney-dialysis-china', 'co2-angiography-china-kidney-patients',
  ],
  surgery: [
    'autonomous-robotic-surgery-china', 'hernia-surgery-china-2026', 'china-unique-medical-procedures-guide',
  ],
  biotech: [
    '2026-07-30-china-biotech-merck-76-innovative-drugs-record-pipeline-2026',
    '2026-08-12-indonesia-bpom-nmpa-regulatory-cooperation-cart-tcm',
    '2026-08-17-china-hospeq-2026-medical-device-expo',
  ],
};

const blogToGroup = {};
for (const [group, files] of Object.entries(blogGroups)) {
  for (const f of files) blogToGroup[f] = group;
}

// Blog slug → existing treatment page (only treatment pages that actually exist)
const blogToTreatments = {
  'cancer-treatment-china-2026': 'cancer.html',
  'cancer-treatment-cost-china': 'cancer.html',
  'best-cancer-hospitals-china-2026': 'cancer.html',
  'thyroid-cancer-treatment-china-2026': 'cancer.html',
  'bone-marrow-transplant-china': 'cancer.html',
  'liver-treatment-china': 'cancer.html',
  'proton-therapy-china-2026': 'cancer.html',
  'knee-replacement-surgery-china-2026': 'orthopedics.html',
  'hip-replacement-cost-china': 'orthopedics.html',
  'spine-surgery-cost-china': 'orthopedics.html',
  'orthopedic-surgery-china-2026': 'orthopedics.html',
  'rotator-cuff-surgery-china-2026': 'orthopedics.html',
  'ivf-cost-china-2026': 'ivf.html',
  'ivf-fertility-treatment-china-2026': 'ivf.html',
  'cardiac-bypass-surgery-china-2026': 'heart-failure.html',
  'heart-surgery-cost-china': 'heart-failure.html',
  'best-cardiac-surgery-hospitals-china-2026': 'heart-failure.html',
  'china-vs-singapore-heart-surgery-cost': 'heart-failure.html',
  'car-t-therapy-china-2026': 'car-t-therapy.html',
  'car-t-therapy-hospitals-china-2026': 'car-t-therapy.html',
  'car-t-clinical-trials-china-2026': 'car-t-therapy.html',
  'car-t-cost-china-2026': 'car-t-therapy.html',
  'car-t-lymphoma-china-cost': 'car-t-therapy.html',
  'car-t-multiple-myeloma-china': 'car-t-therapy.html',
  'solid-tumor-car-t-china': 'car-t-therapy.html',
  '2026-08-07-in-vivo-car-t-liver-cancer-cellorigin-walvax-gpc3': 'car-t-therapy.html',
  '2026-08-17-gastric-cancer-car-t-satri-cel-china': 'car-t-therapy.html',
  '2026-08-31-solid-tumor-car-t-first-international-patient-china': 'car-t-therapy.html',
  'car-t-indonesia-vietnam-china': 'car-t-therapy.html',
  // News posts: traffic arrives, reads, leaves. Each one gets the treatment
  // page a reader would actually need next, where a real match exists.
  '2026-07-18-iza-bren-esophageal-cancer-china': 'cancer.html',
  '2026-07-30-china-biotech-merck-76-innovative-drugs-record-pipeline-2026': 'cancer.html',
  '2026-08-05-senaparib-ovarian-cancer-pharmanovia-license-china': 'cancer.html',
  '2026-08-06-ivonescimab-egfr-lung-cancer-fda-decision-november-2026': 'cancer.html',
  '2026-08-09-leads-biolabs-opamtistomig-mss-crc-ind-china': 'cancer.html',
  '2026-08-10-tinengotinib-bile-duct-cancer-fgfr2-resistance-china': 'cancer.html',
  '2026-08-17-oncolytic-virus-h101-ankerui-china': 'cancer.html',
  '2026-09-03-foreigners-china-cancer-treatment-medical-tourism': 'cancer.html',
  '2026-08-12-indonesia-bpom-nmpa-regulatory-cooperation-cart-tcm': 'car-t-therapy.html',
  '2026-08-13-chinese-3d-printed-pelvic-implant-lahore-pakistan': 'orthopedics.html',
  '2026-10-17-child-45-gram-artificial-heart-485-days-china': 'treatments/heart-failure-devices/',
  '2026-08-08-boao-lecheng-600-first-in-china-therapies-tcm-wellness': 'hainan-boao-lecheng',
};

const treatmentToBlogs = {
  'cancer.html': ['cancer-treatment-cost-china', 'best-cancer-hospitals-china-2026', 'car-t-therapy-china-2026', 'proton-therapy-china-2026'],
  'orthopedics.html': ['knee-replacement-surgery-china-2026', 'hip-replacement-cost-china', 'spine-surgery-cost-china'],
  'ivf.html': ['ivf-cost-china-2026', 'ivf-fertility-treatment-china-2026'],
  'heart-failure.html': ['cardiac-bypass-surgery-china-2026', 'heart-surgery-cost-china', 'best-cardiac-surgery-hospitals-china-2026', 'china-vs-singapore-heart-surgery-cost'],
  'car-t-therapy.html': ['car-t-therapy-china-2026', 'car-t-cost-china-2026', 'car-t-therapy-hospitals-china-2026', 'car-t-clinical-trials-china-2026', 'solid-tumor-car-t-china', 'car-t-multiple-myeloma-china', 'car-t-lymphoma-china-cost'],
};

const treatmentNames = {
  'cancer.html': 'Cancer Treatment in China',
  'orthopedics.html': 'Orthopedic Surgery in China',
  'ivf.html': 'IVF & Fertility in China',
  'heart-failure.html': 'Advanced Heart Failure Treatment in China',
  'car-t-therapy.html': 'CAR-T Cell Therapy in China',
  'treatments/heart-failure-devices/': 'Advanced Heart Failure Devices in China',
  'hainan-boao-lecheng': 'Hainan Boao Lecheng: Special Access to New Drugs',
};

// ── Condition pages (/conditions/<slug>/) ──
// These are the conversion-optimized money pages (price ranges, hospital lists,
// FAQ, "Start Free Case Review" CTA). They currently form a closed cluster: their
// only inbound links come from each other and the /conditions/ hub, which is why
// Google gives them almost no visibility. Ranking blog articles get weight — this
// routes it into the money pages.
const conditionsData = require('../_data/conditions.js');
const conditionInfo = {};
for (const c of conditionsData) {
  conditionInfo[c.slug] = {
    name: c.name,
    price: (c.typicalCosts && c.typicalCosts[0] && c.typicalCosts[0].price) || '',
  };
}

// Blog slug → condition slug. Only map where the blog is genuinely about that
// condition; unmatched blogs simply get no condition link.
const blogToConditions = {
  // Eye
  'lasik-eye-surgery-china-2026': 'lasik',
  'lasik-smile-surgery-china': 'lasik',
  'cataract-surgery-china': 'cataract',
  'ophthalmology-china-volume-expertise': 'cataract',
  // Orthopedic
  'knee-replacement-surgery-china-2026': 'knee-replacement',
  'knee-replacement-cost-china': 'knee-replacement',
  'orthopedic-surgery-china-2026': 'knee-replacement',
  'china-orthopedic-hospital-rankings-2026': 'knee-replacement',
  'fuzhou-orthopedic-hospital-rankings-2026': 'knee-replacement',
  '3d-printed-implants-china': 'knee-replacement',
  '2026-08-13-chinese-3d-printed-pelvic-implant-lahore-pakistan': 'knee-replacement',
  'hip-replacement-cost-china': 'hip-replacement',
  'spine-surgery-cost-china': 'spine-surgery',
  // Cancer
  'cancer-treatment-china-2026': 'lung-cancer',
  'cancer-treatment-cost-china': 'lung-cancer',
  'best-cancer-hospitals-china-2026': 'lung-cancer',
  'lung-cancer-treatment-china-2026': 'lung-cancer',
  'proton-therapy-china-2026': 'lung-cancer',
  '2026-08-06-ivonescimab-egfr-lung-cancer-fda-decision-november-2026': 'lung-cancer',
  '2026-09-03-foreigners-china-cancer-treatment-medical-tourism': 'lung-cancer',
  'liver-treatment-china': 'liver-cancer',
  'hepatobiliary-surgery-china-wu-mengchao': 'liver-cancer',
  '2026-08-10-tinengotinib-bile-duct-cancer-fgfr2-resistance-china': 'liver-cancer',
  '2026-08-09-leads-biolabs-opamtistomig-mss-crc-ind-china': 'colorectal-cancer',
  'colorectal-cancer-treatment-china-2026': 'colorectal-cancer',
  'cervical-cancer-treatment-china-2026': 'cervical-cancer',
  'breast-cancer-treatment-china-2026': 'breast-cancer',
  'stomach-cancer-treatment-china-2026': 'stomach-cancer',
  'stroke-rehabilitation-china-2026': 'stroke-rehab',
  // Heart
  'heart-failure-treatment-china-2026': 'heart-failure',
  // Neuro
  'deep-brain-stimulation-china-2026': 'parkinsons-disease',
  'epilepsy-treatment-china': 'epilepsy',
  'neurosurgery-brain-tumor-china-2026': 'brain-tumor',
  'neurosurgery-cost-china': 'brain-tumor',
  // Cardiac
  'cardiac-bypass-surgery-china-2026': 'coronary-artery-disease',
  'heart-surgery-cost-china': 'coronary-artery-disease',
  'best-cardiac-surgery-hospitals-china-2026': 'coronary-artery-disease',
  'china-vs-singapore-heart-surgery-cost': 'coronary-artery-disease',
  'heart-valve-disease-treatment-china-2026': 'heart-valve-disease',
  // CAR-T
  'car-t-therapy-china-2026': 'car-t-therapy',
  'car-t-therapy-hospitals-china-2026': 'car-t-therapy',
  'car-t-clinical-trials-china-2026': 'car-t-therapy',
  'car-t-cost-china-2026': 'car-t-therapy',
  'car-t-lymphoma-china-cost': 'car-t-therapy',
  'car-t-multiple-myeloma-china': 'car-t-therapy',
  'car-t-indonesia-vietnam-china': 'car-t-therapy',
  'solid-tumor-car-t-china': 'car-t-therapy',
  '2026-08-07-in-vivo-car-t-liver-cancer-cellorigin-walvax-gpc3': 'car-t-therapy',
  '2026-08-17-gastric-cancer-car-t-satri-cel-china': 'car-t-therapy',
  '2026-08-31-solid-tumor-car-t-first-international-patient-china': 'car-t-therapy',
  // Fertility
  'ivf-cost-china-2026': 'ivf',
  'ivf-fertility-treatment-china-2026': 'ivf',
  'giving-birth-china-american-parents': 'ivf',
  'endometriosis-surgery-china-2026': 'ivf',
  // Dental
  'dental-implants-china': 'dental-implants',
  'dental-tourism-china-2026': 'dental-implants',
  'dental-tourism-china-guide': 'dental-implants',
  'all-on-four-dental-implants-china': 'dental-implants',
};

function makeConditionLinkHTML(slug) {
  const info = conditionInfo[slug];
  if (!info) return '';
  if (!fs.existsSync(path.join('_site', 'conditions', slug, 'index.html'))) return '';
  const price = info.price ? ` — ${info.price}` : '';
  return `\n<li><a href="/conditions/${slug}/">🩺 ${info.name} in China${price}</a></li>`;
}

// Invert the map so each condition page links back to the articles about it.
const conditionToBlogs = {};
for (const [blog, cond] of Object.entries(blogToConditions)) {
  (conditionToBlogs[cond] = conditionToBlogs[cond] || []).push(blog);
}

// ── Pillar page: every article links up to the "start here" guide ──
// Anchor text is rotated by slug so ~100 inbound links don't all match verbatim.
const PILLAR_HREF = '/medical-tourism-guide.html';
const PILLAR_ANCHORS = [
  'Start Here: The Complete Guide to Medical Tourism in China (2026)',
  'New to this? Read the Complete Medical Tourism in China Guide',
  'Full Guide: Medical Tourism in China — Costs, Visas, Hospitals & Recovery',
  'Complete Guide to Getting Treatment in China as a Foreigner',
];

function pillarLinkHTML(slug) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  const anchor = PILLAR_ANCHORS[h % PILLAR_ANCHORS.length];
  return `\n<li><a href="${PILLAR_HREF}" style="font-weight:700;color:#1e3c72">📖 ${anchor}</a></li>`;
}

// ── Deep visa guide: every article, treatment and condition page links to it ──
// That cluster ("china medical visa", Bangladesh-dominant) has real search demand
// and the site had zero visibility in it. Anchors rotate by slug so ~250 inbound
// links don't all match verbatim.
const VISA_SLUG = 'china-medical-visa-guide-2026';
const VISA_HREF = `/blog/${VISA_SLUG}.html`;
const VISA_ANCHORS = [
  'Which Visa Do You Need for Treatment in China?',
  'China Visa for Treatment: M, S2 and Visa-Free Explained',
  'Visa for Hospital Treatment in China — Requirements, Fees & Documents',
  'China Medical Visa Guide: What the Consulate Will Ask For',
];

function visaLinkHTML(slug) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  const anchor = VISA_ANCHORS[h % VISA_ANCHORS.length];
  return `\n<li><a href="${VISA_HREF}">🛂 ${anchor}</a></li>`;
}

// Don't add a second link where the page already links to the guide in its body.
function hasVisaLink(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8').includes(VISA_SLUG);
  } catch {
    return false;
  }
}

// ── Helpers ──

function getTitle(filePath) {
  try {
    const html = fs.readFileSync(filePath, 'utf8');
    const m = html.match(/<title>([^<]+)<\/title>/);
    return m ? m[1].replace(/\s*\|\s*China Hospitals Guide\s*$/i, '').trim() : path.basename(filePath, '.html').replace(/-/g, ' ');
  } catch {
    return path.basename(filePath, '.html').replace(/-/g, ' ');
  }
}

function isRedirectFile(fp) {
  try {
    const html = fs.readFileSync(fp, 'utf8');
    return /location\.replace\(|http-equiv=["']?refresh/i.test(html);
  } catch {
    return false;
  }
}

function resolveBlogHref(slug, blogDir) {
  // Prefer the real article version (skip meta-refresh redirect files)
  const dirIdx = path.join(blogDir, slug, 'index.html');
  if (fs.existsSync(dirIdx) && !isRedirectFile(dirIdx)) return `/blog/${slug}/`;
  const htmlFile = path.join(blogDir, slug + '.html');
  if (fs.existsSync(htmlFile) && !isRedirectFile(htmlFile)) return `/blog/${slug}.html`;
  // Fallback: only redirect files (or none) exist — prefer pretty URL
  if (fs.existsSync(dirIdx)) return `/blog/${slug}/`;
  if (fs.existsSync(htmlFile)) return `/blog/${slug}.html`;
  return `/blog/${slug}.html`;
}

function makeRelatedLinkHTML(slug, blogDir) {
  const href = resolveBlogHref(slug, blogDir);
  const fp = href.endsWith('/') ? path.join(blogDir, slug, 'index.html') : path.join(blogDir, slug + '.html');
  return `\n<li><a href="${href}">${getTitle(fp)}</a></li>`;
}

// Taglines describe capability, not savings — the price-led framing was
// rejected as the site's editorial direction.
const treatmentTaglines = {
  'cancer.html': 'multidisciplinary oncology centres and tumour-board review',
  'orthopedics.html': 'joint, spine and sports surgery at tertiary hospitals',
  'ivf.html': 'licensed fertility centres and laboratory capability',
  'heart-failure.html': "CRT, ICD, LVAD & transplant at China's top cardiac centers",
  'car-t-therapy.html': 'approved CAR-T, satri-cel & trial access',
  'treatments/heart-failure-devices/': 'LVAD, CRT and transplant assessment for advanced heart failure',
};

function makeTreatmentLinkHTML(treatmentFile) {
  const name = treatmentNames[treatmentFile] || treatmentFile;
  const tagline = treatmentTaglines[treatmentFile] || '';
  return `\n<li><a href="/${treatmentFile}">🎯 ${name}</a>${tagline ? ' — ' + tagline : ''}</li>`;
}

// Pick 3 related articles (next 2 + previous 1, wrapped) so links distribute evenly
function getRelatedBlogs(slug, group) {
  const files = blogGroups[group].slice().sort();
  const idx = files.indexOf(slug);
  if (idx === -1) return [];
  const n = files.length;
  const result = [];
  for (let i = 1; i <= 2; i++) {
    const j = (idx + i) % n;
    if (j !== idx) result.push(files[j]);
  }
  const prev = (idx - 1 + n) % n;
  if (prev !== idx && !result.includes(files[prev])) result.push(files[prev]);
  return result;
}

// ── Injection ──

function injectRelatedBlock(filePath, itemsHTML) {
  let html = fs.readFileSync(filePath, 'utf8');
  if (html.includes('data-crosslinks')) return false; // already injected

  const block = `\n<section class="related-blog-articles" data-crosslinks="related" style="max-width:1180px;margin:24px auto 40px;padding:20px 30px;background:#f0f7ff;border-radius:12px;border-left:4px solid #2a5298;"><h3 style="color:#1e3c72;margin:0 0 12px;">📚 Related Articles</h3><ul style="list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:8px;">${itemsHTML}\n</ul></section>`;

  // Prefer existing "Related Articles" list → append into it
  const relatedList = /(<h[23][^>]*>📚?\s*Related Articles<\/h[23]>\s*<ul[^>]*>)/;
  if (relatedList.test(html)) {
    html = html.replace(relatedList, (m) => m + itemsHTML);
    fs.writeFileSync(filePath, html);
    return true;
  }

  // Fallback anchors, most robust first
  if (html.includes('</article>')) {
    html = html.replace('</article>', block + '\n</article>');
  } else if (html.includes('<footer')) {
    html = html.replace('<footer', block + '\n<footer');
  } else if (html.includes('</body>')) {
    html = html.replace('</body>', block + '\n</body>');
  } else {
    return false;
  }
  fs.writeFileSync(filePath, html);
  return true;
}

// ── Process ──

const blogDir = path.join('_site', 'blog');

function collectBlogSlugs() {
  const slugs = [];
  if (!fs.existsSync(blogDir)) return slugs;
  for (const e of fs.readdirSync(blogDir, { withFileTypes: true })) {
    if (e.isFile() && e.name.endsWith('.html') && e.name !== 'index.html') {
      const fp = path.join(blogDir, e.name);
      if (!isRedirectFile(fp)) slugs.push(e.name.replace(/\.html$/, ''));
    } else if (e.isDirectory()) {
      // pretty-URL articles (blog/slug/index.html)
      const idx = path.join(blogDir, e.name, 'index.html');
      if (fs.existsSync(idx) && !isRedirectFile(idx)) slugs.push(e.name);
    }
  }
  return slugs;
}

function processBlog(slug) {
  const href = resolveBlogHref(slug, blogDir);
  const fp = href.endsWith('/') ? path.join(blogDir, slug, 'index.html') : path.join(blogDir, slug + '.html');
  if (!fs.existsSync(fp)) return;

  const items = [pillarLinkHTML(slug)];
  const group = blogToGroup[slug];
  if (group) {
    for (const r of getRelatedBlogs(slug, group)) {
      items.push(makeRelatedLinkHTML(r, blogDir));
    }
  }
  const treat = blogToTreatments[slug];
  if (treat) items.push(makeTreatmentLinkHTML(treat));
  const cond = blogToConditions[slug];
  if (cond) {
    const link = makeConditionLinkHTML(cond);
    if (link) items.push(link);
  }
  if (!hasVisaLink(fp)) items.push(visaLinkHTML(slug));

  const ok = injectRelatedBlock(fp, items.join(''));
  if (ok) console.log(`Crosslinks: /blog/${slug} → ${items.length} related links`);
}

function processTreatment(name) {
  const fp = path.join('_site', name);
  if (!fs.existsSync(fp)) return;
  const blogs = treatmentToBlogs[name];
  const visa = hasVisaLink(fp) ? '' : visaLinkHTML(name);
  if ((!blogs || !blogs.length) && !visa) return;
  const items = pillarLinkHTML(name) + (blogs || []).map((b) => makeRelatedLinkHTML(b, blogDir)).join('') + visa;
  const ok = injectRelatedBlock(fp, items);
  if (ok) console.log(`Crosslinks: /${name} → ${(blogs || []).length} related links`);
}

function processCondition(slug) {
  const fp = path.join('_site', 'conditions', slug, 'index.html');
  if (!fs.existsSync(fp)) return;
  const blogs = conditionToBlogs[slug];
  const visa = hasVisaLink(fp) ? '' : visaLinkHTML(slug);
  if ((!blogs || !blogs.length) && !visa) return;
  const items = pillarLinkHTML(slug) + (blogs || []).slice(0, 6).map((b) => makeRelatedLinkHTML(b, blogDir)).join('') + visa;
  const ok = injectRelatedBlock(fp, items);
  if (ok) console.log(`Crosslinks: /conditions/${slug}/ → ${Math.min((blogs || []).length, 6)} related links`);
}

// ── Entry point ──

if (!fs.existsSync('_site')) {
  console.log('No _site/ — run after eleventy build.');
  process.exit(0);
}

for (const slug of new Set(collectBlogSlugs())) processBlog(slug);
for (const name of Object.keys(treatmentToBlogs)) processTreatment(name);
for (const slug of Object.keys(conditionToBlogs)) processCondition(slug);

console.log('Cross-link injection done.');
