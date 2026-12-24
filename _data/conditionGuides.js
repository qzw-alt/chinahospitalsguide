// Hand-curated "topic cluster" for a condition pillar page: the long-tail posts
// that sit underneath it, grouped by the question they answer. A condition only
// appears here once its cluster has been written and reviewed; everything else
// keeps the generic 6-link block from inject-crosslinks.js.
//
// href is resolved from blog/ at build time and an item is dropped when its
// source file is missing, so this file can never emit a dead link.
const fs = require('fs');
const path = require('path');

const BLOG_DIR = path.join(__dirname, '..', 'blog');

function blogHref(slug) {
  if (fs.existsSync(path.join(BLOG_DIR, slug, 'index.html'))) return `/blog/${slug}/`;
  if (fs.existsSync(path.join(BLOG_DIR, slug + '.md'))) return `/blog/${slug}/`;
  if (fs.existsSync(path.join(BLOG_DIR, slug + '.njk'))) return `/blog/${slug}`;
  if (fs.existsSync(path.join(BLOG_DIR, slug + '.html'))) return `/blog/${slug}`;
  return null;
}

const CLUSTERS = {
  'car-t-therapy': {
    title: 'CAR-T in China, topic by topic',
    intro: 'Eleven guides go deeper than this page can. Start with the first one if CAR-T is new to you.',
    groups: [
      {
        name: 'Start here',
        items: [
          { slug: 'car-t-therapy-china-2026', label: 'CAR-T in China: the full picture', blurb: 'Seven approved therapies, what they cost, and who qualifies.' },
        ],
      },
      {
        name: 'Cost and payment',
        items: [
          { slug: 'car-t-cost-china-2026', label: 'What CAR-T costs, and when a trial is cheaper', blurb: 'Commercial pricing against trial pricing, and what a quote includes.' },
          { slug: 'car-t-lymphoma-china-cost', label: 'Lymphoma (DLBCL): cost, hospitals and waiting time', blurb: 'The most common indication, priced end to end.' },
        ],
      },
      {
        name: 'Hospitals and access',
        items: [
          { slug: 'car-t-therapy-hospitals-china-2026', label: 'The centres that treat international patients', blurb: 'Top five hospitals with international departments, wait times, and how to apply.' },
          { slug: 'car-t-indonesia-vietnam-china', label: 'Coming from Indonesia or Vietnam', blurb: 'Visa rules, which hospital to pick, and a full trip budget.' },
        ],
      },
      {
        name: 'By cancer type',
        items: [
          { slug: 'car-t-multiple-myeloma-china', label: 'Multiple myeloma: BCMA CAR-T', blurb: 'Approved products, hospitals and waiting time.' },
          { slug: 'solid-tumor-car-t-china', label: 'Solid tumours: satri-cel and the CLDN18.2 era', blurb: "China approved the world's first solid-tumour CAR-T in June 2026." },
          { slug: '2026-08-17-gastric-cancer-car-t-satri-cel-china', label: 'Gastric cancer: the trial data and who qualifies', blurb: 'Satri-cel for CLDN18.2-positive tumours — response rates, eligibility and risks.' },
        ],
      },
      {
        name: 'Trials and newer therapies',
        items: [
          { slug: 'car-t-clinical-trials-china-2026', label: 'Enrolling in a trial as a foreign patient', blurb: 'What screening requires, and what trial treatment costs.' },
          { slug: '2026-08-07-in-vivo-car-t-liver-cancer-cellorigin-walvax-gpc3', label: 'In-vivo CAR-T for liver cancer', blurb: 'An mRNA approach that reprograms T cells inside the body — where it stands in 2026.' },
          { slug: '2026-08-31-solid-tumor-car-t-first-international-patient-china', label: 'The first international patient treated with satri-cel', blurb: 'How a patient from New Zealand got access.' },
        ],
      },
    ],
  },
};

module.exports = () => {
  const out = {};
  for (const [condition, cluster] of Object.entries(CLUSTERS)) {
    const groups = [];
    let count = 0;
    for (const group of cluster.groups) {
      const items = [];
      for (const item of group.items) {
        const href = blogHref(item.slug);
        if (!href) continue;
        items.push({ href, label: item.label, blurb: item.blurb });
        count += 1;
      }
      if (items.length) groups.push({ name: group.name, items });
    }
    if (!groups.length) continue;
    out[condition] = { title: cluster.title, intro: cluster.intro, count, groups };
  }
  return out;
};
