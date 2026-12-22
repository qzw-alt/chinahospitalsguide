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
    'dental-implants-china', 'all-on-four-dental-implants-china', 'dental-tourism-china-guide',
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
const conditionsData = require('../../../_data/conditions.js');
const conditionInfo = {};
for (const c of conditionsData) {
  conditionInfo[c.slug] = {
    name: c.name,
    price: (c.typicalCosts && c.typicalCosts[0] && c.typicalCosts[0].price) || '',
  };
}

const { blogToConditions } = require('../../condition-blog-map');
const conditionGuides = require('../../../_data/conditionGuides.js')();

function makeConditionLinkHTML(site, slug) {
  const info = conditionInfo[slug];
  if (!info) return '';
  if (!site.exists(`conditions/${slug}/index.html`)) return '';
  const price = info.price ? ` — ${info.price}` : '';
  return `\n<li><a href="/conditions/${slug}/">🩺 ${info.name} in China${price}</a></li>`;
}

const conditionToBlogs = {};
for (const [blog, cond] of Object.entries(blogToConditions)) {
  (conditionToBlogs[cond] = conditionToBlogs[cond] || []).push(blog);
}

// ── Pillar page: every article links up to the "start here" guide ──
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

function hasVisaLink(site, rel) {
  try {
    return site.read(rel).includes(VISA_SLUG);
  } catch {
    return false;
  }
}

// ── Helpers ──

function getTitle(site, rel) {
  try {
    const html = site.read(rel);
    const m = html.match(/<title>([^<]+)<\/title>/);
    return m ? m[1].replace(/\s*\|\s*China Hospitals Guide\s*$/i, '').trim() : path.posix.basename(rel, '.html').replace(/-/g, ' ');
  } catch {
    return path.posix.basename(rel, '.html').replace(/-/g, ' ');
  }
}

function isRedirectFile(site, rel) {
  try {
    const html = site.read(rel);
    return /location\.replace\(|http-equiv=["']?refresh/i.test(html);
  } catch {
    return false;
  }
}

function resolveBlogHref(site, slug) {
  const dirIdx = `blog/${slug}/index.html`;
  if (site.exists(dirIdx) && !isRedirectFile(site, dirIdx)) return `/blog/${slug}/`;
  const htmlFile = `blog/${slug}.html`;
  if (site.exists(htmlFile) && !isRedirectFile(site, htmlFile)) return `/blog/${slug}.html`;
  if (site.exists(dirIdx)) return `/blog/${slug}/`;
  if (site.exists(htmlFile)) return `/blog/${slug}.html`;
  return `/blog/${slug}.html`;
}

function makeRelatedLinkHTML(site, slug) {
  const href = resolveBlogHref(site, slug);
  const fp = href.endsWith('/') ? `blog/${slug}/index.html` : `blog/${slug}.html`;
  return `\n<li><a href="${href}">${getTitle(site, fp)}</a></li>`;
}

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

function injectRelatedBlock(site, rel, itemsHTML) {
  let html = site.read(rel);
  if (html.includes('data-crosslinks')) return false;

  const block = `\n<section class="related-blog-articles" data-crosslinks="related" style="max-width:1180px;margin:24px auto 40px;padding:20px 30px;background:#f0f7ff;border-radius:12px;border-left:4px solid #2a5298;"><h3 style="color:#1e3c72;margin:0 0 12px;">📚 Related Articles</h3><ul style="list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:8px;">${itemsHTML}\n</ul></section>`;

  const relatedList = /(<h[23][^>]*>📚?\s*Related Articles<\/h[23]>\s*<ul[^>]*>)/;
  if (relatedList.test(html)) {
    html = html.replace(relatedList, (m) => m + itemsHTML);
    site.write(rel, html);
    return true;
  }

  if (html.includes('</article>')) {
    html = html.replace('</article>', block + '\n</article>');
  } else if (html.includes('<footer')) {
    html = html.replace('<footer', block + '\n<footer');
  } else if (html.includes('</body>')) {
    html = html.replace('</body>', block + '\n</body>');
  } else {
    return false;
  }
  site.write(rel, html);
  return true;
}

// ── Process ──

function collectBlogSlugs(site) {
  const slugs = [];
  const dirNames = new Set();
  for (const rel of site.listFiles()) {
    if (!rel.startsWith('blog/')) continue;
    const rest = rel.slice('blog/'.length);
    const segs = rest.split('/');
    if (segs.length === 1) {
      if (segs[0].endsWith('.html') && segs[0] !== 'index.html') {
        const fp = `blog/${segs[0]}`;
        if (!isRedirectFile(site, fp)) slugs.push(segs[0].replace(/\.html$/, ''));
      }
    } else {
      dirNames.add(segs[0]);
    }
  }
  for (const name of dirNames) {
    const idx = `blog/${name}/index.html`;
    if (site.exists(idx) && !isRedirectFile(site, idx)) slugs.push(name);
  }
  return slugs;
}

function processBlog(site, slug) {
  const href = resolveBlogHref(site, slug);
  const fp = href.endsWith('/') ? `blog/${slug}/index.html` : `blog/${slug}.html`;
  if (!site.exists(fp)) return;

  const items = [pillarLinkHTML(slug)];
  const group = blogToGroup[slug];
  if (group) {
    for (const r of getRelatedBlogs(slug, group)) {
      items.push(makeRelatedLinkHTML(site, r));
    }
  }
  const treat = blogToTreatments[slug];
  if (treat) items.push(makeTreatmentLinkHTML(treat));
  const cond = blogToConditions[slug];
  if (cond) {
    const link = makeConditionLinkHTML(site, cond);
    if (link) items.push(link);
  }
  if (!hasVisaLink(site, fp)) items.push(visaLinkHTML(slug));

  injectRelatedBlock(site, fp, items.join(''));
}

function processTreatment(site, name) {
  const fp = name;
  if (!site.exists(fp)) return;
  const blogs = treatmentToBlogs[name];
  const visa = hasVisaLink(site, fp) ? '' : visaLinkHTML(name);
  if ((!blogs || !blogs.length) && !visa) return;
  const items = pillarLinkHTML(name) + (blogs || []).map((b) => makeRelatedLinkHTML(site, b)).join('') + visa;
  injectRelatedBlock(site, fp, items);
}

function processCondition(site, slug) {
  if (conditionGuides[slug]) return;
  const fp = `conditions/${slug}/index.html`;
  if (!site.exists(fp)) return;
  const blogs = conditionToBlogs[slug];
  const visa = hasVisaLink(site, fp) ? '' : visaLinkHTML(slug);
  if ((!blogs || !blogs.length) && !visa) return;
  const items = pillarLinkHTML(slug) + (blogs || []).slice(0, 6).map((b) => makeRelatedLinkHTML(site, b)).join('') + visa;
  injectRelatedBlock(site, fp, items);
}

module.exports = {
  name: 'inject-crosslinks',
  kind: 'site',

  run(ctx) {
    const site = ctx.site;
    for (const slug of new Set(collectBlogSlugs(site))) processBlog(site, slug);
    for (const name of Object.keys(treatmentToBlogs)) processTreatment(site, name);
    for (const slug of Object.keys(conditionToBlogs)) processCondition(site, slug);
  },
};
