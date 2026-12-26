// Sons reals per als quatre estudis (shorts, longform, politics i politics-longform).
//
// Els enregistraments NO són al repo: la llicència (Sonniss GDC) permet fer-los servir en vídeos però no
// redistribuir els arxius, i aquest repo és públic. L'usuari carrega un cop el seu paquet privat (.sfxpack,
// fet amb tools/build-sfx-pack.mjs) i es desa a l'IndexedDB del navegador, compartit per tots els estudis.
// Sense paquet, cada estudi continua amb el seu sintetitzador.
//
// Format .sfxpack: "SFXPACK1" | uint32 LE mida de la capçalera | capçalera JSON | PCM 16-bit mono 48 kHz
//   capçalera = { kinds: { whoosh: [{ name, offset, length }] } }   (offset i length en mostres)
(function (root) {
  const SR = 48000, MAGIC = 'SFXPACK1', DB = 'gemini-studio-sfx', STORE = 'pack';

  // Fons: duren exactament ev.duration (en bucle, amb fades) en lloc de sonar un sol cop.
  const LOOP = new Set(['ocean', 'rain', 'wind', 'fire', 'crowd', 'alarm', 'storm']);
  // swell: el moment més fort cau a start + duration/2.  rise: cau a start + duration.  La resta: l'atac cau a start.
  const SWELL = new Set(['whoosh', 'whoosh_heavy', 'transition', 'passby', 'magic']);
  const RISE = new Set(['riser']);
  // Tipus que el sintetitzador no coneix → el més semblant, només quan no hi ha paquet carregat.
  const SYNTH_ALIAS = {
    impact: 'boom', impact_metal: 'bell', drop: 'boom', whip: 'impact_ice', fireworks: 'boom', whoosh_heavy: 'whoosh',
    transition: 'whoosh', riser: 'whoosh', passby: 'whoosh', error: 'glitch', cash: 'chime', typing: 'tick', camera: 'tick',
    page: 'whoosh', cards: 'tick', door: 'boom', scissors: 'tick', magic: 'chime', electric: 'glitch', alarm: 'horn',
    rain: 'ocean', wind: 'ocean', storm: 'ocean',
  };

  let pack = null;          // { header, pcm: Int16Array }
  let cache = new Map();    // tipus → variants analitzades
  const boxes = [];

  function parsePack(buf) {
    const head = new Uint8Array(buf, 0, Math.min(12, buf.byteLength));
    if (head.length < 12 || String.fromCharCode(...head.subarray(0, 8)) !== MAGIC) throw new Error("no és un paquet de sons .sfxpack vàlid");
    const hl = new DataView(buf).getUint32(8, true);
    const header = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 12, hl)));
    const pcm = new Int16Array(buf, 12 + hl, (buf.byteLength - 12 - hl) >> 1);
    for (const vars of Object.values(header.kinds)) for (const v of vars)
      if (v.offset + v.length > pcm.length) throw new Error('el paquet de sons està incomplet');
    return { header, pcm };
  }
  function usePack(buf) { pack = parsePack(buf); cache = new Map(); }

  // attack = primer tram de 10 ms que arriba al 30% del pic (menys 8 ms); peak = tram de 50 ms més fort.
  // Volum: els cops només s'abaixen, perquè els 100 ms més forts quedin com a màxim a uns -13 dBFS RMS.
  function analyse(name, x, kind) {
    const hop = SR / 100, env = [];
    for (let i = 0; i < x.length; i += hop) {
      let q = 0; const e = Math.min(x.length, i + hop);
      for (let j = i; j < e; j++) q += x[j] * x[j];
      env.push(Math.sqrt(q / Math.max(1, e - i)));
    }
    let mx = 0, pk = 0, top = 0;
    for (let k = 0; k < env.length; k++) {
      const w = (env[k] + (env[k + 1] || 0) + (env[k + 2] || 0) + (env[k + 3] || 0) + (env[k + 4] || 0)) / 5;
      if (w > mx) { mx = w; pk = k + 2; }
      if (env[k] > top) top = env[k];
    }
    let at = 0; while (at < env.length && env[at] < 0.3 * top) at++;
    let loud = 0;
    for (let k = 0; k + 10 <= env.length; k++) { let q = 0; for (let j = k; j < k + 10; j++) q += env[j] * env[j]; loud = Math.max(loud, Math.sqrt(q / 10)); }
    if (!LOOP.has(kind) && loud > 0.22) { const g = 0.22 / loud; for (let i = 0; i < x.length; i++) x[i] *= g; }
    return { name, samples: x, attack: Math.max(0, at * hop - Math.floor(0.008 * SR)), peak: pk * hop };
  }

  function variants(kind) {
    if (!pack || !Object.hasOwn(pack.header.kinds, kind)) return [];
    if (!cache.has(kind)) cache.set(kind, pack.header.kinds[kind].map(v => {
      const x = new Float32Array(v.length);
      for (let i = 0; i < v.length; i++) x[i] = pack.pcm[v.offset + i] / 32768;
      return analyse(v.name, x, kind);
    }));
    return cache.get(kind);
  }

  function resample(x, sr) {
    if (sr === SR) return x;
    const out = new Float32Array(Math.max(1, Math.round(x.length * sr / SR))), k = SR / sr;
    for (let i = 0; i < out.length; i++) { const p = i * k, a = Math.floor(p), b = x[a] || 0; out[i] = b + ((x[a + 1] || 0) - b) * (p - a); }
    return out;
  }

  // Enregistrament per a un event → { s, off } (off = mostres respecte a ev.start; negatiu = comença abans), o null.
  // Variant: ev.variant, o un hash fix de tipus+start, sense repetir mai el mateix arxiu dos cops seguits.
  function sample(ev, lastPick) {
    const kind = ev.kind || 'whoosh', vars = variants(kind);
    if (!vars.length) return null;
    let i;
    if (ev.variant != null) i = Math.abs(Math.floor(+ev.variant) || 0) % vars.length;
    else {
      const key = kind + ':' + Math.round((+ev.start || 0) * 100);
      let h = 2166136261; for (let k = 0; k < key.length; k++) h = Math.imul(h ^ key.charCodeAt(k), 16777619);
      i = (h >>> 0) % vars.length;
      if (vars.length > 1 && lastPick[kind] === i) i = (i + 1) % vars.length;
    }
    lastPick[kind] = i;
    const v = vars[i], dur = Math.max(0.05, +ev.duration || 1.0);
    if (LOOP.has(kind)) {
      const src = v.samples, n = Math.floor(dur * SR), out = new Float32Array(n), f = Math.min(Math.floor(0.3 * SR), n >> 2);
      for (let k = 0; k < n; k++) { let e = 1; if (k < f) e = k / f; else if (k >= n - f) e = (n - 1 - k) / f; out[k] = src[k % src.length] * e; }
      return { s: out, off: 0 };
    }
    let from = 0, off = 0;
    if (SWELL.has(kind)) off = Math.floor(dur / 2 * SR) - v.peak;
    else if (RISE.has(kind)) off = Math.floor(dur * SR) - v.peak;
    else from = v.attack;
    // Els cops mantenen la cua natural; només es tallen (amb fade) passat max(duration*2, duration+0.6).
    const keep = Math.floor(Math.max(dur * 2, dur + 0.6) * SR) - Math.min(0, off);
    const out = v.samples.slice(from, from + keep), f = Math.min(Math.floor(0.15 * SR), out.length >> 2);
    if (from + keep < v.samples.length) for (let k = 0; k < f; k++) out[out.length - 1 - k] *= k / f;
    return { s: out, off };
  }

  // Barreja tots els events en una pista. synth(kind, dur, sr) = sintetitzador de l'estudi, per al que falti.
  function renderEvents(events, totalSamples, sr, synth, gainFor) {
    const buf = new Float32Array(totalSamples), lastPick = {}, missing = new Set();
    for (const ev of [...events].sort((a, b) => (+a.start || 0) - (+b.start || 0))) {
      const kind = ev.kind || 'whoosh', smp = sample(ev, lastPick);
      if (!smp && pack) missing.add(kind);
      const s = smp ? resample(smp.s, sr) : synth(SYNTH_ALIAS[kind] || kind, +ev.duration || 1.0, sr);
      let g = ev.gain != null ? (+ev.gain || 0) : 0.7;
      if (gainFor) g *= gainFor(ev, s, g); // correcció de volum opcional (tools/mix_audio.mjs)
      const idx = Math.floor((+ev.start || 0) * sr) + (smp ? Math.round(smp.off * sr / SR) : 0);
      const end = Math.min(totalSamples, idx + s.length);
      for (let i = Math.max(0, idx); i < end; i++) buf[i] += s[i - idx] * g;
    }
    warn(missing.size ? 'Aquests tipus no són al paquet: ' + [...missing].join(', ') : '');
    return buf;
  }

  // ---------- emmagatzematge ----------
  function db(mode, fn) {
    return new Promise((res, rej) => {
      const rq = indexedDB.open(DB, 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore(STORE);
      rq.onerror = () => rej(rq.error);
      rq.onsuccess = () => {
        const tx = rq.result.transaction(STORE, mode), r = fn(tx.objectStore(STORE));
        tx.oncomplete = () => { rq.result.close(); res(r.result); };
        tx.onerror = tx.onabort = () => { rq.result.close(); rej(tx.error); };
      };
    });
  }
  async function loadFile(file) {
    const buf = await file.arrayBuffer();
    usePack(buf);
    refresh();
    try { await db('readwrite', s => s.put(buf, 'current')); }
    catch (e) { warn("Els sons funcionen ara, però el navegador no els ha pogut desar: " + ((e && e.message) || e)); return; }
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    warn('');
  }

  // ---------- interfície ----------
  let actx = null, playing = null;
  function play(kind, n) {
    const v = variants(kind)[n]; if (!v) return;
    stop();
    actx = actx || new (root.AudioContext || root.webkitAudioContext)();
    actx.resume();
    const x = v.samples.subarray(0, 5 * SR), b = actx.createBuffer(1, x.length, SR);
    b.copyToChannel(x, 0);
    playing = actx.createBufferSource(); playing.buffer = b; playing.connect(actx.destination); playing.start();
  }
  function stop() { if (playing) { try { playing.stop(); } catch {} playing = null; } }

  function warn(msg) { for (const b of boxes) { b.warn.textContent = msg; b.warn.style.display = msg ? 'block' : 'none'; } }
  function refresh() {
    for (const b of boxes) {
      const kinds = pack ? Object.keys(pack.header.kinds).sort() : [];
      const n = kinds.reduce((a, k) => a + pack.header.kinds[k].length, 0);
      b.status.textContent = pack ? `Sons reals carregats: ${n} sons, ${kinds.length} tipus` : 'Sons reals no carregats: s\'està fent servir el sintetitzador';
      b.status.style.color = pack ? '#7ee787' : '#f0b72f';
      b.pick.textContent = pack ? 'Canviar paquet' : 'Carregar paquet de sons (.sfxpack)';
      b.listen.style.display = pack ? 'flex' : 'none';
      b.kind.replaceChildren(...kinds.map(k => new Option(k, k)));
      b.fillVariants();
    }
  }
  function mount(host) {
    if (!host) return;
    const mk = (tag, css, txt) => { const e = document.createElement(tag); e.style.cssText = css; if (txt) e.textContent = txt; return e; };
    const status = mk('span', 'font-size:12.5px;font-weight:600');
    const input = mk('input', 'display:none'); input.type = 'file'; input.accept = '.sfxpack';
    const pick = mk('button', ''); pick.className = 'btn'; pick.type = 'button';
    const listen = mk('div', 'display:none;gap:6px;align-items:center;margin-left:auto');
    const kind = mk('select', 'width:auto'), variant = mk('select', 'width:auto');
    kind.setAttribute('aria-label', 'Tipus de so'); variant.setAttribute('aria-label', 'Variant');
    const go = mk('button', '', 'Escoltar'); go.className = 'btn'; go.type = 'button';
    const w = mk('div', 'display:none;font-size:12px;color:#f0b72f;width:100%');
    const row = mk('div', 'display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px');
    listen.append(kind, variant, go); row.append(status, pick, input, listen, w); host.append(row);
    const fillVariants = () => variant.replaceChildren(...((pack && pack.header.kinds[kind.value]) || []).map((v, i) => new Option(String(i), String(i))));
    kind.onchange = fillVariants;
    pick.onclick = () => input.click();
    input.onchange = async () => {
      const f = input.files[0]; input.value = '';
      if (f) try { await loadFile(f); } catch (e) { warn(`No s'ha pogut carregar ${f.name}: ${e.message}`); }
    };
    go.onclick = () => play(kind.value, +variant.value);
    boxes.push({ status, pick, listen, kind, warn: w, fillVariants });
    refresh();
  }

  const ready = root.indexedDB
    ? db('readonly', s => s.get('current')).then(buf => { if (buf && !pack) { usePack(buf); refresh(); } })
        .catch(e => warn("No s'ha pogut llegir el paquet de sons desat: " + ((e && e.message) || e)))
    : Promise.resolve();

  root.SfxLib = { ready, mount, loadFile, usePack, renderEvents };
})(globalThis);
