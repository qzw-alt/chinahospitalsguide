module.exports = function(eleventyConfig) {
  // Format YAML dates (parsed as Date objects) as YYYY-MM-DD
  eleventyConfig.addFilter('dateDisplay', function(d) {
    if (!d) return '';
    const dt = d instanceof Date ? d : new Date(d);
    if (isNaN(dt.getTime())) return String(d).slice(0, 10);
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
    const day = String(dt.getUTCDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  });

  // Convert Chinese landline format to E.164 international format for schema.org
  // "010-88398866" -> "+86-10-88398866", "021-64041990" -> "+86-21-64041990"
  eleventyConfig.addFilter('intlPhone', function(p) {
    if (!p) return '';
    p = String(p).trim();
    if (/^\+/.test(p)) return p;
    if (/^0/.test(p)) return '+86-' + p.slice(1);
    return '+86-' + p;
  });

  // Group hospitals by city for the build-time directory index.
  // /hospitals.html renders its grid client-side from api/v1/hospitals.json, so the
  // served HTML contained no <a href> to any hospital page — Google could only find
  // them via the sitemap and left 27 of 56 stuck at "Discovered - currently not indexed".
  eleventyConfig.addFilter('hospitalsByCity', function(hospitals) {
    if (!Array.isArray(hospitals)) return [];
    const byCity = new Map();
    for (const h of hospitals) {
      const city = h.city || 'Other';
      if (!byCity.has(city)) byCity.set(city, []);
      byCity.get(city).push(h);
    }
    return [...byCity.entries()]
      .map(([city, items]) => ({
        city,
        items: items.slice().sort((a, b) => a.name.localeCompare(b.name)),
      }))
      .sort((a, b) => a.city.localeCompare(b.city));
  });

  // Passthrough copy: static assets that don't need processing
  eleventyConfig.addPassthroughCopy("styles.css");
  // 自托管字体（@font-face 在 styles.css）。只发布 fonts 子目录：
  // assets/logo 下那 10 个文件全站无人引用，没必要跟着上线。
  eleventyConfig.addPassthroughCopy("assets/fonts");
  eleventyConfig.addPassthroughCopy("ga4-events.js");
  eleventyConfig.addPassthroughCopy("images");
  // Referenced as og:image and as schema logo/image by ~280 pages. Never copied before,
  // so every social preview and AI crawler fetched a 404 for the site's share image.
  eleventyConfig.addPassthroughCopy("og-image.webp");
  eleventyConfig.addPassthroughCopy("og-image.jpg");
  eleventyConfig.addPassthroughCopy("CNAME");
  eleventyConfig.addPassthroughCopy(".nojekyll");
  eleventyConfig.addPassthroughCopy("robots.txt");
  eleventyConfig.addPassthroughCopy("_redirects");
  eleventyConfig.addPassthroughCopy("sitemap.xml");
  eleventyConfig.addPassthroughCopy("llms.txt");
  eleventyConfig.addPassthroughCopy("llms-full.txt");
  eleventyConfig.addPassthroughCopy("api/");
  eleventyConfig.addPassthroughCopy("downloads/");

  // Watch targets for live reload during development
  eleventyConfig.addWatchTarget("styles.css");
  eleventyConfig.addWatchTarget("images/");

  // Ignore markdown source files that conflict with existing HTML
  // (e.g., blog/*.md when blog/*.html already exists)
  // 2026-07-10: REMOVED blog/*.md ignore — new articles are .md with frontmatter.
  // Old .html files in blog/ are still passthrough-copied (below).
  // .md files render via blog-post.njk layout and output as .html.
  eleventyConfig.ignores.add("news/*.md");
  eleventyConfig.ignores.add(".agents/");

  // Ignore duplicate content directories (canonical versions are in /blog/)
  eleventyConfig.ignores.add("blog-articles/");
  eleventyConfig.ignores.add("blog-export/");
  eleventyConfig.ignores.add("docs/");

  // Ignore non-website files that could be deployed as passthrough copies
  eleventyConfig.ignores.add("report-carlos-mendoza-*.html");
  eleventyConfig.ignores.add("references/");

  // 2026-09-15: internal working folders were shipping to the live site with their full
  // content and no noindex — build scripts, pricing strategy docs, patient outreach
  // scripts, and research notes. Keep them out of the output entirely.
  eleventyConfig.ignores.add("planning/");
  eleventyConfig.ignores.add("templates/");
  eleventyConfig.ignores.add("internal-research-notes/");
  eleventyConfig.ignores.add("scripts/");
  // Cloudflare Pages Functions sit at the repo root and are deployed by Pages itself,
  // never built into _site — keep Eleventy from scanning or copying them.
  eleventyConfig.ignores.add("functions/");

  // Patient records and drafts are never site content. Eleventy's default
  // useGitIgnore already excludes gitignored directories, but that is the only
  // thing between a patients/ tree and the live site — pin it here too so
  // dropping the .gitignore entry can't silently publish PHI.
  eleventyConfig.ignores.add("patients/");
  eleventyConfig.ignores.add("drafts/");

  // HTML files without frontmatter are auto-passthrough-copied (not skipped)
  // 2026-07-26: news/ and treatments/ deleted (CTR destruction, duplicate content).
  // stories/ and zh/ remain as directory passthrough.
  // Core pages are converted to .njk (Eleventy outputs them as .html).
  // New blog posts should use blog-post.njk layout via frontmatter.
  //
  // blog/ takes a glob rather than the whole directory: the .md posts render through
  // blog-post.njk into /blog/<slug>/, and copying them too published the raw source
  // (frontmatter, sources, unrendered body) as a fetchable /blog/<slug>.md.
  eleventyConfig.addPassthroughCopy("blog/*.html");
  eleventyConfig.addPassthroughCopy("stories/");
  eleventyConfig.addPassthroughCopy("zh/");
  // Root HTML files — only passthrough the ones we haven't converted to .njk yet
  const glob = require("glob");
  glob.sync("*.html").forEach(file => {
    // Skip files that have a .njk counterpart (template takes precedence)
    const njkPath = file.replace(/\.html$/, '.njk');
    if (!require('fs').existsSync(njkPath)) {
      eleventyConfig.addPassthroughCopy(file);
    }
  });

  // Markdown at the repo root is internal documentation, never site content.
  // Rendered, BLOG-PUBLISHING-SOP.md published the blog publishing SOP in full at
  // /BLOG-PUBLISHING-SOP/ and MARIA-RIOS-PIPELINE-CHECKLIST.md published a client
  // pipeline checklist; a noindex tag was the only thing hiding them.
  glob.sync("*.md").forEach(file => eleventyConfig.ignores.add(file));

  return {
    dir: {
      input: ".",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts",
      data: "_data"
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    templateFormats: ["njk", "md"]
  };
};
