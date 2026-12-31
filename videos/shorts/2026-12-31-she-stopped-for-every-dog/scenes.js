/* REVIEW: t=6.61s HIM clipped on left edge, thick dust cloud hides HER kneeling legs, stray hand dot covers golden retriever face, tiny watch hidden by fist -> pull zoom to 1.12, shift HIM right to x=205, shrink knee dust puffs, remove dot over dog eye, enlarge watch to 1.05; t=7.38s/7.96s floating legless torso in cover shot s05 -> seat HIM at (540,2000) scale 2.55 so torso exits cleanly past bottom edge; t=8.62s/9.25s subtitle overlaps BODEGA 24H sign -> move sign down onto window glass at y=988..1076; t=9.25s snrt dust puff covers pug face -> move left & shrink puff; t=10.11s/10.98s watch hidden by fist -> enlarge watch to 1.05 */
const WORDS_DATA = WORDS_JSON_PLACEHOLDER;

const B = {
  walk: say('walk'), dinner: say('dinner'), gf: say('girlfriend'),
  res: say('reservation'), seven1: say('seven', 0),
  leftEarly: say('you', 1), left: say('left'), early: say('early'),
  sheSpots: say('she', 0), spots: say('spots'), golden: say('golden'), retriever: say('retriever'),
  sheDrops: say('she', 1), drops: say('drops'), knees: say('knees'),
  damn1: say('damn', 0),
  next: say('next'), block: say('block'), pug: say('pug'),
  then: say('then'), four: say('four'), corgis: say('corgis'), sweaters: say('sweaters'),
  sheGreets: say('she', 2), greets: say('greets'), name: say('name'), never: say('never'), owner: say('owner'),
  damn2: say('damn', 1),
  itIs: say('it', 0), seven2: say('seven', 1), twenty: say('twenty'),
  sheTexts: say('she', 3), texts: say('texts'), awful: say('awful'), traffic: say('traffic'), weAre: say('we'), walking: say('walking'),
  sheLooks: say('she', 4), looks: say('looks'), hugging: say('hugging'), beagle: say('beagle'),
  youKneel: say('you', 2), kneel: say('kneel'), pet: say('pet'),
  worth: say('worth'), itEnd: say('it', 1),
  end: 23.56
};

const OWNER1 = { outfit: 'coat', bodyCol: '#5e724a', trimCol: '#e8d9b8', hairCol: '#a67c4e', glasses: true };
const OWNER2 = { outfit: 'farmer', bodyCol: '#f3ead8', trimCol: '#3d7a5a', hairCol: '#2b1e1a' };
const OWNER3 = { outfit: 'hoodie', bodyCol: '#d99b38', hairCol: '#3d2a20', hat: 'beanie', hatCol: '#4a3c5c' };
const OWNER4 = { outfit: 'hoodie', bodyCol: '#4f7e82', hairCol: '#3c2b26', mustache: true };
const OWNER5 = { outfit: 'hoodie', bodyCol: '#6d5278', hairCol: '#6b5d56', glasses: true };
const WAITER = { outfit: 'suit', bodyCol: '#f4f7fb', trimCol: '#141216', hairCol: '#241c1a', mustache: true };

const CORGI_SWEATERS = [
  { col: '#d7283a', trim: '#ffd6d9', style: 'stripe' },
  { col: '#f0b93e', trim: '#fff1b8', style: 'turtle' },
  { col: '#6fc4a8', trim: '#e6fff5', style: 'argyle' },
  { col: '#426ab8', trim: '#dbe7ff', style: 'cable' }
];
const LEASH_COLS = ['#d7283a', '#f0b93e', '#3da68b', '#426ab8'];
const R2 = rng(246813);
const BOKEH = Array.from({ length: 18 }, () => ({ x: -160 + R2() * 1400, y: 120 + R2() * 1700, r: 42 + R2() * 96, ph: R2() * 6.28, sp: 0.4 + R2() * 0.7, warm: R2() > 0.35 }));
const PETALS = Array.from({ length: 14 }, () => ({ x: R2() * 1300 - 110, y: R2(), r: 10 + R2() * 10, ph: R2() * 6.28, col: ['#e8984c', '#d75c4a', '#f0c464'][Math.floor(R2() * 3)] }));
const CITY_BLD = Array.from({ length: 14 }, (_, i) => ({ x: i * 240 - 480, w: 220, h: 360 + Math.floor(R2() * 240), col: ['#8d4c55', '#a66253', '#6b5370', '#586e78', '#b57b5b'][i % 5], wins: Math.floor(R2() * 16) }));
const SHOPS = Array.from({ length: 8 }, (_, i) => ({ x: i * 270 - 380, w: 256, h: 420 + (i % 3) * 75, col: ['#2f355c', '#4a3358', '#2a4654', '#5c3749'][i % 4], awn: ['#d75c4a', '#3d7a5a', '#c98e3a', '#4f6d9a'][i % 4] }));

function rigHand(x, g, s, facing, wx, wy, kb = 0, lean = 0) {
  const hipY = g - (34 + 104 * (1 - kb * 0.35)) * s;
  const c = Math.cos(lean), sn = Math.sin(lean);
  return { x: x + (wx * c - wy * sn) * s * facing, y: hipY + (wx * sn + wy * c) * s };
}
function kneelHand(x, g, s, facing, wx, wy, kneelAmt = 1, lean = 0.16) {
  const hipOff = lerp(138, 68, clamp(kneelAmt, 0, 1));
  const hipY = g - hipOff * s;
  const c = Math.cos(lean), sn = Math.sin(lean);
  return { x: x + (wx * c - wy * sn) * s * facing, y: hipY + (wx * sn + wy * c) * s };
}

function drawKneeling(x, g, s, kneelAmt = 1, o = {}) {
  const k = smooth(clamp(kneelAmt, 0, 1));
  if (k <= 0.02) { who(x, g, s, o); return; }
  const f = o.facing || 1, lean = o.bodyLean !== undefined ? o.bodyLean : lerp(0, 0.16, k);
  const hipY = g - lerp(138, 68, k) * s;
  W(() => {
    ctx.translate(x, g);
    ctx.scale(s * f, s);
    oval(-6 * k, 6, lerp(64, 82, k), 16, 'rgba(10,8,16,0.25)', 0);
    ctx.strokeStyle = '#141216'; ctx.lineWidth = 15; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    [-16, 18].forEach((hx, i) => {
      const kx = hx + lerp(2, 26 + i * 5, k);
      const ky = lerp(-62, -10, k);
      const fx = hx + lerp(2, -46 - i * 8, k);
      const fy = lerp(-6, -11, k);
      ctx.beginPath();
      ctx.moveTo(hx, lerp(-114, -46, k));
      ctx.quadraticCurveTo(kx + 8 * k, (lerp(-114, -46, k) + ky) * 0.52, kx, ky);
      ctx.lineTo(fx, fy);
      ctx.stroke();
      ctx.fillStyle = '#141216';
      ctx.beginPath();
      ctx.ellipse(fx - 6 * k, fy + 2, lerp(13, 17, k), lerp(17, 11, k), lerp(0, 0.2, k), 0, Math.PI * 2);
      ctx.fill();
    });
  });
  seat(x, hipY, s, { ...o, bodyLean: lean, moving: false });
}

function drawSparkle(x, y, r, col = '#ffe88a', lw = 4, rot = 0) {
  if (r <= 1) return;
  at(x, y, 1, () => {
    ctx.fillStyle = col;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, rr = i % 2 ? r * 0.3 : r;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill();
    if (lw) { ink(lw); ctx.stroke(); }
  }, rot);
}

function drawPaw(x, y, s, col = '#ff7b94', rot = 0, lw = 4) {
  at(x, y, s, () => {
    oval(0, 10, 20, 15, col, lw);
    [[-18, -10, -0.35], [-6, -20, -0.1], [8, -20, 0.1], [20, -10, 0.35]].forEach(([tx, ty, rt]) => oval(tx, ty, 7.5, 10, col, lw, rt));
  }, rot);
}

function drawResCard(s = 1, droop = 0) {
  at(0, 0, s, () => {
    box(-42, -56, 84, 58, 8, '#f7f1de', 5);
    box(-34, -48, 68, 42, 4, 'rgba(201,158,74,0.22)', 2.5);
    word('7:00', 0, -29, 24, '#1e4d43');
    line([[-24, -13], [24, -13]], 4, '#c99e4a');
  }, droop);
}
function drawGoldWatch(s = 1, glint = 0) {
  at(0, 0, s, () => {
    box(-26, -10, 52, 20, 6, '#5c3b24', 5);
    disc(0, 0, 22, '#ffc94a', 5);
    disc(0, 0, 15, '#fffdf5', 3);
    line([[0, 0], [0, -10]], 3.5, '#141216');
    line([[0, 0], [8, 4]], 3.5, '#141216');
    if (glint > 0.05) drawSparkle(18, -20, 26 * glint, '#fff6b8', 3, glint * 0.6);
  });
}
function drawCoffeeCup(s = 1) {
  at(0, 0, s, () => {
    poly([[-18, -46], [18, -46], [14, 12], [-14, 12]], '#f5efe2', 5);
    poly([[-16, -24], [16, -24], [15, -2], [-15, -2]], '#b57b4a', 4);
    box(-22, -56, 44, 12, 4, '#3a343d', 5);
  });
}
function drawBroom(s = 1) {
  at(0, 0, s, () => {
    line([[0, -155], [0, 120]], 11, '#141216');
    line([[0, -155], [0, 120]], 5, '#b07b48');
    poly([[-22, 108], [22, 108], [38, 178], [-38, 178]], '#e6be6c', 6);
    [-16, 0, 16].forEach(dx => line([[dx, 134], [dx * 1.4, 174]], 3.5, '#9a7230'));
    box(-24, 104, 48, 14, 4, '#d7283a', 4);
  });
}
function drawLeashBundle(s = 1) {
  at(0, 0, s, () => {
    LEASH_COLS.forEach((c, i) => {
      at((i - 1.5) * 14, -4, 1, () => { box(-9, -20, 18, 28, 7, c, 4.5); }, (i - 1.5) * 0.25);
    });
  });
}
function drawBook(s = 1) {
  at(0, 0, s, () => {
    poly([[-52, -34], [0, -24], [0, 32], [-52, 22]], '#f7f1de', 5);
    poly([[52, -34], [0, -24], [0, 32], [52, 22]], '#f0e6cc', 5);
    line([[-38, -14], [-10, -8]], 3.5, 'rgba(20,18,22,0.35)');
    line([[-38, 0], [-10, 6]], 3.5, 'rgba(20,18,22,0.35)');
    line([[10, -8], [38, -14]], 3.5, 'rgba(20,18,22,0.35)');
    line([[10, 6], [38, 0]], 3.5, 'rgba(20,18,22,0.35)');
    line([[0, -24], [0, 32]], 5, '#6d5278');
  });
}
function drawMenu(s = 1) {
  at(0, 0, s, () => {
    box(-44, -64, 88, 118, 8, '#3d1d24', 6);
    box(-34, -52, 68, 94, 4, 'rgba(255,201,74,0.16)', 3);
    word('MENU', 0, -20, 20, '#ffc94a');
    line([[-22, 6], [22, 6]], 3.5, '#ffc94a');
    line([[-22, 20], [16, 20]], 3.5, '#ffc94a');
  });
}
function drawLeash(hx, hy, cx, cy, col = '#d7283a', sag = 46) {
  const mx = (hx + cx) * 0.5, my = Math.max(hy, cy) + sag;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#141216'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(mx, my, cx, cy); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(mx, my, cx, cy); ctx.stroke();
  ctx.restore();
}

