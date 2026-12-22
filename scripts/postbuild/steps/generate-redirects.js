const { execFileSync } = require('child_process');
const path = require('path');

module.exports = {
  name: 'generate-redirects',
  kind: 'step',
  run(ctx) {
    execFileSync(process.execPath, [path.join(ctx.repoRoot, 'scripts', 'generate-redirects.js')], {
      cwd: ctx.repoRoot,
      stdio: 'inherit',
    });
  },
};
