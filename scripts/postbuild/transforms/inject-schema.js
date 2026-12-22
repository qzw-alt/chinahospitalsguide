const path = require('path');

const BASE = 'https://chinahospitalsguide.com';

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

function classifyPage(relPath) {
  const name = path.posix.basename(relPath);

  if (name === 'index.html') return 'homepage';
  if (name === 'pricing.html') return 'pricing';
  if (/^(ru|ar|id)-pricing\.html$/.test(name)) return 'pricing';
  if (name === 'hospitals.html') return 'hospitals';
  if (name === 'services.html') return 'services';
  if (name === 'contact.html' || name === 'contact.html') return 'contact';
  if (name === 'about.html') return 'about';
  if (name === 'how-it-works.html') return 'howitworks';

  const dir = path.posix.dirname(relPath);
  if (dir.includes('blog') && name !== 'index.html') return 'blog';
  if (dir.includes('news') && name !== 'index.html' && name !== 'template-news-article.html') return 'news';
  if (dir.includes('treatments') && name !== 'index.html') return 'treatment';
  if (dir.includes('stories') && name !== 'index.html') return 'story';
  if (dir.includes('course')) return 'course';

  return 'page';
}

module.exports = {
  name: 'inject-schema',
  kind: 'file',

  apply(html, ctx) {
    const relPath = ctx.relPath;
    const pageType = classifyPage(relPath);
    const pageUrl = `${BASE}/${relPath}`.replace('/index.html', '/');

    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
    const pageTitle = titleMatch ? titleMatch[1].trim() : '';
    const pageDesc = descMatch ? descMatch[1].trim() : '';

    const hasOrganization = /"@type"\s*:\s*"Organization"/i.test(html);
    const hasMedicalBusiness = /"@type"\s*:\s*"MedicalBusiness"/i.test(html);
    const hasWebSite = /"@type"\s*:\s*"WebSite"/i.test(html);
    const hasMedicalWebPage = /"@type"\s*:\s*"MedicalWebPage"/i.test(html);
    const hasWebPage = hasMedicalWebPage || /"@type"\s*:\s*"WebPage"/i.test(html);
    const hasArticle = /"@type"\s*:\s*"Article"/i.test(html);
    const hasNewsArticle = /"@type"\s*:\s*"NewsArticle"/i.test(html);
    const hasOffer = /"@type"\s*:\s*"Offer"/i.test(html);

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

    if (schemas.length === 0) return null;

    const jsonBlocks = schemas.map((s) => `<script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n</script>`).join('\n');

    let out = html;
    const lastScriptMatch = out.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g);
    if (lastScriptMatch && lastScriptMatch.length > 0) {
      const lastBlock = lastScriptMatch[lastScriptMatch.length - 1];
      out = out.replace(lastBlock, lastBlock + '\n' + jsonBlocks);
    } else if (out.includes('</head>')) {
      out = out.replace('</head>', jsonBlocks + '\n</head>');
    } else if (out.includes('</title>')) {
      out = out.replace('</title>', '</title>\n' + jsonBlocks);
    }

    return out;
  },
};
