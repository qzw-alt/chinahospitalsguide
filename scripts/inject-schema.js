// Inject correct schema.org JSON-LD based on page type
// Only ADDS missing schema — does not remove existing blocks
const fs = require('fs');
const path = require('path');

const BASE = 'https://chinahospitalsguide.com';

// The registered operator of chinahospitalsguide.com. The company name shares no words
// with the domain, so the link between the two has to be stated rather than inferred —
// payment providers and other reviewers check exactly this when they vet the site.
const COMPANY = {
  legalName: 'Oriental Voyage Gateway Limited',
  identifier: { "@type": "PropertyValue", name: "Hong Kong Company Number", value: "81378050" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Room A5, 7/F, Astoria Building, No.34 Ashley Road",
    addressLocality: "Tsim Sha Tsui",
    addressRegion: "Hong Kong",
    addressCountry: "HK"
  }
};

// ── Schema Templates ──

function medicalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "China Hospitals Guide",
    ...COMPANY,
    "url": BASE,
    "logo": `${BASE}/og-image.webp`,
    "image": `${BASE}/og-image.webp`,
    "description": "Independent coordination for international patients seeking hospital treatment in China. Hospital shortlisting, cost comparison, and pre-travel planning.",
    "telephone": "+86-157-6310-7083",
    "email": "contact@chinahospitalsguide.com",
    "areaServed": {
      "@type": "Country",
      "name": "China"
    },
    "medicalSpecialty": [
      "Oncology",
      "Cardiology",
      "Orthopedics",
      "Neurology",
      "Ophthalmology",
      "IVF & Fertility",
      "Dental",
      "Traditional Chinese Medicine"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "availableLanguage": ["English", "Russian", "Arabic", "Indonesian", "Chinese"]
    },
    "sameAs": [
      "https://www.facebook.com/chinahospitalguide",
      "https://twitter.com/chinahospitals"
    ]
  };
}

function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "China Hospitals Guide",
    "url": BASE,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${BASE}/hospitals.html?search={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };
}

function webPageSchema(url, title, description) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": title || "China Hospitals Guide",
    "url": url || BASE,
    "description": description || "Find and prepare for hospital treatment in China — independent guidance for international patients.",
    "publisher": {
      "@type": "Organization",
      "name": "China Hospitals Guide",
      ...COMPANY,
      "url": BASE,
      "logo": {
        "@type": "ImageObject",
        "url": `${BASE}/og-image.webp`
      }
    }
  };
}

function offerSchema(name, price, description) {
  return {
    "@context": "https://schema.org",
    "@type": "Offer",
    "name": name,
    "price": price,
    "priceCurrency": "USD",
    "description": description,
    "url": `${BASE}/pricing.html`,
    "seller": {
      "@type": "Organization",
      "name": "China Hospitals Guide",
      "url": BASE
    }
  };
}

// ── Page Classification ──

function classifyPage(filePath) {
  const name = path.basename(filePath);

  if (name === 'index.html') return 'homepage';
  if (name === 'pricing.html') return 'pricing';
  if (/^(ru|ar|id)-pricing\.html$/.test(name)) return 'pricing';
  if (name === 'hospitals.html') return 'hospitals';
  if (name === 'services.html') return 'services';
  if (name === 'contact.html' || name === 'contact.html') return 'contact';
  if (name === 'about.html') return 'about';
  if (name === 'how-it-works.html') return 'howitworks';

  const dir = path.dirname(filePath);
  if (dir.includes('blog') && name !== 'index.html') return 'blog';
  if (dir.includes('news') && name !== 'index.html' && name !== 'template-news-article.html') return 'news';
  if (dir.includes('treatments') && name !== 'index.html') return 'treatment';
  if (dir.includes('stories') && name !== 'index.html') return 'story';
  if (dir.includes('course')) return 'course';

  return 'page';
}

// ── Process ──

