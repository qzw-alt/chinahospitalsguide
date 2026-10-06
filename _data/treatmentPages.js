// Procedures that get their own /treatments/<id>/ page.
//
// Excludes any procedure whose slug also exists under /conditions/: that page is
// canonical for the "X Cost in China" phrase (see the note in procedures.js), so
// generating a second page for it only splits signals. The procedure data itself
// is left intact — it still feeds the /procedures hub and the hospital pages.
const procedures = require('./procedures.js');
const conditionSlugs = new Set(require('./conditions.js').map(function (c) { return c.slug; }));

module.exports = procedures.filter(function (p) { return !conditionSlugs.has(p.id); });
