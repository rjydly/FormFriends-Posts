/* REVIEW: t=2.46s paper scraps cover HIM's eyes and cat's face -> exclude HIM head and window cat boxes in SCRAPS loop; t=3.91s legless close-up capsule floats above bottom edge -> scale and lower seat so torso crops cleanly at bottom edge; t=6.57s,7.00s wooden plank held in frontArm covers HIM's dizzy eyes -> lower frontArm plank to chest height below chin and shift floor box clear of his feet; t=7.96s,9.04s PEGS/NEEDED badge at y=540 covers upper wooden pegs on rug -> lower rug and pegs below y=610 on screen so badge sits cleanly above rug */
const WORDS_DATA = WORDS_JSON_PLACEHOLDER;

const B = {
  bookshelf: say('bookshelf'),
  boyfriend: say('boyfriend'),
  ripped: say('ripped'),
  manual: say('manual'),
  bold1: say('bold'),
  box: say('box'),
  thirty: say('thirty'),
  minutes: say('minutes'),
  three: say('three'),
  hours: say('hours'),
  pass: say('pass'),
  fourteen: say('fourteen'),
  pegs: say('pegs'),
  cover: say('cover'),
  rug: say('rug'),
  finally: say('finally'),
  stands: say('stands'),
  up: say('up', 1),
  leans: say('leans'),
  twenty: say('twenty'),
  degrees: say('degrees'),
  left: say('left'),
  six: say('six'),
  screws: say('screws'),
  calls: say('calls'),
  spares: say('spares'),
  bold2: say('bold', 1),
  paper: say('paper'),
  peeks: say('peeks'),
  pocket: say('pocket'),
  manual2: say('manual', 1),
  taped: say('taped'),
  together: say('together'),
  slides: say('slides'),
  coaster: say('coaster'),
  underneath: say('underneath'),
  photo: say('photo'),
  top: say('top'),
  marry: say('marry'),
  him: say('him'),
};

const RP = rng(90421);
const WOOD_MAIN = '#a96d3f';
const WOOD_DARK = '#6d4122';
const WOOD_MID = '#8f582f';
const WOOD_LIGHT = '#c98d59';
const CARB_MAIN = '#c99b66';
const CARB_DARK = '#9e7140';
const CARB_LIGHT = '#dfb583';
const TAPE_COL = '#e9d3a3';
const CAT_COL = '#e89b4c';
const CAT_STRIPE = '#ba6b2c';

const SCRAPS = Array.from({ length: 22 }, (_, i) => ({
  vx: (RP() - 0.5) * 660,
  vy: -240 - RP() * 440,
  grav: 420 + RP() * 260,
  rot0: RP() * 6.28,
  vrot: (RP() - 0.5) * 8,
  w: 22 + RP() * 24,
  h: 16 + RP() * 18,
  line: i % 2 === 0,
  ph: RP() * 6.28,
}));

const DRIFT_SCRAPS = Array.from({ length: 14 }, (_, i) => ({
  x: 110 + RP() * 860,
  y0: RP() * 1600,
  sp: 55 + RP() * 65,
  sway: 20 + RP() * 32,
  w: 24 + RP() * 22,
  h: 18 + RP() * 16,
  rot: RP() * 6.28,
  ph: i * 1.13,
}));

const PEGS_POS = [
  { x: 240, y: 1210, r: 0.35 },
  { x: 430, y: 905, r: -0.62 },
  { x: 650, y: 895, r: 1.05 },
  { x: 820, y: 1255, r: -0.25 },
  { x: 215, y: 1450, r: 0.85 },
  { x: 405, y: 1580, r: -0.45 },
  { x: 685, y: 1570, r: 0.38 },
  { x: 845, y: 1475, r: -1.15 },
  { x: 350, y: 1235, r: 1.32 },
  { x: 730, y: 1210, r: 0.52 },
  { x: 545, y: 1060, r: -0.18 },
  { x: 315, y: 1705, r: 0.14 },
  { x: 765, y: 1700, r: -0.78 },
  { x: 540, y: 1300, r: 0.22 },
];

const LOT_PEBBLES = Array.from({ length: 28 }, () => ({
  x: -320 + RP() * 1720,
  y: 1465 + RP() * 390,
  r: 3 + RP() * 6,
  col: RP() > 0.5 ? '#a49f9b' : '#c7c1ba',
}));

const BOOK_COLS = ['#d74d4a', '#3b7fa4', '#e8b948', '#528f5b', '#7b5ca1', '#df7f4f'];

function mixHex(c1, c2, u) {
  const k = clamp(u, 0, 1);
  const a = parseInt(c1.slice(1), 16);
  const b = parseInt(c2.slice(1), 16);
  const r = Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, k));
  const g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, k));
  const bl = Math.round(lerp(a & 255, b & 255, k));
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1);
}

function drawSparkleStar(x, y, r, col = '#ffe994', rot = 0) {
  if (r <= 1) return;
  at(x, y, 1, () => {
    ctx.fillStyle = col;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rr = i % 2 === 0 ? r : r * 0.34;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
    ink(4);
    ctx.stroke();
  }, rot);
}

function drawCat(x, y, s, t, o = {}) {
  const sleep = !!o.sleep;
  const tilt = o.tilt || 0;
  at(x, y, s, () => {
    const tailWag = Math.sin(t * (sleep ? 1.4 : 3.2)) * (sleep ? 0.12 : 0.25);
    ctx.save();
    ctx.translate(38, -16);
    ctx.rotate(tailWag);
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(46, -12, 34, -56);
    ctx.stroke();
    ctx.strokeStyle = CAT_COL;
    ctx.lineWidth = 11;
    ctx.stroke();
    ctx.restore();

    oval(0, -28, 42, 32, CAT_COL, 6);
    oval(-6, -24, 18, 16, '#fff1d9', 0);
    line([[-18, -42], [-6, -38]], 5, CAT_STRIPE);
    line([[10, -44], [22, -40]], 5, CAT_STRIPE);
    oval(-20, -4, 12, 8, CAT_COL, 5);
    oval(14, -4, 12, 8, CAT_COL, 5);

    ctx.save();
    ctx.translate(-8, -66 + Math.sin(t * 2.2) * 1.5);
    ctx.rotate(tilt);
    poly([[-28, -16], [-34, -46], [-8, -28]], CAT_COL, 6);
    poly([[8, -28], [32, -46], [28, -16]], CAT_COL, 6);
    poly([[-22, -20], [-25, -37], [-12, -26]], '#f4a2a6', 0);
    poly([[12, -26], [25, -37], [22, -20]], '#f4a2a6', 0);
    oval(0, 0, 34, 28, CAT_COL, 6);
    line([[-4, -22], [-4, -12]], 4.5, CAT_STRIPE);
    line([[5, -22], [5, -12]], 4.5, CAT_STRIPE);
    oval(0, 10, 16, 10, '#fff1d9', 0);
    if (sleep) {
      ink(4);
      ctx.beginPath();
      ctx.arc(-12, -2, 6, 0.2, Math.PI - 0.2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(12, -2, 6, 0.2, Math.PI - 0.2);
      ctx.stroke();
    } else {
      disc(-12, -2, 5.2, '#141216', 0);
      disc(12, -2, 5.2, '#141216', 0);
      disc(-13.5, -4, 1.8, '#ffffff', 0);
      disc(10.5, -4, 1.8, '#ffffff', 0);
    }
    poly([[-5, 5], [5, 5], [0, 11]], '#e87f8b', 3.5);
    line([[-18, 6], [-40, 2]], 3, '#141216');
    line([[-18, 11], [-38, 14]], 3, '#141216');
    line([[18, 6], [40, 2]], 3, '#141216');
    line([[18, 11], [38, 14]], 3, '#141216');
    ctx.restore();
  });
}

function drawAnalogClock(x, y, s, hAng, mAng) {
  at(x, y, s, () => {
    disc(0, 0, 82, '#6d4122', 7);
    disc(0, 0, 66, '#fbf4e2', 6);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      const r0 = i % 3 === 0 ? 44 : 51;
      line([
        [Math.sin(a) * r0, -Math.cos(a) * r0],
        [Math.sin(a) * 58, -Math.cos(a) * 58],
      ], i % 3 === 0 ? 6 : 3.5, '#141216');
    }
    line([[0, 0], [Math.sin(hAng) * 34, -Math.cos(hAng) * 34]], 8, '#141216');
    line([[0, 0], [Math.sin(mAng) * 50, -Math.cos(mAng) * 50]], 6, '#d7283a');
    disc(0, 0, 7, '#141216', 0);
  });
}

function drawPlantSilhouette(x, y, s, flip = 1, col = '#1c2824') {
  at(x, y, s, () => {
    ctx.scale(flip, 1);
    ctx.fillStyle = col;
    [
      [-20, -10, -140, -130, -200, -40],
      [0, -10, -90, -220, -10, -260],
      [15, -10, 120, -210, 180, -110],
      [20, -10, 140, -90, 210, 10],
    ].forEach(([sx, sy, cx, cy, tx, ty]) => {
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(cx - 35, cy, tx, ty);
      ctx.quadraticCurveTo(cx + 45, cy + 55, sx, sy);
      ctx.closePath();
      ctx.fill();
    });
  });
}

function drawWovenRugFlat(cx, cy, w, h) {
  poly([
    [cx - w * 0.42, cy - h * 0.5],
    [cx + w * 0.42, cy - h * 0.5],
    [cx + w * 0.5, cy + h * 0.5],
    [cx - w * 0.5, cy + h * 0.5],
  ], '#c95c48', 7);
  poly([
    [cx - w * 0.37, cy - h * 0.39],
    [cx + w * 0.37, cy - h * 0.39],
    [cx + w * 0.43, cy + h * 0.39],
    [cx - w * 0.43, cy + h * 0.39],
  ], '#f2e4c7', 5);
  poly([
    [cx - w * 0.16, cy],
    [cx, cy - h * 0.25],
    [cx + w * 0.16, cy],
    [cx, cy + h * 0.25],
  ], '#3a7a7c', 5);
  ctx.strokeStyle = '#e8d5b0';
  ctx.lineWidth = 6;
  ctx.beginPath();
  for (let i = 0; i < 11; i++) {
    const u = i / 10;
    const fx = lerp(cx - w * 0.49, cx + w * 0.49, u);
    ctx.moveTo(fx, cy + h * 0.5);
    ctx.lineTo(fx, cy + h * 0.5 + 16);
  }
  ctx.stroke();
}

