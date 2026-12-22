#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { createSiteSession } = require('./site-session');
const { runPipeline } = require('./runner');
const registry = require('./registry');

const repoRoot = path.resolve(__dirname, '..', '..');
const siteDir = path.join(repoRoot, '_site');

if (!fs.existsSync(siteDir)) {
  console.error('postbuild: _site not found — run eleventy first');
  process.exit(1);
}

runPipeline(registry, {
  site: createSiteSession(siteDir),
  repoRoot,
  log: (line) => console.log(line),
});
