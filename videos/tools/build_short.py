#!/usr/bin/env python3
"""Munta short.html a partir del codi fix de la skill + el codi propi del vídeo.

Ús: python3 tools/build_short.py <carpeta del short>

La carpeta ha de tenir:
  meta.json   {"title": "...", "duration": 28.7, "outro": 25.1, "poll": {"question", "a", "b", "pct"}}
  scenes.js   WORDS_DATA, props, escenes, SCENES, flashes (FLASHES) i res més
La resta surt de skill/: helpers, ninot, subtítols i bucle (short-studio.md), la parella i el seu món (kit.js) i la
targeta final de FormFriends (brand.js), que s'afegeix sola a partir del segon `outro`. Així el model només ha
d'escriure el que és únic de cada vídeo i la marca surt sempre igual.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKILL = ROOT / "skill" / "short-studio.md"
KIT = ROOT / "skill" / "kit.js"
BRAND = ROOT / "skill" / "brand.js"

RENDER_TAIL = r"""
const listaGolpes = prepararSubtitulos(WORDS_DATA, DURATION);

function renderAt(t){
  t = clamp(t, 0, DURATION);
  const cw = canvas.width || 1080, ch = canvas.height || 1920;
  ctx.setTransform(cw / 1080, 0, 0, ch / 1920, 0, 0);
  ctx.clearRect(0, 0, 1080, 1920);
  const drawFade = (fn, alpha) => {
    if (alpha <= 0.001) return;
    if (alpha >= 0.999) { fn(t); return; }
    const mainCtx = ctx; ctx = bufCtx;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, 1080, 1920);
    try { fn(t); } finally { ctx = mainCtx; }
    ctx.save(); ctx.globalAlpha = alpha; ctx.drawImage(bufCanvas, 0, 0); ctx.restore();
  };
  for (const sc of SCENES) {
    if (t < sc.start || t > sc.end) continue;
    ctx.save();
    drawFade(sc.fn, sc.fade > 0 ? smooth(rango(t, sc.start, sc.start + sc.fade)) : 1);
    ctx.restore();
  }
  ctx.setTransform(cw / 1080, 0, 0, ch / 1920, 0, 0);
  const vig = ctx.createRadialGradient(540, 960, 460, 540, 960, 1180);
  vig.addColorStop(0, 'rgba(4,8,18,0)');
  vig.addColorStop(1, 'rgba(4,8,18,0.48)');
  ctx.fillStyle = vig; ctx.fillRect(0, 0, 1080, 1920);
  let flashA = 0;
  for (const f of FLASHES) flashA += pulseFlash(t, f[0], f[1], f[2]);
  flashA = Math.min(0.45, flashA);
  if (flashA > 0.005) {
    ctx.save(); ctx.globalAlpha = flashA; ctx.fillStyle = '#fff6e4'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
  }
  ctx.setTransform(cw / 1080, 0, 0, ch / 1920, 0, 0);
  if (!window.__noSubs) dibujarSubtitulos(ctx, t, listaGolpes);
}
window.renderAt = renderAt;
window.addEventListener('hf-seek', e => { window.__hfControlled = true; renderAt(e.detail.time); });
renderAt(0);
let t0 = null;
function tick(now){
  const ts = (typeof now === 'number' && !Number.isNaN(now)) ? now : performance.now();
  if (t0 === null) t0 = ts;
  const elapsed = (ts - t0) / 1000;
  const t = elapsed <= DURATION ? elapsed : (elapsed <= DURATION + 0.05 ? DURATION : elapsed % DURATION);
  if (!window.__hfControlled) renderAt(t);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
})();
</script>
</body>
</html>
"""

# Helpers que la plantilla de la skill fa servir però no defineix fora dels exemples.
EXTRA_HELPERS = r"""
function shakeAt(t, tHit, dur, amp){
  if (t < tHit || t > tHit + dur) return {x:0, y:0};
  const u = Math.min(1, (t - tHit) / dur), dec = Math.pow(1 - u, 1.8) * amp;
  return { x: Math.sin(u * 48) * dec, y: Math.cos(u * 61) * dec * 0.85 };
}
function pulseFlash(t, tHit, dur, maxA){
  if (t < tHit || t > tHit + dur) return 0;
  const u = (t - tHit) / dur;
  return u < 0.25 ? (u / 0.25) * maxA : (1 - (u - 0.25) / 0.75) * maxA;
}
function applyCam(c, scale, px, py, sh){
  c.translate(540 + (sh ? sh.x : 0), 960 + (sh ? sh.y : 0));
  c.scale(scale, scale);
  c.translate(-px, -py);
}
// Persona dreta amb els peus exactament a groundY.
function standAt(x, groundY, s, opts = {}){
  const kb = opts.kneeBend || 0, leg = opts.legLen || 104;
  drawCuteCharacter(x, groundY - (34 + leg * (1 - kb * 0.35)) * s, s, opts);
}
// Capes: [[groundY, fn], ...] es pinta de lluny (y petita) a prop (y gran).
function drawByDepth(items){
  items.filter(Boolean).sort((a, b) => a[0] - b[0]).forEach(it => it[1]());
}
// Braç en coordenades locals del ninot. side: 'back' (cap on mira) o 'front'. bend = colze.
function armTo(side, wx, wy, bend = 22){
  const sx = side === 'back' ? 50 : -52, sy = -84;
  let dx = wx - sx, dy = wy - sy;
  const d = Math.max(1, Math.hypot(dx, dy)), k = Math.min(1, 215 / d);
  dx *= k; dy *= k;
  return { sx, sy, ex: sx + dx * 0.5 - (dy / d) * bend, ey: sy + dy * 0.5 + (dx / d) * bend, wx: sx + dx, wy: sy + dy };
}
// El mateix, però apuntant a un punt (X, Y) de l'escena per a algú dibuixat amb standAt(x, groundY, s, {facing}).
function reachTo(x, groundY, s, facing, side, X, Y, bend = 22){
  return armTo(side, (X - x) / (s * facing), (Y - (groundY - 138 * s)) / s, bend);
}
function fillSky(stops){
  const g = ctx.createLinearGradient(0, -340, 0, 2260);
  stops.forEach(s => g.addColorStop(s[0], s[1]));
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1880, 2720);
}
"""


# Només en validar: SCENES ha de cobrir de 0 fins a UNTIL sense forats (un forat seria pantalla negra).
CHECK = r"""
(() => {
  const until = %s, list = SCENES.slice().sort((a, b) => a.start - b.start);
  let covered = 0;
  for (const sc of list) {
    if (typeof sc.fn !== 'function') throw new Error('SCENES has an entry without a function: ' + JSON.stringify(sc));
    const opaqueFrom = sc.start + (sc.fade || 0);
    if (Math.min(opaqueFrom, until) > covered + 0.02 && sc.start > 0) throw new Error('SCENES gap: nothing opaque on screen between ' + covered.toFixed(2) + ' and ' + opaqueFrom.toFixed(2) + ' s');
    covered = Math.max(covered, sc.end);
  }
  window.__SCENES = list.map(sc => ({ start: sc.start, end: sc.end, fade: sc.fade || 0, cover: !!sc.cover }));
  if (covered < until - 0.02) throw new Error('SCENES ends at ' + covered.toFixed(2) + ' s but must reach ' + until + ' s');
})();
"""


def code_blocks(md):
    return re.findall(r"```(\w+)\n(.*?)```", md, re.S)


def main():
    folder = Path(sys.argv[1])
    check = float(sys.argv[sys.argv.index("--check") + 1]) if "--check" in sys.argv else None
    meta = json.loads((folder / "meta.json").read_text())
    scenes = (folder / "scenes.js").read_text()
    ts = folder / "timestamps.json"
    if ts.exists():
        # timestamps.json = sortida de Whisper (o estimada): [{"w","s","e","highlight"?}]
        words = json.loads(ts.read_text())
        scenes = scenes.replace("WORDS_JSON_PLACEHOLDER", json.dumps(words, ensure_ascii=False))
    blocks = code_blocks(SKILL.read_text().replace("\r", ""))
    helpers = blocks[0][1]
    flags = blocks[1][1]
    rig = blocks[2][1]
    skeleton = next(b for lang, b in blocks if lang == "html")

    head, _ = skeleton.split("// Initialize: const listaGolpes", 1)
    # La plantilla declara `function rango`, i els helpers `const rango`: en deixem un.
    head = re.sub(r"function rango\(t, a, b\) \{[^\n]*\}\n", "", head)
    dur = meta["duration"]
    head = head.replace('data-duration="50"', f'data-duration="{dur}"')
    head = head.replace("const DURATION = 50;", f"const DURATION = {dur};")
    head = head.replace("<title>Short Title</title>", f"<title>{meta['title']}</title>")

    uses_flags = "drawWavingClothBase" in scenes or "drawFlag" in scenes
    # Quan es valida només la part 1, la targeta final encara no hi ha de ser.
    outro = meta.get("outro") if meta.get("poll") and not (check and check < meta["outro"]) else None
    brand = "" if outro is None else (
        f"const OUTRO = {outro}, POLL = {json.dumps(meta['poll'], ensure_ascii=False)};\n{BRAND.read_text()}"
        f"SCENES.push({{ start: {round(outro - 0.2, 2)}, end: DURATION, fade: 0.2, fn: ffOutro }});\n")
    parts = [head, helpers, EXTRA_HELPERS, flags if uses_flags else "", rig, KIT.read_text(), scenes, brand,
             CHECK % check if check else "", RENDER_TAIL]
    out = "\n".join(p.rstrip() + "\n" for p in parts if p)
    (folder / "short.html").write_text(out)
    print(f"{folder / 'short.html'}: {len(out)} bytes")


if __name__ == "__main__":
    main()