function drawLivingRoom(t, o = {}) {
  const mix = clamp(o.mix !== undefined ? o.mix : 0, 0, 1);
  const warm = clamp(o.warm || 0, 0, 1);
  const wallCol = mix < 0.5
    ? mixHex('#7c9f91', '#9c6e62', mix * 2)
    : mixHex('#9c6e62', mixHex('#2f3c66', '#4a385c', warm), (mix - 0.5) * 2);
  const panelCol = mix < 0.5
    ? mixHex('#734d34', '#5c3c31', mix * 2)
    : mixHex('#5c3c31', mixHex('#232948', '#3c2c4a', warm), (mix - 0.5) * 2);
  const railCol = mix < 0.5
    ? mixHex('#a5724d', '#865847', mix * 2)
    : mixHex('#865847', mixHex('#3c4673', '#614669', warm), (mix - 0.5) * 2);
  const floorCol = mix < 0.5
    ? mixHex('#9f714c', '#7c533c', mix * 2)
    : mixHex('#7c533c', mixHex('#3e3552', '#563f4e', warm), (mix - 0.5) * 2);
  const fy = 1430;

  ctx.fillStyle = wallCol;
  ctx.fillRect(-440, -400, 1960, 2800);
  ctx.fillStyle = `rgba(255,255,255,${lerp(0.06, 0.025, mix)})`;
  for (let i = 0; i < 18; i++) ctx.fillRect(-440 + i * 116, -400, 56, 2000);
  ctx.fillStyle = `rgba(255,255,255,${lerp(0.05, 0.02, mix)})`;
  for (let i = -3; i < 16; i++) {
    for (let j = 0; j < 6; j++) {
      const dx = i * 116 + 28;
      const dy = 520 + j * 140;
      ctx.beginPath();
      ctx.moveTo(dx, dy - 16);
      ctx.lineTo(dx + 12, dy);
      ctx.lineTo(dx, dy + 16);
      ctx.lineTo(dx - 12, dy);
      ctx.closePath();
      ctx.fill();
    }
  }

  const lampX = o.gx !== undefined ? o.gx : 540;
  const lampY = o.gy !== undefined ? o.gy : 780;
  drawRadialGlow(
    lampX,
    lampY,
    lerp(760, 920, warm),
    mix < 0.5 ? 'rgba(255,228,165,0.40)' : (warm > 0.2 ? 'rgba(255,204,132,0.45)' : 'rgba(255,204,120,0.22)'),
    'rgba(255,190,100,0)'
  );

  box(-440, fy - 220, 1960, 224, 0, panelCol, 7);
  for (let i = 0; i < 11; i++) box(-410 + i * 180, fy - 186, 144, 158, 8, 'rgba(0,0,0,0.12)', 5);
  box(-440, fy - 238, 1960, 24, 0, railCol, 6);

  ctx.fillStyle = floorCol;
  ctx.fillRect(-440, fy, 1960, 940);
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  [65, 148, 255, 385, 540].forEach(d => {
    ctx.moveTo(-440, fy + d);
    ctx.lineTo(1520, fy + d);
  });
  for (let i = 0; i < 13; i++) {
    const x = -410 + i * 165;
    const r = [[0, 65], [65, 148], [148, 255], [255, 385]][posMod(i, 4)];
    ctx.moveTo(x, fy + r[0]);
    ctx.lineTo(x, fy + r[1]);
  }
  ctx.stroke();
  line([[-440, fy], [1520, fy]], 7, '#141216');

  drawWovenRugFlat(540, 1665, 860, 260);

  const skyCol = mix < 0.5
    ? mixHex('#a5dcf0', '#ffab76', mix * 2)
    : mixHex('#ffab76', '#162047', (mix - 0.5) * 2);
  const drapeCol = mix < 0.5
    ? mixHex('#e2708a', '#b8566d', mix * 2)
    : mixHex('#b8566d', '#494e87', (mix - 0.5) * 2);
  drawWindow(845, 690, 250, 330, skyCol, drapeCol);

  W(() => {
    ctx.beginPath();
    ctx.roundRect(720, 690, 250, 330, 4);
    ctx.clip();
    if (mix < 0.65) {
      const sunY = lerp(775, 1015, mix / 0.65);
      disc(800, sunY, 38, mix < 0.3 ? '#fff3b8' : '#ffd07d', 0);
      oval(910, 770, 52, 18, 'rgba(255,255,255,0.55)', 0);
    } else {
      const sa = clamp((mix - 0.65) / 0.35, 0, 1);
      ctx.globalAlpha = sa;
      disc(888, 765, 32, '#f5efd0', 0);
      disc(902, 756, 26, skyCol, 0);
      [[760, 745], [815, 725], [755, 845], [925, 855], [790, 910]].forEach(([sx, sy]) => disc(sx, sy, 3.8, '#fff', 0));
    }
  });
  box(690, 1022, 310, 24, 6, '#e8d9b8', 7);

  if (o.sunShafts !== false && mix < 0.45) {
    W(() => {
      ctx.fillStyle = `rgba(255,244,200,${0.12 * (1 - mix * 2)})`;
      poly([[720, 690], [970, 690], [640, 1780], [320, 1780]], ctx.fillStyle, 0);
    });
  }

  if (o.showCat !== false) {
    drawCat(845, 1024, 0.84, t, { sleep: !!o.catSleep, tilt: o.catTilt || 0 });
  }

  const hA = ((o.clockH !== undefined ? o.clockH : 2) * Math.PI) / 6;
  const mA = ((o.clockM !== undefined ? o.clockM : 0) * Math.PI) / 30;
  drawAnalogClock(220, 850, 0.96, hA, mA);

  at(495, 850, 1, () => {
    box(-102, -80, 204, 160, 8, '#f5efe2', 7);
    box(-86, -64, 172, 128, 4, mix > 0.6 ? '#465278' : '#b7d7c9', 4);
    poly([[-86, 64], [-40, -10], [8, 34], [48, -22], [86, 64]], mix > 0.6 ? '#2b3352' : '#6f9c88', 4);
    disc(46, -34, 16, mix > 0.6 ? '#ffe28a' : '#fff5c8', 0);
  });

  at(70, 1005, 1, () => {
    box(-18, -16, 36, 54, 10, '#6d4122', 6);
    drawRadialGlow(0, -34, mix > 0.5 ? 250 : 120, `rgba(255,220,130,${mix > 0.5 ? 0.55 : 0.25})`, 'rgba(255,210,110,0)');
    poly([[-24, -12], [24, -12], [44, -64], [-44, -64]], '#f3ead8', 6);
  });

  at(1030, 1465, 1, () => {
    box(-10, -420, 20, 420, 4, '#2b2220', 6);
    oval(0, 0, 56, 12, '#3d302c', 6);
    drawRadialGlow(0, -420, mix > 0.5 ? 360 : 140, `rgba(255,218,130,${mix > 0.5 ? 0.45 : 0.2})`, 'rgba(255,210,110,0)');
    poly([[-34, -470], [34, -470], [64, -395], [-64, -395]], '#f2d99b', 6);
  });
}

function drawStoreExterior(t) {
  fillSky([[0, '#4f7ec4'], [0.34, '#98c7e6'], [0.56, '#e5f2e6'], [1, '#fff1cc']]);
  drawSun(t, 880, 740, 76, '#fff6cf', 'rgba(255,235,165,0.58)');
  drawClouds(t, 'rgba(255,255,255,0.82)', 30);
  drawRidge(1180, 80, 0.0044, 0.6, '#8ab09d');
  drawRidge(1245, 52, 0.007, 1.9, '#79a35c');
  for (const h of TREES) drawTree(h.x, 1270 + h.v * 20, 0.65 * h.s, '#4c8044');

  box(-180, 960, 1440, 490, 6, '#36659c', 8);
  for (let x = -140; x < 1260; x += 64) line([[x, 968], [x, 1445]], 4, 'rgba(20,18,22,0.14)');
  box(-180, 956, 1440, 56, 4, '#ffc94a', 7);
  word('FURNITURE  WAREHOUSE', 540, 984, 38, '#1a365d');

  box(350, 1145, 380, 305, 6, '#233142', 8);
  for (let y = 1175; y < 1445; y += 34) line([[356, y], [724, y]], 4, 'rgba(255,255,255,0.12)');
  for (let i = 0; i < 8; i++) {
    poly([
      [250 + i * 72, 1082],
      [322 + i * 72, 1082],
      [310 + i * 72, 1152],
      [238 + i * 72, 1152],
    ], i % 2 === 0 ? '#ffc94a' : '#2a5a94', 6);
  }
  box(80, 1230, 160, 125, 8, '#bfe3f2', 7);
  line([[160, 1230], [160, 1355]], 6, '#1a365d');
  box(840, 1230, 160, 125, 8, '#bfe3f2', 7);
  line([[920, 1230], [920, 1355]], 6, '#1a365d');
  [280, 800].forEach(px => {
    box(px - 26, 1392, 52, 54, 8, '#b56c43', 6);
    oval(px, 1345, 34, 48, '#4f8446', 6);
    disc(px - 10, 1330, 10, 'rgba(255,255,255,0.16)', 0);
  });

  ctx.fillStyle = '#c9c4be';
  ctx.fillRect(-440, 1446, 1960, 920);
  ctx.fillStyle = '#b4aea7';
  ctx.fillRect(-440, 1446, 1960, 44);
  line([[-440, 1446], [1520, 1446]], 7, '#141216');

  ctx.strokeStyle = '#f7e186';
  ctx.lineWidth = 14;
  ctx.beginPath();
  [120, 540, 960].forEach(lx => {
    ctx.moveTo(lx, 1540);
    ctx.lineTo(lx + (lx - 540) * 0.48, 2260);
  });
  ctx.stroke();

  for (const p of LOT_PEBBLES) {
    disc(p.x, p.y, p.r, p.col, 0);
  }
}

function drawFlatPackBox(x, y, w, h, rot = 0, o = {}) {
  at(x, y, 1, () => {
    if (o.shadow) oval(0, h / 2 + 12, w * 0.5, 18, 'rgba(10,8,16,0.25)', 0);
    box(-w / 2, -h / 2, w, h, 10, CARB_MAIN, 8);
    box(-w / 2 + 6, h / 2 - 22, w - 12, 16, 4, CARB_DARK, 0);
    box(-w / 2 + 12, -h / 2 + 6, w - 24, 16, 4, CARB_LIGHT, 0);
    box(-w / 2 + 30, -14, 34, 28, 10, '#5a3d22', 5);
    box(w / 2 - 64, -14, 34, 28, 10, '#5a3d22', 5);

    box(-w / 2, -10, w, 20, 0, 'rgba(233,211,163,0.7)', 0);
    box(-18, -h / 2, 36, h, 0, 'rgba(233,211,163,0.55)', 0);

    const lw = Math.min(w * 0.52, 230);
    const lh = Math.min(h * 0.72, 118);
    box(-lw / 2, -lh / 2, lw, lh, 8, '#fbf7ed', 5);
    at(-lw * 0.28, 0, 0.7, () => {
      box(-22, -32, 44, 64, 3, '#fff', 5);
      line([[-22, -10], [22, -10]], 4, '#141216');
      line([[-22, 12], [22, 12]], 4, '#141216');
    });
    word(o.label || 'SHELF', lw * 0.14, 0, Math.min(44, lh * 0.42), '#141216');
  }, rot);
}

