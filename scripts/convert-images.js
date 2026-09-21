const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// 医院城市图以约 360px 的卡片缩略图展示，主图压到 800px 即可覆盖 2x 屏；
// 其余图片（博客配图、对比图等）放宽到 1600px。always regenerate：旧脚本
// 遇到已存在的 .webp 就跳过，导致早期全尺寸 webp 永远不重压。
const JOBS = [
  { dir: 'images', maxWidth: 1600 },
  { dir: 'images/hospitals', maxWidth: 800, smallWidth: 480 }
];

async function toWebp(input, output, width, quality) {
  await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toFile(output);
  return fs.statSync(output).size;
}

async function convert(job) {
  if (!fs.existsSync(job.dir)) return;
  const files = fs.readdirSync(job.dir).filter(f => /\.(jpg|jpeg|png)$/i.test(f));
  for (const file of files) {
    const input = path.join(job.dir, file);
    const base = file.replace(/\.(jpg|jpeg|png)$/i, '');
    try {
      const inSize = fs.statSync(input).size;
      const mainOut = path.join(job.dir, base + '.webp');
      const mainSize = await toWebp(input, mainOut, job.maxWidth, 80);
      console.log(`${file} -> ${base}.webp (${(inSize/1024).toFixed(0)}KB -> ${(mainSize/1024).toFixed(0)}KB)`);
      if (job.smallWidth) {
        const smallOut = path.join(job.dir, `${base}-${job.smallWidth}.webp`);
        const smallSize = await toWebp(input, smallOut, job.smallWidth, 75);
        console.log(`  ${base}-${job.smallWidth}.webp (${(smallSize/1024).toFixed(0)}KB)`);
      }
    } catch (err) {
      console.error(`Failed: ${input}`, err.message);
    }
  }
}

(async () => {
  for (const job of JOBS) await convert(job);
  console.log('Done.');
})();
