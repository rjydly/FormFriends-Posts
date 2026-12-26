// Barreja la veu i els SFX d'un short exactament com Short Studio (sfx-lib.js + ducking de veu).
//   node tools/mix_audio.mjs --sfx sfx.json --out mix.wav [--voice veu.wav] [--pack sons.sfxpack | --sounds sounds/] [--duration 52.7]
// --pack: el mateix .sfxpack que carregues a Short Studio (fet amb tools/build-sfx-pack.mjs de geministudio).
// --sounds: carpeta amb <tipus>/*.wav (qualsevol format: es converteix amb ffmpeg a mono 48 kHz).
// Sense --sounds, o per als tipus que hi falten, fa servir el sintetitzador de l'estudi.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const SR = 48000;

for (const f of ['lib/sfx-synth.js', 'lib/sfx-lib.js']) vm.runInThisContext(fs.readFileSync(path.join(here, f), 'utf8'), { filename: f });
const { SfxLib, synthSfx } = globalThis;

function decodeMono48k(file) {
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], { maxBuffer: 1 << 30 });
  return new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4);
}

// Fa un .sfxpack en memòria (el mateix format que tools/build-sfx-pack.mjs de geministudio).
function packFromDir(dir) {
  const kinds = {}, chunks = [];
  let offset = 0;
  for (const kind of fs.readdirSync(dir).sort()) {
    const kd = path.join(dir, kind);
    if (!fs.statSync(kd).isDirectory()) continue;
    const files = fs.readdirSync(kd).filter(f => /\.(wav|mp3|flac|ogg)$/i.test(f)).sort();
    if (!files.length) continue;
    kinds[kind] = files.map(f => {
      const x = decodeMono48k(path.join(kd, f)), pcm = new Int16Array(x.length);
      for (let i = 0; i < x.length; i++) pcm[i] = Math.max(-32768, Math.min(32767, Math.round(x[i] * 32767)));
      const v = { name: f, offset, length: pcm.length };
      chunks.push(Buffer.from(pcm.buffer)); offset += pcm.length;
      return v;
    });
  }
  let header = Buffer.from(JSON.stringify({ kinds }));
  if (header.length % 2) header = Buffer.concat([header, Buffer.from(' ')]);
  const pre = Buffer.alloc(12); pre.write('SFXPACK1', 0, 'latin1'); pre.writeUInt32LE(header.length, 8);
  const buf = Buffer.concat([pre, header, ...chunks]);
  return { ab: buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length), kinds: Object.keys(kinds) };
}

function boxSmooth(arr, w) {
  const out = new Float32Array(arr.length), half = w >> 1;
  let sum = 0;
  for (let i = 0; i < Math.min(half, arr.length); i++) sum += arr[i];
  for (let i = 0; i < arr.length; i++) {
    if (i + half < arr.length) sum += arr[i + half];
    if (i - half - 1 >= 0) sum -= arr[i - half - 1];
    out[i] = sum / (Math.min(arr.length - 1, i + half) - Math.max(0, i - half) + 1);
  }
  return out;
}