function drawScrew(x, y, s, rot = 0, glint = 0) {
  at(x, y, s, () => {
    poly([[-9, -46], [9, -46], [7, 26], [0, 48], [-7, 26]], '#bcc7d1', 5);
    for (let yy = -30; yy <= 20; yy += 12) {
      line([[-9, yy], [9, yy + 4]], 3.5, '#687482');
    }
    oval(0, -48, 22, 12, '#dfe6ed', 5);
    line([[-8, -50], [8, -46]], 3.5, '#3b444f');
    line([[-5, -42], [5, -52]], 3.5, '#3b444f');
    if (glint > 0.01) {
      drawSparkleStar(16, -54, 18 * glint, '#fff7cc', rot);
    }
  }, rot);
}

function drawWoodenPeg(x, y, s, rot = 0) {
  at(x, y, s, () => {
    oval(5, 10, 44, 15, 'rgba(10,8,16,0.28)', 0);
    box(-42, -13, 84, 26, 9, '#d8a86b', 6);
    box(-38, -11, 76, 8, 4, '#edd09f', 0);
    for (let gx = -26; gx <= 26; gx += 13) {
      line([[gx, -11], [gx, 11]], 3, '#9c6e3b');
    }
    oval(38, 0, 6, 12, '#b68348', 4);
  }, rot);
}

function drawAllenWrench(s = 1, rot = 0) {
  at(0, 0, s, () => {
    line([[0, 0], [0, -108], [46, -108]], 18, '#141216');
    line([[0, 0], [0, -108], [46, -108]], 9, '#c7d2dc');
    line([[-2, -6], [-2, -104]], 3, '#ffffff');
  }, rot);
}

function drawManualBooklet(x, y, s, rot = 0, o = {}) {
  const half = o.half || 'full';
  const facing = o.facing || 1;
  at(x, y, s, () => {
    ctx.scale(facing, 1);
    const drawTearPath = (side) => {
      ctx.beginPath();
      if (side === 'left') {
        ctx.moveTo(-105, -130);
        ctx.lineTo(0, -130);
        for (let i = 0; i <= 8; i++) ctx.lineTo((i % 2 ? -14 : 10), -130 + i * 32.5);
        ctx.lineTo(-105, 130);
        ctx.closePath();
      } else {
        ctx.moveTo(0, -130);
        ctx.lineTo(105, -130);
        ctx.lineTo(105, 130);
        ctx.lineTo(0, 130);
        for (let i = 8; i >= 0; i--) ctx.lineTo((i % 2 ? -14 : 10), -130 + i * 32.5);
        ctx.closePath();
      }
    };

    if (half === 'left' || half === 'right') {
      ctx.fillStyle = '#faf5e8';
      drawTearPath(half);
      ctx.fill();
      ink(6.5);
      ctx.stroke();
      ctx.save();
      drawTearPath(half);
      ctx.clip();
      word('MANUAL', 0, -90, 38, '#141216');
      box(-58, -50, 116, 110, 4, 'rgba(42,143,176,0.12)', 4);
      line([[-32, -12], [32, -12]], 4, '#141216');
      line([[-32, 24], [32, 24]], 4, '#141216');
      word('STEP 1', 0, 92, 24, '#d7283a');
      ctx.restore();
    } else {
      box(-110, -135, 220, 270, 8, '#faf5e8', 7);
      line([[0, -135], [0, 135]], 4, 'rgba(20,18,22,0.2)');
      word('MANUAL', 0, -92, 38, '#141216');
      box(-64, -52, 128, 112, 6, 'rgba(42,143,176,0.12)', 4);
      line([[-36, -12], [36, -12]], 4.5, '#141216');
      line([[-36, 22], [36, 22]], 4.5, '#141216');
      word('STEP 1', 0, 94, 24, '#d7283a');
    }
  }, rot);
}

function drawBookshelf(x, groundY, w, h, shearDeg, o = {}) {
  const dx = Math.tan((shearDeg * Math.PI) / 180) * h;
  const xL = x - w / 2;
  const xR = x + w / 2;
  const liftL = o.coasterLift || 0;
  const yB = groundY;
  const yT = groundY - h;
  const shelfCount = 4;

  oval(x + dx * 0.25, groundY + 12, w * 0.62, 16, 'rgba(10,8,16,0.28)', 0);

  const pt = (u, v) => [lerp(xL, xR, u) + dx * v, lerp(yB - liftL * (1 - u), yT - liftL * (1 - u), v)];

  const backPts = [pt(0.05, 0.04), pt(0.95, 0.04), pt(0.95, 0.96), pt(0.05, 0.96)];
  poly(backPts, WOOD_DARK, 7);

  for (let i = 1; i < shelfCount; i++) {
    const v = i / shelfCount;
    const p0 = pt(0.04, v);
    const p1 = pt(0.96, v);
    const p2 = pt(0.96, v + 0.045);
    const p3 = pt(0.04, v + 0.045);
    poly([p0, p1, p2, p3], WOOD_MAIN, 6);
  }

  if (o.books) {
    const rows = [
      { v: 0.295, count: 4, startU: 0.14 },
      { v: 0.545, count: 3, startU: 0.45 },
    ];
    rows.forEach((row, ri) => {
      for (let i = 0; i < row.count; i++) {
        const u0 = row.startU + i * 0.12;
        const bh = 0.15 + ((i + ri) % 2) * 0.04;
        poly([
          pt(u0, row.v),
          pt(u0 + 0.1, row.v),
          pt(u0 + 0.1, row.v + bh),
          pt(u0, row.v + bh),
        ], BOOK_COLS[(i + ri * 3) % BOOK_COLS.length], 4.5);
      }
    });
  }

  if (o.cactus) {
    const cp = pt(0.24, 0.545);
    at(cp[0], cp[1], 0.85, () => {
      poly([[-18, -28], [18, -28], [14, 0], [-14, 0]], '#c96f4a', 5);
      box(-10, -72, 20, 46, 10, '#4f8f54', 5);
      line([[-10, -48], [-22, -48], [-22, -62]], 10, '#4f8f54');
      line([[10, -56], [22, -56], [22, -68]], 10, '#4f8f54');
    });
  }

  if (o.sparesDish) {
    const sp = pt(0.72, 0.295);
    at(sp[0], sp[1], 0.85, () => {
      poly([[-32, -16], [32, -16], [22, 0], [-22, 0]], '#f5efe2', 5);
      [-14, -4, 6, 16].forEach((sx, si) => drawScrew(sx, -22 - (si % 2) * 4, 0.28, (si - 1.5) * 0.5, 0));
    });
  }

  poly([pt(0, 0), pt(0.08, 0), pt(0.08, 1), pt(0, 1)], WOOD_MID, 7);
  poly([pt(0.92, 0), pt(1, 0), pt(1, 1), pt(0.92, 1)], WOOD_MID, 7);
  poly([pt(0, 0.94), pt(1, 0.94), pt(1, 1), pt(0, 1)], WOOD_LIGHT, 7);
  poly([pt(0, 0), pt(1, 0), pt(1, 0.06), pt(0, 0.06)], WOOD_MAIN, 7);

  if (o.emptyHoles !== false) {
    [0.24, 0.5, 0.76, 0.95].forEach(v => {
      [0.04, 0.96].forEach(u => {
        const hp = pt(u, v);
        disc(hp[0], hp[1], 4.8, '#2b1b12', 0);
      });
    });
  }

  if (o.photo) {
    const pp = pt(0.5, 1.0);
    at(pp[0], pp[1], o.photoScale || 1, () => {
      box(-58, -110, 116, 110, 8, '#f5efe2', 7);
      box(-46, -98, 92, 86, 4, '#ffdbe3', 4);
      disc(-20, -56, 18, '#f8d4ad', 3.5);
      disc(20, -56, 18, '#f8d4ad', 3.5);
      dome(-20, -64, 18, '#332018', 0);
      dome(20, -64, 18, '#8a4a24', 0);
      disc(-25, -56, 2.2, '#141216', 0);
      disc(-15, -56, 2.2, '#141216', 0);
      disc(15, -56, 2.2, '#141216', 0);
      disc(25, -56, 2.2, '#141216', 0);
      ctx.fillStyle = '#3f8fb5';
      ctx.fillRect(-38, -36, 34, 24);
      ctx.fillStyle = '#e2708a';
      ctx.fillRect(4, -36, 34, 24);
      heart(0, -82, 0.24, LOVE, 0, 2);
    });
  }
}

function drawArmchair(x, groundY, s) {
  at(x, groundY, s, () => {
    oval(0, 8, 130, 16, 'rgba(10,8,16,0.22)', 0);
    box(-92, -38, 22, 40, 4, '#5a3820', 6);
    box(70, -38, 22, 40, 4, '#5a3820', 6);
    box(-108, -220, 216, 168, 30, '#c89b42', 8);
    box(-98, -110, 196, 82, 18, '#d9ad54', 7);
    box(-132, -138, 46, 108, 20, '#b58833', 7);
    box(86, -138, 46, 108, 20, '#b58833', 7);
  });
}

function drawSleekArmHand(sx, sy, wx, wy, col, skin = '#f8d4ad') {
  const mx = (sx + wx) * 0.5;
  const my = (sy + wy) * 0.5 - 12;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#141216';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.quadraticCurveTo(mx, my, wx, wy);
  ctx.stroke();
  ctx.strokeStyle = col;
  ctx.lineWidth = 10;
  ctx.stroke();
  disc(wx, wy, 19, skin, 7);
  ctx.restore();
}

