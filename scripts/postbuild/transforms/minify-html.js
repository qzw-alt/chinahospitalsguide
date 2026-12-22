const { minify } = require('html-minifier');

const options = {
  collapseWhitespace: true,
  removeComments: true,
  removeRedundantAttributes: true,
  removeEmptyAttributes: true,
  minifyCSS: true,
  minifyJS: true,
  processConditionalComments: true,
};

module.exports = {
  name: 'minify-html',
  kind: 'file',

  apply(html, ctx) {
    try {
      const result = minify(html, options);
      return result.length < html.length ? result : null;
    } catch (err) {
      ctx.log(`  Skip (parse error): ${ctx.relPath} — ${err.message.split('\n')[0]}`);
      return null;
    }
  },
};
