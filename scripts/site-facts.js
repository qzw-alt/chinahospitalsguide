const site = require('../_data/site.json');

const host = site.url.replace(/^https?:\/\//, '');

const company = {
  legalName: site.legalName,
  identifier: { '@type': 'PropertyValue', name: 'Hong Kong Company Number', value: site.companyNumber },
  address: { '@type': 'PostalAddress', ...site.registeredAddressParts },
};

const publishedSurface = {
  // Directories and files Eleventy must never publish.
  eleventyIgnores: [
    'news/*.md',
    '.agents/',
    'blog-articles/',
    'blog-export/',
    'docs/',
    'report-carlos-mendoza-*.html',
    'references/',
    'planning/',
    'templates/',
    'internal-research-notes/',
    'scripts/',
    'functions/',
    'patients/',
    'drafts/',
    '.scratch/',
  ],
  // Top-level directories the sitemap never lists.
  sitemapSkipDirs: [
    'blog-articles', 'blog-export', 'docs', '06-Local-Ops',
    'references', 'course', '_', 'assets', 'reports', 'data',
    'images', 'scripts',
    'planning', 'internal-research-notes', 'BLOG-PUBLISHING-SOP', 'templates', 'api',
    'news',
  ],
  // Exact file names the sitemap never lists.
  sitemapSkipFilesExact: [
    '404.html',
    'panel.html',
    'stories.html',
    'template-news-article.html',
    'course.html',
  ],
  // File-name substrings the sitemap never lists.
  sitemapSkipFilesPattern: [
    'report-carlos-mendoza',
  ],
  // Path prefixes that never receive the shared navbar.
  navSkipPaths: [
    '404.html',
    'panel.html',
    'api/',
    'reports/',
    'figma-friends-circle/',
    'BLOG-PUBLISHING-SOP/',
    'blog-articles/',
    'news/',
    'treatments/',
    'services/',
  ],
};

module.exports = {
  name: site.name,
  url: site.url,
  host,
  version: site.version,
  tagline: site.tagline,
  legalName: site.legalName,
  companyNumber: site.companyNumber,
  registeredAddress: site.registeredAddress,
  registeredAddressParts: site.registeredAddressParts,
  jurisdiction: site.jurisdiction,
  gaId: site.gaId,
  clarityId: site.clarityId,
  paypalClientId: site.paypalClientId,
  paypalButtons: site.paypalButtons,
  email: site.email,
  phone: site.phone,
  whatsapp: site.whatsapp,
  wechat: site.wechat,
  telegram: site.telegram,
  editorialTeam: site.editorialTeam,
  company,
  publishedSurface,
};