function s01(t) {
  const enterU = easeOut3(rango(t, 0, 0.46));
  const dx = lerp(-920, 0, enterU);
  const stop = t >= B.bookshelf;
  const proud = t >= B.boyfriend;
  const bBounce = stop ? Math.sin(rango(t, B.bookshelf, B.bookshelf + 0.25) * Math.PI) * 26 : 0;
  const hHop = proud ? hop(t, 10, 28) : 0;
  const sh = shakeAt(t, B.bookshelf, 0.34, 14);

  W(() => {
    cam(t, 0, 0.52, 1.40, 1.04, 1320, sh, lerp(280, 540, enterU));
    drawStoreExterior(t);
    if (t < 0.52) drawStreaks(t, 0.9 * (1 - enterU), 1);

    const herX = 290 + dx;
    const himX = 790 + dx;
    const herG = 1690 - (proud ? hop(t, 10, 14, 0.5) : 0);
    const himG = 1690 - hHop;
    const boxY = 1495 - bBounce - (proud ? hHop * 0.4 : 0);
    const boxRot = stop ? (proud ? 0.04 : -0.05) : -0.09;

    drawByDepth([
      [herG, () => who(herX, herG, 1.32, {
        ...HER,
        facing: 1,
        expr: 'happy',
        lookX: 1,
        moving: !stop,
        walkPhase: t * 20,
        bodyLean: !stop ? 0.14 : 0.02,
        frontArm: proud ? armTo('front', -108, -148, 20) : armTo('front', -92, -32),
        backArm: armTo('back', 120, -40),
      })],
      [himG + 1, () => who(himX, himG, 1.32, {
        ...HIM,
        facing: stop ? -1 : 1,
        expr: 'happy',
        lookX: stop ? 1 : 0,
        moving: !stop,
        walkPhase: t * 20,
        bodyLean: !stop ? 0.14 : -0.04,
        frontArm: proud ? armTo('front', -118, -172, 24) : armTo('front', -92, -32),
        backArm: armTo('back', 120, -40),
      })],
    ]);

    drawFlatPackBox(540 + dx, boxY, 500, 148, boxRot);

    drawSleekArmHand(herX + 58, herG - 270, 540 + dx - 236, boxY + 12, '#e2708a');
    drawSleekArmHand(himX - 58, himG - 270, 540 + dx + 236, boxY - 10, '#3f8fb5');

    drawDust(herX - 20, 1700, rango(t, 0.25, 0.95), 1.05, '215,205,190');
    drawDust(himX - 20, 1700, rango(t, 0.25, 0.95), 1.05, '215,205,190');
    if (proud) {
      hearts(t, 540, 1140, 4, 0.88);
      drawSparkleStar(himX + 100, himG - 480, 28 * pop(t, B.boyfriend, 0.25), '#ffe994', t * 2);
    }
    drawPlantSilhouette(-60, 1930, 1.4, 1, '#1d2b22');
    drawPlantSilhouette(1140, 1930, 1.4, -1, '#1d2b22');
  });
}

function s02(t) {
  const ripped = t >= B.ripped;
  const fling = t >= B.manual;
  const tearU = easeOutBack(rango(t, B.ripped, B.ripped + 0.22));
  const jolt = easeOut3(rango(t, B.ripped, B.ripped + 0.25));
  const sh = shakeAt(t, B.ripped, 0.34, 15);

  W(() => {
    cam(t, 1.72, 3.45, 1.03, 1.12, 1250, sh);
    drawLivingRoom(t, { mix: 0, clockH: 2, clockM: 0, catSleep: false });

    at(555, 1575, 1, () => {
      oval(0, 16, 170, 18, 'rgba(10,8,16,0.22)', 0);
      poly([[-120, -24], [-20, -148], [26, -148], [-58, -24]], WOOD_MID, 6);
      poly([[40, -18], [92, -138], [134, -132], [82, -14]], WOOD_LIGHT, 6);
      box(-145, -72, 290, 82, 8, CARB_MAIN, 7);
      poly([[-145, -72], [-200, -110], [82, -110], [145, -72]], CARB_LIGHT, 6);
      poly([[-145, -72], [-185, -38], [-110, -38]], CARB_DARK, 6);
    });

    const himX = 345;
    const herX = 770 + jolt * 24;
    const manOffset = fling ? 156 : lerp(108, 140, tearU);
    const manY = fling ? -156 : lerp(-92, -128, tearU);

    drawByDepth([
      [1690, () => who(himX, 1690, 1.38, {
        ...HIM,
        facing: 1,
        expr: 'happy',
        lookX: ripped ? 0 : 1,
        bodyLean: ripped ? -0.05 : 0.06,
        frontArm: ripped ? armTo('front', -manOffset, manY, -25) : armTo('front', -48, -94, -30),
        backArm: ripped ? armTo('back', manOffset, manY, 25) : armTo('back', 98, -94, 30),
        holdFront: ripped ? () => drawManualBooklet(0, 0, 0.72, -0.35, { half: 'left' }) : null,
        holdBack: ripped
          ? () => drawManualBooklet(0, 0, 0.72, 0.35, { half: 'right' })
          : () => drawManualBooklet(-44, 0, 0.85, -0.06, { half: 'full' }),
      })],
      [1691, () => who(herX, 1690, 1.38, {
        ...HER,
        facing: -1,
        expr: ripped ? 'shock' : 'happy',
        lookX: 1,
        sweat: ripped ? 1 : 0,
        walkPhase: t,
        bodyLean: ripped ? -0.08 : 0.04,
        frontArm: ripped ? armTo('front', -86, -138, 20) : armTo('front', -82, -20),
        backArm: ripped ? armTo('back', 84, -148, -20) : armTo('back', 94, -68),
      })],
    ]);

    if (ripped) {
      const dt = t - B.ripped;
      for (const sc of SCRAPS) {
        const px = 415 + sc.vx * dt;
        const py = 1280 + sc.vy * dt + 0.5 * sc.grav * dt * dt;
        if (py > 1860 || px < -100 || px > 1180) continue;
        if (px > himX - 165 && px < himX + 165 && py > 1060 && py < 1310) continue;
        if (px > herX - 165 && px < herX + 165 && py > 1060 && py < 1310) continue;
        if (px > 760 && px < 930 && py > 920 && py < 1050) continue;
        at(px, py, 1, () => {
          box(-sc.w / 2, -sc.h / 2, sc.w, sc.h, 3, '#faf5e8', 3.5);
          if (sc.line) line([[-sc.w * 0.3, 0], [sc.w * 0.3, 0]], 2.5, 'rgba(20,18,22,0.35)');
        }, sc.rot0 + sc.vrot * dt);
      }
      drawSparkleStar(425, 1290, 38 * (1 - clamp(dt / 0.25, 0, 1)), '#fff3b8', 0.4);
    }

    drawPlantSilhouette(-50, 1950, 1.45, 1, '#1a2722');
    drawPlantSilhouette(1140, 1950, 1.45, -1, '#1a2722');
  });
}

function s03(t) {
  const z = lerp(1.12, 1.04, easeOut3(rango(t, 3.45, 3.65)));
  const sh = shakeAt(t, B.bold1, 0.25, 10);
  const blink = t > 4.02 && t < 4.13 ? 1 : 0;

  W(() => {
    applyCam(ctx, z, 540, 1540, sh);
    drawBurst(t, '#b8493c', '#cf5c4e', 540, 1520);

    for (const sc of DRIFT_SCRAPS) {
      const sy = posMod(sc.y0 + (t - 3.45) * sc.sp, 1800) + 500;
      const sx = sc.x + Math.sin(t * 2.1 + sc.ph) * sc.sway;
      if (sx > 210 && sx < 860 && sy > 1450 && sy < 2100) continue;
      at(sx, sy, 1, () => {
        ctx.globalAlpha = 0.85;
        box(-sc.w / 2, -sc.h / 2, sc.w, sc.h, 3, '#faf5e8', 3);
      }, sc.rot + t * 0.7);
    }

    seat(505, 2380, 2.80, {
      ...dead(HER),
      blink,
      lookX: 0,
      lookY: 0,
      frontArm: armTo('front', -88, -10),
      backArm: armTo('back', 124, -158, 22),
      holdBack: () => at(8, -24, 0.88, () => {
        poly([[-32, -46], [28, -38], [38, 12], [-18, 22], [-38, -8]], '#faf5e8', 5);
        word('STEP 1', 0, -10, 16, '#d7283a');
      }, 0.22),
    });

    const fallU = smooth(rango(t, 3.60, 4.02));
    const headLandX = 455;
    const headLandY = 1524;
    at(lerp(405, headLandX, fallU) + Math.sin(fallU * 6) * 28 * (1 - fallU), lerp(1240, headLandY, fallU), 1, () => {
      poly([[-24, -18], [26, -12], [20, 20], [-20, 16]], '#faf5e8', 4.5);
      line([[-10, 0], [12, 2]], 3, '#141216');
    }, lerp(-0.6, -0.15, fallU));
  });
}

function s04(t) {
  const slideU = easeOut3(rango(t, 4.48, 4.82));
  const boxY = lerp(1620, 1190, slideU);
  const sh1 = shakeAt(t, B.thirty, 0.26, 11);
  const sh2 = shakeAt(t, B.minutes, 0.22, 8);
  const sh = { x: sh1.x + sh2.x, y: sh1.y + sh2.y };
  const circU = smooth(rango(t, B.thirty, B.thirty + 0.26));
  const fineU = pop(t, B.minutes, 0.24);
  const thumbU = easeOutBack(rango(t, 5.10, 5.42));

  W(() => {
    cam(t, 4.48, 5.95, 1.0, 1.05, 1150, sh);
    ctx.fillStyle = '#24424e';
    ctx.fillRect(-440, -400, 1960, 2800);
    ctx.strokeStyle = 'rgba(130,210,235,0.14)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = -400; x <= 1480; x += 80) {
      ctx.moveTo(x, -360);
      ctx.lineTo(x, 2300);
    }
    for (let y = -360; y <= 2300; y += 80) {
      ctx.moveTo(-400, y);
      ctx.lineTo(1480, y);
    }
    ctx.stroke();
    drawRadialGlow(540, 1140, 760, 'rgba(120,210,235,0.22)', 'rgba(30,70,85,0)');

    at(540, boxY, 1, () => {
      oval(14, 460, 350, 28, 'rgba(0,0,0,0.32)', 0);
      box(-360, -440, 720, 880, 18, CARB_MAIN, 10);
      box(-348, -428, 696, 856, 12, 'rgba(255,255,255,0.06)', 0);
      box(-360, -440, 720, 54, 14, 'rgba(233,211,163,0.72)', 0);
      line([[-360, -386], [360, -386]], 5, CARB_DARK);
      box(-48, -440, 96, 880, 0, 'rgba(233,211,163,0.42)', 0);

      [-180, -90, 0].forEach(ix => {
        box(ix - 24, 340, 48, 48, 6, CARB_DARK, 4);
      });
      line([[-180, 376], [-180, 350]], 4, '#4a2e16');
      line([[-190, 360], [-180, 348], [-170, 360]], 4, '#4a2e16');

      box(-280, -290, 560, 520, 16, '#fbf6ea', 8);
      box(-262, -272, 524, 72, 8, '#1a365d', 0);
      word('FLAT-PACK SHELF', 0, -236, 40, '#ffc94a');

      for (let i = 0; i < 20; i++) {
        ctx.fillStyle = '#141216';
        ctx.fillRect(-230 + i * 11, -178, (i % 3 === 0 ? 7 : 4), 48);
      }
      word('1 HEX KEY INCLUDED', 100, -154, 24, '#3a342c');

      at(-170, -15, 1, () => {
        box(-54, -76, 108, 152, 6, '#eef2f5', 6);
        line([[-54, -24], [54, -24]], 5, '#141216');
        line([[-54, 26], [54, 26]], 5, '#141216');
      });

      at(82, -16, 1, () => {
        disc(0, -18, 56, '#ffffff', 7);
        line([[0, -18], [0, -52]], 6, '#141216');
        line([[0, -18], [28, -18]], 6, '#d7283a');
        word('30 MIN', 0, 80, 74, '#141216');
        if (circU > 0.01) {
          ctx.save();
          ctx.strokeStyle = '#ff6a5a';
          ctx.lineWidth = 10;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.ellipse(0, 76, 142, 58, -0.05, -Math.PI * 0.6, -Math.PI * 0.6 + Math.PI * 2.15 * circU);
          ctx.stroke();
          ctx.restore();
        }
      });

      if (fineU > 0.01) {
        at(0, 178, fineU, () => {
          word('*manual required', 0, 0, 34, '#d7283a');
        });
      }
    }, -0.025);

    if (thumbU > 0.01) {
      const tx = lerp(1240, 875, thumbU);
      const ty = lerp(1760, 1495, thumbU);
      at(tx, ty, 1.35, () => {
        line([[0, 0], [280, 140]], 72, '#141216');
        line([[0, 0], [280, 140]], 54, '#3f8fb5');
        box(-26, -78, 34, 62, 16, '#f8d4ad', 7);
        disc(0, 0, 44, '#f8d4ad', 7);
        line([[-30, -14], [12, -14]], 5, '#141216');
        line([[-30, 8], [12, 8]], 5, '#141216');
      }, -0.18);
    }
  });
}