function dogCollarPos(x, g, s, breed, facing = 1, sit = 0) {
  const map = {
    golden: { cx: 48, cy: -94 - sit * 22 },
    pug: { cx: 34, cy: -74 - sit * 14 },
    corgi: { cx: 42, cy: -68 - sit * 12 },
    beagle: { cx: 40, cy: -84 - sit * 18 }
  };
  const p = map[breed] || map.golden;
  return { x: x + p.cx * s * facing, y: g + p.cy * s };
}

function drawSweaterClip(col, trim, style, w, h, cx, cy) {
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, cy, w, h, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = col;
  ctx.fillRect(cx - w - 10, cy - h - 10, w * 2 + 20, h * 2 + 20);
  if (style === 'stripe') {
    for (let sx = -w + 4; sx < w; sx += 22) {
      ctx.fillStyle = trim; ctx.fillRect(cx + sx, cy - h, 8, h * 2);
    }
    ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fillRect(cx - w, cy + h * 0.25, w * 2, 10);
  } else if (style === 'turtle') {
    ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(cx - w, cy - h, 26, h * 2);
    ctx.fillStyle = trim; ctx.fillRect(cx + w * 0.35, cy - h, 24, h * 2);
    for (let x = -w + 10; x < w; x += 18) line([[cx + x, cy - h], [cx + x, cy + h]], 3, 'rgba(0,0,0,0.12)');
  } else if (style === 'argyle') {
    ctx.fillStyle = trim;
    for (let i = -2; i <= 2; i++) poly([[cx + i * 26, cy - 20], [cx + i * 26 + 12, cy], [cx + i * 26, cy + 20], [cx + i * 26 - 12, cy]], trim, 0);
  } else if (style === 'cable') {
    for (let i = -2; i <= 2; i++) {
      ctx.strokeStyle = trim; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx + i * 20, cy - h); ctx.quadraticCurveTo(cx + i * 20 + 8, cy, cx + i * 20, cy + h); ctx.stroke();
    }
  }
  ctx.fillStyle = trim;
  ctx.fillRect(cx - w - 4, cy + h * 0.56, w * 2 + 8, 12);
  ctx.restore();
}