const cfg = JSON.parse(fs.readFileSync(opt('--sfx'), 'utf8'));
const duration = +(opt('--duration') || cfg.duration);
const total = Math.max(1, Math.round(duration * SR));
const soundsDir = opt('--sounds'), packFile = opt('--pack');
const events = Array.isArray(cfg.events) ? cfg.events : [];
if (packFile && fs.existsSync(packFile)) {
  const b = fs.readFileSync(packFile);
  SfxLib.usePack(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
  const kinds = Object.keys(JSON.parse(b.toString('utf8', 12, 12 + b.readUInt32LE(8))).kinds);
  const missing = [...new Set(events.map(e => e.kind).filter(k => !kinds.includes(k)))];
  console.log(`paquet de sons: ${kinds.length} tipus` + (missing.length ? ` · sintetitzats: ${missing.join(', ')}` : ''));
} else if (soundsDir && fs.existsSync(soundsDir)) {
  const { ab, kinds } = packFromDir(soundsDir);
  if (kinds.length) SfxLib.usePack(ab);
  const missing = [...new Set(events.map(e => e.kind).filter(k => !kinds.includes(k)))];
  console.log(`sons reals: ${kinds.length} tipus` + (missing.length ? ` · sintetitzats: ${missing.join(', ')}` : ''));
} else {
  console.log('sense carpeta de sons: tots els SFX són sintetitzats');
}

const vGain = cfg.voice_gain ?? 1.0, sGain = cfg.sfx_gain ?? 0.9;
const voiceFile = opt('--voice');
const voice = new Float32Array(total);
if (voiceFile) {
  const v = decodeMono48k(voiceFile);
  for (let i = 0; i < Math.min(total, v.length); i++) voice[i] = v[i] * vGain;
}

// Volum: cap efecte pot passar d'un sostre relatiu a la veu (mediana dels trams de 100 ms on es parla).
// Només s'abaixa, mai s'apuja. Mesurat: sense això els cops sonaven ~6 dB per sobre de la veu.
const W = Math.round(SR / 10);
function frames(x) {
  const out = [];
  for (let i = 0; i + W <= x.length; i += W) { let q = 0; for (let j = i; j < i + W; j++) q += x[j] * x[j]; out.push(10 * Math.log10(q / W + 1e-12)); }
  return out;
}
const spoken = frames(voice).filter(d => d > -40).sort((a, b) => a - b);
const voiceDb = spoken.length ? spoken[spoken.length >> 1] : -21;
const BEDS = new Set(['ocean', 'rain', 'wind', 'fire', 'crowd', 'alarm', 'storm']);
const STRONG = new Set(['boom', 'impact', 'impact_metal', 'drop', 'whoosh_heavy', 'thunder', 'fireworks', 'roar']);
const ceiling = k => voiceDb + (BEDS.has(k) ? -11 : STRONG.has(k) ? 1 : -3);
let lowered = 0;
const sfx = SfxLib.renderEvents(events, total, SR, synthSfx, (ev, x, g) => {
  const loud = x.length >= W ? frames(x).reduce((a, b) => Math.max(a, b), -120) : 10 * Math.log10(x.reduce((a, b) => a + b * b, 0) / W + 1e-12);
  const over = loud + 20 * Math.log10(Math.max(1e-6, g)) - ceiling(ev.kind);
  if (over <= 0) return 1;
  lowered++;
  return Math.pow(10, -over / 20);
});
console.log(`veu a ${voiceDb.toFixed(1)} dB · ${lowered} de ${events.length} efectes abaixats perquè no la tapin`);
const mix = new Int16Array(total);
const sq = new Float32Array(total);
for (let i = 0; i < total; i++) sq[i] = voice[i] * voice[i];
const rms = boxSmooth(sq, Math.floor(0.25 * SR));
for (let i = 0; i < total; i++) {
  const duck = voiceFile ? 1.0 - 0.55 * Math.min(1.0, Math.sqrt(Math.max(0, rms[i])) / 0.06) : 1;
  const val = Math.max(-0.98, Math.min(0.98, voice[i] + sfx[i] * sGain * duck));
  mix[i] = Math.round(val * 32767);
}
const out = opt('--out');
const hdr = Buffer.alloc(44);
hdr.write('RIFF', 0); hdr.writeUInt32LE(36 + mix.length * 2, 4); hdr.write('WAVE', 8); hdr.write('fmt ', 12);
hdr.writeUInt32LE(16, 16); hdr.writeUInt16LE(1, 20); hdr.writeUInt16LE(1, 22); hdr.writeUInt32LE(SR, 24);
hdr.writeUInt32LE(SR * 2, 28); hdr.writeUInt16LE(2, 32); hdr.writeUInt16LE(16, 34); hdr.write('data', 36); hdr.writeUInt32LE(mix.length * 2, 40);
fs.writeFileSync(out, Buffer.concat([hdr, Buffer.from(mix.buffer)]));
console.log(`${out}: ${duration}s`);