function s05(t) {
  const mix = smooth(rango(t, 6.00, 6.52));
  const night = mix >= 0.72;
  const grump = mix >= 0.35 && !night;
  const cProg = smooth(rango(t, 6.00, 6.52));
  const hHour = 2 + cProg * 3;
  const mMin = cProg * 180;
  const sh = shakeAt(t, B.pass, 0.25, 8);

  W(() => {
    cam(t, 5.95, 7.06, 1.0, 1.06, 1270, sh);
    drawLivingRoom(t, { mix, clockH: hHour, clockM: mMin, catSleep: night || grump });

    if (night) zzz(t, 845, 955, 0.55, 1);

    drawArmchair(845, 1630, 1.05);
    const herExpr = night ? dead(HER) : { ...HER, expr: grump ? 'grumpy' : 'happy' };
    seat(845, 1485, 1.15, {
      ...herExpr,
      facing: -1,
      lookX: night ? 0 : 1,
      frontArm: armTo('front', -74, -20),
      backArm: armTo('back', 84, -124, 24),
      holdBack: () => at(0, -18, 1, () => {
        ctx.scale(-1, 1);
        box(-20, -24, 40, 46, 8, '#f5efe2', 5);
        ctx.strokeStyle = '#141216';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(22, -2, 12, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
        if (mix < 0.7) {
          for (let i = 0; i < 2; i++) {
            const su = posMod(t * 1.4 + i * 0.5, 1);
            ctx.strokeStyle = `rgba(255,255,255,${0.65 * (1 - mix) * (1 - su)})`;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(-6 + i * 12, -32 - su * 50);
            ctx.lineTo(-2 + i * 12, -52 - su * 50);
            ctx.stroke();
          }
        }
      }),
    });

    at(575, 1660, 1, () => {
      oval(0, 14, 165, 20, 'rgba(10,8,16,0.22)', 0);
      poly([[-115, -14], [95, -52], [110, -20], [-100, 18]], WOOD_MAIN, 6);
      poly([[-65, 2], [125, -30], [138, 0], [-52, 32]], WOOD_MID, 6);
      box(-145, -62, 126, 70, 8, CARB_DARK, 6);
      poly([[-145, -62], [-185, -34], [-75, -34]], CARB_MAIN, 5);
    });

    const spin = Math.sin(t * 24);
    who(335, 1715, 1.32, {
      ...HIM,
      facing: 1,
      kneeBend: 0.62,
      expr: night ? 'dizzy' : (grump ? 'angry' : 'happy'),
      sweat: 1,
      walkPhase: t * 2.5,
      bodyLean: 0.14 + spin * 0.03,
      frontArm: armTo('front', -72, -32 + spin * 12, -20),
      holdFront: () => at(0, -12, 0.92, () => {
        box(-86, -16, 172, 32, 6, WOOD_LIGHT, 6);
        disc(-56, 0, 5, '#2b1b12', 0);
        disc(56, 0, 5, '#2b1b12', 0);
      }, -0.22 + spin * 0.1),
      backArm: armTo('back', 120, -110 + spin * 38, 25),
      holdBack: () => drawAllenWrench(0.95, t * 14),
    });

    if (!night) {
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(500, 1465, 58, t * 10, t * 10 + 1.8);
      ctx.stroke();
    }

    drawPlantSilhouette(-60, 1950, 1.45, 1, mix > 0.6 ? '#111626' : '#1b2923');
  });

  badge(t, B.hours, '2:00 - 5:00', '#ffc94a', 68, -0.015);
}

function s06(t) {
  const z = lerp(1.18, 1.0, smooth(rango(t, 7.06, 8.85)));
  const sh = shakeAt(t, B.rug, 0.25, 9);
  const stepDur = 1.54 / 14;
  let visibleCount = 0;

  W(() => {
    cam(t, 7.06, 9.20, z, 1.0, 1040, sh);
    ctx.fillStyle = '#8d5f3c';
    ctx.fillRect(-440, -400, 1960, 2800);
    ctx.strokeStyle = 'rgba(0,0,0,0.22)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    for (let x = -400; x <= 1480; x += 130) {
      ctx.moveTo(x, -400);
      ctx.lineTo(x, 2320);
    }
    ctx.stroke();

    box(60, 740, 960, 1120, 16, '#c95c48', 10);
    box(112, 792, 856, 1016, 8, '#f2e4c7', 7);
    box(150, 830, 780, 940, 6, '#3a7a7c', 7);
    box(184, 864, 712, 872, 6, '#f2e4c7', 6);
    poly([[540, 930], [820, 1300], [540, 1670], [260, 1300]], '#3a7a7c', 7);
    poly([[540, 1040], [730, 1300], [540, 1560], [350, 1300]], '#c95c48', 6);
    poly([[540, 1140], [645, 1300], [540, 1460], [435, 1300]], '#f2e4c7', 6);

    ctx.strokeStyle = '#efe2c3';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= 26; i++) {
      const fx = 86 + i * 35;
      ctx.moveTo(fx, 1860);
      ctx.lineTo(fx, 1912);
      ctx.moveTo(fx, 740);
      ctx.lineTo(fx, 690);
    }
    ctx.stroke();

    drawRadialGlow(540, 1300, 680, 'rgba(255,235,180,0.28)', 'rgba(255,220,150,0)');

    at(275, 980, 1.0, () => {
      oval(8, 16, 108, 72, 'rgba(10,8,16,0.16)', 0, -0.2);
      poly([[-90, -56], [76, -80], [98, 48], [-82, 72]], 'rgba(235,248,255,0.72)', 6);
      line([[-90, -56], [-40, -76], [-6, -54], [38, -84], [76, -80]], 6, '#141216');
      box(-64, -22, 128, 52, 6, '#ffffff', 4);
      word('PARTS: A', 0, 6, 22, '#141216');
    }, -0.2);

    at(810, 1005, 1.25, () => drawAllenWrench(1.0, 0.72));

    for (let i = 0; i < 14; i++) {
      const tPeg = B.fourteen + i * stepDur;
      if (t < tPeg) continue;
      visibleCount = i + 1;
      const u = i === 13 ? 1 : pop(t, tPeg, 0.25);
      const p = PEGS_POS[i];
      if (i === 13 && t < 8.65) continue;
      drawWoodenPeg(p.x, p.y, u * 1.18, p.r);
    }

    if (t >= 8.32 && t <= 9.18) {
      const inU = smooth(rango(t, 8.32, 8.65));
      const outU = smooth(rango(t, 8.72, 9.12));
      const handX = t < 8.72 ? lerp(-160, 540, inU) : lerp(540, -180, outU);
      const handY = t < 8.72 ? lerp(1800, 1300, inU) : lerp(1300, 1820, outU);
      if (t < 8.65) drawWoodenPeg(handX + 20, handY - 8, 1.18, 0.22);
      at(handX, handY, 1.25, () => {
        line([[-340, 290], [0, 0]], 76, '#141216');
        line([[-340, 290], [0, 0]], 56, '#3f8fb5');
        disc(0, 0, 48, '#f8d4ad', 8);
        oval(16, -24, 18, 28, '#f8d4ad', 7, 0.3);
      });
    }
  });

  if (t >= B.rug) {
    badge(t, B.rug, 'NEEDED: 14', '#ff6a5a', 72, -0.02);
  } else if (visibleCount > 0) {
    drawBadgeBox(540, 540, [
      { text: `PEGS: ${visibleCount}`, font: "800 76px 'Figtree', sans-serif", size: 76, color: '#ffc94a' },
    ], { shadow: true, minW: 360 });
  }
}

