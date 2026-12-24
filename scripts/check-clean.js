// Fails when the build has modified tracked files in the source tree.
const { execSync } = require('child_process');

const out = execSync('git status --porcelain --untracked-files=no', { encoding: 'utf8' }).trim();
if (out) {
  console.error('Tracked files changed after build:\n' + out);
  process.exit(1);
}
console.log('source tree clean');
