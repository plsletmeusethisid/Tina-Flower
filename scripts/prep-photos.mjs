// Resizes the clean cutouts in source-photos/ into public/products/. Run: node scripts/prep-photos.mjs
import sharp from 'sharp';
const map = { 1: 'white-ceremony-set', 2: 'driftwood-garden', 4: 'sunshine-basket', 5: 'blush-pedestal-1', 8: 'blush-pedestal-2', 7: 'blush-pedestal-3', 6: 'rose-topiary-urn', 10: 'sansevieria-bromeliad', 14: 'phalaenopsis-garden' };
for (const [n, name] of Object.entries(map)) {
  const out = await sharp(`source-photos/${n}.webp`).resize({ width: 1000 }).webp({ quality: 82, alphaQuality: 90 }).toFile(`public/products/${name}.webp`);
  console.log(name, Math.round(out.size / 1024) + 'KB');
}
// Contact sheet on the site's charcoal, to eyeball cutout edges.
const names = Object.values(map).slice(0, 6);
await sharp({ create: { width: 1800, height: 750, channels: 3, background: '#171513' } })
  .composite(await Promise.all(names.map(async (nm, i) => ({ input: await sharp(`public/products/${nm}.webp`).resize({ height: 700 }).toBuffer(), left: 10 + i * 298, top: 25 }))))
  .jpeg({ quality: 85 }).toFile(process.argv[2] ?? 'edge-check.jpg');