function s07(t) {
  const standU = easeOut3(rango(t, 9.20, 9.75));
  const leanU = easeOutBack(rango(t, 10.52, 10.88));
  const creaking = t >= 10.48 && t <= 10.86;
  const creakWob = creaking ? Math.sin(t * 72) * 2.4 : 0;
  const shearDeg = t < 10.52
    ? lerp(10, 0, standU)
    : lerp(0, -20, leanU) + creakWob;
  const isLeaning = t >= 10.55;
  const isUp = t >= B.stands && t < 10.55;
  const sh1 = shakeAt(t, B.stands, 0.26, 10);
  const sh2 = shakeAt(t, B.twenty, 0.36, 15);
  const sh = { x: sh1.x + sh2.x, y: sh1.y + sh2.y };
  const z = t < 10.5
    ? lerp(1.0, 1.05, smooth(rango(t, 9.20, 10.20)))
    : lerp(1.05, 0.97, smooth(rango(t, 10.50, 10.90)));

  W(() => {
    cam(t, 9.20, 12.10, z, z, 1280, sh);
    drawLivingRoom(t, {
      mix: 1,
      clockH: 5,
      clockM: 0,
      catSleep: false,
      catTilt: (-20 * Math.PI / 180) * clamp(leanU, 0, 1),
    });

    const sx = 640;
    const sg = 1690;
    const sw = 240;
    const shH = 490;
    const herX = isLeaning ? lerp(175, 152, smooth(rango(t, 10.55, 10.85))) : 175;
    const himX = isLeaning ? lerp(890, 918, smooth(rango(t, 10.55, 10.85))) : 890;

    drawByDepth([
      [sg, () => drawBookshelf(sx, sg, sw, shH, shearDeg, { emptyHoles: true })],
      [sg + 1, () => who(herX, sg + 1, 1.12, {
        ...HER,
        facing: 1,
        expr: isLeaning ? 'shock' : 'happy',
        lookX: 1,
        sweat: isLeaning ? 1 : 0,
        walkPhase: t,
        bodyLean: isLeaning ? -0.07 : 0,
        frontArm: isLeaning
          ? armTo('front', -80, -142, 22)
          : armTo('front', 50 + Math.sin(t * 14) * 14, -76, -24),
        backArm: isLeaning
          ? armTo('back', 86, -146, -22)
          : armTo('back', 92 + Math.sin(t * 14) * 10, -76, 20),
      })],
      [sg + 2, () => who(himX, sg + 2, 1.12, {
        ...HIM,
        facing: -1,
        expr: 'happy',
        lookX: isLeaning ? 1 : 0,
        sweat: isLeaning ? 1 : 0,
        walkPhase: t,
        bodyLean: isLeaning ? 0.04 : 0,
        frontArm: isUp
          ? armTo('front', -116, -206, 22)
          : (isLeaning ? armTo('front', -90, -24) : armTo('front', -82, -24)),
        backArm: isUp
          ? armTo('back', 120, -210, -22)
          : (isLeaning ? armTo('back', 90, -34) : armTo('back', 124, -148, 20)),
      })],
    ]);

    if (t >= B.stands && t < 10.45) {
      const su = smooth(rango(t, B.stands, B.stands + 0.5));
      drawSparkleStar(sx - 135, sg - shH - 18, 34 * (1 - su * 0.4), '#ffe994', t * 3);
      drawSparkleStar(sx + 135, sg - shH + 10, 28 * (1 - su * 0.4), '#ffffff', -t * 3);
    }

    if (creaking) {
      const topL = sx - sw / 2 + Math.tan((shearDeg * Math.PI) / 180) * shH;
      const topY = sg - shH;
      ctx.strokeStyle = '#ffc94a';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(topL - 38, topY - 12);
      ctx.lineTo(topL - 22, topY - 26);
      ctx.lineTo(topL - 44, topY - 40);
      ctx.stroke();
    }

    if (t >= 10.72) {
      const pU = smooth(rango(t, 10.72, 11.15));
      ctx.save();
      ctx.globalAlpha = pU;
      ctx.setLineDash([16, 14]);
      line([[sx, sg], [sx, 930]], 6, '#ffe28a');
      const angRad = (shearDeg * Math.PI) / 180;
      const tx = sx + Math.tan(angRad) * (sg - 950);
      line([[sx, sg], [tx, 950]], 6, '#ff7b6b');
      ctx.setLineDash([]);
      ctx.strokeStyle = '#ffe28a';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(sx, sg, 635, -Math.PI / 2 + angRad * 0.94, -Math.PI / 2);
      ctx.stroke();
      ctx.restore();

      const lblU = pop(t, B.twenty, 0.28);
      if (lblU > 0.01) {
        drawBadgeBox(510, 995, [
          { text: '-20°', font: "800 58px 'Figtree', sans-serif", size: 58, color: '#ff7b6b' },
        ], {
          scale: lblU,
          shadow: true,
          padX: 28,
          padY: 16,
          bg: '#14202b',
          stroke: '#ffe28a',
          lineWidth: 6,
        });
      }
    }

    drawPlantSilhouette(-60, 1950, 1.45, 1, '#111626');
    drawPlantSilhouette(1140, 1950, 1.45, -1, '#111626');
  });
}

const SCENES = [
  { start: 0, end: 2.02, fade: 0, fn: s01 },
  { start: 1.72, end: 3.75, fade: 0.08, fn: s02 },
  { start: 3.45, end: 4.78, fade: 0.08, fn: s03 },
  { start: 4.48, end: 6.25, fade: 0.08, fn: s04 },
  { start: 5.95, end: 7.36, fade: 0.30, fn: s05 },
  { start: 7.06, end: 9.50, fade: 0.08, fn: s06 },
  { start: 9.20, end: 12.1, fade: 0.08, fn: s07 },
];

const FLASHES = [
  [B.bookshelf, 0.20, 0.22],
  [B.ripped, 0.22, 0.24],
  [B.twenty, 0.25, 0.26],
];

// ===== PART 2 =====
const WARM_BOKEH = Array.from({ length: 18 }, (_, i) => ({
  x: -80 + RP() * 1240,
  y: 420 + RP() * 1380,
  r: 26 + RP() * 56,
  sp: 0.25 + RP() * 0.45,
  ph: i * 0.91,
  a: 0.08 + RP() * 0.14,
}));

function drawCoaster(x, y, s = 1) {
  at(x, y, s, () => {
    oval(0, 6, 46, 11, 'rgba(10,8,16,0.28)', 0);
    box(-44, -16, 88, 20, 6, '#b87d4b', 5);
    box(-44, -22, 88, 10, 4, '#d7424a', 5);
    line([[-34, -12], [34, -12]], 3, '#8f5d32');
    disc(-22, -7, 2.5, '#734624', 0);
    disc(8, -9, 2.5, '#734624', 0);
    disc(26, -6, 2.5, '#734624', 0);
  });
}

function drawWasher(x, y, s = 1, rot = 0, glint = 0) {
  at(x, y, s, () => {
    ctx.save();
    ctx.fillStyle = '#e6b842';
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.arc(0, 0, 13, 0, Math.PI * 2, true);
    ctx.fill('evenodd');
    ink(6);
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#fff6c4';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 24, -Math.PI * 0.85, -Math.PI * 0.3);
    ctx.stroke();
    ctx.restore();
    if (glint > 0.01) {
      drawSparkleStar(24, -28, 30 * glint, '#fff7cc', rot);
      drawSparkleStar(-28, 18, 18 * glint, '#ffffff', -rot);
    }
  }, rot);
}

function drawStickyNote(x, y, s, rot = 0, txt = 'SPARES :)') {
  at(x, y, s, () => {
    poly([[-96, -86], [96, -86], [98, 92], [58, 98], [-94, 88]], 'rgba(10,8,16,0.24)', 0);
    poly([[-100, -94], [96, -94], [96, 56], [56, 94], [-100, 94]], '#ffe36e', 7);
    poly([[56, 94], [58, 54], [96, 56]], '#e8c448', 5);
    box(-100, -94, 196, 26, 2, 'rgba(255,255,255,0.28)', 0);
    word(txt, -2, -2, 34, '#241e26');
    line([[-66, 28], [62, 24]], 4.5, '#d7283a');
  }, rot);
}

function drawTapeStrip(x, y, w, h, rot = 0, clear = false) {
  at(x, y, 1, () => {
    poly([
      [-w / 2, -h / 2],
      [w / 2, -h / 2],
      [w / 2 - 7, -h / 4],
      [w / 2, 0],
      [w / 2 - 7, h / 4],
      [w / 2, h / 2],
      [-w / 2, h / 2],
      [-w / 2 + 7, h / 4],
      [-w / 2, 0],
      [-w / 2 + 7, -h / 4],
    ], clear ? 'rgba(220,242,250,0.68)' : TAPE_COL, clear ? 3.5 : 4.5);
    if (clear) {
      line([[-w * 0.32, -h * 0.25], [w * 0.12, h * 0.25]], 4, 'rgba(255,255,255,0.72)');
    } else {
      line([[-w * 0.35, -h * 0.12], [w * 0.35, -h * 0.12]], 2.5, 'rgba(130,98,52,0.25)');
    }
  }, rot);
}

function drawBandAid(x, y, s, rot = 0) {
  at(x, y, s, () => {
    box(-74, -28, 148, 56, 26, '#f4a8a0', 6);
    box(-26, -24, 52, 48, 6, '#fcebe6', 4);
    [-48, -36, 36, 48].forEach(dx => {
      [-10, 10].forEach(dy => disc(dx, dy, 2.8, '#c9756d', 0));
    });
  }, rot);
}

function drawKitchenDining(t) {
  ctx.fillStyle = '#c48664';
  ctx.fillRect(-440, -400, 1960, 2800);
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  for (let i = 0; i < 18; i++) ctx.fillRect(-440 + i * 116, -400, 56, 2000);
  drawRadialGlow(540, 880, 760, 'rgba(255,220,145,0.42)', 'rgba(255,190,100,0)');

  box(-440, 1180, 1960, 250, 0, '#6e3f2d', 7);
  box(-440, 1160, 1960, 24, 0, '#9c6044', 6);

  drawWindow(540, 770, 360, 290, '#182246', '#4a6b5e');
  W(() => {
    ctx.beginPath();
    ctx.roundRect(360, 770, 360, 290, 4);
    ctx.clip();
    disc(465, 845, 32, '#f5efd0', 0);
    disc(478, 836, 26, '#182246', 0);
    [[610, 820], [665, 865], [400, 930], [585, 965], [645, 995]].forEach(([sx, sy]) => disc(sx, sy, 3.6, '#ffffff', 0));
  });
  box(340, 1060, 400, 22, 6, '#e8d9b8', 6);

  at(145, 945, 1, () => {
    box(-76, -12, 152, 20, 4, '#6d4122', 6);
    box(-52, -74, 34, 62, 6, '#e8f1f5', 5);
    box(-52, -82, 34, 12, 4, '#8c5a38', 5);
    box(8, -56, 36, 44, 6, '#f2c86b', 5);
  });
  at(935, 945, 1, () => {
    box(-76, -12, 152, 20, 4, '#6d4122', 6);
    box(-44, -68, 36, 56, 8, '#f5efe2', 5);
    box(10, -48, 32, 36, 6, '#5f9a8a', 5);
  });

  drawLamp(255, 580, t, '#356455');
  drawLamp(825, 580, t, '#356455');
}

