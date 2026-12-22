const { execFileSync } = require('child_process');

module.exports = {
  name: 'cleancss',
  kind: 'step',
  run(ctx) {
    const bin = require.resolve('clean-css-cli/bin/cleancss');
    execFileSync(process.execPath, [bin, '-o', '_site/styles.css', '_site/styles.css'], {
      cwd: ctx.repoRoot,
      stdio: 'inherit',
    });
  },
};