function drawDog(x, g, s, breed, t, o = {}) {
  const f = o.facing || 1;
  const wag = Math.sin(t * (o.wag || 12)) * (o.wagAmp || 0.35);
  const sit = clamp(o.sit || 0, 0, 1);
  const walk = o.walk ? Math.sin(t * (o.walkSp || 14)) : 0;
  const bounce = o.walk ? Math.abs(Math.cos(t * (o.walkSp || 14))) * 9 : 0;
  const pawLift = clamp(o.pawLift || 0, 0, 1);
  const happy = !!o.happy;
  const col = o.collarCol || (breed === 'pug' ? '#3d7a5a' : breed === 'beagle' ? '#2a8fb0' : '#d7283a');

  if (o.halo) {
    drawRadialGlow(x + 26 * s * f, g - 108 * s, 165 * s * (o.haloScale || 1), 'rgba(255,224,116,0.58)', 'rgba(255,210,80,0)');
  }

  ctx.save();
  ctx.translate(x, g);
  ctx.scale(s * f, s);
  const shW = breed === 'pug' ? 68 : breed === 'corgi' ? 76 : 84;
  oval(0, 5, shW, 14, 'rgba(10,8,16,0.25)', 0);
  ctx.translate(0, -bounce);

  if (breed === 'golden') {
    W(() => {
      ctx.translate(-68, -82 + sit * 30);
      ctx.rotate(-0.6 + wag);
      ctx.fillStyle = '#e6a84c'; ctx.beginPath();
      ctx.moveTo(0, 0); ctx.quadraticCurveTo(-52, -32, -88, -14); ctx.quadraticCurveTo(-54, 24, 0, 16); ctx.closePath();
      ctx.fill(); ink(6); ctx.stroke();
    });
    const backLeg = walk * 16;
    if (sit > 0.2) oval(-42, -20, 28, 17, '#cf8f3a', 6, -0.2);
    else { box(-54 + backLeg, -58, 22, 58, 10, '#cf8f3a', 6); box(24 - backLeg, -58, 22, 58, 10, '#cf8f3a', 6); }
    W(() => {
      ctx.translate(0, -78 + sit * 12); ctx.rotate(-sit * 0.42);
      oval(-6, 0, 72, 42, '#e6a84c', 7);
      oval(44, 6, 36, 34, '#f7e2b5', 5);
    });
    if (sit <= 0.2) box(-38 - backLeg, -54, 24, 54, 11, '#e6a84c', 6);
    if (pawLift > 0.05) {
      W(() => { ctx.translate(38, -76); ctx.rotate(lerp(0, -1.05, pawLift)); box(-11, 0, 22, 58, 10, '#f0bb66', 6); oval(4, 60, 16, 10, '#f7e2b5', 5); });
    } else box(34 + backLeg, -58, 24, 58, 11, '#f0bb66', 6);
    oval(48, -94 - sit * 22, 24, 9, col, 5, 0.28);
    disc(66, -78 - sit * 22, 8, '#ffc94a', 4);
    W(() => {
      ctx.translate(64, -128 - sit * 22); ctx.rotate((o.headRot || 0) - Math.sin(t * 3) * 0.03);
      oval(-18, -8, 22, 38, '#cc8934', 6, 0.25);
      oval(0, 0, 46, 40, '#e6a84c', 7);
      oval(34, 8, 28, 20, '#f2ca7d', 6);
      disc(55, 2, 11, '#261b18', 4);
      oval(-20, 6, 18, 36, '#d9963e', 6, 0.2);
      oval(28, 22, 10, happy ? 16 : 12, '#ff7b8a', 4, 0.2);
      if (happy) { ctx.strokeStyle = '#141216'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(14, -8, 8, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
      else { disc(14, -8, 6.5, '#141216', 0); disc(16, -10, 2.3, '#fff', 0); }
      ctx.fillStyle = 'rgba(234,142,110,0.6)'; ctx.beginPath(); ctx.ellipse(4, 10, 10, 5.5, 0, 0, Math.PI * 2); ctx.fill();
      line([[34, 18], [46, 14]], 4, '#141216');
    });
  } else if (breed === 'pug') {
    W(() => {
      ctx.translate(-54, -76 + sit * 22); ctx.rotate(wag * 0.6);
      ctx.strokeStyle = '#141216'; ctx.lineWidth = 17; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(-4, -14, 17, 0.4, Math.PI * 1.95); ctx.stroke();
      ctx.strokeStyle = '#d9b88c'; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.arc(-4, -14, 17, 0.4, Math.PI * 1.95); ctx.stroke();
    });
    const st = walk * 12;
    if (sit > 0.2) oval(-34, -18, 22, 14, '#c4a174', 5.5, -0.2);
    else { box(-44 + st, -42, 19, 42, 9, '#c4a174', 5.5); box(20 - st, -42, 19, 42, 9, '#c4a174', 5.5); }
    W(() => {
      ctx.translate(0, -64 + sit * 8); ctx.rotate(-sit * 0.3);
      oval(-4, 0, 56, 42, '#d9b88c', 7);
      oval(-8, 12, 34, 24, '#ead2ae', 0);
    });
    if (sit <= 0.2) box(-30 - st, -40, 20, 40, 9, '#d9b88c', 5.5);
    if (pawLift > 0.05) {
      W(() => { ctx.translate(30, -56); ctx.rotate(lerp(0, -1.05, pawLift)); box(-9, 0, 19, 44, 9, '#e0c296', 5.5); });
    } else box(26 + st, -40, 20, 40, 9, '#e0c296', 5.5);
    oval(34, -74 - sit * 14, 24, 9, col, 5, 0.2);
    disc(48, -60 - sit * 14, 7, '#ffc94a', 4);
    W(() => {
      ctx.translate(46, -102 - sit * 14); ctx.rotate(o.headRot || 0);
      oval(0, 0, 42, 38, '#d9b88c', 7);
      poly([[-30, -28], [-8, -32], [-22, -4]], '#4f3c32', 5);
      poly([[22, -30], [42, -16], [28, -2]], '#4f3c32', 5);
      oval(16, 10, 26, 20, '#4f3c32', 6);
      line([[-12, -20], [18, -20]], 3.5, '#6d5446');
      line([[-8, -12], [14, -12]], 3.5, '#6d5446');
      disc(26, 4, 8, '#141216', 0);
      oval(18, 26, 8, happy ? 12 : 9, '#ff7b8a', 3.5);
      if (happy) { [-4, 30].forEach(ex => { ctx.strokeStyle = '#141216'; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(ex, -4, 7, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }); }
      else {
        disc(-4, -4, 11.5, '#141216', 0); disc(-1, -7, 3.8, '#fff', 0);
        disc(30, -3, 10.5, '#141216', 0); disc(33, -6, 3.5, '#fff', 0);
      }
    });
  } else if (breed === 'corgi') {
    const sw = o.sweater;
    const st = walk * 11;
    disc(-62, -62 + sit * 18 + Math.abs(wag) * 6, 14, '#f7f1de', 5.5);
    if (sit > 0.2) oval(-40, -16, 22, 13, '#e08e3d', 5.5, -0.15);
    else { box(-48 + st, -34, 19, 34, 9, '#cf7d2f', 5.5); box(24 - st, -34, 19, 34, 9, '#cf7d2f', 5.5); }
    W(() => {
      ctx.translate(0, -56 + sit * 10); ctx.rotate(-sit * 0.28);
      oval(-4, 0, 66, 34, '#e08e3d', 7);
      oval(14, 18, 44, 16, '#f7f1de', 0);
      if (sw) {
        drawSweaterClip(sw.col, sw.trim, sw.style, 48, 36, -6, -1);
        ctx.strokeStyle = '#141216'; ctx.lineWidth = 6.5;
        ctx.beginPath(); ctx.ellipse(-6, -1, 48, 36, 0, 0, Math.PI * 2); ctx.stroke();
        if (sw.style === 'turtle') { box(22, -32, 22, 52, 8, sw.trim, 5.5); }
      }
      ctx.strokeStyle = '#141216'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.ellipse(-4, 0, 66, 34, 0, 0, Math.PI * 2); ctx.stroke();
    });
    if (sit <= 0.2) box(-34 - st, -32, 21, 32, 9, '#f7f1de', 5.5);
    if (pawLift > 0.05) {
      W(() => { ctx.translate(32, -46); ctx.rotate(lerp(0, -1.0, pawLift)); box(-9, 0, 20, 44, 9, '#f7f1de', 5.5); });
    } else box(30 + st, -32, 21, 32, 9, '#f7f1de', 5.5);
    if (!sw) oval(42, -68 - sit * 12, 20, 8, col, 4.5, 0.22);
    W(() => {
      ctx.translate(54, -92 - sit * 12); ctx.rotate(o.headRot || 0);
      poly([[-24, -18], [-38, -68], [-2, -34]], '#e08e3d', 6);
      poly([[-20, -24], [-30, -56], [-10, -32]], '#f2b8a8', 0);
      poly([[8, -28], [26, -66], [30, -16]], '#e08e3d', 6);
      poly([[12, -26], [22, -52], [24, -22]], '#f2b8a8', 0);
      oval(0, 0, 40, 34, '#e08e3d', 7);
      oval(16, 10, 28, 20, '#f7f1de', 5);
      poly([[4, -28], [16, -28], [16, 10], [4, 10]], '#f7f1de', 0);
      disc(42, 4, 8.5, '#141216', 0);
      oval(24, 22, 8, happy ? 11 : 9, '#ff7b8a', 3.5);
      if (happy) { ctx.strokeStyle = '#141216'; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(10, -8, 6.5, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
      else { disc(10, -8, 6.2, '#141216', 0); disc(12, -10, 2.2, '#fff', 0); }
      ctx.fillStyle = 'rgba(234,142,110,0.6)'; ctx.beginPath(); ctx.ellipse(-2, 8, 8.5, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    });
  } else {
    W(() => {
      ctx.translate(-58, -74 + sit * 26); ctx.rotate(-0.45 + wag);
      line([[0, 0], [-22, -58]], 16, '#141216');
      line([[0, 0], [-14, -36]], 9, '#2a262c');
      line([[-14, -36], [-22, -58]], 9, '#f7f1de');
    });
    const st = walk * 14;
    if (sit > 0.2) oval(-38, -18, 24, 15, '#e8e0cc', 5.5, -0.2);
    else { box(-48 + st, -50, 19, 50, 9, '#e8e0cc', 5.5); box(22 - st, -50, 19, 50, 9, '#e8e0cc', 5.5); }
    W(() => {
      ctx.translate(0, -68 + sit * 12); ctx.rotate(-sit * 0.36);
      oval(-4, 0, 64, 36, '#f7f1de', 7);
      ctx.save(); ctx.beginPath(); ctx.ellipse(-4, 0, 62, 34, 0, 0, Math.PI * 2); ctx.clip();
      oval(-16, -24, 42, 30, '#2a262c', 0);
      oval(38, -10, 32, 26, '#c97e42', 0);
      ctx.restore();
      ctx.strokeStyle = '#141216'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.ellipse(-4, 0, 64, 36, 0, 0, Math.PI * 2); ctx.stroke();
    });
    if (sit <= 0.2) box(-34 - st, -46, 21, 46, 10, '#f7f1de', 5.5);
    if (pawLift > 0.05) {
      W(() => { ctx.translate(32, -64); ctx.rotate(lerp(0, -1.0, pawLift)); box(-9, 0, 20, 50, 9, '#f7f1de', 5.5); });
    } else box(28 + st, -50, 21, 50, 10, '#f7f1de', 5.5);
    oval(40, -84 - sit * 18, 22, 8.5, col, 5, 0.25);
    disc(56, -68 - sit * 18, 7.5, '#ffc94a', 4);
    W(() => {
      ctx.translate(54, -112 - sit * 18); ctx.rotate((o.headRot || 0) - (o.lookUp ? 0.24 : 0));
      oval(-18, 8, 20, 44, '#8f5228', 6, 0.18);
      oval(0, 0, 42, 36, '#c97e42', 7);
      oval(30, 8, 24, 18, '#f7f1de', 5.5);
      disc(48, 2, 9.5, '#141216', 0);
      oval(-22, 12, 18, 42, '#a86432', 6, 0.16);
      oval(24, 20, 8.5, happy ? 12 : 9, '#ff7b8a', 3.5);
      if (happy) { ctx.strokeStyle = '#141216'; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(10, -8, 7, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
      else { disc(10, -8, 6.8, '#141216', 0); disc(12, -10, 2.5, '#fff', 0); }
    });
  }
  ctx.restore();
}

function drawStreetLamp(x, g, h = 560, glowA = 0.42, glowCol = '255,212,126') {
  W(() => {
    drawRadialGlow(x, g - h + 16, 260, `rgba(${glowCol},${glowA})`, `rgba(${glowCol},0)`);
    box(x - 22, g - 34, 44, 38, 8, '#23202a', 5);
    box(x - 10, g - h, 20, h - 28, 4, '#2a2834', 6);
    poly([[x - 36, g - h - 26], [x + 36, g - h - 26], [x + 26, g - h + 26], [x - 26, g - h + 26]], '#fff0b0', 6);
    poly([[x - 48, g - h - 26], [x, g - h - 56], [x + 48, g - h - 26]], '#23202a', 6);
  });
}

function drawSidewalk(yTop, scrollX = 0, slabCol = '#cfc6b8', edgeCol = '#a3998b', roadCol = '#3b3c4a') {
  ctx.fillStyle = slabCol; ctx.fillRect(-440, yTop, 1960, 440);
  line([[-440, yTop], [1520, yTop]], 7, '#141216');
  ctx.strokeStyle = 'rgba(20,18,22,0.18)'; ctx.lineWidth = 6; ctx.beginPath();
  for (let i = 0; i < 12; i++) {
    const x = posMod(i * 220 - scrollX, 2640) - 520;
    ctx.moveTo(x, yTop); ctx.lineTo(x - 110, yTop + 310);
  }
  ctx.moveTo(-440, yTop + 145); ctx.lineTo(1520, yTop + 145);
  ctx.stroke();
  ctx.fillStyle = edgeCol; ctx.fillRect(-440, yTop + 310, 1960, 40);
  line([[-440, yTop + 310], [1520, yTop + 310]], 6, '#141216');
  ctx.fillStyle = roadCol; ctx.fillRect(-440, yTop + 350, 1960, 620);
  line([[-440, yTop + 350], [1520, yTop + 350]], 7, '#141216');
}

function drawHydrant(x, g, s = 1) {
  at(x, g, s, () => {
    oval(0, 4, 46, 12, 'rgba(10,8,16,0.24)', 0);
    box(-44, -18, 88, 22, 6, '#9e1c28', 6);
    box(-30, -112, 60, 96, 12, '#d7283a', 7);
    dome(0, -112, 30, '#d7283a', 7);
    disc(0, -148, 12, '#b01e2c', 6);
    [-38, 38].forEach(dx => box(dx - 11, -86, 22, 24, 5, '#b01e2c', 5));
    disc(0, -68, 14, '#e6b85c', 5);
  });
}

function drawSunsetBlvd(t, scroll = 0) {
  fillSky([[0, '#271947'], [0.24, '#6b2f61'], [0.44, '#cb5a65'], [0.60, '#ffbd7a'], [1, '#ffe2a4']]);
  drawStars(t, 0.55);
  drawSun(t, 820, 820, 74, '#fff1be', 'rgba(255,196,120,0.52)');
  drawClouds(t, 'rgba(255,214,195,0.42)', -20);
  drawRidge(1150, 110, 0.0055, 1.2, '#4a3052');
  for (const b of CITY_BLD) {
    const x = posMod(b.x - scroll * 0.42, 3360) - 520;
    const y = 1480 - b.h;
    box(x, y, b.w, b.h + 10, 4, b.col, 7);
    box(x - 10, y - 18, b.w + 20, 26, 4, '#3a2b3d', 6);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
      const lit = ((b.wins + r * 3 + c) % 3) !== 0;
      box(x + 30 + c * 92, y + 48 + r * 102, 62, 74, 6, lit ? '#ffdf8c' : '#3d334c', 5);
    }
  }
  drawSidewalk(1480, scroll, '#cfc6b8', '#9c9286', '#3a384a');
  const lampX = posMod(110 - scroll * 0.7, 1750) - 340;
  drawStreetLamp(lampX, 1500, 620, 0.45);
  at(950, 1400, 0.88, () => {
    box(-10, -240, 20, 244, 4, '#2b242c', 6);
    box(-110, -330, 220, 96, 14, '#1e4d43', 7);
    box(-98, -318, 196, 72, 10, 'rgba(255,201,74,0.14)', 3.5);
    word('LA TABLE', 0, -280, 36, '#ffe08a');
    drawRadialGlow(0, -280, 120, 'rgba(255,212,110,0.3)', 'rgba(255,212,110,0)');
  });
}

function drawEntryway(t) {
  drawRoom(t, { wall: '#547e7c', panel: '#3d5e5d', rail: '#7da8a5', floor: '#9c6e46', floorY: 1440, gx: 540, gy: 920, glow: 'rgba(255,220,150,0.45)' });
  box(340, 640, 400, 800, 8, '#f0e4cc', 8);
  box(366, 666, 348, 774, 0, '#ffbd7a', 6);
  drawRadialGlow(540, 980, 320, 'rgba(255,235,165,0.65)', 'rgba(255,190,100,0)');
  poly([[366, 1440], [714, 1440], [1020, 1890], [60, 1890]], 'rgba(255,224,140,0.22)', 0);
  poly([[366, 666], [190, 740], [190, 1520], [366, 1440]], '#7c4c30', 8);
  disc(222, 1110, 12, '#ffc94a', 4);
  at(170, 910, 1, () => { box(-96, -78, 192, 156, 8, '#f7f1de', 7); heart(0, 8, 0.95, LOVE); }, 0);
  box(836, 760, 180, 34, 8, '#7c4c30', 6);
  [870, 926, 982].forEach(x => disc(x, 796, 9, '#ffc94a', 4));
  poly([[864, 796], [892, 796], [908, 1020], [858, 1004]], '#d75c4a', 6);
  box(864, 1240, 96, 200, 10, '#3a6e7c', 7);
  drawLamp(540, 560, t, '#2f5a4a');
  poly([[260, 1520], [820, 1520], [920, 1790], [160, 1790]], '#b8624a', 7);
  for (let i = 0; i < 6; i++) line([[240 + i * 116, 1520], [180 + i * 144, 1790]], 4, 'rgba(255,235,205,0.28)');
  word('WELCOME', 540, 1658, 44, '#f7f1de');
}

function drawParkSidewalk(t) {
  fillSky([[0, '#3b2c63'], [0.28, '#9e5274'], [0.50, '#ed9774'], [0.68, '#ffdca0'], [1, '#ffe9b8']]);
  drawSun(t, 280, 860, 68, '#fff2c2', 'rgba(255,200,130,0.48)');
  drawClouds(t, 'rgba(255,220,210,0.45)', 0);
  drawRidge(1210, 75, 0.005, 0.8, '#6a7c58');
  for (let i = 0; i < 8; i++) drawTree(-220 + i * 210, 1280 + (i % 2) * 26, 1.05 + (i % 3) * 0.14, ['#d9783e', '#c95346', '#698a4a', '#e3a244'][i % 4]);
  ctx.fillStyle = '#738f52'; ctx.fillRect(-440, 1270, 1960, 220);
  box(-440, 1290, 1960, 18, 0, '#23202a', 5);
  box(-440, 1450, 1960, 20, 0, '#23202a', 5);
  for (let x = -400; x <= 1480; x += 48) line([[x, 1290], [x, 1466]], 7, '#23202a');
  drawSidewalk(1470, 0, '#d9d0c1', '#a69c8c', '#4a4754');
  drawStreetLamp(865, 1495, 580, 0.44);
  for (const p of PETALS) {
    const px = posMod(p.x + t * 55, 1400) - 160, py = 650 + posMod(p.y * 1000 + t * 90, 1100);
    oval(px, py, p.r, p.r * 0.55, p.col, 3, t * 2 + p.ph);
  }
}

function drawBodegaCorner(t) {
  fillSky([[0, '#362759'], [0.35, '#8c4b6e'], [0.65, '#de826c'], [1, '#ffc88e']]);
  ctx.fillStyle = '#a8584a'; ctx.fillRect(-440, 560, 1960, 940);
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  for (let r = 0; r < 14; r++) for (let c = 0; c < 14; c++) ctx.fillRect(-420 + c * 150 + (r % 2) * 75, 590 + r * 66, 128, 44);
  box(40, 880, 540, 480, 10, '#ffdf92', 8);
  drawRadialGlow(310, 1120, 340, 'rgba(255,215,120,0.34)', 'rgba(255,215,120,0)');
  line([[310, 880], [310, 1360]], 8, '#3a2b2b');
  [120, 210, 400, 490].forEach(x => box(x - 24, 1240, 48, 92, 8, ['#4f8446', '#d7283a', '#f0b93e'][x % 3], 5));
  box(95, 988, 430, 88, 12, '#1e4d43', 7);
  word('BODEGA 24H', 310, 1032, 42, '#ffe08a');
  box(670, 910, 300, 570, 10, '#3b2c2a', 8);
  box(700, 940, 240, 260, 8, '#ffdca0', 6);
  for (let i = 0; i < 12; i++) {
    const ax = -80 + i * 96;
    poly([[ax, 760], [ax + 96, 760], [ax + 96, 900], [ax, 900]], i % 2 ? '#f5efe2' : '#d7283a', 6);
    disc(ax + 48, 900, 48, i % 2 ? '#f5efe2' : '#d7283a', 6);
  }
  drawSidewalk(1475, 0, '#ccc2b2', '#9c9282', '#3d3c4a');
  box(585, 1300, 130, 175, 8, '#262b30', 7);
  word('FRESH', 650, 1352, 24, '#ffe89a');
  line([[610, 1390], [690, 1390]], 4, '#fff');
  line([[610, 1418], [676, 1418]], 4, '#fff');
}

function drawCrosswalk(t) {
  fillSky([[0, '#191c45'], [0.35, '#462e66'], [0.60, '#7d446c'], [1, '#b56e78']]);
  drawStars(t, 0.8);
  for (const sh of SHOPS) {
    box(sh.x, 1450 - sh.h, sh.w, sh.h + 10, 4, sh.col, 7);
    box(sh.x + 18, 1220, sh.w - 36, 190, 8, '#ffda8c', 6);
    poly([[sh.x - 6, 1140], [sh.x + sh.w + 6, 1140], [sh.x + sh.w + 18, 1225], [sh.x - 18, 1225]], sh.awn, 6);
  }
  line([[-440, 740], [260, 800], [820, 760], [1520, 820]], 5, '#141216');
  for (let i = 0; i < 14; i++) {
    const bx = -220 + i * 116, by = 770 + Math.sin(i * 1.1) * 26;
    drawRadialGlow(bx, by, 56, 'rgba(255,216,126,0.38)', 'rgba(255,216,126,0)');
    disc(bx, by, 10, '#fff2b8', 3.5);
  }
  ctx.fillStyle = '#c2b9ac'; ctx.fillRect(-440, 1430, 1960, 96);
  line([[-440, 1430], [1520, 1430]], 7, '#141216');
  ctx.fillStyle = '#2d3040'; ctx.fillRect(-440, 1524, 1960, 820);
  line([[-440, 1524], [1520, 1524]], 7, '#141216');
  for (let i = 0; i < 7; i++) {
    const bx = -100 + i * 204;
    poly([[bx, 1546], [bx + 124, 1546], [bx + 152, 1890], [bx - 28, 1890]], '#eae4d8', 5);
  }
}

function drawBokehPlate(t, cold = false) {
  fillSky(cold ? [[0, '#0b142c'], [0.45, '#17284a'], [1, '#263d66']] : [[0, '#221a3d'], [0.42, '#4a3260'], [1, '#704958']]);
  for (const b of BOKEH) {
    const bx = b.x + Math.sin(t * b.sp + b.ph) * 18;
    const col = cold ? (b.warm ? '115,195,255' : '165,215,255') : (b.warm ? '255,198,118' : '228,136,162');
    drawRadialGlow(bx, b.y, b.r, `rgba(${col},0.26)`, `rgba(${col},0)`);
  }
  drawRadialGlow(540, 1080, 560, cold ? 'rgba(130,205,255,0.22)' : 'rgba(255,216,136,0.34)', 'rgba(255,216,136,0)');
}

function s01(t) {
  const u = easeOut3(rango(t, 0, 0.44));
  const hi = t >= B.gf;
  const h = hi ? hop(t, 10, 34, 0.2) : 0;
  const scroll = Math.max(0, (t - 0.44) * 320);
  const hx = lerp(-330, 355, u), gx = lerp(15, 685, u);
  const holdP = { x: (hx + gx) * 0.5, y: 1520 - h * 0.35 };
  W(() => {
    const z = lerp(1.44, 1.04, u);
    const px = lerp(240, 540, u);
    applyCam(ctx, z, px, 1280, shakeAt(t, 0.42, 0.36, 14));
    drawSunsetBlvd(t, scroll);
    drawDust(hx - 40, 1690, rango(t, 0.26, 0.92), 1.05, '232,196,158');
    drawDust(gx - 40, 1690, rango(t, 0.26, 0.92), 0.95, '232,196,158');
    drawByDepth([
      [1680, () => who(hx, 1680, 1.18, {
        ...HIM, expr: 'happy', lookX: 1, moving: true, walkPhase: t * (u < 1 ? 22 : 13),
        bodyLean: u < 1 ? 0.16 : 0.05,
        frontArm: armTo('front', -96, -68 + Math.sin(t * 13) * 14),
        holdFront: () => drawResCard(0.75, -0.18),
        backArm: reachTo(hx, 1680, 1.18, 1, 'back', holdP.x, holdP.y, 18)
      })],
      [1681, () => who(gx, 1680 - h, 1.18, {
        ...HER, expr: 'happy', lookX: 1, moving: true, walkPhase: t * (u < 1 ? 22 : 13) + 1.2,
        bodyLean: u < 1 ? 0.16 : 0.04,
        frontArm: reachTo(gx, 1680 - h, 1.18, 1, 'front', holdP.x, holdP.y, -18),
        backArm: armTo('back', hi ? 128 : 96, hi ? -206 : -96)
      })]
    ]);
    if (u < 0.96) drawStreaks(t, 0.85 * (1 - u), 1);
    if (hi) hearts(t, 540, 1140, 4, 0.85);
    ctx.fillStyle = '#1b1626';
    poly([[-440, 1940], [180, 1840], [180, 2320], [-440, 2320]], '#1b1626', 0);
    poly([[1520, 1940], [900, 1840], [900, 2320], [1520, 2320]], '#1b1626', 0);
  });
}

function s02(t) {
  const slide = easeOut3(rango(t, 1.32, 1.56));
  const conf = t >= B.seven1;
  const rot = -0.025 + Math.sin(t * 2.6) * 0.014;
  W(() => {
    cam(t, 1.32, 2.54, 1.0, 1.07, 1080, shakeAt(t, B.seven1, 0.34, 12));
    drawBurst(t, '#6e2d40', '#873850', 540, 1185);
    [[118, 840], [952, 930], [126, 1490], [956, 1520]].forEach(([x, y], i) => heart(x, y + Math.sin(t * 3 + i) * 20, 1.05, i % 2 ? '#ffccd7' : '#ffe6a6', rot * 3));
    phone(540, 1185 + (1 - slide) * 680, 1.24, rot, () => {
      ctx.fillStyle = '#1e4d43'; ctx.fillRect(0, 0, 388, 178);
      line([[0, 178], [388, 178]], 6, '#141216');
      word('LA TABLE', 194, 96, 48, '#ffe28a');
      word('RESERVATION', 194, 142, 24, '#bfe3d8');
      box(28, 212, 332, 210, 22, '#ffffff', 5);
      word('TONIGHT', 194, 260, 34, '#1e4d43');
      word('2 GUESTS • PATIO', 194, 314, 30, '#141216');
      word('No late arrivals pls', 194, 372, 26, '#8f6b5a');
      ctx.strokeStyle = '#c4b8a6'; ctx.lineWidth = 4; ctx.setLineDash([10, 10]);
      line([[40, 456], [348, 456]], 4, '#c4b8a6'); ctx.setLineDash([]);
      if (!conf) {
        box(46, 502, 296, 146, 24, '#ebe4d6', 5);
        word('7:00 PM', 194, 575, 64, '#7d756b');
      } else {
        const pu = pop(t, B.seven1, 0.28);
        at(194, 575, pu, () => {
          box(-156, -78, 312, 156, 26, '#2e7d58', 6);
          word('7:00 PM', 0, -14, 62, '#ffffff');
          word('CONFIRMED ✓', 0, 40, 28, '#d4ffe2');
        });
        [[-146, -92], [146, -96], [-138, 92], [140, 90]].forEach(([sx, sy], i) => drawSparkle(194 + sx, 575 + sy, 18 * pu, '#ffe88a', 3, t * 2 + i));
      }
      box(46, 700, 296, 72, 36, '#3f8fb5', 5);
      word('12 MIN WALK', 194, 738, 28, '#ffffff');
    });
  });
}

function s03(t) {
  const gl = t >= B.early ? smooth(rango(t, B.early, B.early + 0.35)) : 0;
  const h = hop(t, 9, 24, 0.4);
  W(() => {
    cam(t, 2.54, 3.80, 1.0, 1.08, 1230, shakeAt(t, B.early, 0.26, 9));
    drawEntryway(t);
    drawByDepth([
      [1680, () => who(375, 1680, 1.18, {
        ...HIM, expr: 'happy', lookX: 1, lookY: 0, moving: true, walkPhase: t * 11,
        backArm: armTo('back', 102, -146 + Math.sin(t * 7) * 5, 22),
        holdBack: () => drawGoldWatch(1.0, gl),
        frontArm: armTo('front', -94, -46)
      })],
      [1681, () => who(730, 1680 - h, 1.18, {
        ...HER, expr: 'happy', lookX: 1, moving: true, walkPhase: t * 11 + 1.5,
        backArm: armTo('back', 112, -162 - h * 0.4),
        frontArm: armTo('front', -96, -138 - h * 0.3)
      })]
    ]);
  });
  badge(t, B.early, '6:35 PM', '#7bea8a', 76, -0.02);
}

function s04(t) {
  const spot = t >= B.spots;
  const halo = t >= B.retriever;
  const kneelU = t >= B.drops ? easeOut3(rango(t, B.drops, B.knees)) : 0;
  const slam = t >= B.knees;
  const z = t < B.sheDrops ? lerp(1.0, 1.05, smooth(rango(t, 3.80, B.sheDrops))) : lerp(1.05, 1.12, smooth(rango(t, B.sheDrops, B.knees + 0.15)));
  const px = t < B.sheDrops ? 540 : lerp(540, 535, smooth(rango(t, B.sheDrops, B.knees + 0.15)));
  const py = t < B.sheDrops ? 1280 : lerp(1280, 1425, smooth(rango(t, B.sheDrops, B.knees + 0.15)));
  const hx = lerp(145, 205, easeOut3(rango(t, 3.80, 4.15)));
  const gx = spot ? lerp(420, 505, kneelU) : lerp(340, 420, easeOut3(rango(t, 3.80, B.spots)));
  const owHand = rigHand(895, 1625, 0.90, -1, 90, -56);
  const dogCol = dogCollarPos(685, 1700, 1.18, 'golden', -1, 0.15);

  W(() => {
    applyCam(ctx, z, px, py, shakeAt(t, B.knees, 0.38, 16));
    drawParkSidewalk(t);
    drawByDepth([
      [1625, () => who(895, 1625, 0.90, {
        ...OWNER1, facing: -1, expr: 'happy', lookX: 1,
        frontArm: armTo('front', -94, -148, 28),
        holdFront: () => drawCoffeeCup(0.95),
        backArm: armTo('back', 90, -56)
      })],
      [1650, () => who(hx, 1650, 0.96, {
        ...(slam ? dead(HIM) : { ...HIM, expr: spot ? 'shock' : 'happy' }),
        lookX: 1, moving: !spot, walkPhase: t * 14,
        bodyLean: spot ? -0.05 : 0.04,
        frontArm: armTo('front', -86, -12),
        holdFront: () => drawResCard(0.7, slam ? 0.55 : 0.1),
        backArm: armTo('back', slam ? 88 : 94, slam ? -128 : -32),
        holdBack: slam ? () => drawGoldWatch(1.05, 0) : undefined
      })],
      [1695, () => drawKneeling(gx, 1695, 1.02, kneelU, {
        ...HER, expr: spot ? 'happy' : 'happy', lookX: 1, lookY: slam ? 1 : 0,
        moving: !spot, walkPhase: t * 14 + 1.2,
        bodyLean: kneelU > 0 ? lerp(0.05, 0.24, kneelU) : 0.04,
        backArm: kneelU > 0.2
          ? armTo('back', 142, lerp(-148, -94, kneelU), 12)
          : armTo('back', spot ? 132 : 96, spot ? -156 : -54),
        frontArm: kneelU > 0.2
          ? armTo('front', lerp(-86, 118, kneelU), lerp(-32, -106, kneelU), 28)
          : armTo('front', -88, -28)
      })],
      [1699, () => drawLeash(owHand.x, owHand.y, dogCol.x, dogCol.y, '#d7283a', 42)],
      [1700, () => {
        drawDog(685, 1700, 1.18, 'golden', t, {
          facing: -1, wag: slam ? 26 : 14, wagAmp: slam ? 0.58 : 0.38,
          happy: slam, sit: 0.15, halo: halo, haloScale: halo ? (1 + 0.12 * Math.sin(t * 7)) : 1
        });
      }]
    ]);
    if (spot && !slam) {
      at(gx + 14, 1218, pop(t, B.spots, 0.25), () => word('!', 0, 0, 96, '#ffc94a'));
    }
    if (slam) {
      drawDust(gx - 78, 1696, rango(t, B.knees, B.knees + 0.55), 0.42, '220,205,180');
      drawDust(gx + 16, 1696, rango(t, B.knees, B.knees + 0.55), 0.42, '220,205,180');
      hearts(t, 610, 1380, 5, 0.88);
    }
  });
}

function s05(t) {
  const drift = Math.max(0, t - 6.85);
  W(() => {
    cam(t, 6.85, 8.05, 1.0, 1.05, 1120);
    drawBokehPlate(t, false);
    seat(540, 2000, 2.55, {
      ...dead(HIM), blink: 0,
      frontArm: armTo('front', -94, -52),
      holdFront: () => drawResCard(0.82, 0.35),
      backArm: armTo('back', 94, 0)
    });
    W(() => {
      ctx.strokeStyle = '#e6a84c'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(410, 1752); ctx.quadraticCurveTo(428, 1764, 420, 1790); ctx.stroke();
      const fx = 740 + Math.sin(drift * 3.5) * 28, fy = 1380 + drift * 110;
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.quadraticCurveTo(fx + 24, fy + 16, fx + 8, fy + 38); ctx.stroke();
    });
  });
}

function s06(t) {
  const pugPop = t >= B.pug ? pop(t, B.pug, 0.30) : 0;
  const owHand = rigHand(915, 1620, 0.90, -1, 86, -54);
  const dogCol = dogCollarPos(695, 1708, 1.10, 'pug', -1, 0);
  const poleX = lerp(90, -260, smooth(rango(t, 8.05, 8.42)));
  W(() => {
    cam(t, 8.05, 9.35, 1.02, 1.08, 1280, shakeAt(t, B.pug, 0.32, 11));
    drawBodegaCorner(t);
    drawByDepth([
      [1620, () => who(915, 1620, 0.90, {
        ...OWNER2, facing: -1, expr: 'happy', lookX: 1,
        frontArm: armTo('front', -88, -62),
        holdFront: () => drawBroom(0.95),
        backArm: armTo('back', 86, -54)
      })],
      [1650, () => who(175, 1650, 0.96, {
        ...dead(HIM), lookX: 1, bodyLean: -0.04,
        frontArm: armTo('front', -88, -10),
        holdFront: () => drawResCard(0.7, 0.55),
        backArm: armTo('back', 86, -6)
      })],
      [1665, () => drawHydrant(824, 1665, 0.94)],
      [1692, () => drawKneeling(435, 1692, 1.02, 0.42, {
        ...HER, expr: 'happy', lookX: 1, lookY: 1, bodyLean: 0.24,
        backArm: armTo('back', 142, -96),
        frontArm: armTo('front', 102, -88)
      })],
      [1705, () => { if (pugPop > 0.1) drawLeash(owHand.x, owHand.y, dogCol.x, dogCol.y, '#3d7a5a', 52); }],
      [1708, () => {
        if (pugPop > 0.01) {
          at(695, 1708, pugPop, () => drawDog(0, 0, 1.10, 'pug', t, { facing: -1, happy: true, wag: 18 }));
        }
      }]
    ]);
    if (t >= B.pug) {
      const pu = rango(t, B.pug, B.pug + 0.55);
      drawDust(584, 1590, pu, 0.22, '245,240,235');
      at(598, 1546, pop(t, B.pug, 0.2), () => word('snrt', 0, 0, 38, '#fff7e0'), -0.14);
      hearts(t, 610, 1460, 3, 0.72);
    }
    if (poleX > -180) {
      box(poleX - 10, 740, 20, 880, 4, '#23202a', 6);
      box(poleX - 66, 700, 132, 46, 8, '#1e5c45', 5);
      word('2ND ST', poleX, 724, 24, '#ffffff');
    }
  });
  badge(t, B.block, 'BLOCK 2', '#ffc94a', 76, -0.025);
}

function s07(t) {
  const corgiDefs = [
    { t0: B.four, x: 555, g: 1698, s: 0.88, sw: CORGI_SWEATERS[0], lc: LEASH_COLS[0] },
    { t0: B.four + 0.22, x: 675, g: 1672, s: 0.84, sw: CORGI_SWEATERS[1], lc: LEASH_COLS[1] },
    { t0: B.corgis + 0.04, x: 775, g: 1726, s: 0.92, sw: CORGI_SWEATERS[2], lc: LEASH_COLS[2] },
    { t0: B.corgis + 0.26, x: 895, g: 1698, s: 0.88, sw: CORGI_SWEATERS[3], lc: LEASH_COLS[3] }
  ];
  const arrived = corgiDefs.filter(c => t >= c.t0).length;
  const totalDogs = Math.max(3, 2 + arrived);
  const spark = t >= B.sweaters;
  const owHand = rigHand(915, 1585, 0.86, -1, 90, -56);

  W(() => {
    cam(t, 9.35, 11.27, 1.07, 1.0, 1260, shakeAt(t, B.sweaters, 0.3, 10));
    drawCrosswalk(t);
    const entries = [
      [1585, () => who(915, 1585, 0.86, {
        ...OWNER3, facing: -1, expr: 'happy', lookX: 1,
        backArm: armTo('back', 90, -56),
        holdBack: () => drawLeashBundle(0.95),
        frontArm: armTo('front', -86, -34)
      })],
      [1630, () => who(145, 1630, 0.92, {
        ...dead(HIM), lookX: 1, lookY: 1,
        backArm: armTo('back', 92, -138),
        holdBack: () => drawGoldWatch(1.05, 0),
        frontArm: armTo('front', -82, -10),
        holdFront: () => drawResCard(0.68, 0.65)
      })],
      [1690, () => drawKneeling(355, 1690, 0.98, 0.72, {
        ...HER, expr: 'happy', lookX: 1,
        bodyLean: 0.16,
        backArm: armTo('back', 124, -148),
        frontArm: armTo('front', -112, -136)
      })]
    ];
    corgiDefs.forEach((c, idx) => {
      const u = easeOut3(rango(t, c.t0, c.t0 + 0.34));
      if (u <= 0) return;
      const cx = lerp(c.x + 540, c.x, u);
      const colP = dogCollarPos(cx, c.g, c.s, 'corgi', -1, 0);
      entries.push([c.g - 1, () => drawLeash(owHand.x, owHand.y, colP.x, colP.y, c.lc, 28 + idx * 10)]);
      entries.push([c.g, () => {
        drawDog(cx, c.g, c.s, 'corgi', t + idx * 0.7, {
          facing: -1, walk: true, walkSp: 15, happy: spark || u > 0.8, sweater: c.sw
        });
        if (spark) drawSparkle(cx + Math.sin(t * 9 + idx) * 14, c.g - 66 * c.s, 20 * pop(t, B.sweaters, 0.2), '#fff2a6', 3, t * 2 + idx);
      }]);
    });
    drawByDepth(entries);
    if (arrived >= 1) hearts(t, 455, 1340, 4, 0.82);
  });

  if (arrived >= 1) {
    const lastT = corgiDefs[Math.min(arrived - 1, 3)].t0;
    const bounce = pop(t, lastT, 0.24);
    drawBadgeBox(540, 540, [
      { text: `DOGS: ${totalDogs}`, font: "800 84px 'Figtree', sans-serif", size: 84, color: totalDogs >= 6 ? '#ff6a5a' : '#ffc94a' }
    ], { shadow: true, minW: 410, scale: bounce });
  }
}

const SCENES = [
  { start: 0.00, end: 1.64, fade: 0.00, fn: s01 },
  { start: 1.32, end: 2.86, fade: 0.08, fn: s02 },
  { start: 2.54, end: 4.12, fade: 0.08, fn: s03 },
  { start: 3.80, end: 7.17, fade: 0.08, fn: s04 },
  { start: 6.85, end: 8.37, fade: 0.08, fn: s05, cover: true },
  { start: 8.05, end: 9.67, fade: 0.08, fn: s06 },
  { start: 9.35, end: 11.27, fade: 0.08, fn: s07 }
];

const FLASHES = [
  [0.42, 0.18, 0.18],
  [B.seven1, 0.20, 0.22],
  [B.knees, 0.24, 0.24],
  [B.sweaters, 0.20, 0.18]
];

// ===== PART 2 =====
/* REVIEW: t=12.30s/13.64s speech bubbles MEATBALL! and Hi, I'm... cover HER's and OWNER_4's faces -> lift dog-name bubbles to (465,770) and Hi, I'm... to (845,735) above both heads; t=14.40s/15.01s HIM's pill torso bottom floats disconnected inside bottom frame -> seat HIM at (540,2120) scale 2.60 with cam py=1220 and shift fur down; t=15.64s/16.23s subtitle collides with LA TABLE awning text and 20 MIN LATE stamp covers 7:20 clock -> shift s10 cam py to 1070 and extend brick facade above subtitle line; t=21.00s/23.04s HER missing facing:-1 in drawKneeling so her arms hug backwards away from beagle -> add facing:-1 to HER */
function kneelReachTo(x, g, s, facing, kneelAmt, lean, side, X, Y, bend = 0) {
  const hipY = g - lerp(138, 68, smooth(clamp(kneelAmt, 0, 1))) * s;
  const dx = (X - x) / (s * facing), dy = (Y - hipY) / s;
  const c = Math.cos(-lean), sn = Math.sin(-lean);
  return armTo(side, dx * c - dy * sn, dx * sn + dy * c, bend);
}

function dogPawPos(x, g, s, breed, facing = 1) {
  const map = { golden: [88, -47], pug: [68, -34], corgi: [69, -22], beagle: [70, -34] };
  const p = map[breed] || map.golden;
  return { x: x + p[0] * s * facing, y: g + p[1] * s };
}

function drawBrownstoneStoop(t) {
  fillSky([[0, '#2a1f4a'], [0.30, '#6e3f67'], [0.58, '#d47c6e'], [1, '#ffc892']]);
  drawStars(t, 0.5);
  ctx.fillStyle = '#994e43'; ctx.fillRect(-440, 540, 1960, 990);
  ctx.fillStyle = 'rgba(0,0,0,0.09)';
  for (let r = 0; r < 14; r++) for (let c = 0; c < 15; c++) ctx.fillRect(-440 + c * 144 + (r % 2) * 72, 565 + r * 66, 122, 42);
  box(-440, 520, 1960, 46, 0, '#dfd4c0', 7);
  box(-440, 566, 1960, 18, 0, '#c2b59f', 5);
  box(130, 725, 250, 320, 10, '#e3d8c3', 7);
  drawWindow(255, 745, 200, 275, '#ffd78c', '#4b6e78');
  box(118, 1042, 274, 28, 6, '#dfd4c0', 6);
  box(630, 735, 310, 575, 16, '#d9ceba', 8);
  box(658, 762, 254, 108, 8, '#ffe099', 6);
  line([[785, 762], [785, 870]], 6, '#23202a');
  box(666, 886, 238, 424, 6, '#295b66', 7);
  box(694, 920, 182, 164, 8, 'rgba(0,0,0,0.14)', 5);
  box(694, 1110, 182, 164, 8, 'rgba(0,0,0,0.14)', 5);
  disc(858, 1104, 11, '#ffc94a', 4);
  drawRadialGlow(562, 916, 175, 'rgba(255,214,126,0.44)', 'rgba(255,214,126,0)');
  box(548, 892, 28, 52, 6, '#2b242c', 5);
  disc(562, 914, 14, '#fff2b8', 4);
  box(522, 1018, 80, 44, 8, '#23202a', 5);
  word('412', 562, 1041, 24, '#ffe28a');
  for (let i = 0; i < 4; i++) {
    const sy = 1300 + i * 54, sx = 630 - i * 18, sw = 310 + i * 36;
    box(sx, sy, sw, 56, 4, i % 2 ? '#cec4b4' : '#ded5c5', 6);
  }
  [[630, 1295, 576, 1510], [940, 1295, 994, 1510]].forEach(([x0, y0, x1, y1]) => {
    line([[x0, y0 - 110], [x1, y1 - 110]], 14, '#232936');
    line([[x0, y0], [x0, y0 - 110]], 10, '#232936');
    line([[x1, y1], [x1, y1 - 110]], 10, '#232936');
    disc(x1, y1 - 114, 12, '#232936', 4);
  });
  drawSidewalk(1510, 0, '#d2c8ba', '#9c9282', '#3a384a');
  at(94, 1624, 0.96, () => {
    oval(0, 4, 58, 13, 'rgba(10,8,16,0.25)', 0);
    poly([[-46, -86], [46, -86], [34, 0], [-34, 0]], '#b85c42', 6);
    box(-52, -104, 104, 24, 7, '#cc6b4d', 6);
    [[-34, -138, -0.55], [0, -158, 0], [34, -136, 0.55], [-20, -128, -0.25], [22, -126, 0.25]].forEach(([lx, ly, r]) => oval(lx, ly, 26, 44, r === 0 ? '#4f8a4b' : '#3d703b', 5, r));
  });
}

function drawBusShelterFrame(t) {
  const u = posMod((t - 13.85) * 0.65, 1.35);
  const hx = lerp(-560, 1640, u / 1.35);
  W(() => {
    ctx.globalAlpha = 0.26;
    drawRadialGlow(hx, 1340, 320, 'rgba(255,244,205,0.75)', 'rgba(255,230,175,0)');
    poly([[hx - 240, 1270], [hx + 120, 1270], [hx + 190, 1410], [hx - 170, 1410]], 'rgba(255,246,214,0.45)', 0);
    drawRadialGlow(hx - 430, 1365, 150, 'rgba(255,95,95,0.55)', 'rgba(255,80,80,0)');
  });
  ctx.fillStyle = 'rgba(145,212,255,0.09)';
  ctx.fillRect(92, 560, 896, 1380);
  poly([[160, 1780], [520, 560], [640, 560], [280, 1780]], 'rgba(220,245,255,0.10)', 0);
  poly([[620, 1780], [820, 560], [870, 560], [670, 1780]], 'rgba(220,245,255,0.07)', 0);
  box(58, 520, 38, 1480, 4, '#182438', 7);
  box(984, 520, 38, 1480, 4, '#182438', 7);
  box(40, 520, 1000, 46, 8, '#23324a', 7);
  box(870, 745, 96, 136, 14, '#2a8fb0', 6);
  box(888, 765, 60, 50, 8, '#eef6fa', 4);
  word('BUS', 918, 844, 24, '#ffffff');
}

function drawClockFace(cx, cy, r, hourVal, minVal) {
  disc(cx, cy, r + 10, '#c99e4a', 7);
  disc(cx, cy, r, '#f7f1de', 6);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    const len = i % 3 === 0 ? 15 : 8;
    line([[cx + Math.cos(a) * (r - 22), cy + Math.sin(a) * (r - 22)], [cx + Math.cos(a) * (r - 22 + len), cy + Math.sin(a) * (r - 22 + len)]], i % 3 === 0 ? 6 : 4, '#141216');
  }
  const hAng = -Math.PI / 2 + ((hourVal + minVal / 60) / 12) * Math.PI * 2;
  const mAng = -Math.PI / 2 + (minVal / 60) * Math.PI * 2;
  line([[cx, cy], [cx + Math.cos(hAng) * (r * 0.48), cy + Math.sin(hAng) * (r * 0.48)]], 9, '#141216');
  line([[cx, cy], [cx + Math.cos(mAng) * (r * 0.72), cy + Math.sin(mAng) * (r * 0.72)]], 6.5, '#d7283a');
  disc(cx, cy, 8, '#141216', 0);
}

function drawBistroExterior(t, minVal) {
  fillSky([[0, '#141830'], [0.5, '#242b47'], [1, '#313752']]);
  ctx.fillStyle = '#2d354a'; ctx.fillRect(-440, 220, 1960, 1370);
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  for (let r = -4; r < 14; r++) for (let c = 0; c < 15; c++) ctx.fillRect(-420 + c * 144 + (posMod(r, 2)) * 72, 500 + r * 72, 122, 46);
  const archPath = () => {
    ctx.beginPath();
    ctx.moveTo(165, 1580);
    ctx.lineTo(165, 1080);
    ctx.arc(540, 1080, 375, Math.PI, 0);
    ctx.lineTo(915, 1580);
    ctx.closePath();
  };
  W(() => {
    archPath(); ctx.clip();
    ctx.fillStyle = '#6d3538'; ctx.fillRect(150, 690, 780, 900);
    ctx.fillStyle = 'rgba(255,214,132,0.08)';
    for (let i = 0; i < 9; i++) ctx.fillRect(170 + i * 96, 690, 46, 900);
    drawRadialGlow(540, 1050, 460, 'rgba(255,210,120,0.52)', 'rgba(255,175,80,0)');
    [290, 790].forEach(sx => {
      drawRadialGlow(sx, 960, 145, 'rgba(255,222,140,0.46)', 'rgba(255,200,100,0)');
      box(sx - 18, 946, 36, 42, 8, '#fff0b2', 5);
    });
    drawClockFace(540, 868, 76, 7, minVal);
    const watchAng = Math.sin(t * 14) * 0.08;
    seat(540, 1435, 1.15, {
      ...WAITER, expr: 'grumpy', lookX: -1,
      frontArm: armTo('front', -112, -52),
      holdFront: () => drawMenu(0.84),
      backArm: armTo('back', 124, -126 + watchAng * 22, 18),
      holdBack: () => drawGoldWatch(1.05, minVal >= 19.5 ? 0.85 : 0)
    });
    poly([[285, 1470], [795, 1470], [820, 1620], [260, 1620]], '#f4efe2', 7);
    oval(540, 1470, 260, 32, '#fffaf0', 7);
    [378, 702].forEach(gx => {
      box(gx - 24, 1454, 48, 14, 5, '#e8e2d5', 4);
      poly([[gx - 18, 1412], [gx + 18, 1412], [gx + 14, 1452], [gx - 14, 1452]], 'rgba(205,240,255,0.75)', 4);
    });
    at(540, 1464, 1, () => {
      oval(0, 0, 36, 10, '#c99e4a', 4);
      box(-22, -32, 44, 30, 8, '#fff3d6', 5);
      oval(-14, -14, 9, 14, '#fff3d6', 0);
      oval(14, -18, 8, 12, '#fff3d6', 0);
      const fl = Math.sin(t * 19) * 3;
      drawRadialGlow(fl * 0.4, -52, 85, 'rgba(255,204,96,0.58)', 'rgba(255,180,60,0)');
      poly([[fl - 2, -68], [10, -44], [0, -34], [-10, -44]], '#ffcf5c', 3.5);
    });
    at(650, 1448, 1, () => {
      poly([[-44, 16], [-32, -34], [32, -34], [44, 16]], '#fffaf0', 5);
      word('7:00', 0, -4, 21, '#d7283a');
      word('RESV', 0, -22, 13, '#141216');
    }, 0.08);
    line([[310, 745], [310, 1580]], 11, '#1d2533');
    line([[770, 745], [770, 1580]], 11, '#1d2533');
  });
  archPath(); ink(16); ctx.stroke();
  archPath(); ctx.strokeStyle = '#c99e4a'; ctx.lineWidth = 4; ctx.stroke();
  box(138, 1574, 804, 34, 8, '#3f495e', 7);
  for (let i = 0; i < 10; i++) {
    const ax = 85 + i * 91;
    poly([[ax, 632], [ax + 91, 632], [ax + 91, 748], [ax, 748]], i % 2 ? '#154235' : '#1f5e4b', 6);
    disc(ax + 45.5, 748, 45.5, i % 2 ? '#154235' : '#1f5e4b', 6);
  }
  box(85, 622, 910, 38, 6, '#154235', 6);
  word('LA TABLE', 540, 642, 26, '#ffe28a');
  ctx.fillStyle = '#252938'; ctx.fillRect(-440, 1606, 1960, 760);
  line([[-440, 1606], [1520, 1606]], 7, '#141216');
  ctx.fillStyle = 'rgba(255,204,116,0.16)';
  poly([[200, 1608], [880, 1608], [970, 1920], [110, 1920]], 'rgba(255,204,116,0.16)', 0);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 5;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 11; c++) {
    box(-260 + c * 145 + (r % 2) * 72, 1630 + r * 62, 128, 44, 14, 'rgba(255,255,255,0.04)', 3);
  }
  at(125, 1785, 0.92, () => {
    line([[-58, -22], [-74, 18]], 10, '#141216');
    line([[58, -22], [74, 18]], 10, '#141216');
    box(-74, -226, 148, 212, 10, '#222b33', 7);
    word('TABLE', 0, -162, 32, '#ffe28a');
    word('FOR 2', 0, -120, 34, '#ffffff');
    line([[-48, -74], [48, -74]], 4, '#ffe28a');
    word('OPEN', 0, -44, 24, '#7bea8a');
  });
  at(956, 1775, 0.96, () => {
    poly([[-46, -86], [46, -86], [34, 0], [-34, 0]], '#4f3a36', 6);
    oval(0, -138, 66, 62, '#2d5c45', 7);
    oval(-18, -158, 26, 22, '#3d7a5a', 0);
  });
}

function drawParkBenchBack(x, g) {
  at(x, g, 1, () => {
    oval(0, 8, 170, 18, 'rgba(10,8,16,0.34)', 0);
    [-128, 128].forEach(lx => {
      line([[lx, -165], [lx, -64], [lx, 0]], 16, '#141216');
      line([[lx, -165], [lx, -64], [lx, 0]], 8, '#3d4758');
    });
    box(-152, -192, 304, 34, 8, '#7d4c30', 6);
    box(-152, -148, 304, 34, 8, '#8a5636', 6);
    box(-158, -100, 316, 24, 6, '#9e6440', 6);
  });
}
function drawParkBenchFront(x, g) {
  at(x, g, 1, () => {
    [-128, 128].forEach(lx => {
      line([[lx, -110], [lx, -78]], 16, '#141216');
      line([[lx, -110], [lx, -78]], 8, '#3d4758');
    });
  });
}

function drawParkBenchNight(t, glowBoost = 1) {
  fillSky([[0, '#0d1430'], [0.36, '#1e2c59'], [0.68, '#3d4672'], [1, '#585370']]);
  drawStars(t, 0.95);
  W(() => {
    drawRadialGlow(910, 720, 110, 'rgba(244,240,216,0.28)', 'rgba(244,240,216,0)');
    disc(910, 720, 44, '#f4f0d8', 0);
    disc(928, 706, 38, '#1e2c59', 0);
  });
  drawRidge(1340, 82, 0.0048, 0.9, '#1b2644');
  for (let i = 0; i < 9; i++) {
    const x = -220 + i * 210;
    box(x, 1290 - (i % 3) * 45, 110, 160 + (i % 3) * 45, 4, '#1a213b', 0);
    if (i % 2 === 0) box(x + 28, 1320 - (i % 3) * 30, 14, 14, 2, '#ffd87a', 0);
    if (i % 3 === 1) box(x + 68, 1340 - (i % 3) * 30, 14, 14, 2, '#ffe8a8', 0);
  }
  for (let i = 0; i < 7; i++) {
    const tx = i === 3 ? 115 : -240 + i * 265;
    if (tx > 380 && tx < 650) continue;
    drawTree(tx, 1465 + (i % 2) * 20, 1.38 + (i % 2) * 0.25, i % 2 ? '#233b3b' : '#2d4b42', '#26202a');
  }
  ctx.fillStyle = '#263e38'; ctx.fillRect(-440, 1455, 1960, 880);
  ctx.fillStyle = '#4c5162'; ctx.fillRect(-440, 1550, 1960, 230);
  line([[-440, 1550], [1520, 1550]], 6, '#141216');
  line([[-440, 1780], [1520, 1780]], 6, '#141216');
  drawTufts('#1b2e2a', 1805, 1945);
  W(() => {
    const coneA = clamp(0.16 * glowBoost, 0.1, 0.28);
    poly([[495, 920], [140, 1780], [850, 1780]], `rgba(255,214,126,${coneA})`, 0);
    drawRadialGlow(495, 1695, 430 * glowBoost, `rgba(255,210,120,${0.32 * glowBoost})`, 'rgba(255,190,90,0)');
  });
  drawStreetLamp(495, 1565, 650, clamp(0.56 * glowBoost, 0.3, 0.85), '255,218,128');
  for (const p of PETALS) {
    const px = posMod(p.x + t * 38, 1400) - 160, py = 740 + posMod(p.y * 960 + t * 52, 1080);
    oval(px, py, p.r * 0.85, p.r * 0.48, p.col, 2.5, t * 1.4 + p.ph);
  }
}

function s08(t) {
  const idx = t < 11.72 ? 0 : (t < B.name ? 1 : 2);
  const dogs = [
    { breed: 'golden', name: 'BARNABY!', lc: '#d7283a', t0: 11.16 },
    { breed: 'pug', name: 'MEATBALL!', lc: '#3d7a5a', t0: 11.72 },
    { breed: 'corgi', name: 'WAFFLES!', lc: LEASH_COLS[0], t0: B.name, sw: CORGI_SWEATERS[0] }
  ];
  const cur = dogs[idx];
  const isNever = t >= B.never;
  const isOwn = t >= B.owner;
  const dPop = idx === 0 ? 1 : pop(t, cur.t0, 0.24);
  const dogX = 555, dogG = 1722, dogS = 1.14;
  const paw = dogPawPos(dogX, dogG, dogS, cur.breed, -1);
  const shakeBob = Math.sin(t * 22) * 7;
  const herArm = kneelReachTo(235, 1720, 1.02, 1, 0.62, 0.22, 'back', paw.x, paw.y + shakeBob, 18);
  const owHand = rigHand(835, 1650, 1.06, -1, 92, -32);
  const dCol = dogCollarPos(dogX, dogG, dogS, cur.breed, -1, 0.55);
  const waveY = isNever ? lerp(-108, -80, smooth(rango(t, B.never, B.owner))) : -108;
  const waveX = isNever ? 116 + Math.sin(t * 28) * 3 : 120;
  const z = isNever ? lerp(1.0, 1.10, smooth(rango(t, B.never, B.owner + 0.2))) : 1.0;
  const px = isNever ? lerp(540, 585, smooth(rango(t, B.never, B.owner + 0.2))) : 540;

  W(() => {
    applyCam(ctx, z, px, 1280, shakeAt(t, idx === 0 ? -9 : cur.t0, 0.22, 9));
    drawBrownstoneStoop(t);
    drawByDepth([
      [1650, () => who(835, 1650, 1.06, {
        ...OWNER4, facing: -1, expr: isOwn ? 'grumpy' : 'happy', lookX: 1,
        backArm: armTo('back', 92, -32),
        frontArm: armTo('front', waveX, waveY, 32)
      })],
      [1714, () => drawLeash(owHand.x, owHand.y, dCol.x, dCol.y, cur.lc, 46)],
      [1718, () => at(dogX, dogG, dPop, () => drawDog(0, 0, dogS, cur.breed, t, {
        facing: -1, sit: 0.55, pawLift: 1, happy: true, wag: 20, sweater: cur.sw
      }))],
      [1720, () => drawKneeling(235, 1720, 1.02, 0.62, {
        ...HER, expr: 'happy', lookX: 1, lookY: 1, bodyLean: 0.22,
        backArm: herArm,
        frontArm: armTo('front', 92, -16)
      })]
    ]);
    if (isNever) {
      const sy = 1212 + posMod((t - B.never) * 28, 48);
      ctx.fillStyle = '#72dcff'; ctx.strokeStyle = '#141216'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(918, sy - 14); ctx.quadraticCurveTo(931, sy + 6, 918, sy + 14); ctx.quadraticCurveTo(905, sy + 6, 918, sy - 14); ctx.fill(); ctx.stroke();
    }
    if (!isOwn) hearts(t, 425, 1450, 3, 0.72);
  });
  if (!isNever) {
    bubble(465, 770, pop(t, cur.t0, 0.24), cur.name, 535, 1180, { size: 48 });
  } else {
    bubble(465, 770, 1, 'WAFFLES!', 535, 1180, { size: 48 });
    bubble(845, 735, pop(t, B.owner - 0.14, 0.24), "Hi, I'm...", 835, 850, { size: 46, col: '#f4f7fb' });
  }
}

function s09(t) {
  const drift = Math.max(0, t - 13.85);
  W(() => {
    cam(t, 13.85, 15.42, 1.0, 1.05, 1220);
    drawBokehPlate(t, true);
    drawBusShelterFrame(t);
    seat(540, 2120, 2.60, {
      ...dead(HIM), blink: 0,
      frontArm: armTo('front', -94, -50),
      backArm: armTo('back', 94, 0),
      onBody: () => drawPaw(30, -68, 0.72, '#ff85a0', -0.22, 3.5)
    });
    W(() => {
      const fx = 552 + Math.sin(drift * 3.8) * 18, fy = 1435 + drift * 118;
      ctx.strokeStyle = '#e08e3d'; ctx.lineWidth = 6.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.quadraticCurveTo(fx + 22, fy + 16, fx + 4, fy + 38); ctx.stroke();
    });
  });
}

function s10(t) {
  const minRaw = lerp(0, 20, easeOutBack(rango(t, B.itIs, B.twenty)));
  const minVal = t < B.itIs ? 0 : (t >= B.twenty ? 20 + Math.sin(t * 12) * 0.2 : minRaw);
  W(() => {
    cam(t, 15.10, 16.64, 1.0, 1.07, 1070, shakeAt(t, B.twenty, 0.34, 14));
    drawBistroExterior(t, minVal);
  });
  stamp(t, B.twenty, '20 MIN LATE', '#ff6a5a', -0.04);
}

function s11(t) {
  const slide = easeOut3(rango(t, 16.32, 16.58));
  const rot = 0.025 + Math.sin(t * 2.4) * 0.014;
  const sent = t >= B.awful;
  const showMap = t >= B.walking;
  const shA = shakeAt(t, B.traffic, 0.28, 10);
  const shB = shakeAt(t, B.walking, 0.34, 14);
  const sh = { x: shA.x + shB.x, y: shA.y + shB.y };
  W(() => {
    cam(t, 16.32, 19.42, 1.0, 1.06, 1100, sh);
    drawBurst(t, '#1f4459', '#2b5873', 540, 1185);
    [[118, 825], [962, 925], [116, 1495], [964, 1490]].forEach(([x, y], i) => drawPaw(x, y + Math.sin(t * 2.8 + i) * 18, 1.15, i % 2 ? '#a5e0ee' : '#ffd0da', rot * 3 + i * 0.35, 5));
    phone(540, 1185 + (1 - slide) * 680, 1.24, rot, () => {
      chatTop('La Table', '#1e4d43');
      let y = 172;
      y += chatMsg(y, ['Hi! Still joining', 'us tonight?'], false) + 16;
      if (!sent) {
        box(236, y + 6, 130, 72, 32, '#3f8fb5', 5);
        [0, 1, 2].forEach(i => disc(270 + i * 31, y + 42 - Math.max(0, Math.sin(t * 9 - i)) * 9, 8, '#ffffff', 0));
      } else {
        y += chatMsg(y, ['Awful traffic!', 'so sorry!!'], true, pop(t, B.awful, 0.24)) + 20;
      }
      if (showMap) {
        const mu = pop(t, B.walking, 0.28);
        at(194, 632, mu, () => {
          box(-172, -162, 344, 324, 24, '#d7eadf', 6);
          W(() => {
            ctx.beginPath(); ctx.roundRect(-169, -159, 338, 318, 21); ctx.clip();
            oval(-98, -78, 86, 56, '#a6d49f', 0);
            oval(118, 84, 96, 62, '#a6d49f', 0);
            oval(-106, 98, 70, 44, '#98cb91', 0);
            box(-180, -34, 360, 72, 0, '#f7f9fb', 0);
            line([[-180, -32], [180, -32]], 9, '#2ec46b');
            line([[-180, 36], [180, 36]], 9, '#2ec46b');
            ctx.strokeStyle = '#cbd5dc'; ctx.lineWidth = 5; ctx.setLineDash([16, 14]);
            line([[-175, 2], [175, 2]], 5, '#cbd5dc'); ctx.setLineDash([]);
            const pins = [[-132, -8], [-82, 16], [-32, -10], [22, 18], [72, -6], [116, 12]];
            pins.forEach(([px, py], i) => {
              const pu = pop(t, B.walking + i * 0.06, 0.2);
              drawPaw(px, py, 0.34 * pu, '#e2708a', (i % 2 ? 0.2 : -0.2), 2.5);
            });
            const ring = posMod(t * 2.2, 1);
            ctx.strokeStyle = `rgba(42,143,176,${1 - ring})`; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(136, 4, 14 + ring * 26, 0, Math.PI * 2); ctx.stroke();
            disc(136, 4, 14, '#2a8fb0', 4);
            disc(136, 4, 6, '#ffffff', 0);
          });
          box(-148, -142, 296, 44, 22, '#14202b', 4);
          disc(-116, -120, 8, '#34e08a', 0);
          word('WALKING • 0.1 mph', 12, -120, 22, '#ffffff');
          box(-148, 98, 296, 42, 21, '#d7283a', 4);
          word('6 DOGS • 0 CARS', 0, 119, 22, '#ffffff');
        });
      }
    });
  });
}

function s12(t) {
  const looksUp = t >= B.looks;
  const hug = t >= B.beagle;
  const kneelU = t >= B.kneel ? easeOut3(rango(t, B.kneel, B.kneel + 0.36)) : 0;
  const petting = t >= B.pet;
  const worth = t >= B.worth;
  const glowBoost = worth ? lerp(1.0, 1.38, smooth(rango(t, B.worth, B.worth + 0.6))) : 1.0;
  const himX = lerp(275, 305, kneelU), himG = lerp(1698, 1718, kneelU);
  const patBob = petting ? Math.sin(t * 10) * 9 : 0;
  const himBackArm = petting
    ? kneelReachTo(himX, himG, 1.08, 1, lerp(0, 0.82, kneelU), lerp(0, 0.14, kneelU), 'back', 448, 1546 + patBob, 22)
    : armTo('back', 84, -22);
  const herBackArm = kneelReachTo(655, 1718, 1.06, -1, 0.82, 0.14, 'back', 536, 1622, 16);
  const herFrontArm = kneelReachTo(655, 1718, 1.06, -1, 0.82, 0.14, 'front', 506, 1648, -14);
  const owHand = rigHand(895, 1538, 0.90, -1, 76, -24);
  const bCol = dogCollarPos(505, 1715, 1.18, 'beagle', -1, 0.45);
  const z = worth ? lerp(1.04, 1.14, smooth(rango(t, B.worth, B.end))) : lerp(1.0, 1.04, smooth(rango(t, 19.12, B.worth)));
  const px = worth ? lerp(540, 515, smooth(rango(t, B.worth, B.end))) : 540;
  const py = worth ? lerp(1280, 1380, smooth(rango(t, B.worth, B.end))) : 1280;

  W(() => {
    applyCam(ctx, z, px, py);
    drawParkBenchNight(t, glowBoost);
    drawParkBenchBack(895, 1625);
    drawByDepth([
      [1624, () => {
        W(() => {
          ctx.strokeStyle = '#141216'; ctx.lineWidth = 14; ctx.lineCap = 'round';
          [870, 916].forEach(lx => { line([[lx, 1546], [lx - 26, 1598], [lx - 18, 1624]], 14, '#141216'); disc(lx - 22, 1626, 10, '#141216', 0); });
        });
        seat(895, 1525, 0.90, {
          ...OWNER5, facing: -1, expr: 'happy', lookX: 1,
          backArm: armTo('back', 80, -76),
          holdBack: () => drawBook(0.86),
          frontArm: armTo('front', 72, -16)
        });
        drawParkBenchFront(895, 1625);
      }],
      [1714, () => drawLeash(owHand.x, owHand.y, bCol.x, bCol.y, '#2a8fb0', 64)],
      [1715, () => drawDog(505, 1715, 1.18, 'beagle', t, {
        facing: -1, sit: 0.45, happy: true, wag: petting ? 28 : 16, wagAmp: petting ? 0.56 : 0.38,
        lookUp: looksUp, headRot: petting ? Math.sin(t * 10) * 0.06 : 0, halo: hug && !worth, haloScale: 1 + Math.sin(t * 6) * 0.08
      })],
      [1718, () => drawKneeling(himX, himG, 1.08, kneelU * 0.82, {
        ...HIM,
        expr: petting ? 'happy' : (looksUp ? 'happy' : 'grumpy'),
        lookX: 1, lookY: petting ? 1 : 0,
        blink: worth && t > 22.85 && t < 23.1 ? 1 : 0,
        bodyLean: kneelU * 0.14,
        backArm: himBackArm,
        frontArm: armTo('front', -84, -8),
        holdFront: () => drawResCard(0.66, 0.72)
      })],
      [1719, () => drawKneeling(655, 1718, 1.06, 0.82, {
        ...HER, facing: -1, expr: 'happy', lookX: 1, lookY: looksUp && !worth ? -1 : 0,
        bodyLean: 0.14,
        backArm: herBackArm,
        frontArm: herFrontArm
      })]
    ]);
    if (kneelU > 0.1) drawDust(himX - 24, 1716, rango(t, B.kneel + 0.1, B.kneel + 0.65), 0.35, '195,185,175');
    if (petting) drawSparkle(452, 1524, 18 * pop(t, B.pet, 0.25), '#ffe88a', 3, t * 2);
    if (worth) hearts(t, 485, 1380, 6, 0.92);
    else if (hug) hearts(t, 520, 1460, 3, 0.70);
  });
}

SCENES.push(
  { start: 10.97, end: 14.17, fade: 0.30, fn: s08 },
  { start: 13.85, end: 15.42, fade: 0.08, fn: s09 },
  { start: 15.10, end: 16.64, fade: 0.08, fn: s10 },
  { start: 16.32, end: 19.42, fade: 0.30, fn: s11 },
  { start: 19.12, end: 23.71, fade: 0.30, fn: s12 }
);

FLASHES.push(
  [B.twenty, 0.22, 0.20],
  [B.walking, 0.22, 0.20]
);