function drawTapedManualSpread(x, y, s, t, tapeStage) {
  at(x, y, s, () => {
    oval(14, 378, 320, 24, 'rgba(0,0,0,0.22)', 0);

    const traceLeft = () => {
      ctx.beginPath();
      ctx.moveTo(-318, -350);
      ctx.lineTo(0, -350);
      for (let i = 0; i <= 14; i++) ctx.lineTo((i % 2 ? -18 : 14), -350 + i * 50);
      ctx.lineTo(-318, 350);
      ctx.closePath();
    };
    const traceRight = () => {
      ctx.beginPath();
      ctx.moveTo(0, -350);
      ctx.lineTo(318, -350);
      ctx.lineTo(318, 350);
      ctx.lineTo(0, 350);
      for (let i = 14; i >= 0; i--) ctx.lineTo((i % 2 ? -18 : 14), -350 + i * 50);
      ctx.closePath();
    };

    const splitGap = tapeStage >= 1 ? 6 : 16;

    W(() => {
      ctx.translate(-splitGap, 0);
      ctx.rotate(-0.015);
      ctx.fillStyle = '#faf5e8';
      traceLeft();
      ctx.fill();
      ink(8);
      ctx.stroke();
      ctx.save();
      traceLeft();
      ctx.clip();
      word('BOOKSHELF', -154, -278, 34, '#141216');
      word('MANUAL', -154, -234, 42, '#2a8fb0');
      box(-268, -172, 224, 242, 8, 'rgba(42,143,176,0.10)', 5);
      at(-156, -54, 1, () => {
        box(-54, -76, 108, 152, 5, '#ffffff', 6);
        line([[-54, -24], [54, -24]], 5, '#141216');
        line([[-54, 26], [54, 26]], 5, '#141216');
      });
      word('STEP 1', -154, 128, 36, '#141216');
      line([[-252, 184], [-58, 184]], 6, 'rgba(20,18,22,0.35)');
      line([[-252, 224], [-96, 224]], 6, 'rgba(20,18,22,0.35)');
      ctx.restore();
    });

    W(() => {
      ctx.translate(splitGap, 4);
      ctx.rotate(0.025);
      ctx.fillStyle = '#f6f0e0';
      traceRight();
      ctx.fill();
      ink(8);
      ctx.stroke();
      ctx.save();
      traceRight();
      ctx.clip();
      ctx.translate(158, 0);
      ctx.rotate(Math.PI);
      word('STEP 4', 0, -250, 40, '#d7283a');
      box(-112, -182, 224, 232, 8, 'rgba(215,40,58,0.08)', 5);
      at(0, -66, 1, () => {
        box(-56, -74, 112, 148, 5, '#ffffff', 6);
        line([[-56, -24], [56, -24]], 5, '#141216');
        line([[-56, 26], [56, 26]], 5, '#141216');
        word('?!', 0, -48, 28, '#d7283a');
      });
      line([[-96, 118], [96, 118]], 6, 'rgba(20,18,22,0.35)');
      line([[-96, 158], [60, 158]], 6, 'rgba(20,18,22,0.35)');
      line([[-96, 198], [96, 198]], 6, 'rgba(20,18,22,0.35)');
      ctx.restore();
    });

    const strips = [
      { t0: B.taped, x: -4, y: -272, w: 176, h: 48, rot: -0.09, clear: false },
      { t0: B.taped + 0.14, x: 10, y: -158, w: 158, h: 44, rot: 0.14, clear: false },
      { t0: B.taped + 0.28, x: -6, y: -38, w: 194, h: 50, rot: -0.05, clear: true },
      { t0: B.taped + 0.42, x: 8, y: 122, w: 168, h: 46, rot: 0.11, clear: false },
      { t0: B.taped + 0.55, x: -8, y: 248, w: 178, h: 48, rot: -0.14, clear: false },
    ];
    for (const st of strips) {
      const su = pop(t, st.t0, 0.2);
      if (su > 0.01) {
        at(st.x, st.y, su, () => drawTapeStrip(0, 0, st.w, st.h, st.rot, st.clear));
      }
    }

    const baU = pop(t, B.together, 0.24);
    if (baU > 0.01) {
      at(2, 42, baU, () => drawBandAid(0, 0, 1.25, -0.22));
    }
  });
}

function s08(t) {
  const spared = t >= B.calls;
  const slapU = easeOutBack(rango(t, B.calls, B.spares + 0.05));
  const sh = shakeAt(t, B.spares, 0.28, 12);
  const z = lerp(1.0, 1.07, smooth(rango(t, 11.80, 14.88)));

  W(() => {
    applyCam(ctx, z, 540, 1160, sh);
    drawKitchenDining(t);

    seat(275, 1340, 1.38, {
      ...HER,
      facing: 1,
      expr: spared ? 'grumpy' : 'shock',
      lookX: 1,
      lookY: 1,
      sweat: spared ? 0 : 1,
      walkPhase: t,
      frontArm: armTo('front', -80, -30),
      backArm: armTo('back', 80, -30),
    });

    seat(805, 1340, 1.38, {
      ...HIM,
      facing: -1,
      expr: 'happy',
      lookX: spared ? 0 : 1,
      blink: spared && t > B.spares + 0.25 && t < B.spares + 0.55 ? 1 : 0,
      frontArm: armTo('front', -94, -158 + Math.sin(t * 14) * 10, -25),
      holdFront: () => drawAllenWrench(0.95, t * 10),
      backArm: armTo('back', 80, -30),
    });

    box(-440, 1320, 1960, 440, 0, '#9e683e', 8);
    ctx.strokeStyle = 'rgba(0,0,0,0.16)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    [1390, 1495, 1615, 1715].forEach(ly => {
      ctx.moveTo(-440, ly);
      ctx.lineTo(1520, ly);
    });
    ctx.stroke();
    box(-440, 1760, 1960, 62, 0, '#6e4324', 8);
    ctx.fillStyle = '#362115';
    ctx.fillRect(-440, 1822, 1960, 600);

    at(188, 1475, 0.92, () => {
      oval(8, 14, 92, 54, 'rgba(10,8,16,0.18)', 0, -0.15);
      poly([[-76, -42], [68, -60], [84, 38], [-68, 56]], 'rgba(235,248,255,0.72)', 6);
      line([[-76, -42], [-28, -58], [4, -38], [38, -64], [68, -60]], 5, '#141216');
      box(-52, -16, 104, 42, 5, '#ffffff', 4);
      word('PARTS: B', 0, 5, 18, '#141216');
    }, -0.14);

    for (let i = 0; i < 6; i++) {
      const tS = B.six + i * 0.14;
      const su = t >= tS ? pop(t, tS, 0.22) : 0.92;
      const sx = 350 + i * 76;
      const sy = 1445;
      const glint = t >= B.screws ? Math.max(0, Math.sin((t - B.screws) * 9 - i * 0.7)) : 0;
      oval(sx + 6, sy + 52, 24, 9, 'rgba(10,8,16,0.22)', 0);
      drawScrew(sx, sy, su * 1.24, (i % 2 === 0 ? -0.18 : 0.16), glint);
    }

    if (spared && slapU > 0.01) {
      drawStickyNote(540, 1590, lerp(1.65, 1.0, clamp(slapU, 0, 1)), -0.04, 'SPARES :)');
      if (t >= B.spares) {
        const gu = smooth(rango(t, B.spares, B.spares + 0.45));
        drawSparkleStar(420, 1515, 28 * (1 - gu * 0.5), '#ffe994', t * 3);
        drawSparkleStar(662, 1650, 24 * (1 - gu * 0.5), '#ffffff', -t * 3);
      }
    }

    drawSleekArmHand(338, 1246, 405, 1388, '#e2708a');
    if (spared && t < B.spares + 0.18) {
      const nx = lerp(740, 575, clamp(slapU, 0, 1));
      const ny = lerp(1310, 1580, clamp(slapU, 0, 1));
      drawSleekArmHand(735, 1246, nx, ny, '#3f8fb5');
    } else if (t >= B.spares + 0.18) {
      drawSleekArmHand(735, 1246, 680, 1418, '#3f8fb5');
    }

    box(44, 1580, 108, 126, 20, '#3a221c', 7);
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(44, 1640, 32, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
  });

  if (t >= 12.10 && t < 13.55) {
    badge(t, 12.10, 'USED: 0', '#ff6a5a', 72, -0.02);
  }
}

function s09(t) {
  const z = lerp(1.12, 1.04, easeOut3(rango(t, 14.88, 15.08)));
  const sh = shakeAt(t, B.bold2, 0.24, 10);

  W(() => {
    applyCam(ctx, z, 540, 1540, sh);
    drawBurst(t, '#243854', '#314c72', 540, 1520);

    W(() => {
      ctx.globalAlpha = 0.26;
      const sx = 235;
      const sg = 2280;
      const sw = 270;
      const shH = 620;
      const dx = Math.tan((-20 * Math.PI) / 180) * shH;
      const pt = (u, v) => [lerp(sx - sw / 2, sx + sw / 2, u) + dx * v, lerp(sg, sg - shH, v)];
      poly([pt(0, 0), pt(1, 0), pt(1, 1), pt(0, 1)], '#0b1424', 0);
      [0.25, 0.5, 0.75].forEach(v => {
        poly([pt(0.08, v), pt(0.92, v), pt(0.92, v + 0.05), pt(0.08, v + 0.05)], '#1d2d46', 0);
      });
    });

    seat(505, 2380, 2.80, {
      ...HER,
      expr: 'grumpy',
      lookX: 0,
      lookY: 0,
      onHead: () => {
        HER.onHead();
        deadEyes(HER.skinCol);
        ctx.fillStyle = '#72dcff';
        ctx.strokeStyle = '#141216';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(74, -42);
        ctx.quadraticCurveTo(86, -24, 74, -14);
        ctx.quadraticCurveTo(62, -24, 74, -42);
        ctx.fill();
        ctx.stroke();
      },
      frontArm: armTo('front', -88, -10),
      backArm: armTo('back', 124, -158, 22),
      holdBack: () => {
        drawScrew(10, -86, 2.1, -0.14, 0.85 + Math.sin(t * 16) * 0.15);
      },
    });
  });
}

