// Builds a depth map for a cutout so the hero can render it as 3D relief instead of a flat card.
// Run: node scripts/make-depth.mjs <name> [<name> ...]   (names of files in public/products, without .webp)
// shortcut: depth is estimated by inflating the silhouette plus a little brightness detail, not measured;
// swap in a real depth model or a scanned 3D model if a piece needs to turn more than about 35 degrees.
import sharp from 'sharp';

const W = 192, H = 240;
const raw = { raw: { width: W, height: H, channels: 1 } };
// sharp turns one-channel input into RGB when it blurs, so take one channel back out.
const blur = (buf, sigma) => sharp(buf, raw).blur(sigma).extractChannel(0).raw().toBuffer();
// 0 at the outline, 1 once `sigma` pixels inside it. A parabola, not a circle: a vertical rim smears the photo when the piece turns.
const inflate = (b) => { const h = Math.min(1, Math.max(0, (b / 255 - 0.5) * 2)); return h * (2 - h); };

for (const name of process.argv.slice(2)) {
  const src = sharp(`public/products/${name}.webp`).resize(W, H, { fit: 'fill' });
  const alpha = await src.clone().extractChannel('alpha').raw().toBuffer();
  const lum = await src.clone().removeAlpha().greyscale().blur(1.5).extractChannel(0).raw().toBuffer();
  const [big, mid, small, lumWide] = await Promise.all([blur(alpha, 34), blur(alpha, 12), blur(alpha, 4), blur(lum, 10)]);
  const out = Buffer.alloc(W * H);
  for (let i = 0; i < out.length; i++) {
    if (alpha[i] < 128) continue;
    const detail = Math.max(-1, Math.min(1, (lum[i] - lumWide[i]) / 60)); // bright petals forward, dark gaps back
    out[i] = Math.round(255 * Math.max(0, Math.min(1, 0.6 * inflate(big[i]) + 0.22 * inflate(mid[i]) + 0.1 * inflate(small[i]) + 0.06 * detail)));
  }
  const smooth = await sharp(out, raw).blur(1.2).extractChannel(0).png().toFile(`public/products/depth/${name}.png`);
  console.log(name, Math.round(smooth.size / 1024) + 'KB');
}