function processDir(dir, baseDir) {
  if (!baseDir) baseDir = dir;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!e.name.startsWith('_') && !e.name.startsWith('.')) processDir(full, baseDir);
    } else if (e.name.endsWith('.html')) {
      let html = fs.readFileSync(full, 'utf8');
      let changed = false;
      const pageType = classifyPage(full);
      const relPath = path.relative(baseDir, full).replace(/\\/g, '/').replace(/^\.\.\//, '');
      const pageUrl = `${BASE}/${relPath}`.replace('/index.html', '/');

      // Extract existing title/description for WebPage schema
      const titleMatch = html.match(/<title>([^<]+)<\/title>/);
      const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
      const pageTitle = titleMatch ? titleMatch[1].trim() : '';
      const pageDesc = descMatch ? descMatch[1].trim() : '';

      // Check what schema already exists
      const hasOrganization = /"@type"\s*:\s*"Organization"/i.test(html);
      const hasMedicalBusiness = /"@type"\s*:\s*"MedicalBusiness"/i.test(html);
      const hasWebSite = /"@type"\s*:\s*"WebSite"/i.test(html);
      const hasMedicalWebPage = /"@type"\s*:\s*"MedicalWebPage"/i.test(html);
      const hasWebPage = hasMedicalWebPage || /"@type"\s*:\s*"WebPage"/i.test(html);
      const hasArticle = /"@type"\s*:\s*"Article"/i.test(html);
      const hasNewsArticle = /"@type"\s*:\s*"NewsArticle"/i.test(html);
      const hasFAQPage = /"@type"\s*:\s*"FAQPage"/i.test(html);
      const hasOffer = /"@type"\s*:\s*"Offer"/i.test(html);

      // Build list of schema blocks to inject
      const schemas = [];

      switch (pageType) {
        case 'homepage':
          if (!hasMedicalBusiness) schemas.push(medicalBusinessSchema());
          if (!hasWebSite) schemas.push(webSiteSchema());
          break;

        case 'pricing':
          if (!hasOffer) {
            schemas.push(offerSchema(
              'Hospital Acceptance Check',
              '199',
              'We contact two Chinese hospitals on your behalf with your case file, and deliver their written answers in English: whether they will accept your case, cost range, treatment duration, earliest available date, and prerequisites.'
            ));
            schemas.push(offerSchema(
              'MDT Review',
              '499',
              'A multidisciplinary team review led by specialists at a partner hospital in China: specialists from the relevant departments jointly assess your case. You receive a written English MDT report, a video consultation with the panel, and a report walkthrough call.'
            ));
            schemas.push(offerSchema(
              'Full Journey Management',
              '649',
              'End-to-end coordination: full case file preparation, visa invitation letter, appointment booking, airport pickup, a written pre-departure brief, a named coordinator during your stay, and an English discharge summary handover.'
            ));
          }
          if (!hasWebPage) schemas.push(webPageSchema(pageUrl, pageTitle, pageDesc));
          break;

        case 'hospitals':
        case 'services':
        case 'about':
        case 'howitworks':
          if (!hasWebPage && pageDesc) {
            schemas.push(webPageSchema(pageUrl, pageTitle, pageDesc));
          }
          break;

        case 'blog':
        case 'news':
        case 'treatment':
        case 'story':
          // These typically already have Article/NewsArticle/MedicalWebPage schema
          // Only add WebPage as parent if completely missing
          if (!hasWebPage && !hasOrganization && !hasArticle && !hasNewsArticle && pageDesc) {
            schemas.push(webPageSchema(pageUrl, pageTitle, pageDesc));
          }
          break;

        case 'course':
          if (!hasWebPage && pageDesc) {
            schemas.push(webPageSchema(pageUrl, pageTitle, pageDesc));
          }
          break;

        case 'page':
          if (!hasWebPage && !hasOrganization && !hasArticle && !hasNewsArticle && pageDesc) {
            schemas.push(webPageSchema(pageUrl, pageTitle, pageDesc));
          }
          break;
      }

      if (schemas.length > 0) {
        const jsonBlocks = schemas.map(s => `<script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n</script>`).join('\n');

        // Inject after existing schema blocks or before </head>
        const lastScriptMatch = html.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g);
        if (lastScriptMatch && lastScriptMatch.length > 0) {
          const lastBlock = lastScriptMatch[lastScriptMatch.length - 1];
          html = html.replace(lastBlock, lastBlock + '\n' + jsonBlocks);
        } else if (html.includes('</head>')) {
          html = html.replace('</head>', jsonBlocks + '\n</head>');
        } else if (html.includes('</title>')) {
          html = html.replace('</title>', '</title>\n' + jsonBlocks);
        }

        fs.writeFileSync(full, html);
        changed = true;
      }

      if (changed) {
        const shortPath = path.relative('_site', full);
        console.log(`Schema: ${shortPath} [${pageType}] +${schemas.map(s => s['@type']).join(', ')}`);
      }
    }
  }
}

if (fs.existsSync('_site')) {
  processDir('_site');
} else {
  // Run directly on source HTML during development
  ['', 'blog', 'news', 'treatments', 'stories', 'course'].forEach(sub => {
    const dir = path.join(__dirname, '..', sub);
    if (fs.existsSync(dir)) processDir(dir);
  });
}
console.log('Schema injection done.');