function s10(t) {
  const isReveal = t >= 17.15;

  if (!isReveal) {
    const peekU = smooth(rango(t, B.peeks, B.pocket));
    const sh = shakeAt(t, B.pocket, 0.25, 9);
    const z = lerp(1.0, 1.07, smooth(rango(t, 15.78, 17.15)));
    const paperLift = lerp(14, 56, peekU) + Math.sin(t * 8) * 3 * peekU;

    W(() => {
      applyCam(ctx, z, 540, 1560, sh);
      fillSky([[0, '#2a5661'], [0.5, '#1e424c'], [1, '#142c34']]);
      for (const b of WARM_BOKEH) {
        const by = posMod(b.y - t * b.sp * 40, 1800) + 400;
        ctx.fillStyle = `rgba(145,220,235,${b.a})`;
        ctx.beginPath();
        ctx.arc(b.x, by, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      seat(540, 2400, 2.75, {
        ...HIM,
        expr: 'happy',
        lookX: 1,
        lookY: -0.2,
        sweat: 1,
        walkPhase: t,
        onHead: () => {
          ctx.fillStyle = '#f8d4ad';
          ctx.fillRect(-16, 12, 32, 24);
          disc(0, 25, 7, '#731b26', 4.5);
        },
        onBody: () => {
          W(() => {
            ctx.translate(22, -26 - paperLift);
            ctx.rotate(0.18 + Math.sin(t * 5) * 0.04 * peekU);
            poly([[-38, 42], [-42, -32], [36, -42], [44, 42]], '#faf5e8', 5);
            word('MAN...', -2, -10, 20, '#141216');
          });
          ctx.fillStyle = '#3f8fb5';
          ctx.beginPath();
          ctx.moveTo(-42, -32);
          ctx.lineTo(42, -32);
          ctx.lineTo(52, 16);
          ctx.lineTo(-52, 16);
          ctx.closePath();
          ctx.fill();
          ink(5);
          ctx.stroke();
        },
        frontArm: armTo('front', -94, -12),
        backArm: armTo('back', 94, -12),
      });

      const nu = posMod(t * 0.9, 1);
      W(() => {
        ctx.globalAlpha = Math.sin(nu * Math.PI);
        word('♪', 785 + Math.sin(nu * 6) * 24, 1525 - nu * 140, 92, '#ffe994');
      });

      if (t >= B.pocket) {
        drawSparkleStar(650, 2080, 32 * pop(t, B.pocket, 0.25), '#fff7cc', t * 3);
      }
    });
    return;
  }

  const whipU = easeOutBack(rango(t, 17.15, 17.42));
  const sh1 = shakeAt(t, B.taped, 0.18, 9);
  const sh2 = shakeAt(t, B.together, 0.28, 14);
  const sh = { x: sh1.x + sh2.x, y: sh1.y + sh2.y };
  const z = lerp(1.02, 1.12, smooth(rango(t, B.taped, 19.25)));
  const tapeStage = t >= B.taped ? 1 : 0;

  W(() => {
    applyCam(ctx, z, 540, 1140, sh);
    drawBurst(t, '#d8b468', '#e8ca86', 540, 1160);

    drawTapedManualSpread(540, 1185, whipU * 1.18, t, tapeStage);

    drawSleekArmHand(-220, 1480, 168, 1215, '#e2708a');
    drawSleekArmHand(1300, 1480, 912, 1225, '#e2708a');

    if (t >= B.together) {
      const sp = smooth(rango(t, B.together, B.together + 0.55));
      drawSparkleStar(540, 825, 36 * (1 - sp * 0.45), '#fff7cc', t * 3);
      drawSparkleStar(735, 1275, 28 * (1 - sp * 0.45), '#ffffff', -t * 3);
    }
  });
}

function s11(t) {
  const panU = smooth(rango(t, 20.68, 21.15));
  const px = lerp(475, 540, panU);
  const py = lerp(1585, 1255, panU);
  const z = lerp(1.85, 1.03, panU);

  const slideU = smooth(rango(t, B.slides, B.underneath));
  const liftUp = smooth(rango(t, 19.82, 20.14));
  const settle = smooth(rango(t, 20.14, 20.28));
  const coasterLift = lerp(lerp(0, 26, liftUp), 20, settle);
  const coasterX = lerp(740, 444, slideU);

  const snapU = easeOutBack(rango(t, 20.10, 20.40));
  const shearDeg = lerp(-20, -2, snapU);
  const catTilt = (-20 * Math.PI / 180) * (1 - clamp(snapU, 0, 1));

  const photoPlaced = t >= B.top;
  const reachU = smooth(rango(t, 20.86, 21.25));
  const retreatU = smooth(rango(t, B.top, B.top + 0.35));
  const warm = smooth(rango(t, B.top, 22.25)) * 0.6;

  const sh1 = shakeAt(t, B.underneath, 0.30, 14);
  const sh2 = shakeAt(t, B.top, 0.22, 8);
  const sh = { x: sh1.x + sh2.x, y: sh1.y + sh2.y };

  W(() => {
    applyCam(ctx, z, px, py, sh);
    drawLivingRoom(t, { mix: 1, warm, clockH: 5, clockM: 5, catSleep: false, catTilt });

    const sx = 540;
    const sg = 1690;
    const sw = 220;
    const shH = 445;

    drawCoaster(coasterX, sg - 2, 1.0);
    drawBookshelf(sx, sg, sw, shH, shearDeg, {
      coasterLift,
      books: true,
      cactus: true,
      sparesDish: true,
      photo: photoPlaced,
      photoScale: photoPlaced ? pop(t, B.top, 0.26) : 1,
    });

    if (t < 20.68) {
      drawSleekArmHand(920, 1625, coasterX + 46, sg - 14, '#3f8fb5');
    }

    if (t >= 20.64) {
      const himX = photoPlaced ? lerp(720, 815, retreatU) : lerp(825, 720, reachU);
      const holding = t >= 20.86 && !photoPlaced;

      drawByDepth([
        [sg + 1, () => who(185, sg + 1, 1.15, {
          ...HER,
          facing: 1,
          expr: photoPlaced ? 'happy' : 'grumpy',
          lookX: 1,
          frontArm: armTo('front', -84, -22),
          backArm: photoPlaced ? armTo('back', 98, -148, 20) : armTo('back', 84, -28),
        })],
        [sg + 2, () => who(himX, sg + 2, 1.15, {
          ...HIM,
          facing: -1,
          expr: 'happy',
          lookX: photoPlaced ? 1 : 0,
          moving: (t >= 20.86 && t < 21.25) || (photoPlaced && retreatU < 1),
          walkPhase: t * 14,
          frontArm: armTo('front', -82, -26),
          backArm: holding
            ? reachTo(himX, sg + 2, 1.15, -1, 'back', 575, 1235, 22)
            : (photoPlaced ? armTo('back', 112, -168, 22) : armTo('back', 90, -34)),
          holdBack: holding ? () => at(-52, -48, 0.96, () => {
            box(-58, -110, 116, 110, 8, '#f5efe2', 7);
            box(-46, -98, 92, 86, 4, '#ffdbe3', 4);
            disc(-20, -56, 18, '#f8d4ad', 3.5);
            disc(20, -56, 18, '#f8d4ad', 3.5);
            dome(-20, -64, 18, '#332018', 0);
            dome(20, -64, 18, '#8a4a24', 0);
            ctx.fillStyle = '#3f8fb5';
            ctx.fillRect(-38, -36, 34, 24);
            ctx.fillStyle = '#e2708a';
            ctx.fillRect(4, -36, 34, 24);
            heart(0, -82, 0.24, LOVE, 0, 2);
          }) : null,
        })],
      ]);
    }

    if (t >= B.underneath && t < 20.72) {
      drawSparkleStar(436, 1665, 30 * (1 - clamp((t - B.underneath) / 0.5, 0, 1)), '#ffe994', t * 4);
    }

    if (photoPlaced) {
      drawRadialGlow(524, 1175, 250, 'rgba(255,214,132,0.52)', 'rgba(255,200,110,0)');
      drawSparkleStar(452, 1125, 22, '#fff7cc', t * 2);
      drawSparkleStar(596, 1135, 18, '#ffffff', -t * 2);
      hearts(t, 195, 1215, 3, 0.72);
    }

    drawPlantSilhouette(-60, 1950, 1.45, 1, '#111626');
    drawPlantSilhouette(1140, 1950, 1.45, -1, '#111626');
  });
}

function s12(t) {
  const z = lerp(1.03, 1.11, smooth(rango(t, 22.10, 23.56)));
  const sh = shakeAt(t, B.marry, 0.22, 7);
  const glint = t >= B.marry ? Math.max(0.4, Math.sin((t - B.marry) * 8) * 0.5 + 0.7) : 0;
  const closeEyes = t >= B.him + 0.16;

  W(() => {
    applyCam(ctx, z, 540, 1240, sh);
    drawLivingRoom(t, { mix: 1, warm: 1, clockH: 5, clockM: 10, catSleep: true });
    for (const b of WARM_BOKEH) {
      const by = posMod(b.y - t * b.sp * 24, 1750) + 450;
      ctx.fillStyle = `rgba(255,215,155,${b.a * 1.1})`;
      ctx.beginPath();
      ctx.arc(b.x, by, b.r * 0.85, 0, Math.PI * 2);
      ctx.fill();
    }

    drawCoaster(460, 1580, 0.78);
    drawBookshelf(540, 1580, 188, 365, -2, {
      coasterLift: 16,
      books: true,
      cactus: true,
      sparesDish: true,
      photo: true,
      photoScale: 0.88,
    });
    drawRadialGlow(532, 1170, 240, 'rgba(255,220,145,0.48)', 'rgba(255,210,120,0)');

    drawByDepth([
      [1715, () => who(345, 1715, 1.48, {
        ...HER,
        facing: 1,
        expr: 'happy',
        lookX: 1,
        blink: closeEyes ? 1 : 0,
        bodyLean: 0.06,
        frontArm: armTo('front', -76, -18),
        backArm: armTo('back', 120, -108, 18),
      })],
      [1716, () => who(735, 1715, 1.48, {
        ...HIM,
        facing: -1,
        expr: 'happy',
        lookX: 1,
        blink: closeEyes ? 1 : 0,
        bodyLean: -0.06,
        frontArm: armTo('front', -80, -24),
        backArm: armTo('back', 112, -138, 22),
        holdBack: () => drawWasher(0, -34, 1.05, -0.18, glint),
      })],
    ]);

    hearts(t, 540, 1085, 5, 0.92);
    if (t >= B.marry) {
      drawSparkleStar(542, 1215, 28 * pop(t, B.marry, 0.25), '#fff7cc', t * 2.5);
    }

    drawPlantSilhouette(-60, 1960, 1.45, 1, '#1a1626');
    drawPlantSilhouette(1140, 1960, 1.45, -1, '#1a1626');
  });
}

SCENES.push(
  { start: 11.8, end: 15.18, fade: 0.30, fn: s08 },
  { start: 14.88, end: 16.08, fade: 0.08, fn: s09, cover: true },
  { start: 15.78, end: 19.75, fade: 0.08, fn: s10 },
  { start: 19.45, end: 22.40, fade: 0.08, fn: s11 },
  { start: 22.10, end: 23.56, fade: 0.30, fn: s12 }
);

FLASHES.push(
  [B.spares, 0.18, 0.18],
  [B.together, 0.20, 0.22],
  [B.underneath, 0.22, 0.22],
  [B.marry, 0.24, 0.18]
);
