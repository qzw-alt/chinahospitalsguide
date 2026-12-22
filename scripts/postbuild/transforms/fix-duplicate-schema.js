const path = require('path');

module.exports = {
  name: 'fix-duplicate-schema',
  kind: 'file',
  match: (rel) => rel.endsWith('.html') && path.posix.basename(rel) !== 'index.html',

  apply(html) {
    let changed = false;

    const scriptRegex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
    const blocks = [];
    let match;
    while ((match = scriptRegex.exec(html)) !== null) {
      blocks.push({
        fullMatch: match[0],
        content: match[1],
        start: match.index,
        end: match.index + match[0].length,
      });
    }

    if (blocks.length <= 1) return null;

    const cleanBlocks = [];
    const seenTypes = new Set();

    for (const block of blocks) {
      if (/<(nav|div|header|footer|a|span|ul|li|h[1-6]|p|button|form|section)/i.test(block.content)) {
        changed = true;
        continue;
      }

      let parsed;
      try {
        parsed = JSON.parse(block.content);
      } catch (e) {
        changed = true;
        continue;
      }

      const type = parsed['@type'];
      if (!type) {
        cleanBlocks.push(block);
        continue;
      }

      if (seenTypes.has(type)) {
        changed = true;
        continue;
      }

      seenTypes.add(type);
      cleanBlocks.push(block);
    }

    if (!changed) return null;

    let out = html;
    for (let i = blocks.length - 1; i >= 0; i--) {
      out = out.slice(0, blocks[i].start) + out.slice(blocks[i].end);
    }

    const cleanJSON = cleanBlocks.map((b) => b.fullMatch).join('\n');

    if (out.includes('</head>')) {
      out = out.replace('</head>', cleanJSON + '\n</head>');
    } else if (out.includes('</title>')) {
      out = out.replace('</title>', '</title>\n' + cleanJSON);
    }

    return out;
  },
};
