// ===== KIT: shared shortcuts, worlds and props =====
const ink = (w = 6) => { ctx.strokeStyle = '#141216'; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; };
const box = (x, y, w, h, r, fill, lw = 6) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); if (lw) { ink(lw); ctx.stroke(); } };
const disc = (x, y, r, fill, lw = 6) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, Math.max(1, r), 0, Math.PI * 2); ctx.fill(); if (lw) { ink(lw); ctx.stroke(); } };
const oval = (x, y, rx, ry, fill, lw = 6, rot = 0) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.ellipse(x, y, Math.max(1, rx), Math.max(1, ry), rot, 0, Math.PI * 2); ctx.fill(); if (lw) { ink(lw); ctx.stroke(); } };
const poly = (pts, fill, lw = 6) => { ctx.fillStyle = fill; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); if (lw) { ink(lw); ctx.stroke(); } };
const word = (txt, x, y, size, col) => { ctx.fillStyle = col; ctx.font = `800 ${size}px 'Figtree', sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x, y); };
const at = (x, y, s, fn, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fn(); ctx.restore(); };
const pop = (t, t0, d = 0.35) => easeOutBack(rango(t, t0, t0 + d));
const badge = (t, t0, txt, col, size = 70, rot = -0.02) => { const u = pop(t, t0); if (u > 0.01) drawBadgeBox(540, 540, [{ text: txt, font: `800 ${size}px 'Figtree', sans-serif`, size, color: col }], { scale: u, shadow: true, rot }); };
const stamp = (t, t0, txt, col, rot = -0.05) => { const u = pop(t, t0, 0.3); if (u > 0.01) drawStamp(540, 545, txt, col, lerp(2.1, 1, u), rot, Math.min(1, u * 2)); };
const R = rng(770177);
const STREAKS = Array.from({ length: 24 }, () => ({ x: R() * 1700, y: 700 + R() * 900, len: 150 + R() * 260, w: 3 + R() * 5, a: 0.3 + R() * 0.4 }));
const PUFFS = Array.from({ length: 26 }, () => ({ dx: R() - 0.5, dy: R() - 0.5, r: 34 + R() * 52, sp: 0.6 + R() * 0.9, ph: R() * 6.28 }));
const CLOUDS = Array.from({ length: 6 }, (_, i) => ({ x: i * 380 + R() * 120, y: 560 + R() * 330, s: 0.7 + R() * 0.7 }));
const TUFTS = Array.from({ length: 34 }, () => ({ x: R() * 1900 - 400, v: R(), s: 0.7 + R() * 0.7 }));
const TREES = Array.from({ length: 18 }, (_, i) => ({ x: i * 112 - 440 + R() * 50, s: 0.6 + R() * 0.8, v: R() }));
const STARS = Array.from({ length: 60 }, () => ({ x: R() * 1500 - 200, y: R() * 1000, r: 1.5 + R() * 3, ph: R() * 6.28 }));
const FANS = Array.from({ length: 51 }, (_, i) => ({ col: i % 17, row: Math.floor(i / 17), ph: R() * 6.28, jx: (R() - 0.5) * 24,
  coat: ['#8a3f3a', '#33506e', '#6b7a45', '#a8763e', '#5b4470', '#3f7a78'][Math.floor(R() * 6)], skin: ['#f8d4ad', '#e6b48a', '#b97f56', '#8a5a3c'][Math.floor(R() * 4)], hair: ['#2b1a14', '#6b4226', '#c98a3a', '#8b8b93'][Math.floor(R() * 4)], hat: Math.floor(R() * 4) }));
const CONFETTI = Array.from({ length: 60 }, () => ({ x: R() * 1080, y: R(), sp: 0.5 + R() * 0.5, ph: R() * 6.28, w: 13 + R() * 11, col: ['#ffc94a', '#d7283a', '#2a8fb0', '#f3ead8', '#7bc36a'][Math.floor(R() * 5)] }));
const DROPS = Array.from({ length: 30 }, () => ({ a: R() * 3.14, sp: 0.5 + R(), r: 7 + R() * 14 }));

const hop = (t, sp = 8, a = 20, ph = 0) => Math.abs(Math.sin(t * sp + ph)) * a;
const cam = (t, a, b, z0, z1, py = 1240, sh = null, px = 540) => applyCam(ctx, lerp(z0, z1, smooth(rango(t, a, b))), px, py, sh);
const dome = (x, y, r, fill, lw = 6) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0); ctx.closePath(); ctx.fill(); if (lw) { ink(lw); ctx.stroke(); } };
const line = (pts, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); };
const tube = (pts, w, col) => { line(pts, w + 10, '#141216'); line(pts, w, col); };

function drawStreaks(t, a, dir = 1) {
  if (a <= 0.01) return; ctx.save(); ctx.strokeStyle = '#fff5dc'; ctx.lineCap = 'round';
  for (const s of STREAKS) { const x = posMod(s.x - t * 2300 * dir, 1900) - 420; ctx.globalAlpha = s.a * a; ctx.lineWidth = s.w; ctx.beginPath(); ctx.moveTo(x, s.y); ctx.lineTo(x + s.len, s.y); ctx.stroke(); }
  ctx.restore();
}
function drawDust(x, y, u, s, col = '224,200,160') {
  if (u <= 0 || u >= 1) return;
  for (const p of PUFFS) { ctx.fillStyle = `rgba(${col},${0.65 * (1 - u)})`; ctx.beginPath(); ctx.arc(x + p.dx * 330 * s * (0.3 + u * p.sp), y + p.dy * 80 * s - u * 70 * s, p.r * s * (0.5 + u), 0, 7); ctx.fill(); }
}
function drawSplash(x, y, u, s, col = '#bfe9f7') {
  if (u <= 0 || u >= 1) return;
  for (const d of DROPS) { const px = x + Math.cos(d.a) * 260 * s * d.sp * u, py = y - Math.sin(d.a) * 420 * s * d.sp * u + 460 * s * u * u; disc(px, py, d.r * s * (1 - u * 0.6), col, 4); }
}
function drawClouds(t, col = 'rgba(255,250,240,0.6)', dy = 0) {
  ctx.fillStyle = col;
  for (const c of CLOUDS) { const x = posMod(c.x - t * 10, 2200) - 500, y = c.y + dy; ctx.beginPath(); ctx.ellipse(x, y, 125 * c.s, 27 * c.s, 0, 0, 6.29); ctx.ellipse(x - 34 * c.s, y - 24 * c.s, 54 * c.s, 36 * c.s, 0, 0, 6.29); ctx.ellipse(x + 42 * c.s, y - 18 * c.s, 46 * c.s, 30 * c.s, 0, 0, 6.29); ctx.fill(); }
}
function drawStars(t, a = 1) { for (const s of STARS) { ctx.fillStyle = `rgba(255,250,225,${a * (0.5 + 0.5 * Math.sin(t * 2 + s.ph))})`; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill(); } }
function drawSun(t, x, y, r, col, glow) { drawRadialGlow(x, y, r * 4.4, glow, glow.replace(/[\d.]+\)$/, '0)')); disc(x, y, r + Math.sin(t * 5) * 2, col, 0); }
function drawRidge(base, amp, k, ph, col) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-420, 2320);
  for (let x = -420; x <= 1500; x += 30) ctx.lineTo(x, base - amp * (0.5 + 0.5 * Math.sin(x * k + ph)) - amp * 0.3 * Math.sin(x * k * 2.7 + ph));
  ctx.lineTo(1500, 2320); ctx.closePath(); ctx.fill();
}
function drawTree(x, y, s, col, trunk = '#5c3c24') {
  at(x, y, s, () => { box(-9, -40, 18, 46, 4, trunk, 4); oval(0, -82, 48, 56, col, 5); ctx.fillStyle = 'rgba(255,255,255,0.13)'; ctx.beginPath(); ctx.ellipse(-14, -100, 18, 22, 0, 0, 7); ctx.fill(); });
}
function drawTufts(col, y0 = 1640, y1 = 1790) { ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); for (const g of TUFTS) { const y = lerp(y0, y1, g.v); [-12, 0, 12].forEach(d => { ctx.moveTo(g.x + d * 0.4, y); ctx.lineTo(g.x + d, y - 24 * g.s); }); } ctx.stroke(); }
function drawNearGrass(t, col) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-420, 2330);
  for (let x = -420, i = 0; x <= 1500; x += 26, i++) ctx.lineTo(x, 1872 - (i % 2 ? 62 + 26 * Math.sin(x * 0.012) : 0) + Math.sin(t * 2 + x) * 4);
  ctx.lineTo(1500, 2330); ctx.closePath(); ctx.fill();
}
// Open country. P: sky, sun, glow, far, hill, tree, ground, ground2, blade
function drawLand(t, P, o = {}) {
  fillSky(P.sky); if (o.stars) drawStars(t);
  drawSun(t, o.sunX || 850, o.sunY || 760, o.sunR || 76, P.sun, P.glow);
  if (o.clouds !== false) drawClouds(t, P.cloud);
  drawRidge(1130, 90, 0.0042, 0.4, P.far); drawRidge(1205, 60, 0.006, 2, P.hill);
  if (o.trees !== false) for (const h of TREES) drawTree(h.x, 1232 + h.v * 24, 0.66 * h.s, P.tree);
  ctx.fillStyle = P.ground; ctx.fillRect(-420, 1240, 1920, 1100);
  ctx.fillStyle = P.ground2; ctx.beginPath(); ctx.moveTo(-420, 2330); for (let x = -420; x <= 1500; x += 60) ctx.lineTo(x, 1560 + Math.sin(x * 0.006) * 34); ctx.lineTo(1500, 2330); ctx.closePath(); ctx.fill();
  drawTufts(P.blade2 || P.ground2);
}
const DAYL = { sky: [[0, '#2f74b5'], [0.34, '#7cc0e4'], [0.52, '#e6f3e2'], [1, '#fff3cc']], sun: '#fff6cf', glow: 'rgba(255,236,160,0.55)', cloud: 'rgba(255,255,255,0.75)', far: '#93b9a6', hill: '#83ad62', tree: '#4f8446', ground: '#9cc067', ground2: '#86ab52', blade: '#2f4a26', blade2: '#6d9143' };
const DUSK = { sky: [[0, '#241a4d'], [0.3, '#7a3270'], [0.46, '#e56a62'], [0.56, '#ffb46c'], [1, '#ffdc96']], sun: '#ffeab0', glow: 'rgba(255,190,110,0.6)', cloud: 'rgba(255,205,190,0.45)', far: '#70507f', hill: '#5e4a66', tree: '#40364f', ground: '#8a7a55', ground2: '#736545', blade: '#241f30', blade2: '#5d5138' };
const NIGHT = { sky: [[0, '#0b1230'], [0.4, '#1d2f5e'], [0.6, '#3c5688'], [1, '#6d83a6']], sun: '#f4f0d8', glow: 'rgba(210,225,255,0.4)', cloud: 'rgba(120,145,190,0.35)', far: '#2b3d63', hill: '#25365a', tree: '#1b2a48', ground: '#3b5266', ground2: '#314659', blade: '#0f1828', blade2: '#26394b' };

function drawWaves(t, y, cols, amp = 12, sp = 1) {
  cols.forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-440, 2340); for (let x = -440; x <= 1520; x += 24) ctx.lineTo(x, y + i * 90 + Math.sin(x * 0.012 + t * sp * (1.6 + i * 0.5) + i * 2) * amp); ctx.lineTo(1520, 2340); ctx.closePath(); ctx.fill(); });
  ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 6; ctx.beginPath(); for (let x = -440; x <= 1520; x += 24) { const yy = y + Math.sin(x * 0.012 + t * sp * 1.6) * amp; x === -440 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
}
// Interior: wall, panelling and floorboards. floor line at y = 1400
function drawRoom(t, o = {}) {
  const wall = o.wall || '#3f6b6b', panel = o.panel || '#7a4c30', floor = o.floor || '#94643e', fy = o.floorY || 1400;
  ctx.fillStyle = wall; ctx.fillRect(-440, -400, 1960, 2800);
  ctx.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 17; i++) ctx.fillRect(-440 + i * 120, -400, 60, 2800);
  drawRadialGlow(o.gx || 540, o.gy || 760, 760, o.glow || 'rgba(255,214,140,0.38)', 'rgba(255,190,90,0)');
  box(-440, fy - 220, 1960, 230, 0, panel, 7); for (let i = 0; i < 11; i++) box(-410 + i * 180, fy - 186, 144, 160, 8, 'rgba(0,0,0,0.10)', 5);
  box(-440, fy - 236, 1960, 24, 0, o.rail || '#a9744a', 6);
  ctx.fillStyle = floor; ctx.fillRect(-440, fy, 1960, 960);
  ctx.strokeStyle = 'rgba(0,0,0,0.20)'; ctx.lineWidth = 6; ctx.beginPath(); [60, 140, 250, 390].forEach(d => { ctx.moveTo(-440, fy + d); ctx.lineTo(1520, fy + d); }); for (let i = 0; i < 12; i++) { const x = -420 + i * 170, r = [[0, 60], [60, 140], [140, 250], [250, 390]][i % 4]; ctx.moveTo(x, fy + r[0]); ctx.lineTo(x, fy + r[1]); } ctx.stroke();
  line([[-440, fy], [1520, fy]], 7, '#141216');
}
function drawWindow(x, y, w, h, sky = '#8fcbe6', drape) {
  box(x - w / 2 - 18, y - 18, w + 36, h + 36, 10, '#e8d9b8', 7); box(x - w / 2, y, w, h, 4, sky, 6);
  line([[x, y], [x, y + h]], 9, '#e8d9b8'); line([[x - w / 2, y + h / 2], [x + w / 2, y + h / 2]], 9, '#e8d9b8');
  if (drape) [-1, 1].forEach(d => poly([[x + d * (w / 2 + 40), y - 34], [x + d * w * 0.16, y - 34], [x + d * w * 0.4, y + h * 0.6], [x + d * (w / 2 + 6), y + h + 40], [x + d * (w / 2 + 50), y + h + 40]], drape, 6));
}
function drawLamp(x, y, t, col = '#2f5a4a') { const a = Math.sin(t * 1.6) * 0.04; ctx.save(); ctx.translate(x, y - 700); ctx.rotate(a); line([[0, -200], [0, 640]], 8, '#141216'); drawRadialGlow(0, 720, 300, 'rgba(255,226,150,0.45)', 'rgba(255,210,120,0)'); disc(0, 712, 24, '#fff3c4', 5); poly([[-34, 640], [34, 640], [92, 706], [-92, 706]], col, 7); ctx.restore(); }
function drawBurst(t, a, b, cx = 540, cy = 1150) {
  ctx.fillStyle = a; ctx.fillRect(-440, -400, 1960, 2800); ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.22); ctx.fillStyle = b;
  for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 2200, i * Math.PI / 6, i * Math.PI / 6 + Math.PI / 12); ctx.closePath(); ctx.fill(); } ctx.restore();
  drawRadialGlow(cx, cy, 620, 'rgba(255,255,230,0.45)', 'rgba(255,255,230,0)');
}
function drawCrowd(t, y, cheer, o = {}) {
  for (const f of FANS) {
    if (f.row >= (o.rows || 3)) continue;
    const x = -400 + f.col * 116 + (f.row % 2) * 54 + f.jx, yy = y + f.row * 84 - (cheer ? hop(t, 8, 20, f.ph) : Math.sin(t * 2 + f.ph) * 3);
    if (cheer && f.hat !== 1) line([[x - 38, yy - 66], [x - 22, yy], [x + 22, yy], [x + 38, yy - 66]], 8, '#141216');
    box(x - 28, yy - 16, 56, 110, 22, f.coat, 4); disc(x, yy - 42, 28, f.skin, 4);
    ctx.fillStyle = '#141216'; ctx.beginPath(); ctx.arc(x - 9, yy - 42, 3.2, 0, 7); ctx.arc(x + 9, yy - 42, 3.2, 0, 7); ctx.fill();
    if (cheer) { ctx.beginPath(); ctx.arc(x, yy - 34, 6, 0, Math.PI); ctx.fill(); }
    if (f.hat === 0 && !o.noHats) { box(x - 19, yy - 82, 38, 20, 6, o.hat || '#d9b566', 4); box(x - 32, yy - 66, 64, 8, 4, o.hat || '#d9b566', 4); } else dome(x, yy - 50, 27, f.hair, 4);
  }
}
function drawBacks(t, cheer, col = '#1d1828') {
  for (let i = 0; i < 8; i++) { const x = -170 + i * 205, y = 1888 + (i % 2) * 34 - (cheer ? hop(t, 7, 26, i * 1.7) : 0); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 62, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - 88, y + 42, 176, 420, 60); ctx.fill(); if (i % 3 === 0) { ctx.beginPath(); ctx.roundRect(x - 64, y - 84, 128, 50, 26); ctx.fill(); ctx.fillRect(x - 30, y - 52, 124, 12); } }
}
function drawTable(x, g, w, h, col = '#94694a') { [-w / 2 + 24, w / 2 - 48].forEach(d => box(x + d, g - h, 24, h, 4, '#6c472c', 6)); box(x - w / 2, g - h - 22, w, 34, 8, col, 7); }
function drawSign(x, g, s, lines, col = '#f3ead8', ink2 = '#141216') { at(x, g, s, () => { box(-11, -210, 22, 214, 4, '#7e5636', 6); const w = Math.max(...lines.map(l => l.length)) * 27 + 70, h = 34 + lines.length * 48; box(-w / 2, -210 - h, w, h + 10, 12, col, 7); lines.forEach((l, i) => word(l, 0, -210 - h + 44 + i * 48, 42, ink2)); }); }
function drawPaper(x, y, s, rot, title, lines = 4, col = '#f7f1de') { at(x, y, s, () => { box(-110, -140, 220, 280, 8, col, 6); if (title) word(title, 0, -100, Math.min(34, 330 / title.length), '#141216'); for (let i = 0; i < lines; i++) line([[-82, -52 + i * 36], [i === lines - 1 ? 20 : 82, -52 + i * 36]], 7, 'rgba(20,18,22,0.4)'); }, rot); }
function drawCrate(x, g, s, txt, col = '#a8743f') { at(x, g, s, () => { box(-90, -130, 180, 130, 6, col, 7); line([[-90, -92], [90, -92]], 6, '#141216'); line([[-90, -38], [90, -38]], 6, '#141216'); if (txt) word(txt, 0, -64, Math.min(40, 250 / txt.length), '#3a2010'); }); }
// Lorry facing right; wheels rest on g. load() paints inside the open bed (origin: middle of the bed floor); tilt raises the bed.
function drawTruck(x, g, s, t, o = {}) {
  const f = o.facing || 1, sp = o.speed || 0, col = o.col || '#5b6f3f';
  ctx.save(); ctx.translate(x, g); ctx.scale(s * f, s); oval(0, 4, 330, 20, 'rgba(10,8,16,0.28)', 0);
  ctx.translate(0, -hop(t, 15, 5 * sp)); box(-290, -112, 560, 34, 6, '#2b2024', 7);
  ctx.save(); ctx.translate(-290, -112); ctx.rotate(-(o.tilt || 0)); ctx.translate(290, 0);
  if (o.load) { ctx.save(); ctx.translate(-120, 0); o.load(); ctx.restore(); }
  box(-300, -96, 350, 96, 6, o.bed || col, 7); for (let i = 1; i < 5; i++) line([[-300 + i * 70, -92], [-300 + i * 70, -4]], 5, 'rgba(20,18,22,0.55)'); if (o.text) { ctx.save(); ctx.translate(-125, -48); ctx.scale(f, 1); word(o.text, 0, 0, Math.min(52, 430 / o.text.length), o.textCol || '#f7f1de'); ctx.restore(); }
  ctx.restore();
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(70, -84); ctx.lineTo(70, -290); ctx.quadraticCurveTo(74, -310, 100, -310); ctx.lineTo(176, -310); ctx.lineTo(212, -200); ctx.lineTo(296, -186); ctx.quadraticCurveTo(312, -180, 312, -150); ctx.lineTo(312, -84); ctx.closePath(); ctx.fill(); ink(7); ctx.stroke();
  poly([[96, -284], [164, -284], [190, -206], [96, -206]], '#bfe3f2', 6); if (o.driver) { ctx.save(); ctx.beginPath(); ctx.moveTo(96, -284); ctx.lineTo(164, -284); ctx.lineTo(190, -206); ctx.lineTo(96, -206); ctx.closePath(); ctx.clip(); at(134, -226, 0.42, () => drawCuteHead(o.driver)); ctx.restore(); ctx.beginPath(); ctx.moveTo(96, -284); ctx.lineTo(164, -284); ctx.lineTo(190, -206); ctx.lineTo(96, -206); ctx.closePath(); ink(6); ctx.stroke(); }
  disc(304, -146, 17, '#fff1b8', 6); box(270, -104, 60, 24, 6, '#cfd3d8', 6);
  [-196, 206].forEach(w => { disc(w, -58, 58, '#2a2830', 7); disc(w, -58, 30, '#c9ccd2', 6); ctx.save(); ctx.translate(w, -58); ctx.rotate(t * 13 * sp); line([[-22, 0], [22, 0]], 6, '#141216'); line([[0, -22], [0, 22]], 6, '#141216'); ctx.restore(); });
  ctx.restore();
}
function drawBottle2(s, glass, label, txt) { at(0, 0, s, () => { box(-15, -232, 30, 36, 6, '#c9a14e', 6); ctx.fillStyle = glass; ctx.beginPath(); ctx.moveTo(-20, -200); ctx.lineTo(20, -200); ctx.lineTo(20, -160); ctx.quadraticCurveTo(58, -142, 58, -100); ctx.lineTo(58, -14); ctx.quadraticCurveTo(58, 0, 44, 0); ctx.lineTo(-44, 0); ctx.quadraticCurveTo(-58, 0, -58, -14); ctx.lineTo(-58, -100); ctx.quadraticCurveTo(-58, -142, -20, -160); ctx.closePath(); ctx.fill(); ink(7); ctx.stroke(); box(-46, -108, 92, 76, 6, label, 5); word(txt, 0, -68, Math.min(28, 118 / txt.length), '#141216'); box(-50, -140, 10, 118, 5, 'rgba(255,255,255,0.35)', 0); }); }
function drawConfetti(t, t0) { const c = rango(t, t0, t0 + 0.4); for (const p of CONFETTI) { ctx.save(); ctx.globalAlpha = c; ctx.translate(p.x + Math.sin(t * 3 + p.ph) * 34, posMod(p.y * 2000 + (t - t0) * 520 * p.sp, 2000) - 40); ctx.rotate(t * 5 + p.ph); ctx.fillStyle = p.col; ctx.fillRect(-p.w / 2, -6, p.w, 12); ctx.restore(); } }
const W = fn => { ctx.save(); fn(); ctx.restore(); };
// Person + extras in local space. o.onHead(): head centre at (0,0), radius ~100. o.onBody(): rig space (torso y -120..32, feet y ~124).
function who(x, g, s, o = {}) {
  standAt(x, g, s, o); if (!o.onHead && !o.onBody) return;
  const leg = o.legLen || 104, kb = o.kneeBend || 0;
  W(() => { ctx.translate(x, g - (34 + leg * (1 - kb * 0.35)) * s); ctx.scale(s * (o.facing || 1), s); ctx.rotate(o.bodyLean || 0); if (o.onBody) o.onBody(); if (o.onHead) { ctx.translate(0, -214 + (o.moving ? Math.sin((o.walkPhase || 0) * 2) * 3.5 : 0)); o.onHead(); } });
}
// Same extras for people without legs (inside boats, cars, tanks): (x, y) = hips
function seat(x, y, s, o = {}) { drawCuteCharacter(x, y, s, { ...o, noLegs: true, noShadow: true }); W(() => { ctx.translate(x, y); ctx.scale(s * (o.facing || 1), s); ctx.rotate(o.bodyLean || 0); if (o.onBody) o.onBody(); if (o.onHead) { ctx.translate(0, -214); o.onHead(); } }); }
const hardHat = (col, lamp) => () => { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -52, 92, 72, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ink(7); ctx.stroke(); box(-14, -126, 28, 70, 10, col, 5); box(-108, -62, 222, 20, 10, col, 6); if (lamp) { drawRadialGlow(62, -84, 90, 'rgba(255,240,170,0.8)', 'rgba(255,240,170,0)'); disc(62, -84, 17, '#fff6c8', 5); } };
const bonnet = (col, hair) => () => { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -46, 110, 74, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ink(7); ctx.stroke(); box(-114, -58, 228, 24, 12, '#fff7ea', 6); [-1, 1].forEach(d => { ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(d * 100, 10, 17, 44, d * -0.1, 0, 7); ctx.fill(); ink(6); ctx.stroke(); }); };
const bunHair = col => () => { disc(0, -118, 36, col, 7); [-1, 1].forEach(d => { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(d * 98, 6, 18, 52, d * -0.1, 0, 7); ctx.fill(); ink(6); ctx.stroke(); }); };
const helmet = col => () => { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -46, 100, 74, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ink(7); ctx.stroke(); oval(0, -48, 124, 17, col, 6); };
const skirt = (col, apron) => () => { poly([[-54, 8], [54, 8], [86, 112], [-86, 112]], col, 7); if (apron) poly([[-30, 12], [30, 12], [44, 90], [-44, 90]], apron, 5); };
// ===== END KIT =====

// ===== COUPLE KIT: the recurring cast and their world =====
// say('asleep') = second when that word starts (say('damn', 1) = its 2nd time). Use it after WORDS_DATA, for every beat.
const say = (w, n = 0) => { const clean = x => x.toLowerCase().replace(/[^a-z0-9]/g, ''), hit = WORDS_DATA.filter(x => clean(x.w) === clean(w))[n]; if (!hit) throw new Error(`say(): "${w}" (${n}) is not in the script`); return hit.s; };
// Hair that falls at both sides of the face (use as onHead). len 60-120.
const longHair = (col, len = 84) => () => { [-1, 1].forEach(d => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(d * 78, -58); ctx.quadraticCurveTo(d * 124, -30, d * 118, len * 0.6); ctx.quadraticCurveTo(d * 114, len + 14, d * 88, len); ctx.quadraticCurveTo(d * 74, len * 0.6, d * 88, -4); ctx.closePath(); ctx.fill(); ink(6.5); ctx.stroke(); }); };
const messyHair = (col, len = 84) => () => { longHair(col, len)(); [[-66, -70, -96, -112, -122, -94], [-30, -86, -52, -138, -84, -140], [6, -90, 26, -132, 66, -128], [58, -78, 104, -104, 116, -74]].forEach(([x, y, cx, cy, tx, ty]) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - 15, y + 4); ctx.quadraticCurveTo(cx, cy, tx, ty); ctx.quadraticCurveTo(cx + 14, cy + 22, x + 17, y + 4); ctx.fill(); ink(6); ctx.stroke(); }); W(() => { ctx.beginPath(); ctx.ellipse(0, 0, 98, 88, 0, 0, 7); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(-100, -90, 200, 22); }); };
// THE COUPLE. Same clothes, hair and size in every video: spread them and add the pose, e.g. who(x, g, s, { ...HER, expr: 'happy' }).
const HIM = { outfit: 'hoodie', bodyCol: '#3f8fb5', hairCol: '#332018' };
const HER = { outfit: 'hoodie', bodyCol: '#e2708a', hairCol: '#8a4a24', onHead: longHair('#8a4a24') };
const HER_BED = { ...HER, outfit: 'pajama', bodyCol: '#a5dccb', onHead: messyHair('#8a4a24') };
const LOVE = '#ff5d73', WINE = '#490f17';

function heart(x, y, s, col = LOVE, rot = 0, lw = 6) { at(x, y, s, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 34); ctx.bezierCurveTo(-74, -14, -40, -66, 0, -28); ctx.bezierCurveTo(40, -66, 74, -14, 0, 34); ctx.fill(); if (lw) { ink(lw); ctx.stroke(); } }, rot); }
function hearts(t, x, y, n = 4, s = 0.7) { for (let i = 0; i < n; i++) { const u = posMod(t * 0.55 + i / n, 1); W(() => { ctx.globalAlpha = Math.min(1, u * 5) * (1 - u); heart(x + Math.sin(u * 5 + i * 2) * 50 + (i - n / 2) * 34, y - u * 260, s * (0.6 + u * 0.6), LOVE, Math.sin(t * 2 + i) * 0.2); }); } }
// Rising Zs from a sleeping head at (x, y). dir: 1 right, -1 left.
function zzz(t, x, y, s = 1, dir = 1) { [0, 1, 2].forEach(i => { const u = posMod(t * 0.5 + i / 3, 1); W(() => { ctx.globalAlpha = Math.min(1, u * 6) * (1 - u * u); const px = 62 * s * (0.6 + u * 0.8); ctx.translate(x + dir * u * 150 * s, y - u * 230 * s); ctx.rotate(Math.sin(t * 2 + i) * 0.16); ctx.font = `800 ${px}px 'Figtree', sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 12; ctx.strokeStyle = '#141216'; ctx.strokeText('Z', 0, 0); ctx.fillStyle = '#fff'; ctx.fillText('Z', 0, 0); }); }); }
// Speech bubble centred at (x, y); the tail points to (tx, ty).
function bubble(x, y, s, txt, tx, ty, o = {}) {
  if (s <= 0.01) return; const size = o.size || 60, col = o.col || '#ffffff'; ctx.font = `800 ${size}px 'Figtree', sans-serif`; const w = ctx.measureText(txt).width + 80, h = size + 64;
  at(x, y, s, () => { const dx = clamp((tx - x) * 0.4, -w / 2 + 60, w / 2 - 60), up = ty < y ? -1 : 1; box(-w / 2, -h / 2, w, h, 38, col, 8); poly([[dx - 24, up * (h / 2 - 7)], [dx + 24, up * (h / 2 - 7)], [clamp(tx - x, -w / 2, w / 2), up * (h / 2 + 46)]], col, 7); ctx.fillStyle = col; ctx.fillRect(dx - 26, Math.min(up * (h / 2 - 18), up * (h / 2 - 3)), 52, 15); word(txt, 0, 4, size, o.ink || '#141216'); });
}
// Phone centred at (x, y), 420 x 860 at s = 1. draw() paints the screen: origin = top-left of the screen, 388 x 828.
function phone(x, y, s, rot, draw, screen = '#f3eee6') { at(x, y, s, () => { ctx.fillStyle = 'rgba(10,8,16,0.25)'; ctx.beginPath(); ctx.roundRect(-198, -416, 420, 860, 64); ctx.fill(); box(-210, -430, 420, 860, 62, '#23202a', 9); W(() => { ctx.beginPath(); ctx.roundRect(-194, -414, 388, 828, 48); ctx.clip(); ctx.fillStyle = screen; ctx.fillRect(-194, -414, 388, 828); ctx.translate(-194, -414); if (draw) draw(); }); box(-58, -400, 116, 30, 15, '#141216', 0); }, rot); }
// Chat message inside phone(): y = top. mine = right side. Lines are given by hand. Returns its height. u = pop progress (0..1).
function chatMsg(y, lines, mine, u = 1) { const size = 40, h = lines.length * 48 + 34; if (u <= 0.01) return h; ctx.font = `700 ${size}px 'Figtree', sans-serif`; const w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 52; at(mine ? 366 : 22, y + h, u, () => { box(mine ? -w : 0, -h, w, h, 28, mine ? '#3f8fb5' : '#ffffff', 5); lines.forEach((l, i) => { ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = mine ? '#ffffff' : '#141216'; ctx.fillText(l, (mine ? -w : 0) + 26, -h + 42 + i * 48); }); }); return h; }
function chatTop(name, col = '#e2708a') { ctx.fillStyle = '#fffaf2'; ctx.fillRect(0, 0, 388, 150); line([[0, 150], [388, 150]], 5, '#141216'); disc(58, 98, 30, col, 5); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#141216'; ctx.font = "800 40px 'Figtree', sans-serif"; ctx.fillText(name, 104, 100); }
// Bedside clock standing on y, e.g. alarmClock(200, 1500, 1, '11:00', 'AM')
function alarmClock(x, y, s, txt, ampm = '', col = '#d7283a') { at(x, y, s, () => { [-80, 80].forEach(d => box(d - 14, -14, 28, 20, 6, '#141216', 0)); box(-150, -150, 300, 142, 30, col, 8); box(-126, -128, 252, 98, 14, '#1b2333', 6); word(txt, ampm ? -28 : 0, -76, 74, '#7bea8a'); if (ampm) word(ampm, 88, -76, 34, '#7bea8a'); }); }
// Upper body of somebody lying down, in rig space (the neck at (0, -120), the hips at (0, 30)). Pajamas get a collar and buttons.
function bedBody(p) { drawCuteTorso(p.bodyCol, p.trimCol || '#ffffff', p.outfit, p.bib, 1); if (p.outfit === 'pajama') { poly([[-34, -116], [0, -84], [34, -116], [20, -122], [-20, -122]], '#ffffff', 5); [-62, -32, -2].forEach(y => disc(0, y, 6, '#ffffff', 3.5)); } }
// Bed seen from the side; legs on g; about 860*s wide, the pillow on the left. people: 1 or 2 rig options ({ ...HER_BED, expr: 'sleep' }).
// It draws the WHOLE person: head, shoulders and chest out of the blanket, an arm on top, legs and feet as a shape under it. Never draw a head alone.
// The FIRST person is the one nearest the camera. p.arm: [elbowX, elbowY, handX, handY, hold] moves the near arm (shoulder at (-92, -250)).
// o.cover: blanket color, different from their clothes. o.under() / o.over(): draw behind / in front of the near arm, in the bed's local space (head at about (-215, -300)).
function bedSide(x, g, s, t, people, o = {}) {
  const f = o.facing || 1; ctx.save(); ctx.translate(x, g); ctx.scale(s * f, s); oval(0, 4, 440, 20, 'rgba(10,8,16,0.25)', 0);
  box(-440, -430, 50, 434, 16, '#8a5a38', 8); box(388, -240, 46, 244, 14, '#8a5a38', 8); box(-400, -130, 800, 70, 8, '#a8713f', 8); box(-396, -214, 790, 92, 30, '#f5efe2', 8);
  oval(-270, -238, 122, 48, '#ffffff', 7, -0.06);
  const br = Math.sin(t * 2.2) * 7, cover = o.cover || '#6f7fc0', near = people[0];
  people.slice().reverse().forEach(p => { const n = p === near; W(() => { ctx.translate(n ? 0 : 120, n ? 0 : -34); W(() => { ctx.translate(-18, -226 - br * 0.3); ctx.rotate(-1.36); bedBody(p); }); ctx.translate(-205, -298 + br * 0.3); ctx.rotate(n ? -0.24 : 0.1); drawCuteHead(p); if (p.onHead) p.onHead(); }); });
  ctx.fillStyle = cover; ctx.beginPath(); ctx.moveTo(-62, -84); ctx.lineTo(-66, -180); ctx.quadraticCurveTo(-64, -262 - br, -28, -296 - br); ctx.quadraticCurveTo(60, -306 - br, 150, -252); ctx.quadraticCurveTo(196, -240, 206, -282); ctx.quadraticCurveTo(228, -330, 262, -290); ctx.quadraticCurveTo(284, -236, 384, -222); ctx.quadraticCurveTo(404, -160, 392, -84); ctx.closePath(); ctx.fill(); ink(8); ctx.stroke();
  W(() => { ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.beginPath(); ctx.moveTo(-80, -70); ctx.lineTo(-22, -70); ctx.quadraticCurveTo(-34, -200, 14, -320); ctx.lineTo(-80, -320); ctx.closePath(); ctx.fill(); ink(5); ctx.stroke(); });
  line([[60, -236], [150, -196], [214, -206]], 6, 'rgba(20,18,22,0.2)'); line([[236, -262], [244, -200]], 6, 'rgba(20,18,22,0.2)'); line([[290, -210], [312, -136]], 6, 'rgba(20,18,22,0.18)');
  if (o.under) o.under(br);
  const [ex, ey, hx, hy, hold] = near.arm || [-60, -196, 24, -238 - br * 0.6]; drawCuteStickArm(-92, -250 - br * 0.3, ex, ey, hx, hy, near.skinCol || '#f8d4ad', hold);
  if (o.over) o.over(br); ctx.restore();
}
// Bed seen from above, fills the lower screen: heads at (330, 1000) and (750, 1000) (one person: give [null, person] or [person, null]).
// It draws the WHOLE person too: chest and arms out of the blanket, legs and feet as a shape under it. p.dx, p.dy move them, p.rot turns the head.
// p.arms: [[elbowX, elbowY, handX, handY], [...]] in rig space, left and right (shoulders at (-52, -84) and (50, -84)).
function bedTop(t, people, o = {}) {
  const br = Math.sin(t * 2.2) * 8, cover = o.cover || '#6f7fc0', y = o.y || 1000, e = y + 262; box(-60, y - 250, 1200, 1700, 40, '#8a5a38', 10); box(-10, y - 200, 1100, 1700, 40, '#f5efe2', 8);
  [330, 750].forEach(x => { box(x - 190, y - 150, 380, 260, 80, '#ffffff', 8); });
  const each = fn => people.forEach((p, i) => { if (p) W(() => { ctx.translate((i ? 750 : 330) + (p.dx || 0), y + (p.dy || 0)); ctx.rotate((p.rot || 0) * 0.3); ctx.scale(1.25, 1.25); fn(p); }); });
  each(p => { W(() => { ctx.translate(0, 214); bedBody(p); }); W(() => { ctx.rotate((p.rot || 0) * 0.7); drawCuteHead(p); if (p.onHead) p.onHead(); }); });
  const edge = d => { ctx.moveTo(-40, e + 30 + d); ctx.bezierCurveTo(150, e - 26 - br + d, 480, e - 26 - br + d, 540, e + 16 + d); ctx.bezierCurveTo(600, e - 26 - br + d, 930, e - 26 - br + d, 1120, e + 30 + d); };
  ctx.fillStyle = cover; ctx.beginPath(); edge(0); ctx.lineTo(1120, 2360); ctx.lineTo(-40, 2360); ctx.closePath(); ctx.fill(); ink(9); ctx.stroke();
  W(() => { ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(-60, e - 80, 1240, 130); });
  people.forEach((p, i) => { if (!p) return; const x = (i ? 750 : 330) + (p.dx || 0) * 0.6; [-1, 1].forEach(d => { line([[x + d * 84, e + 90], [x + d * 74, e + 250], [x + d * 56, e + 400]], 8, 'rgba(20,18,22,0.2)'); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.beginPath(); ctx.ellipse(x + d * 36, e + 440, 32, 44, d * 0.2, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(20,18,22,0.28)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x + d * 36, e + 440, 40, Math.PI * 0.95, Math.PI * 2.05); ctx.stroke(); }); line([[x, e + 150], [x, e + 390]], 6, 'rgba(20,18,22,0.14)'); });
  each(p => { const [l, r] = p.arms || [[-96, -20, -30, 22], [94, -20, 30, 30]]; ctx.translate(0, 214); drawCuteStickArm(-52, -84, ...l.slice(0, 4), p.skinCol || '#f8d4ad', l[4]); drawCuteStickArm(50, -84, ...r.slice(0, 4), p.skinCol || '#f8d4ad', r[4]); });
  if (o.over) o.over(br);
}
// Dead stare to the camera (heavy eyelids, flat mouth): the face of every "Damn.". Use: who(x, g, s, dead(HIM)) or drawCuteHead + onHead.
const deadEyes = (skin = '#f8d4ad') => { [-29, 29].forEach(x => { ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(x, -12, 25, 13, 0, 0, Math.PI * 2); ctx.fill(); line([[x - 13, 0], [x + 13, 0]], 6, '#141216'); line([[x - 13, -24], [x + 13, -24]], 6, '#141216'); }); };
const dead = p => ({ ...p, expr: 'grumpy', onHead: () => { if (p.onHead) p.onHead(); deadEyes(p.skinCol); } });
// Her bedroom. night: true = dark, moon in the window. sky: window color. Floor line at y = 1400.
function bedroom(t, night, sky) {
  drawRoom(t, night ? { wall: '#2c3560', panel: '#252b4e', rail: '#3b4478', floor: '#3a3152', glow: 'rgba(150,170,255,0.18)' } : { wall: '#8f7fb8', panel: '#6d5d97', rail: '#b7a6dc', floor: '#a87c5c', glow: 'rgba(255,220,170,0.4)', gx: 830 });
  drawWindow(830, 700, 250, 320, sky || (night ? '#141c40' : '#a9dcee'), night ? '#4b4f8a' : '#e2708a'); if (night) { disc(870, 780, 34, '#f4f0d8', 0); [[770, 760], [750, 870], [900, 900]].forEach(([x, y]) => disc(x, y, 4, '#fff', 0)); }
  at(250, 800, 1, () => { box(-110, -90, 220, 180, 8, '#f5efe2', 8); heart(0, 8, 1.1, night ? '#8a3f5c' : LOVE); }, Math.sin(t * 0.8) * 0.02);
  line([[-440, 640], [120, 690], [540, 640], [960, 690], [1500, 640]], 5, '#141216'); for (let i = 0; i < 12; i++) disc(-40 + i * 105, 676 + Math.sin(i * 1.4) * 16, 11, ['#ffc94a', '#ff8fa0', '#8fe0ff'][i % 3], 4);
}
// Bunch of flowers held in a hand at (0, 0). wilt: 0 fresh, 1 dead.
function flowers(s = 1, wilt = 0) { at(0, 0, s, () => { [[-52, '#ff5d73'], [-26, '#ffc94a'], [0, '#ff8fa0'], [26, '#ffffff'], [52, '#ff5d73']].forEach(([x, c], i) => { const h = 150 - Math.abs(x) * 0.5, a = lerp(x / 120, (x < 0 ? -1 : 1) * 1.9, wilt), px = x * 0.5 + Math.sin(a) * 60, py = -h + 50 - Math.cos(a) * 50; ctx.strokeStyle = wilt > 0.6 ? '#8a7a45' : '#4f8446'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(x * 0.6, -h, px, py); ctx.stroke(); disc(px, py, 24, wilt > 0.6 ? '#a87a6a' : c, 5); disc(px, py, 8, wilt > 0.6 ? '#6b5a35' : '#ffe28a', 0); }); poly([[-52, -84], [52, -84], [16, 40], [-16, 40]], '#f5efe2', 6); box(-24, -26, 48, 16, 6, LOVE, 5); }); }
// ===== END COUPLE KIT =====
