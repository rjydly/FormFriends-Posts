// Sintetitzador de reserva de shorts_studio/index.html (geministudio), per quan falta un so real.
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
function boxSmooth(arr, w) {
  const out = new Float32Array(arr.length);
  const half = w >> 1;
  let sum = 0;
  for (let i = 0; i < Math.min(half, arr.length); i++) sum += arr[i];
  for (let i = 0; i < arr.length; i++) {
    if (i + half < arr.length) sum += arr[i + half];
    if (i - half - 1 >= 0) sum -= arr[i - half - 1];
    const cnt = Math.min(arr.length - 1, i + half) - Math.max(0, i - half) + 1;
    out[i] = sum / cnt;
  }
  return out;
}

function synthSfx(kind, dur, sr = 48000) {
  const n = Math.max(1, Math.floor(sr * dur));
  const out = new Float32Array(n);
  if (kind === 'horn') {
    const a = Math.min(Math.floor(n/3), Math.floor(0.12*sr)), r = Math.min(Math.floor(n/2), Math.floor(0.35*sr));
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const sig = 0.5*Math.sin(2*Math.PI*58*t) + 0.35*Math.sin(2*Math.PI*87*t) + 0.25*Math.sin(2*Math.PI*116*t) + 0.1*Math.sin(2*Math.PI*174*t);
      let env = 1;
      if (i < a) env = i / a;
      else if (i >= n - r) env = (n - 1 - i) / r;
      out[i] = Math.tanh(sig * 1.4) * env * 0.55;
    }
    return out;
  }
  if (kind === 'whoosh') {
    const r = rng(42), raw = new Float32Array(n);
    for (let i = 0; i < n; i++) raw[i] = (r()*2 - 1) * 1.4;
    const sm = boxSmooth(raw, 20);
    for (let i = 0; i < n; i++) {
      const env = Math.pow(Math.sin(Math.PI * (i / n)), 1.6);
      out[i] = Math.tanh(sm[i] * env * 1.4) * 0.70;
    }
    return out;
  }
  if (kind === 'steam') {
    const r = rng(7), raw = new Float32Array(n);
    for (let i = 0; i < n; i++) raw[i] = (r()*2 - 1) * 1.4;
    const sm = boxSmooth(raw, 5);
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const env = Math.exp(-3.0 * t / Math.max(dur, 0.1)) * Math.min(1, t / 0.04);
      out[i] = Math.tanh((raw[i] - sm[i]) * 0.6) * env * 0.55;
    }
    return out;
  }
  if (kind === 'bell') {
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const sig = 0.5*Math.sin(2*Math.PI*880*t)*Math.exp(-2.8*t) + 0.35*Math.sin(2*Math.PI*1318*t)*Math.exp(-3.4*t) +
                  0.25*Math.sin(2*Math.PI*1760*t)*Math.exp(-4.2*t) + 0.2*Math.sin(2*Math.PI*2480*t)*Math.exp(-5.5*t);
      out[i] = Math.tanh(sig * 0.85) * 0.75;
    }
    return out;
  }
  if (kind === 'impact_ice') {
    const r = rng(99), raw = new Float32Array(n);
    for (let i = 0; i < n; i++) raw[i] = (r()*2 - 1) * 1.4;
    const scrape = boxSmooth(raw, 9);
    let phase = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      phase += (95 * Math.exp(-5.5 * t) + 32) / sr;
      const boom = Math.sin(2 * Math.PI * phase) * Math.exp(-3.2 * t);
      const crack = raw[i] * Math.exp(-14.0 * t);
      out[i] = Math.tanh((boom * 0.9 + crack * 0.7 + scrape[i] * Math.exp(-2.5 * t) * 0.45) * 1.2) * 0.78;
    }
    return out;
  }
  if (kind === 'boom') {
    let phase = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      phase += (110 * Math.exp(-7.0 * t) + 34) / sr;
      out[i] = Math.tanh(Math.sin(2 * Math.PI * phase) * Math.exp(-2.8 * t) * 1.3) * 0.80;
    }
    return out;
  }
  if (kind === 'pop') {
    let phase = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      phase += (260 + 520 * (t / Math.max(dur, 0.01))) / sr;
      out[i] = Math.sin(2 * Math.PI * phase) * Math.exp(-22.0 * t) * 0.65;
    }
    return out;
  }
  if (kind === 'tick') {
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      out[i] = Math.sin(2 * Math.PI * 1650 * t) * Math.exp(-45.0 * t) * 0.55;
    }
    return out;
  }
  if (kind === 'chime') {
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      out[i] = Math.tanh((0.5*Math.sin(2*Math.PI*1046.5*t) + 0.35*Math.sin(2*Math.PI*1318.5*t) + 0.25*Math.sin(2*Math.PI*1568*t)) * Math.exp(-3.2*t)) * 0.60;
    }
    return out;
  }
  if (kind === 'thunder') {
    const r = rng(77), raw = new Float32Array(n);
    for (let i = 0; i < n; i++) raw[i] = (r()*2 - 1) * 1.4;
    const rum = boxSmooth(raw, 75);
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      out[i] = Math.tanh(rum[i] * Math.exp(-1.4 * t) * 2.2 + raw[i] * Math.exp(-10.0 * t) * 0.5) * 0.75;
    }
    return out;
  }
  if (kind === 'glitch') {
    const r = rng(13);
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const sq = Math.sin(2 * Math.PI * (220 + 600 * (Math.floor(t * 28) % 3)) * t) >= 0 ? 1 : -1;
      out[i] = Math.tanh((sq * 0.4 + (r()*2 - 1)*0.35) * Math.sin(Math.PI * t / dur)) * 0.60;
    }
    return out;
  }
  if (kind === 'ocean') {
    const r = rng(12), raw = new Float32Array(n);
    for (let i = 0; i < n; i++) raw[i] = (r()*2 - 1) * 1.4;
    const sm = boxSmooth(raw, 48);
    const a = Math.min(Math.floor(n/4), Math.floor(0.3*sr)), rel = Math.min(Math.floor(n/4), Math.floor(0.4*sr));
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const swell = 0.55 + 0.45 * Math.sin(2 * Math.PI * 0.35 * t);
      let env = 1;
      if (i < a) env = i / a;
      else if (i >= n - rel) env = (n - 1 - i) / rel;
      out[i] = Math.tanh(sm[i] * swell * 1.4) * env * 0.30;
    }
    return out;
  }
  if (kind === 'bubbles') {
    const r = rng(21);
    for (let b = 0; b < 18; b++) {
      const st = Math.floor(r() * Math.max(0.05, dur - 0.15) * sr);
      const bd = Math.min(Math.floor(0.08 * sr), n - st);
      if (bd <= 2) continue;
      const f0 = 320 + r() * 430;
      for (let j = 0; j < bd; j++) {
        const bt = j / sr;
        out[st + j] += Math.sin(2 * Math.PI * (f0 * bt + 1800 * bt * bt)) * Math.sin(Math.PI * bt / (bd / sr)) * 0.25;
      }
    }
    for (let i = 0; i < n; i++) out[i] = Math.tanh(out[i]) * 0.75;
    return out;
  }
  return out;
}

globalThis.synthSfx = synthSfx;
