// Renderitza short.html a MP4 (1080x1920, 30 fps, H.264 + AAC) amb Chromium sense pantalla i ffmpeg.
//   node tools/render.mjs <short.html> <sortida.mp4> [--audio mix.wav] [--frames 0.5,3,10 --out-dir dir]
//        [--cover portada.jpg --cover-text "TEXT"]
// Amb --cover desa la portada i l'afegeix com a últims fotogrames (COVER_FRAMES): algunes xarxes només deixen
// triar com a portada un fotograma del mateix vídeo.
// Amb --frames només desa aquests fotogrames en PNG (per revisar ràpid). Falla si la pàgina llança errors.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
const [htmlPath, outPath] = args;
const FPS = 30;
const COVER_FRAMES = 8;

const browser = await chromium.launch({
  args: ['--disable-gpu-vsync', '--disable-frame-rate-limit'],
  ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
});
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
await page.goto(pathToFileURL(path.resolve(htmlPath)).href, { waitUntil: 'load' });
await page.evaluate(async () => {
  window.__hfControlled = true;
  if (document.fonts) { await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 4000))]); }
});
const duration = await page.evaluate(() => window.__SHORT_DURATION);
const ready = await page.evaluate(() => typeof window.renderAt === 'function');
if (!duration || !ready) {
  console.error('The page did not start (JavaScript error while loading). Errors:\n' + ([...new Set(errors)].join('\n') || '(cap)'));
  await browser.close();
  process.exit(1);
}

async function frameAt(t, type = 'image/jpeg') {
  return page.evaluate(([tt, ty]) => {
    try { window.renderAt(tt); } catch (e) { throw new Error(`renderAt(${tt}): ${e.stack || e}`); }
    return document.getElementById('c').toDataURL(ty, 0.93).split(',')[1];
  }, [t, type]);
}

// Portada: un moment de la primera escena, sense subtítols, amb el text en gran a la franja de dalt
// (dins del 3:4 central, que és el que ensenya la graella d'Instagram).
async function makeCover(text, file) {
  const b64 = await page.evaluate((raw) => {
    const list = window.__SCENES || [], first = list.find(s => s.cover) || list[0]; // l'escena marcada amb cover: true
    window.__noSubs = true;
    window.renderAt(first ? first.start + (first.end - first.start) * 0.6 : 1.5);
    window.__noSubs = false;
    const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920;
    const c = cv.getContext('2d');
    c.drawImage(document.getElementById('c'), 0, 0, 1080, 1920);
    const g = c.createLinearGradient(0, 0, 0, 900);
    g.addColorStop(0, 'rgba(6,10,24,0.92)'); g.addColorStop(0.72, 'rgba(6,10,24,0.86)'); g.addColorStop(1, 'rgba(6,10,24,0)');
    c.fillStyle = g; c.fillRect(0, 0, 1080, 900);
    const words = raw.toUpperCase().split(/\s+/).filter(Boolean);
    const font = (px) => `800 ${px}px Figtree, "Liberation Sans", Arial, sans-serif`;
    let best = null;
    for (let n = 1; n <= Math.min(4, words.length); n++) {
      // reparteix les paraules en n línies tan iguals com es pugui i mira quina mida hi cap
      const cuts = (from, left) => left === 1 ? [[words.slice(from).join(' ')]]
        : Array.from({ length: words.length - from - left + 1 }, (_, i) => from + i + 1)
          .flatMap(k => cuts(k, left - 1).map(rest => [words.slice(from, k).join(' '), ...rest]));
      for (const lines of cuts(0, n)) {
        c.font = font(100);
        const wide = Math.max(...lines.map(l => c.measureText(l).width));
        const px = Math.min(210, 92000 / wide, 470 / (n * 1.04));
        if (!best || px > best.px) best = { px, lines };
      }
    }
    if (best) {
      const { px, lines } = best, step = px * 1.04;
      c.font = font(px); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
      lines.forEach((l, i) => {
        const y = 510 + (i - (lines.length - 1) / 2) * step;
        c.lineWidth = px * 0.2; c.strokeStyle = '#0b1020'; c.strokeText(l, 540, y);
        c.fillStyle = i === lines.length - 1 ? '#ffd23f' : '#ffffff'; c.fillText(l, 540, y);
      });
    }
    return cv.toDataURL('image/jpeg', 0.92).split(',')[1];
  }, text);
  const buf = Buffer.from(b64, 'base64');
  fs.writeFileSync(file, buf);
  return buf;
}

const coverPath = opt('--cover');
const cover = coverPath ? await makeCover(opt('--cover-text') || '', coverPath) : null;
const frames = opt('--frames');
if (frames) {
  const dir = opt('--out-dir') || '.';
  fs.mkdirSync(dir, { recursive: true });
  let times;
  const auto = /^auto:([\d.]+):([\d.]+)$/.exec(frames);
  if (auto) {
    // Dos moments de cada escena, fora dels fosos (cal build_short.py --check, que publica __SCENES).
    const from = +auto[1], to = +auto[2], list = await page.evaluate(() => window.__SCENES || []);
    times = list.flatMap((sc, i) => {
      const a = Math.max(from, sc.start + sc.fade), b = Math.min(to, list[i + 1] ? list[i + 1].start : sc.end);
      return b - a > 0.25 ? [a + (b - a) * 0.4, a + (b - a) * 0.92] : [];
    });
  } else times = frames.split(',').map(Number);
  for (const t of times) {
    const b64 = await frameAt(t, 'image/png');
    fs.writeFileSync(path.join(dir, `f_${t.toFixed(2)}.png`), Buffer.from(b64, 'base64'));
  }
} else {
  const audio = opt('--audio');
  const ff = spawn('ffmpeg', [
    '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    ...(audio ? ['-i', audio] : []),
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', String(FPS),
    ...(audio ? ['-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-af', 'apad', '-shortest'] : []),
    '-movflags', '+faststart', outPath,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = Math.round(duration * FPS);
  for (let i = 0; i < total; i++) {
    const buf = Buffer.from(await frameAt(i / FPS), 'base64');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.log(`frame ${i}/${total}`);
  }
  if (cover) for (let i = 0; i < COVER_FRAMES; i++) ff.stdin.write(cover);
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg ha fallat'))));
}
await browser.close();
if (errors.length) { console.error('Errors a la pàgina:\n' + [...new Set(errors)].join('\n')); process.exit(1); }
console.log('ok', duration, 's');
