/* REVIEW: t=9.68s, 10.97s in Scene 6: hand missed the blanket corner tip due to reachTo local coordinate mismatch, character hovered 22px above mattress, and corner snapped away from hand leaving it disconnected -> fixed hand position to clamp directly onto blanket corner tip (tugX, flapY), grounded character firmly on mattress at y=1500, and placed padlock locking the corner flap beside his gripping hand. */
const WORDS_DATA = WORDS_JSON_PLACEHOLDER;

const B = {
  blanket: say('blanket'),
  king: say('king'),
  size: say('size'),
  plenty: say('plenty'),
  room: say('room'),
  wake: say('wake'),
  three: say('three'),
  am: say('am'),
  freezing: say('freezing'),
  she0: say('she', 0),
  rolled: say('rolled'),
  human: say('human'),
  burrito: say('burrito'),
  damn1: say('damn', 0),
  pull1: say('pull', 0),
  one: say('one'),
  little: say('little'),
  corner: say('corner'),
  she1: say('she', 1),
  not: say('not'),
  go: say('go'),
  pull2: say('pull', 1),
  both: say('both'),
  arms: say('arms'),
  she2: say('she', 2),
  spins: say('spins'),
  rotisserie: say('rotisserie'),
  chicken: say('chicken'),
  now: say('now'),
  sheet: say('sheet'),
  too: say('too'),
  damn2: say('damn', 1),
  sleep2: say('sleep', 1),
  bath: say('bath'),
  towel: say('towel'),
  smiles: say('smiles'),
  warm: say('warm'),
  cocoon: say('cocoon'),
  still: say('still'),
  cute: say('cute')
};

const HIM_BED = { ...HIM, outfit: 'pajama', bodyCol: '#6fa8d6', trimCol: '#ffffff' };
const HER_SLEEP = { ...HER_BED, expr: 'sleep' };
const QUILT = '#d95f76';
const QUILT_DK = '#b8455c';
const QUILT_TRIM = '#f7efe2';
const SHEET = '#f5f7fa';
const SHEET_SH = '#cfd8e6';
const TICK = '#b6c4d8';
const TICK_LT = '#eef2f7';
const TOWEL = '#f5dc82';
const TOWEL_DK = '#deb848';
const FROST = '#9be2ff';

const PR = rng(20260417);
const FEATHERS = Array.from({ length: 24 }, () => ({
  x: 180 + PR() * 760,
  y: 1240 + PR() * 140,
  vx: (PR() - 0.5) * 440,
  vy: -(240 + PR() * 380),
  rot: PR() * 6.28,
  vr: (PR() - 0.5) * 7,
  s: 0.7 + PR() * 0.7
}));
const FROST_SPECKS = Array.from({ length: 50 }, () => ({
  x: PR() * 1800 - 360,
  y: PR() * 1900 - 100,
  sp: 35 + PR() * 75,
  r: 2.5 + PR() * 5.5,
  ph: PR() * 6.28,
  drift: 16 + PR() * 36
}));
const GOLD_DUST = Array.from({ length: 30 }, () => ({
  x: PR() * 1600 - 260,
  y: PR() * 1700,
  r: 3 + PR() * 6,
  ph: PR() * 6.28,
  sp: 0.6 + PR() * 1.4
}));
const STEAM_PUFFS = Array.from({ length: 14 }, () => ({
  dx: (PR() - 0.5) * 380,
  sp: 0.42 + PR() * 0.45,
  r: 20 + PR() * 24,
  ph: PR()
}));

function coldTint(cold) {
  if (cold <= 0.01) return;
  ctx.save();
  ctx.fillStyle = `rgba(116,208,255,${0.58 * cold})`;
  ctx.beginPath();
  ctx.ellipse(-48, 22, 18, 10, 0, 0, Math.PI * 2);
  ctx.ellipse(48, 22, 18, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = `rgba(128,216,255,${0.72 * cold})`;
  ctx.beginPath();
  ctx.ellipse(0, 11, 8, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawChatterMouth(t) {
  const j = Math.sin(t * 70) * 2.5;
  ctx.save();
  box(-18, 18 + j * 0.5, 36, 17, 6, '#731b26', 4.5);
  box(-13, 21 + j * 0.5, 26, 11, 3, '#ffffff', 0);
  line([[-13, 26.5 + j * 0.5], [13, 26.5 + j * 0.5]], 3, '#141216');
  [-5, 4].forEach(xx => line([[xx, 21 + j * 0.5], [xx, 32 + j * 0.5]], 2.5, '#141216'));
  ctx.restore();
}

function pjSeat(x, y, s, o = {}) {
  const facing = o.facing || 1;
  const skinCol = o.skinCol || '#f8d4ad';
  const lean = o.bodyLean || 0;
  const backArm = o.backArm || { sx: 50, sy: -84, ex: 74, ey: -32, wx: 76, wy: 4 };
  const frontArm = o.frontArm || { sx: -52, sy: -84, ex: -76, ey: -32, wx: -74, wy: 4 };
  const paintBack = () => drawCuteStickArm(backArm.sx, backArm.sy, backArm.ex, backArm.ey, backArm.wx, backArm.wy, skinCol, o.holdBack);
  const paintFront = () => drawCuteStickArm(frontArm.sx, frontArm.sy, frontArm.ex, frontArm.ey, frontArm.wx, frontArm.wy, skinCol, o.holdFront);
  const raisedB = !o.armsBehindHead && (o.armsOver || backArm.wy < -96);
  const raisedF = !o.armsBehindHead && (o.armsOver || frontArm.wy < -96);
  W(() => {
    ctx.translate(x, y);
    ctx.scale(s * facing, s);
    ctx.rotate(lean);
    if (!raisedB) paintBack();
    if (o.underBody) o.underBody();
    bedBody(o);
    if (!raisedF) paintFront();
    W(() => {
      ctx.translate(0, -214);
      drawCuteHead(o);
      if (o.cold) coldTint(o.cold);
      if (o.chatter) drawChatterMouth(o.chatter);
      if (o.onHead) o.onHead();
      if (o.deadEyesOn) deadEyes(skinCol);
      if (o.extraFace) o.extraFace();
    });
    if (raisedB) paintBack();
    if (raisedF) paintFront();
  });
}

function drawFrostSpecs(t, a = 1) {
  if (a <= 0.01) return;
  ctx.save();
  for (const f of FROST_SPECKS) {
    const yy = posMod(f.y + t * f.sp, 2200) - 200;
    const xx = f.x + Math.sin(t * 1.4 + f.ph) * f.drift;
    ctx.fillStyle = `rgba(215,245,255,${a * (0.45 + 0.4 * Math.sin(t * 3 + f.ph))})`;
    ctx.beginPath();
    ctx.arc(xx, yy, Math.max(1.2, f.r), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawGoldDust(t, a = 0.7) {
  for (const d of GOLD_DUST) {
    const pulse = 0.35 + 0.65 * Math.abs(Math.sin(t * d.sp + d.ph));
    const yy = d.y - posMod(t * 16 * d.sp + d.ph * 50, 260);
    ctx.fillStyle = `rgba(255,248,200,${a * pulse})`;
    ctx.beginPath();
    ctx.arc(d.x, yy, Math.max(1.5, d.r * (0.6 + 0.4 * pulse)), 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBreathPuff(x, y, u, dir = 1, s = 1) {
  if (u <= 0 || u >= 1) return;
  const alpha = Math.sin(u * Math.PI) * 0.78;
  ctx.save();
  ctx.globalAlpha = alpha;
  const px = x + dir * u * 130 * s;
  const py = y - u * 44 * s + Math.sin(u * 6) * 8 * s;
  [
    [0, 0, 22],
    [22 * dir, -10, 18],
    [-16 * dir, 6, 15],
    [36 * dir, 4, 14]
  ].forEach(([dx, dy, r]) => {
    disc(px + dx * s * (0.6 + u * 0.8), py + dy * s * (0.6 + u * 0.8), r * s * (0.55 + u * 0.75), '#e8f7ff', 0);
  });
  ctx.restore();
}

function drawFeathers(t, t0) {
  const dt = t - t0;
  if (dt <= 0 || dt > 1.8) return;
  for (const f of FEATHERS) {
    const px = f.x + f.vx * dt * (1 - Math.min(0.65, dt * 0.35)) + Math.sin(dt * 7 + f.rot) * 26;
    const py = f.y + f.vy * dt + 220 * dt * dt;
    const a = clamp(1 - dt / 1.8, 0, 1);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(px, py);
    ctx.rotate(f.rot + f.vr * dt * 0.5);
    ctx.scale(f.s, f.s);
    oval(0, 0, 24, 10, '#ffffff', 3.5);
    line([[-20, 0], [18, 0]], 2.5, '#d5dee8');
    ctx.restore();
  }
}

function drawIcicles(x0, x1, y, n, sc = 1) {
  const step = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    const ix = x0 + (i + 0.5) * step;
    const h = (26 + ((i * 29) % 34)) * sc;
    poly([[ix - 11 * sc, y], [ix + 11 * sc, y], [ix, y + h]], '#c7efff', 3.5);
    poly([[ix - 4 * sc, y + 3], [ix + 2 * sc, y + 3], [ix - 1 * sc, y + h * 0.65]], '#ffffff', 0);
  }
}

function drawNightstand(x, g, s, clockTxt, ampm, cold = 0, pulse = 0) {
  at(x, g, s, () => {
    oval(0, 4, 128, 16, 'rgba(10,8,16,0.28)', 0);
    [-92, 66].forEach(lx => box(lx, -34, 26, 36, 5, '#593722', 6));
    box(-106, -242, 212, 212, 12, '#8a5a38', 8);
    box(-118, -262, 236, 28, 8, '#a8713f', 7);
    box(-84, -196, 168, 72, 8, '#73482c', 6);
    box(-84, -108, 168, 66, 8, '#73482c', 6);
    disc(0, -160, 10, '#ffc94a', 4);
    disc(0, -75, 10, '#ffc94a', 4);
    if (clockTxt) {
      if (cold > 0.1 || pulse > 0.05) {
        drawRadialGlow(0, -322, 145 + pulse * 55, cold > 0.1 ? 'rgba(123,234,138,0.42)' : 'rgba(255,205,130,0.32)', 'rgba(123,234,138,0)');
      }
      at(0, -262, 0.72 * (1 + pulse * 0.12), () => alarmClock(0, 0, 1, clockTxt, ampm, cold > 0.3 ? '#3b4f78' : '#d7283a'));
    }
  });
}

function drawTickingRect(x, y, w, h, r = 20) {
  W(() => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = TICK_LT;
    ctx.fill();
    ctx.save();
    ctx.clip();
    const sw = 32;
    ctx.fillStyle = TICK;
    for (let sx = x - h; sx < x + w + h; sx += sw * 2) {
      ctx.fillRect(sx, y - 10, sw, h + 20);
    }
    ctx.strokeStyle = 'rgba(20,24,42,0.12)';
    ctx.lineWidth = 3;
    for (let gx = x; gx < x + w + h; gx += 110) {
      ctx.beginPath();
      ctx.moveTo(gx, y);
      ctx.lineTo(gx - h * 0.7, y + h);
      ctx.moveTo(gx - h * 0.7, y);
      ctx.lineTo(gx, y + h);
      ctx.stroke();
    }
    ctx.restore();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ink(8);
    ctx.stroke();
  });
}

function drawCrown(x, y, s, rot = 0) {
  at(x, y, s, () => {
    drawRadialGlow(0, -24, 150, 'rgba(255,222,110,0.55)', 'rgba(255,210,90,0)');
    poly([[-90, 26], [-104, -56], [-48, -14], [0, -76], [48, -14], [104, -56], [90, 26]], '#ffc94a', 8);
    box(-92, 18, 184, 30, 8, '#e39e2b', 7);
    [[-104, -58, '#fff5cc'], [0, -80, '#fff5cc'], [104, -58, '#fff5cc']].forEach(([cx, cy, c]) => disc(cx, cy, 13, c, 5));
    [[-46, 33, '#d7283a'], [0, 33, '#2a8fb0'], [46, 33, '#7bc36a']].forEach(([gx, gy, c]) => disc(gx, gy, 9, c, 4));
  }, rot);
}

function drawTinyFlag(x, yBase, poleH, col, label, t, ph = 0) {
  ctx.save();
  ctx.translate(x, yBase);
  oval(0, 2, 22, 8, 'rgba(20,18,22,0.22)', 0);
  box(-4, -poleH, 8, poleH + 3, 3, '#6c472c', 3.5);
  disc(0, -poleH, 8, '#ffc94a', 3.5);
  ctx.translate(0, -poleH);
  const fw = 92, fh = 50;
  drawWavingClothBase(fw, fh, t, ph, (waveY) => {
    drawWaveBand(0, 1, 0, fh, col, waveY, fw);
    drawWaveBand(0, 1, fh - 11, fh, '#f7efe2', waveY, fw);
    drawWaveBand(0, 0.14, 0, fh, '#f7efe2', waveY, fw);
  });
  ctx.font = "800 22px 'Figtree', sans-serif";
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(label, 4 + fw * 0.54, 8 + fh * 0.44 + Math.sin(0.54 * Math.PI * 2.2 - t * 6.5 + ph) * 3.5);
  ctx.restore();
}

function drawPadlock(x, y, s, rot = 0, closed = 1) {
  at(x, y, s, () => {
    const shOff = (1 - closed) * 28;
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = 24;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -24 - shOff, 32, Math.PI, 0);
    ctx.lineTo(32, 6 - shOff);
    ctx.stroke();
    ctx.strokeStyle = '#cfd8e6';
    ctx.lineWidth = 11;
    ctx.stroke();
    box(-48, -12, 96, 82, 16, '#ffc94a', 7);
    box(-42, -6, 22, 66, 8, 'rgba(255,255,255,0.3)', 0);
    disc(0, 24, 11, '#141216', 0);
    poly([[-5, 28], [5, 28], [8, 50], [-8, 50]], '#141216', 0);
  }, rot);
}

function drawQuiltBurrito(cx, cy, s, o = {}) {
  const len = o.len || 540;
  const rad = o.rad || 128;
  const rollAng = o.rollAng || 0;
  const foil = o.foil || 0;
  const sheetWrap = o.sheetWrap || 0;
  const squash = o.squash || 1;
  const dir = o.flip ? -1 : 1;
  const t = o.t || 0;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s * dir, s);
  ctx.scale(2 - squash, squash);

  if (o.shadow !== false) {
    oval(14, rad + 10, len * 0.56, 22, 'rgba(10,8,16,0.28)', 0);
  }

  const xL = -len * 0.5;
  const xR = len * 0.5;

  const traceBody = () => {
    ctx.beginPath();
    ctx.roundRect(xL, -rad, len, rad * 2, rad * 0.68);
  };

  traceBody();
  ctx.fillStyle = sheetWrap > 0.5 ? SHEET : QUILT;
  ctx.fill();

  ctx.save();
  traceBody();
  ctx.clip();

  const bandSpan = rad * 2.1;
  const period = bandSpan * 0.52;
  const offset = posMod(rollAng * 44, period);
  for (let i = -3; i <= 7; i++) {
    const yy = -rad - period + i * period + offset;
    poly([
      [xL - 80, yy - 18],
      [xR + 80, yy + 36],
      [xR + 80, yy + 68],
      [xL - 80, yy + 14]
    ], sheetWrap > 0.5 ? SHEET_SH : QUILT_DK, 0);
    poly([
      [xL - 80, yy + 12],
      [xR + 80, yy + 66],
      [xR + 80, yy + 79],
      [xL - 80, yy + 25]
    ], sheetWrap > 0.5 ? QUILT : QUILT_TRIM, 0);
  }

  if (sheetWrap > 0.05 && sheetWrap <= 0.5) {
    ctx.fillStyle = SHEET;
    ctx.fillRect(xL + len * (1 - sheetWrap * 2), -rad - 10, len, rad * 2 + 20);
  }

  if (foil > 0.02) {
    const fx = lerp(xR + 30, xL + len * 0.48, clamp(foil, 0, 1));
    ctx.beginPath();
    ctx.moveTo(fx, -rad - 10);
    for (let k = 0; k <= 9; k++) {
      const fy = lerp(-rad - 4, rad + 4, k / 9);
      ctx.lineTo(fx + (k % 2 ? -18 : 12), fy);
    }
    ctx.lineTo(xR + 40, rad + 10);
    ctx.lineTo(xR + 40, -rad - 10);
    ctx.closePath();
    ctx.fillStyle = '#c9d1dc';
    ctx.fill();
    ink(7);
    ctx.stroke();

    poly([[fx + 38, -rad], [fx + 86, -rad], [fx + 26, rad], [fx - 12, rad]], 'rgba(255,255,255,0.45)', 0);
    poly([[fx + 145, -rad], [fx + 168, -rad], [fx + 114, rad], [fx + 90, rad]], 'rgba(255,255,255,0.28)', 0);
    for (let k = 0; k < 5; k++) {
      const ly = -rad * 0.65 + k * rad * 0.34;
      line([[fx + 16 + (k % 2) * 18, ly], [xR - 22, ly + 10]], 4, 'rgba(70,80,98,0.28)');
    }
  }

  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(xL, -rad, len, rad * 0.36);
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(xL, rad * 0.62, len, rad * 0.42);
  ctx.restore();

  traceBody();
  ink(8.5);
  ctx.stroke();

  if (o.headOpts) {
    W(() => {
      ctx.translate(xL + 22, -6);
      oval(0, 0, rad * 0.46, rad * 0.94, sheetWrap > 0.5 ? SHEET : QUILT_TRIM, 7.5);
      oval(4, 0, rad * 0.34, rad * 0.78, QUILT_DK, 5);
      oval(4, 0, rad * 0.25, rad * 0.64, '#a5dccb', 4);
      W(() => {
        ctx.translate(-56, -12);
        ctx.rotate(o.headRot || -0.14);
        ctx.scale((o.headScale || 0.98) * dir, o.headScale || 0.98);
        drawCuteHead(o.headOpts);
        if (o.headOpts.onHead) o.headOpts.onHead();
      });
    });
  } else {
    oval(xL + 24, 0, rad * 0.38, rad * 0.88, sheetWrap > 0.5 ? SHEET : QUILT_TRIM, 7);
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let a = 0; a < 14; a++) {
      const ang = a * 0.85;
      const sx = xL + 24 + Math.cos(ang) * a * 2.2;
      const sy = Math.sin(ang) * a * 5.2;
      a === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
    }
    ctx.stroke();
  }

  if (o.steam) {
    for (const st of STEAM_PUFFS) {
      const u = posMod(t * st.sp + st.ph, 1);
      ctx.save();
      ctx.globalAlpha = Math.sin(u * Math.PI) * 0.38;
      disc(st.dx * 0.8 + Math.sin(u * 6 + st.ph) * 20, -rad - u * 165, st.r * (0.55 + u * 0.75), '#fff6eb', 0);
      ctx.restore();
    }
  }
  ctx.restore();
}

function drawCozyRug(cx, cy, rx, ry, col = '#d98a9a') {
  oval(cx, cy, rx, ry, '#a85a6c', 6);
  oval(cx, cy, rx - 24, ry - 14, col, 4);
  oval(cx, cy, rx - 58, ry - 30, '#e8b3bc', 0);
}

function cozyBedroom(t) {
  bedroom(t, false, '#283668');
  disc(872, 778, 32, '#fff0c4', 0);
  disc(886, 766, 26, '#283668', 0);
  [[768, 756], [795, 860], [906, 892]].forEach(([sx, sy]) => disc(sx, sy, 3.8, '#fff7dc', 0));
  for (let i = 0; i < 12; i++) {
    const fx = -40 + i * 105;
    const fy = 676 + Math.sin(i * 1.4) * 16;
    drawRadialGlow(fx, fy, 42, 'rgba(255,222,135,0.42)', 'rgba(255,210,110,0)');
  }
  drawCozyRug(540, 1795, 470, 56, '#d98a9a');
}

function arcticBedroom(t, frostAmt = 1) {
  bedroom(t, true, '#0d1838');
  poly([[710, 700], [955, 700], [660, 1650], [210, 1650]], `rgba(145,205,255,${0.09 * frostAmt})`, 0);
  drawIcicles(715, 945, 702, 6, 0.72 * frostAmt);
  drawIcicles(702, 958, 1028, 7, 1.05 * frostAmt);
  ctx.strokeStyle = `rgba(210,242,255,${0.62 * frostAmt})`;
  ctx.lineWidth = 4;
  [[705, 702, 1], [955, 702, -1]].forEach(([wx, wy, d]) => {
    line([[wx, wy + 18], [wx + d * 48, wy + 68]], 4, '#d9f3ff');
    line([[wx + d * 18, wy + 10], [wx + d * 68, wy + 34]], 3.5, '#d9f3ff');
  });
  for (let i = 0; i < 12; i++) {
    const fx = -40 + i * 105;
    const fy = 676 + Math.sin(i * 1.4) * 16;
    drawRadialGlow(fx, fy, 36, 'rgba(155,225,255,0.34)', 'rgba(155,225,255,0)');
  }
  drawFrostSpecs(t, 0.85 * frostAmt);
  const mist = ctx.createLinearGradient(0, 1520, 0, 1980);
  mist.addColorStop(0, 'rgba(165,220,255,0)');
  mist.addColorStop(1, `rgba(165,220,255,${0.22 * frostAmt})`);
  ctx.fillStyle = mist;
  ctx.fillRect(-440, 1520, 1960, 820);
}

function royalShowroom(t) {
  drawBurst(t, '#c99330', '#eab949', 540, 1220);
  drawRadialGlow(540, 900, 680, 'rgba(255,244,195,0.45)', 'rgba(255,220,120,0)');
  drawGoldDust(t, 0.72);
  [-1, 1].forEach(d => {
    const cx = d < 0 ? -360 : 1440;
    const ex = d < 0 ? 74 : 1006;
    poly([[cx, -320], [ex + d * -80, -320], [ex, 920], [cx, 2240]], '#6e1e2e', 8);
    poly([[cx, -320], [ex - d * 110, -320], [ex - d * 36, 860], [cx, 1780]], '#8c283b', 0);
    line([[ex - d * 30, 890 + Math.sin(t * 2 + d) * 6], [cx + d * 40, 980]], 14, '#ffc94a');
  });
}

function cantinaBurst(t) {
  drawBurst(t, '#7d2630', '#a93a45', 540, 1280);
  drawRadialGlow(540, 1260, 640, 'rgba(255,212,130,0.48)', 'rgba(255,180,90,0)');
  box(-440, 1388, 1960, 64, 0, '#5a1a22', 0);
  ctx.strokeStyle = '#ffc94a';
  ctx.lineWidth = 7;
  ctx.beginPath();
  for (let x = -440; x <= 1520; x += 50) {
    ctx.lineTo(x, 1420 + (Math.round(x / 50) % 2 ? -18 : 18));
  }
  ctx.stroke();
}

function splitBedroom(t) {
  W(() => {
    ctx.beginPath();
    ctx.rect(-460, -420, 1020, 2800);
    ctx.clip();
    arcticBedroom(t, 0.95);
    drawWindow(220, 700, 240, 320, '#0d1838', '#415080');
    drawIcicles(108, 332, 1028, 6, 0.95);
    disc(180, 780, 28, '#e8f4ff', 0);
  });
  W(() => {
    ctx.beginPath();
    ctx.rect(560, -420, 1020, 2800);
    ctx.clip();
    bedroom(t, false, '#2d3768');
    drawRadialGlow(830, 1040, 560, 'rgba(255,185,120,0.42)', 'rgba(255,160,90,0)');
  });
  const seam = ctx.createLinearGradient(500, 0, 620, 0);
  seam.addColorStop(0, 'rgba(130,205,255,0)');
  seam.addColorStop(0.5, 'rgba(255,235,215,0.45)');
  seam.addColorStop(1, 'rgba(255,165,120,0)');
  ctx.fillStyle = seam;
  ctx.fillRect(500, -420, 120, 2800);
}

// ===== SCENE 1: Explosive Olympic dive into bed + blanket snap =====
function s01(t) {
  const landT = 0.36;
  const diveU = easeOut3(rango(t, 0, landT));
  const landed = t >= landT;
  const dtL = Math.max(0, t - landT);
  const bounce = landed ? Math.exp(-dtL * 7.5) * Math.sin(dtL * 24) * 38 : 0;
  const qDrop = easeOutBack(rango(t, B.blanket - 0.14, B.blanket + 0.04));
  const hasBlanket = t >= B.blanket - 0.14;
  const asleep = t >= B.blanket + 0.06;
  const sh = shakeAt(t, landT, 0.32, 13);
  const sh2 = shakeAt(t, B.blanket, 0.24, 8);
  const shk = { x: sh.x + sh2.x, y: sh.y + sh2.y };

  const himX = lerp(-240, 390, diveU);
  const himY = lerp(740, 1435, diveU * diveU) + (landed ? bounce * 0.7 : 0);
  const himRot = lerp(-0.55, 0, diveU);
  const herX = lerp(1360, 750, diveU);
  const herY = lerp(740, 1435, diveU * diveU) + (landed ? bounce * 0.7 : 0);
  const herRot = lerp(0.55, 0, diveU);

  W(() => {
    cam(t, 0, 1.30, 1.36, 1.05, 1280, shk);
    cozyBedroom(t);
    if (t < 0.44) drawStreaks(t, (1 - diveU) * 0.9, 1);

    drawNightstand(96, 1745, 0.62, '10:30', '', 0, 0);

    const sq = landed ? 1 - bounce * 0.0014 : 1;
    W(() => {
      ctx.translate(570, 1755);
      ctx.scale(1 / sq, sq);
      ctx.translate(-570, -1755);
      oval(570, 1760, 415, 22, 'rgba(10,8,16,0.28)', 0);
      box(196, 1110, 748, 360, 38, '#8a5a38', 9);
      box(224, 1138, 692, 240, 26, '#73482c', 6);
      [196, 908].forEach(px => {
        box(px - 8, 1086, 48, 680, 16, '#6c472c', 8);
        disc(px + 16, 1086, 28, '#a8713f', 7);
      });
      box(200, 1390, 740, 326, 30, SHEET, 8);
      line([[200, 1664], [940, 1664]], 6, SHEET_SH);
      box(194, 1682, 752, 60, 10, '#8a5a38', 8);
      oval(390, 1326, 136, 60, '#ffffff', 7, -0.04);
      oval(750, 1326, 136, 60, '#ffffff', 7, 0.04);
    });

    const drawHim = () => pjSeat(himX, himY, 0.96, {
      ...HIM_BED,
      expr: asleep ? 'sleep' : (landed ? 'happy' : 'shock'),
      bodyLean: himRot,
      armsOver: hasBlanket,
      underBody: hasBlanket ? null : () => {
        box(-46, 18, 36, 132, 18, '#6fa8d6', 7);
        box(10, 18, 36, 132, 18, '#6fa8d6', 7);
        disc(-28, 152, 18, '#f8d4ad', 6);
        disc(28, 152, 18, '#f8d4ad', 6);
      },
      frontArm: hasBlanket ? armTo('front', -68, -76, 34) : armTo('front', -106, landed ? -10 : -156, 30),
      backArm: hasBlanket ? armTo('back', 68, -76, 34) : armTo('back', 106, landed ? -10 : -156, 30)
    });
    const drawHer = () => pjSeat(herX, herY, 0.96, {
      ...HER_SLEEP,
      expr: asleep ? 'sleep' : (landed ? 'happy' : 'shock'),
      bodyLean: herRot,
      armsOver: hasBlanket,
      underBody: hasBlanket ? null : () => {
        box(-46, 18, 36, 132, 18, '#a5dccb', 7);
        box(10, 18, 36, 132, 18, '#a5dccb', 7);
        disc(-28, 152, 18, '#f8d4ad', 6);
        disc(28, 152, 18, '#f8d4ad', 6);
      },
      frontArm: hasBlanket ? armTo('front', -68, -76, 34) : armTo('front', -106, landed ? -10 : -156, 30),
      backArm: hasBlanket ? armTo('back', 68, -76, 34) : armTo('back', 106, landed ? -10 : -156, 30)
    });

    if (!hasBlanket) {
      drawHim();
      drawHer();
    } else {
      drawHim();
      drawHer();
      const qy = lerp(690, 1344, qDrop) + bounce * 0.6;
      const qw = lerp(680, 796, clamp(qDrop, 0, 1));
      const qh = lerp(240, 384, clamp(qDrop, 0, 1));
      W(() => {
        ctx.translate(570, qy + qh * 0.5);
        ctx.fillStyle = QUILT;
        ctx.beginPath();
        ctx.roundRect(-qw / 2, -qh / 2, qw, qh, 42);
        ctx.fill();
        ctx.save();
        ctx.clip();
        ctx.fillStyle = QUILT_TRIM;
        ctx.fillRect(-qw / 2, -qh / 2, qw, 52);
        ctx.fillStyle = QUILT_DK;
        ctx.fillRect(-qw / 2, qh / 2 - 46, qw, 52);
        ctx.strokeStyle = 'rgba(20,18,22,0.16)';
        ctx.lineWidth = 6;
        [[-180, -30, -180, 130], [0, -24, 0, 140], [180, -30, 180, 130]].forEach(([a, b, c, d]) => {
          ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke();
        });
        ctx.restore();
        ctx.beginPath();
        ctx.roundRect(-qw / 2, -qh / 2, qw, qh, 42);
        ink(8.5);
        ctx.stroke();
        [-210, -148, 148, 210].forEach(bx => {
          ctx.strokeStyle = 'rgba(20,18,22,0.22)';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.arc(bx, 108, 28, Math.PI * 1.1, Math.PI * 1.9);
          ctx.stroke();
        });
        [-248, -112, 112, 248].forEach(hx => disc(hx, -qh / 2 + 12, 16, '#f8d4ad', 6));
      });
    }

    drawDust(390, 1480, rango(t, landT, landT + 0.6), 0.72, '255,248,240');
    drawDust(750, 1480, rango(t, landT, landT + 0.6), 0.72, '255,248,240');
    drawFeathers(t, landT);
    if (asleep) {
      zzz(t, 360, 1110, 0.75, -1);
      zzz(t + 0.4, 780, 1110, 0.75, 1);
    }
    poly([[-440, 1520], [-20, 1980], [-440, 2260]], '#231b36', 0);
    poly([[1520, 1520], [1100, 1980], [1520, 2260]], '#231b36', 0);
  });
}

// ===== SCENE 2: King Size Bed — ridiculous international border =====
function s02(t) {
  const crownU = pop(t, B.king - 0.04, 0.34);
  const arrowU = easeOut3(rango(t, B.plenty - 0.08, B.room));
  const cloudX = lerp(310, 770, rango(t, 1.3, 3.6));

  W(() => {
    cam(t, 1.30, 3.52, 1.16, 0.86, 1210, shakeAt(t, B.king, 0.32, 11));
    royalShowroom(t);

    oval(540, 1900, 610, 32, 'rgba(20,12,8,0.28)', 0);
    box(-60, 828, 1200, 110, 34, '#8a5a38', 10);
    box(-26, 900, 1132, 990, 42, SHEET, 10);
    box(38, 960, 320, 220, 68, '#ffffff', 8);
    box(722, 960, 320, 220, 68, '#ffffff', 8);

    box(-10, 1200, 1100, 675, 36, QUILT, 9);
    box(-6, 1196, 1092, 62, 20, QUILT_TRIM, 7);
    ctx.strokeStyle = 'rgba(20,18,22,0.12)';
    ctx.lineWidth = 6;
    for (let qx = 120; qx < 1020; qx += 180) {
      line([[qx, 1280], [qx, 1840]], 5, 'rgba(20,18,22,0.12)');
    }

    oval(cloudX, 1500, 115, 42, 'rgba(255,255,255,0.18)', 0);

    W(() => {
      ctx.translate(200, 1100);
      ctx.scale(0.68, 0.68);
      W(() => { ctx.translate(0, 214); bedBody(HIM_BED); });
      drawCuteHead({ ...HIM_BED, expr: 'happy', lookX: 1 });
      drawCuteStickArm(-52, 130, -108, 126, -124, 58, '#f8d4ad');
      drawCuteStickArm(50, 130, 122, 140, 144, 72, '#f8d4ad');
    });
    W(() => {
      ctx.translate(880, 1100);
      ctx.scale(0.68, 0.68);
      W(() => { ctx.translate(0, 214); bedBody(HER_SLEEP); });
      drawCuteHead(HER_SLEEP);
      HER_SLEEP.onHead();
      drawCuteStickArm(-52, 130, -98, 190, -24, 214, '#f8d4ad');
      drawCuteStickArm(50, 130, 96, 190, 26, 214, '#f8d4ad');
    });

    [200, 880].forEach(bx => {
      [-34, 34].forEach(dx => {
        ctx.strokeStyle = 'rgba(20,18,22,0.22)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(bx + dx, 1340);
        ctx.lineTo(bx + dx * 0.9, 1620);
        ctx.stroke();
      });
    });

    ctx.save();
    ctx.setLineDash([22, 18]);
    ctx.strokeStyle = '#fff5dc';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(540, 940);
    ctx.lineTo(540, 1850);
    ctx.stroke();
    ctx.restore();

    if (arrowU > 0.02) {
      const half = lerp(10, 275, arrowU);
      const ay = 1520;
      line([[540 - half, ay], [540 + half, ay]], 11, '#141216');
      line([[540 - half, ay], [540 + half, ay]], 5, '#ffc94a');
      poly([[540 - half, ay], [540 - half + 32, ay - 22], [540 - half + 32, ay + 22]], '#ffc94a', 5);
      poly([[540 + half, ay], [540 + half - 32, ay - 22], [540 + half - 32, ay + 22]], '#ffc94a', 5);
    }

    drawTinyFlag(80, 1465, 135, '#2a8fb0', 'HIS', t, 0);
    drawTinyFlag(998, 1465, 135, '#e2708a', 'HERS', t, 1.8);

    if (crownU > 0.01) {
      drawCrown(540, lerp(610, 845, clamp(crownU, 0, 1.15)), 1.2 * crownU, -0.04 * (1 - clamp(crownU, 0, 1)));
    }
    zzz(t, 920, 1020, 0.72, 1);
  });

  if (t > B.room - 0.1) badge(t, B.room - 0.1, '80 INCHES', '#ffc94a', 76, -0.02);
}

// ===== SCENE 3: Waking up at 3:00 AM freezing =====
function s03(t) {
  const woke = t >= B.wake;
  const coldU = smooth(rango(t, B.freezing - 0.12, B.freezing + 0.18));
  const jolt = woke ? Math.exp(-(t - B.wake) * 9) * Math.sin((t - B.wake) * 28) * 28 : 0;
  const shiv = coldU > 0.1 ? Math.sin(t * 62) * 5.5 * coldU : 0;
  const clkPulse = Math.max(0, 1 - Math.abs(t - B.three) / 0.35);

  W(() => {
    cam(t, 3.52, 5.55, 1.02, 1.12, 1240, shakeAt(t, B.wake, 0.3, 10));
    arcticBedroom(t, 0.55 + coldU * 0.45);

    drawNightstand(142, 1740, 0.85, '3:00', 'AM', 1, clkPulse);

    oval(640, 1748, 430, 22, 'rgba(10,8,16,0.32)', 0);
    box(262, 1140, 48, 608, 16, '#6c472c', 8);
    box(294, 1510, 960, 146, 32, SHEET, 8);
    box(294, 1630, 960, 68, 10, '#8a5a38', 8);
    oval(458, 1492, 126, 44, '#e4edf7', 7, -0.05);

    poly([[890, 1515], [1480, 1410], [1480, 1620], [890, 1628]], QUILT, 8);
    line([[940, 1538], [1420, 1456]], 6, QUILT_DK);
    line([[930, 1582], [1420, 1528]], 6, QUILT_DK);

    const sitY = woke ? 1468 - jolt * 0.6 : 1515;
    pjSeat(535 + shiv, sitY, 1.38, {
      ...HIM_BED,
      expr: coldU > 0.35 ? 'shock' : (woke ? 'shock' : 'sleep'),
      cold: coldU,
      chatter: coldU > 0.25 ? t : 0,
      lookX: woke ? 1 : 0,
      lookY: 0,
      armsOver: true,
      underBody: () => {
        oval(-52, 42, 48, 22, '#5a93c0', 7, -0.1);
        oval(54, 42, 48, 22, '#5a93c0', 7, 0.1);
      },
      frontArm: coldU > 0.1 ? armTo('front', 36, -68, 28) : armTo('front', -96, woke ? -136 : -40, 26),
      backArm: coldU > 0.1 ? armTo('back', -34, -56, 28) : armTo('back', 96, woke ? -136 : -40, 26)
    });

    if (coldU > 0.05) {
      drawBreathPuff(585, 1218, posMod((t - B.freezing + 0.1) * 0.9, 1), 1, 1.15);
      ctx.fillStyle = `rgba(110,205,255,${0.12 * coldU})`;
      ctx.fillRect(-440, -400, 1960, 2800);
    }
  });

  if (t > B.freezing - 0.04) badge(t, B.freezing - 0.04, '-4°F', '#8fe0ff', 80, -0.03);
}

// ===== SCENE 4: She rolled into a human burrito + foil wrap =====
function s04(t) {
  const rollU = easeOut3(rango(t, 5.55, B.burrito));
  const foilU = easeOutBack(rango(t, B.burrito - 0.03, B.burrito + 0.24));
  const cx = lerp(420, 620, rollU);
  const rad = lerp(96, 134, rollU);
  const rollAng = lerp(0, Math.PI * 5.2, rollU);
  const sq = t >= B.burrito ? 1 - Math.exp(-(t - B.burrito) * 10) * Math.sin((t - B.burrito) * 28) * 0.11 : 1;

  W(() => {
    cam(t, 5.55, 7.65, 1.00, 1.10, 1230, shakeAt(t, B.burrito, 0.34, 11));
    cantinaBurst(t);

    box(-440, 1448, 1960, 900, 0, SHEET, 10);
    line([[-440, 1510], [1520, 1510]], 6, SHEET_SH);
    box(-100, 1060, 148, 430, 16, '#8a5a38', 8);

    if (rollU < 0.96) {
      poly([[-240, 1446], [cx - 210, 1446], [cx - 210, 1404], [-240, 1372]], QUILT, 8);
      line([[-240, 1406], [cx - 220, 1424]], 6, QUILT_TRIM);
    }

    oval(cx - 310, 1396, 148, 62, '#ffffff', 8, -0.05);

    drawQuiltBurrito(cx, 1338, 1.04, {
      len: 540,
      rad,
      rollAng,
      foil: Math.max(0, foilU),
      squash: sq,
      steam: t > B.human - 0.1,
      t,
      headOpts: HER_SLEEP,
      headScale: 1.08,
      headRot: -0.14 + Math.sin(t * 7) * (1 - rollU) * 0.14
    });

    zzz(t, cx - 320, 1140, 0.95, -1);

    if (t >= B.burrito && t < B.burrito + 0.55) {
      const u = rango(t, B.burrito, B.burrito + 0.55);
      for (let i = 0; i < 8; i++) {
        const ang = i * 0.785;
        const r0 = 180 + u * 80, r1 = 230 + u * 130;
        line([[cx + 120 + Math.cos(ang) * r0, 1320 + Math.sin(ang) * r0], [cx + 120 + Math.cos(ang) * r1, 1320 + Math.sin(ang) * r1]], 10, '#ffc94a');
      }
    }
  });

  if (t >= B.burrito - 0.02) stamp(t, B.burrito - 0.02, 'NO ENTRY', '#ffc94a', -0.04);
}

// ===== SCENE 5: Damn. (Deadpan extreme close-up) =====
function s05(t) {
  W(() => {
    cam(t, 7.65, 8.60, 1.00, 1.03, 1140);
    arcticBedroom(t, 1.0);

    W(() => {
      drawRadialGlow(960, 1580, 320, 'rgba(255,165,130,0.28)', 'rgba(255,140,110,0)');
      oval(980, 1620, 260, 190, QUILT, 9, -0.2);
      oval(972, 1612, 230, 160, QUILT_DK, 0, -0.2);
      zzz(t, 920, 1410, 0.65, 1);
    });

    pjSeat(540, 1615, 2.22, {
      ...HIM_BED,
      expr: 'grumpy',
      deadEyesOn: true,
      cold: 0.85,
      armsOver: true,
      frontArm: armTo('front', 24, -46, 30),
      backArm: armTo('back', -24, -36, 30)
    });

    drawBreathPuff(580, 1210, rango(t, B.damn1 - 0.04, 8.58), 1, 1.35);
    disc(724, 1086, 13, '#8fe0ff', 4.5);
  });
}

// ===== SCENE 6: Pull one little corner — locked vault! (ends exactly 11.32) =====
function s06(t) {
  const locked = t >= B.not;
  const pullU = smooth(rango(t, B.pull1 - 0.04, B.corner + 0.14));
  const lockPop = pop(t, B.not, 0.25);
  const shk = locked ? Math.sin((t - B.not) * 50) * Math.exp(-(t - B.not) * 6) * 4 : 0;
  const tugX = lerp(560, 460, pullU) + shk;
  const flapY = 1406;

  W(() => {
    cam(t, 8.60, 11.32, 1.00, 1.06, 1230, shakeAt(t, B.not, 0.34, 12));
    splitBedroom(t);

    oval(540, 1766, 510, 24, 'rgba(10,8,16,0.32)', 0);
    box(36, 1500, 1008, 170, 32, SHEET, 9);
    box(30, 1650, 1020, 68, 10, '#8a5a38', 8);
    box(998, 1150, 48, 608, 16, '#6c472c', 8);
    oval(886, 1456, 128, 52, '#ffffff', 7, 0.06);

    const burX = 768;
    drawQuiltBurrito(burX, 1380, 0.94, {
      len: 370,
      rad: 118,
      flip: true,
      shadow: true,
      headOpts: {
        ...HER_SLEEP,
        onHead: () => {
          HER_SLEEP.onHead();
          if (locked) {
            line([[-42, -26], [-12, -8]], 7.5, '#141216');
            line([[42, -26], [12, -8]], 7.5, '#141216');
          }
        }
      },
      headScale: 1.02,
      headRot: -0.08
    });

    // Stretched triangular corner flap from burrito seam to gripped hand tip
    poly([[602, 1360], [tugX, flapY], [602, 1450]], QUILT, 7.5);
    line([[600, 1374], [tugX + 6, flapY]], 5, QUILT_TRIM);

    // HIM seated solidly on mattress at y=1500, gripping the flap tip
    const hx = 260;
    const hy = 1446;
    const localWX = (tugX - hx) / 1.02;
    const localWY = (flapY - hy) / 1.02;
    const ex = (50 + localWX) * 0.5 + 8;
    const ey = (-84 + localWY) * 0.5 - 16;

    pjSeat(hx, hy, 1.02, {
      ...HIM_BED,
      facing: 1,
      bodyLean: locked ? 0.14 : 0.08 + pullU * 0.08,
      expr: locked ? 'shock' : 'grumpy',
      lookX: 1,
      cold: 0.45,
      sweat: pullU > 0.2 && !locked ? 1 : 0,
      walkPhase: t,
      underBody: () => {
        oval(-32, 44, 54, 20, '#5a93c0', 7, -0.05);
        oval(26, 46, 56, 20, '#5a93c0', 7, 0.05);
        disc(-44, 46, 15, '#f8d4ad', 5);
      },
      frontArm: { sx: -52, sy: -84, ex: -74, ey: -22, wx: -46, wy: 48 },
      backArm: { sx: 50, sy: -84, ex, ey, wx: localWX, wy: localWY }
    });

    if (lockPop > 0.01) {
      drawPadlock(tugX + 54, flapY - 6, 1.08 * lockPop, -0.06, clamp(lockPop, 0, 1));
      if (t < B.not + 0.45) {
        const u = rango(t, B.not, B.not + 0.45);
        for (let i = 0; i < 6; i++) {
          const ang = i * 1.04;
          line([[tugX + 54 + Math.cos(ang) * (76 + u * 44), flapY - 6 + Math.sin(ang) * (76 + u * 44)], [tugX + 54 + Math.cos(ang) * (104 + u * 70), flapY - 6 + Math.sin(ang) * (104 + u * 70)]], 9, '#ffc94a');
        }
      }
    } else if (pullU > 0.1) {
      [-1, 1].forEach(d => line([[tugX - 18, flapY + d * 24], [tugX - 38, flapY + d * 36]], 5, '#8fe0ff'));
    }

    if (!locked) zzz(t, 895, 1130, 0.72, 1);
  });

  if (locked) stamp(t, B.not, 'LOCKED', '#ff6a5a', -0.04);
}

const SCENES = [
  { start: 0.00, end: 1.62, fade: 0, fn: s01 },
  { start: 1.30, end: 3.84, fade: 0.08, fn: s02 },
  { start: 3.52, end: 5.87, fade: 0.30, fn: s03 },
  { start: 5.55, end: 7.97, fade: 0.08, fn: s04 },
  { start: 7.65, end: 8.92, fade: 0.08, fn: s05 },
  { start: 8.60, end: 11.32, fade: 0.08, fn: s06 }
];

const FLASHES = [
  [0.36, 0.24, 0.24],
  [B.king, 0.24, 0.18],
  [B.wake, 0.20, 0.16],
  [B.burrito, 0.25, 0.22],
  [B.not, 0.25, 0.20]
];

// ===== PART 2 =====
/* REVIEW: t=14.25s starburst ray cuts straight across her face -> skipped the left-pointing ray (i === 4); t=15.09s, 15.88s her head is clipped against the right edge of the frame -> shifted the double-wrapped burrito left to x=695 (len=360) with pillow at x=820 so her whole head sits cleanly inside x=1080; t=17.43s the yellow bath towel sits parked over his face before dropping -> started towel invisible until B.bath - 0.04 and slid it in horizontally at belly height (y=1372) so his face stays visible the whole time. */
function drawTensionSplit(t) {
  ctx.fillStyle = '#1f3558';
  ctx.fillRect(-460, -420, 2000, 2800);
  poly([[1540, -420], [1540, 2380], [-460, 2380], [280, -420]], '#a9343e', 0);
  poly([[1540, 420], [1540, 2380], [220, 2380], [820, 420]], '#d65c3a', 0);
  line([[280, -420], [-460, 2380]], 18, 'rgba(255,236,180,0.28)');
  drawRadialGlow(560, 1340, 620, 'rgba(255,205,120,0.28)', 'rgba(255,150,80,0)');
  drawStreaks(t, 0.42, -1);
}

function drawAnimeVein(x, y, s, t) {
  const pulse = 1 + Math.sin(t * 28) * 0.14;
  at(x, y, s * pulse, () => {
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([dx, dy]) => {
      ctx.strokeStyle = '#141216';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(dx * 22, dy * 6);
      ctx.quadraticCurveTo(dx * 6, dy * 6, dx * 6, dy * 22);
      ctx.stroke();
      ctx.strokeStyle = '#ff4d5a';
      ctx.lineWidth = 7;
      ctx.stroke();
    });
  }, 0.25);
}

function rotisserieOven(t, heatU = 1) {
  fillSky([[0, '#240b09'], [0.35, '#5e1d10'], [0.7, '#a8421b'], [1, '#e8822e']]);
  drawRadialGlow(540, 1260, 740, 'rgba(255,205,105,0.48)', 'rgba(255,120,30,0)');
  for (let i = 0; i < 9; i++) {
    const rx = -140 + i * 170;
    line([[rx, 520], [rx, 1740]], 8, 'rgba(25,8,6,0.22)');
    disc(rx, 610, 8, 'rgba(255,210,160,0.18)', 0);
  }
  [780, 910, 1040, 1480].forEach(ry => line([[-420, ry], [1500, ry]], 6, 'rgba(255,190,120,0.10)'));

  box(-440, 1716, 1960, 620, 0, '#2a1815', 9);
  box(-180, 1718, 1440, 74, 18, '#5c4b47', 8);
  box(-160, 1726, 1400, 16, 6, 'rgba(255,220,180,0.22)', 0);

  const glowPulse = 0.78 + 0.22 * Math.sin(t * 14);
  drawRadialGlow(540, 1648, 520, `rgba(255,170,50,${0.55 * heatU * glowPulse})`, 'rgba(255,90,20,0)');
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let pass = 0; pass < 2; pass++) {
    ctx.strokeStyle = pass === 0 ? '#141216' : `rgba(255,${Math.round(145 + 65 * glowPulse)},55,1)`;
    ctx.lineWidth = pass === 0 ? 34 : 20;
    ctx.beginPath();
    for (let x = 110; x <= 970; x += 40) {
      const y = 1656 + Math.sin(x * 0.055) * 20;
      x === 110 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  for (let i = 0; i < 6; i++) {
    const wx = 210 + i * 132;
    ctx.strokeStyle = `rgba(255,220,130,${0.26 * heatU})`;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let k = 0; k <= 12; k++) {
      const u = k / 12;
      const py = lerp(1620, 1380, u);
      const px = wx + Math.sin(u * 8 - t * 6.5 + i * 1.4) * 16;
      k === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
}

function drawOvenBezel() {
  poly([[-440, -400], [1520, -400], [1520, 2360], [-440, 2360], [-440, 620], [54, 620], [54, 1880], [1026, 1880], [1026, 620], [-440, 620]], 'rgba(20,12,14,0.34)', 0);
  ctx.save();
  ctx.strokeStyle = '#3b302e';
  ctx.lineWidth = 34;
  ctx.beginPath();
  ctx.roundRect(42, 608, 996, 1284, 92);
  ctx.stroke();
  ctx.strokeStyle = '#141216';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.roundRect(26, 592, 1028, 1316, 104);
  ctx.roundRect(58, 624, 964, 1252, 80);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,245,220,0.06)';
  poly([[160, 640], [340, 640], [100, 1460], [66, 1460]], 'rgba(255,245,220,0.06)', 0);
  ctx.restore();
}

function drawMattressSpring(x, y, s, h = 110, tilt = 0) {
  at(x, y, s, () => {
    ctx.rotate(tilt);
    const coils = 4;
    const step = h / coils;
    for (let i = 0; i < coils; i++) {
      const y0 = -i * step;
      const y1 = y0 - step * 0.5;
      const y2 = y0 - step;
      tube([[-28, y0], [28, y1], [-28, y2]], 8, '#c9d4e0');
    }
    oval(0, -h, 34, 11, 'rgba(255,255,255,0.18)', 7);
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.ellipse(0, -h, 34, 11, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#dfe7f0';
    ctx.lineWidth = 5;
    ctx.stroke();
  });
}

function drawMatTag(x, y, rot = 0.25) {
  at(x, y, 1, () => {
    box(-44, 0, 88, 70, 6, '#f7f5ee', 5);
    line([[-30, 20], [30, 20]], 5, '#5b6678');
    line([[-30, 38], [22, 38]], 5, '#5b6678');
    line([[-30, 54], [10, 54]], 5, '#d7283a');
  }, rot);
}

function drawBathTowel(cx, cy, w, h, rot = 0) {
  at(cx, cy, 1, () => {
    oval(6, h * 0.5 + 8, w * 0.48, 12, 'rgba(10,8,16,0.22)', 0);
    for (let i = -5; i <= 5; i++) {
      const tx = i * (w * 0.088);
      line([[tx, -h * 0.5], [tx, -h * 0.5 - 16]], 6, '#fff8ea');
      line([[tx, h * 0.5], [tx, h * 0.5 + 16]], 6, '#fff8ea');
    }
    box(-w / 2, -h / 2, w, h, 14, TOWEL, 7);
    box(-w / 2 + 8, -h / 2 + 18, w - 16, 18, 4, TOWEL_DK, 0);
    box(-w / 2 + 8, h / 2 - 36, w - 16, 18, 4, TOWEL_DK, 0);
    box(-w / 2 + 10, -h / 2 + 8, 22, h - 16, 6, 'rgba(255,255,255,0.28)', 0);
    line([[-w * 0.28, -14], [w * 0.28, -10]], 5, 'rgba(140,108,30,0.26)');
    line([[-w * 0.22, 24], [w * 0.24, 28]], 5, 'rgba(140,108,30,0.22)');
  }, rot);
}

function drawHappySleepFace(skinCol = '#f8d4ad') {
  [-29, 29].forEach(ex => {
    ctx.fillStyle = skinCol;
    ctx.beginPath();
    ctx.ellipse(ex, 2, 16, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(ex, 6, 11, Math.PI + 0.3, Math.PI * 2 - 0.3);
    ctx.stroke();
  });
  ctx.fillStyle = 'rgba(255,112,134,0.68)';
  ctx.beginPath();
  ctx.ellipse(-49, 22, 19, 10, 0, 0, Math.PI * 2);
  ctx.ellipse(49, 22, 19, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = skinCol;
  ctx.beginPath();
  ctx.ellipse(0, 26, 22, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#141216';
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.arc(0, 20, 14, 0.22, Math.PI - 0.22);
  ctx.stroke();
}

function drawWarmRipples(t, cx, cy, a = 1) {
  if (a <= 0.01) return;
  for (let i = 0; i < 4; i++) {
    const u = posMod(t * 0.48 + i * 0.25, 1);
    const rx = cx + (i - 1.5) * 92;
    const ry = cy + 60 - u * 260;
    ctx.save();
    ctx.globalAlpha = Math.sin(u * Math.PI) * 0.58 * a;
    ctx.strokeStyle = '#ffe394';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let k = 0; k <= 12; k++) {
      const f = k / 12;
      const xx = rx + Math.sin(f * 6.28 + t * 4 + i) * 14;
      const yy = ry - f * 96;
      k === 0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy);
    }
    ctx.stroke();
    ctx.restore();
  }
}

function drawTopDoubleCocoon(cx, cy, t, smileAmt = 0, rot = 0, s = 1.12) {
  const br = Math.sin(t * 2.2) * 8;
  W(() => {
    ctx.translate(cx, cy);
    if (smileAmt > 0.05) {
      drawRadialGlow(0, 280, 440, `rgba(255,200,120,${0.48 * smileAmt})`, 'rgba(255,170,90,0)');
    }
    ctx.rotate(rot * 0.25);

    W(() => {
      ctx.scale(s, s);
      W(() => { ctx.translate(0, 214); bedBody(HER_SLEEP); });
      W(() => {
        ctx.rotate(rot * 0.75);
        drawCuteHead({ ...HER_SLEEP, expr: smileAmt > 0.1 ? 'happy' : 'sleep' });
        if (smileAmt > 0.1) drawHappySleepFace(HER_SLEEP.skinCol);
        HER_SLEEP.onHead();
      });
    });

    oval(0, 560 + br * 0.4, 290, 440, 'rgba(10,8,16,0.22)', 0);

    W(() => {
      ctx.beginPath();
      ctx.roundRect(-274, 152 - br * 0.3, 548, 860, 210);
      ctx.fillStyle = SHEET;
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = SHEET_SH;
      ctx.fillRect(160, 140, 140, 900);
      line([[-180, 280], [180, 410]], 8, SHEET_SH);
      line([[-220, 510], [210, 620]], 8, SHEET_SH);
      ctx.restore();
      ctx.beginPath();
      ctx.roundRect(-274, 152 - br * 0.3, 548, 860, 210);
      ink(9);
      ctx.stroke();

      ctx.beginPath();
      ctx.roundRect(-230, 128 - br * 0.4, 460, 740, 185);
      ctx.fillStyle = QUILT;
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = QUILT_TRIM;
      ctx.fillRect(-250, 108 - br * 0.4, 500, 62);
      ctx.fillStyle = QUILT_DK;
      ctx.fillRect(120, 120, 140, 780);
      line([[-170, 240], [180, 320]], 8, 'rgba(20,18,22,0.16)');
      line([[-190, 450], [190, 530]], 8, 'rgba(20,18,22,0.16)');
      line([[-140, 670], [150, 740]], 8, 'rgba(20,18,22,0.16)');
      ctx.restore();
      ctx.beginPath();
      ctx.roundRect(-230, 128 - br * 0.4, 460, 740, 185);
      ink(8.5);
      ctx.stroke();
    });

    W(() => {
      ctx.translate(0, 214 * s);
      ctx.scale(s, s);
      drawCuteStickArm(-52, -84, -92, -32, -24, -64, HER_SLEEP.skinCol);
      drawCuteStickArm(50, -84, 92, -32, 24, -64, HER_SLEEP.skinCol);
    });
  });
}

// ===== SCENE 7: Pull with both arms! (starts exactly 11.02, fade 0.30) =====
function s07(t) {
  const strainU = smooth(rango(t, B.pull2 - 0.14, B.arms + 0.08));
  const maxOn = t >= B.both - 0.04;
  const trem = maxOn ? Math.sin(t * 76) * 5.5 : Math.sin(t * 24) * 1.5;
  const hx = lerp(420, 396, strainU) + trem * 0.35;
  const hy = 1492 + Math.abs(trem) * 0.35;
  const lean = -0.24 - strainU * 0.07 + trem * 0.008;
  const knotX = lerp(572, 536, strainU) + trem * 0.7;
  const knotY = 1382;
  const s = 1.44;
  const cs = Math.cos(lean), sn = Math.sin(lean);
  const toLocal = (wx, wy) => {
    const dx = (wx - hx) / s;
    const dy = (wy - hy) / s;
    return [dx * cs + dy * sn, -dx * sn + dy * cs];
  };
  const [bkWX, bkWY] = toLocal(knotX + 18, knotY - 4);
  const [frWX, frWY] = toLocal(knotX - 30, knotY + 4);
  const headX = hx - s * (-214) * sn;
  const headY = hy + s * (-214) * cs;
  const floorY = 1710;

  W(() => {
    cam(t, 11.02, 12.77, 1.02, 1.12, 1260, maxOn ? { x: trem * 0.85, y: Math.cos(t * 88) * 3.5 } : shakeAt(t, B.arms, 0.25, 10));
    drawTensionSplit(t);

    box(-440, floorY, 1960, 680, 0, '#8d5d3b', 9);
    ctx.strokeStyle = 'rgba(0,0,0,0.2)';
    ctx.lineWidth = 6;
    [55, 130, 230, 370].forEach(d => line([[-440, floorY + d], [1520, floorY + d]], 6, 'rgba(0,0,0,0.2)'));

    box(656, 1516, 860, 126, 26, SHEET, 8);
    box(652, 1628, 864, 62, 10, '#8a5a38', 8);
    box(614, 1170, 52, 548, 16, '#6c472c', 8);
    disc(640, 1168, 30, '#a8713f', 7);

    // Vibrating taut bunched coral quilt rope off right edge
    ctx.save();
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = 96;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(knotX - 18, knotY);
    ctx.quadraticCurveTo((knotX + 1280) * 0.5, knotY - 12 + trem * 2.2, 1500, 1370);
    ctx.stroke();
    ctx.strokeStyle = QUILT;
    ctx.lineWidth = 80;
    ctx.stroke();
    ctx.strokeStyle = QUILT_DK;
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(knotX + 10, knotY + 18);
    ctx.quadraticCurveTo((knotX + 1280) * 0.5, knotY + 10 + trem * 2.2, 1500, 1392);
    ctx.stroke();
    ctx.strokeStyle = QUILT_TRIM;
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(knotX + 10, knotY - 22);
    ctx.quadraticCurveTo((knotX + 1280) * 0.5, knotY - 30 + trem * 2.2, 1500, 1346);
    ctx.stroke();
    ctx.restore();

    [-1, 1].forEach(d => {
      line([[knotX + 200, knotY + d * 68], [knotX + 380, knotY + d * 68]], 6, 'rgba(255,248,220,0.75)');
    });

    // Grounded bracing legs & shoes (rear foot planted on floor, front foot braced on bedpost)
    oval(340, floorY + 8, 128, 18, 'rgba(10,8,16,0.28)', 0);
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.moveTo(hx - 24, hy + 28);
    ctx.quadraticCurveTo(324, 1590, 292, floorY - 12);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx + 28, hy + 28);
    ctx.quadraticCurveTo(516, 1564, 594, 1582);
    ctx.stroke();
    ctx.restore();
    oval(286, floorY - 6, 26, 18, '#141216', 0, -0.05);
    oval(604, 1580, 18, 28, '#141216', 0, 0.25);

    pjSeat(hx, hy, s, {
      ...HIM_BED,
      facing: 1,
      bodyLean: lean,
      expr: maxOn ? 'angry' : 'grumpy',
      lookX: 1,
      sweat: 1,
      walkPhase: t * 1.6,
      frontArm: { sx: -52, sy: -84, ex: (-52 + frWX) * 0.5 - 8, ey: (-84 + frWY) * 0.5 + 14, wx: frWX, wy: frWY },
      backArm: { sx: 50, sy: -84, ex: (50 + bkWX) * 0.5, ey: (-84 + bkWY) * 0.5 - 12, wx: bkWX, wy: bkWY }
    });

    if (maxOn) {
      drawAnimeVein(headX - 118, headY - 94, 0.92, t);
      for (let i = 0; i < 4; i++) {
        const u = posMod((t - B.both + 0.1) * 2.2 + i * 0.28, 1);
        disc(headX - 150 - u * 120, headY - 70 - Math.sin(u * 3.14) * 58 + i * 24, 12 * (1 - u * 0.5), '#72dcff', 4);
      }
    }
    drawDust(270, floorY + 2, posMod(t * 2.4, 1), 0.58, '235,212,186');
    drawDust(594, 1598, posMod(t * 2.9 + 0.4, 1), 0.36, '255,236,195');
  });

  if (t >= B.arms - 0.04) stamp(t, B.arms - 0.04, 'MAX FORCE', '#ffc94a', -0.04);
}

// ===== SCENE 8: Rotisserie chicken spin cutaway =====
function s08(t) {
  const uSp = Math.max(0, t - B.spins);
  const spinAng = 0.35 + (t - 12.45) * 1.1 + uSp * uSp * 10.5;
  const ding = t >= B.chicken;
  const dingU = rango(t, B.chicken, B.chicken + 0.55);
  const heatU = 0.65 + smooth(rango(t, B.rotisserie - 0.2, B.chicken)) * 0.35;
  const headBob = Math.sin(spinAng * 0.42) * (t > B.spins ? 6 : 2);
  const cx = 610, cy = 1268;

  W(() => {
    cam(t, 12.45, 14.40, 1.00, 1.07, 1230, shakeAt(t, B.chicken, 0.32, 10));
    rotisserieOven(t, heatU);

    // Rear orbit motion rings behind burrito roll
    if (t > B.spins - 0.06) {
      const spA = clamp(rango(t, B.spins - 0.06, B.spins + 0.3), 0, 1) * 0.72;
      ctx.save();
      ctx.strokeStyle = `rgba(255,244,210,${spA})`;
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        const rx = cx - 110 + i * 115;
        const a0 = posMod(spinAng * 0.6 + i * 2.1, Math.PI * 2);
        ctx.beginPath();
        ctx.ellipse(rx, cy, 42, 168 + (i % 2) * 16, 0, a0, a0 + 1.5);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Left bottom support roller cradle (keeps head at x=335 completely unobstructed!)
    box(384, 1408, 28, 314, 8, '#8d96a3', 7);
    box(366, 1696, 64, 28, 6, '#5c6675', 6);
    disc(398, 1402, 24, '#c7d0dc', 6);
    disc(398, 1402, 8, '#4f5866', 0);

    // Right spit bearing post & crank wheel
    box(938, 1244, 34, 480, 8, '#8d96a3', 7);
    box(918, 1696, 74, 28, 6, '#5c6675', 6);
    box(846, cy - 15, 114, 30, 8, '#cfd8e4', 7);
    W(() => {
      ctx.translate(955, cy);
      ctx.rotate(spinAng * 0.35);
      disc(0, 0, 42, '#ffc94a', 7);
      line([[0, 0], [0, -68]], 13, '#141216');
      line([[0, 0], [0, -68]], 6, '#d8e0ea');
      disc(0, -68, 15, '#d7283a', 5);
    });

    // Burrito cylinder rotating smoothly in warm oven glow
    drawQuiltBurrito(cx, cy + headBob * 0.25, 1.0, {
      len: 486,
      rad: 132,
      rollAng: spinAng,
      shadow: false,
      steam: t > B.rotisserie - 0.12,
      t,
      headOpts: HER_SLEEP,
      headScale: 1.04,
      headRot: -0.06 + headBob * 0.015
    });

    // Crisp golden roasting sheen
    if (ding) {
      drawRadialGlow(cx, cy, 420, `rgba(255,220,110,${0.38 * (1 - dingU * 0.6)})`, 'rgba(255,190,60,0)');
      for (let i = 0; i < 8; i++) {
        if (i === 4) continue;
        const ang = i * 0.785;
        const r0 = 190 + dingU * 65, r1 = 240 + dingU * 115;
        line([[cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0], [cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1]], 10, '#fff4bf');
      }
    }

    // Front motion blur arcs over cylinder body ONLY (x >= 450, never touching face)
    if (t > B.spins) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,250,230,0.58)';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      for (let k = 0; k < 2; k++) {
        const yy = cy - 60 + k * 110 + Math.sin(t * 28 + k) * 14;
        ctx.beginPath();
        ctx.moveTo(465 + k * 55, yy);
        ctx.quadraticCurveTo(640, yy + 32, 815 - k * 30, yy);
        ctx.stroke();
      }
      ctx.restore();
    }

    zzz(t, 285, 1080, 0.85, -1);
    drawOvenBezel();
  });

  if (ding) badge(t, B.chicken, '350°F', '#ffc94a', 80, -0.03);
}

// ===== SCENE 9: Sheet snaps off — bare striped ticking + springs! =====
function s09(t) {
  const snapStart = B.sheet - 0.12;
  const snapped = t >= snapStart;
  const snapU = easeOut3(rango(t, snapStart, B.sheet + 0.14));
  const wrapU = easeOutBack(rango(t, B.sheet - 0.02, B.sheet + 0.24));
  const dtS = Math.max(0, t - snapStart);
  const bounce = snapped ? Math.max(0, Math.exp(-dtS * 6.5) * Math.sin(dtS * 16) * 58) : 0;
  const spBoing = snapped ? Math.exp(-dtS * 4.2) * Math.sin(dtS * 28) : 0;
  const preTrem = !snapped ? Math.sin(t * 68) * 3 : 0;

  W(() => {
    cam(t, 14.40, 16.00, 1.07, 1.00, 1230, shakeAt(t, B.sheet, 0.34, 14));
    arcticBedroom(t, 0.92);

    oval(540, 1766, 510, 24, 'rgba(10,8,16,0.34)', 0);
    drawTickingRect(36, 1500, 1008, 170, 32);
    box(30, 1650, 1020, 68, 10, '#8a5a38', 8);
    box(998, 1150, 48, 608, 16, '#6c472c', 8);
    oval(820, 1446, 124, 52, '#ffffff', 7, 0.06);

    if (!snapped) {
      poly([[36, 1504 + preTrem], [560, 1500], [560, 1598], [36, 1574 + preTrem]], SHEET, 8);
      line([[120, 1528 + preTrem], [520, 1522]], 6, SHEET_SH);
      line([[90, 1554 + preTrem], [520, 1564]], 6, SHEET_SH);
    } else {
      drawMatTag(92, 1618, 0.24 + Math.sin(t * 8) * 0.06);
      drawMattressSpring(154, 1506, 0.92, 92 + spBoing * 44, -0.14 + spBoing * 0.22);
      drawMattressSpring(446, 1508, 0.86, 84 - spBoing * 36, 0.16 - spBoing * 0.2);
    }

    drawQuiltBurrito(695, 1368, 0.96, {
      len: 360,
      rad: lerp(118, 146, clamp(wrapU, 0, 1.08)),
      flip: true,
      sheetWrap: clamp(wrapU, 0, 1),
      squash: snapped ? 1 - Math.exp(-dtS * 8) * Math.sin(dtS * 26) * 0.08 : 1,
      headOpts: HER_SLEEP,
      headScale: 0.96,
      headRot: -0.06
    });

    if (snapped && snapU < 0.96) {
      const lx = lerp(42, 580, snapU);
      ctx.save();
      ctx.strokeStyle = '#141216';
      ctx.lineWidth = 42;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(lx, 1520);
      ctx.quadraticCurveTo(lx + 110, 1480 - Math.sin(snapU * 3.14) * 54, Math.min(660, lx + 220), 1460);
      ctx.stroke();
      ctx.strokeStyle = SHEET;
      ctx.lineWidth = 28;
      ctx.stroke();
      ctx.restore();
    }

    pjSeat(286, 1446 - bounce, 1.04, {
      ...HIM_BED,
      facing: 1,
      expr: snapped ? 'shock' : 'grumpy',
      lookX: snapped ? 1 : 1,
      lookY: snapped ? 0 : 1,
      cold: 0.6,
      armsOver: true,
      underBody: () => {
        oval(-34, 44, 52, 20, '#5a93c0', 7, -0.08);
        oval(30, 44, 52, 20, '#5a93c0', 7, 0.08);
        disc(-48, 46, 15, '#f8d4ad', 5);
        disc(48, 46, 15, '#f8d4ad', 5);
      },
      frontArm: snapped ? armTo('front', -116, -206, 28) : armTo('front', -74, -18, 22),
      backArm: snapped ? armTo('back', 116, -206, -28) : armTo('back', 74, -18, -22)
    });

    if (snapped && dtS < 0.5) {
      const u = dtS / 0.5;
      for (let i = 0; i < 6; i++) {
        const ang = i * 1.05;
        line([[92 + Math.cos(ang) * (24 + u * 50), 1520 + Math.sin(ang) * (24 + u * 50)], [92 + Math.cos(ang) * (44 + u * 80), 1520 + Math.sin(ang) * (44 + u * 80)]], 8, '#ffffff');
      }
      drawDust(286, 1502, u, 0.72, '220,235,250');
    }

    zzz(t, 840, 1126, 0.72, 1);
  });
}

// ===== SCENE 10: Damn. (COVER THUMBNAIL: deadpan on bare ticking!) =====
function s10(t) {
  W(() => {
    cam(t, 16.00, 16.85, 1.00, 1.02, 1130);
    arcticBedroom(t, 1.0);

    W(() => {
      drawRadialGlow(965, 1560, 340, 'rgba(255,210,160,0.30)', 'rgba(255,160,110,0)');
      oval(980, 1606, 278, 206, SHEET, 9, -0.2);
      oval(994, 1630, 222, 158, QUILT, 8, -0.2);
      zzz(t, 920, 1380, 0.65, 1);
    });

    pjSeat(540, 1615, 2.22, {
      ...HIM_BED,
      expr: 'grumpy',
      deadEyesOn: true,
      cold: 0.92,
      armsOver: true,
      frontArm: armTo('front', 24, -46, 30),
      backArm: armTo('back', -24, -36, 30)
    });

    drawTickingRect(-440, 1678, 1960, 480, 0);
    drawMattressSpring(196, 1690, 0.88, 92, -0.1 + Math.sin(t * 9) * 0.06);
    drawMatTag(838, 1742, 0.22);

    drawBreathPuff(580, 1205, rango(t, B.damn2 - 0.04, 16.82), 1, 1.35);
    disc(724, 1086, 13, '#8fe0ff', 4.5);
  });
}

// ===== SCENE 11: Sleep under a bath towel (wide top-down bare mattress!) =====
function s11(t) {
  const dropU = easeOutBack(rango(t, B.bath - 0.04, B.towel + 0.02));
  const showTowel = t >= B.bath - 0.04;
  const landed = t >= B.towel - 0.02;
  const shiv = Math.sin(t * 62) * 3.8;
  const himX = 320, herX = 755;
  const towelX = lerp(-240, himX, clamp(dropU, 0, 1.08));

  W(() => {
    cam(t, 16.85, 18.18, 1.02, 1.06, 1240, shakeAt(t, B.towel, 0.24, 7));

    fillSky([[0, '#101836'], [0.45, '#1b2650'], [1, '#263464']]);
    drawRadialGlow(270, 960, 520, 'rgba(130,200,255,0.22)', 'rgba(130,200,255,0)');
    drawRadialGlow(780, 1180, 520, 'rgba(255,190,120,0.34)', 'rgba(255,150,90,0)');

    box(-60, 770, 1200, 146, 36, '#8a5a38', 10);
    drawTickingRect(-26, 886, 1132, 1260, 42);
    box(130, 926, 380, 232, 74, '#e5edf7', 8);
    box(565, 926, 380, 232, 74, '#ffffff', 8);
    drawMatTag(34, 1580, -0.35);

    drawTopDoubleCocoon(herX, 1000, t, 0.35, 0.08, 1.12);
    zzz(t, 895, 860, 0.85, 1);

    // HIM shivering flat on bare striped mattress
    W(() => {
      ctx.translate(himX + shiv, 1000);
      ctx.scale(1.12, 1.12);
      oval(0, 380, 120, 230, 'rgba(10,8,16,0.18)', 0);
      // Shivering long pajama legs & icy ankles sticking out below towel
      box(-48, 232, 38, 300, 18, '#6fa8d6', 7);
      box(10, 232, 38, 300, 18, '#6fa8d6', 7);
      oval(-30, 540, 24, 34, '#bfe7ff', 6, -0.15);
      oval(30, 540, 24, 34, '#bfe7ff', 6, 0.15);
      W(() => { ctx.translate(0, 214); bedBody(HIM_BED); });
      drawCuteHead({ ...HIM_BED, expr: 'sleep' });
      coldTint(0.95);
      drawChatterMouth(t);
    });

    // Tiny yellow bath towel slapping over his mid-torso only
    if (showTowel) drawBathTowel(towelX + shiv * 0.4, 1372, 248, 232, 0.08 * (1 - clamp(dropU, 0, 1)));

    // Stiff arms grabbing edges of the towel once landed
    W(() => {
      ctx.translate(himX + shiv, 1000 + 214 * 1.12);
      ctx.scale(1.12, 1.12);
      if (landed) {
        drawCuteStickArm(-52, -84, -108, -18, -98, 42, HIM_BED.skinCol);
        drawCuteStickArm(50, -84, 108, -18, 98, 42, HIM_BED.skinCol);
      } else {
        drawCuteStickArm(-52, -84, -92, -16, -86, 48, HIM_BED.skinCol);
        drawCuteStickArm(50, -84, 92, -16, 86, 48, HIM_BED.skinCol);
      }
    });

    drawBreathPuff(himX + 46, 1020, posMod(t * 0.85, 1), 1, 0.85);
    drawFrostSpecs(t, 0.45);
  });

  if (landed) badge(t, B.towel - 0.02, 'SIZE: XS', '#f5dc82', 78, -0.02);
}

// ===== SCENE 12: She smiles in her warm cocoon. Still cute. (ends 21.78) =====
function s12(t) {
  const smileU = smooth(rango(t, B.smiles - 0.12, B.smiles + 0.25));
  const warmU = smooth(rango(t, B.warm - 0.35, B.cute + 0.35));
  const scootU = smooth(rango(t, B.still - 0.16, B.cute + 0.28));
  const peekU = smooth(rango(t, B.still - 0.22, B.still + 0.1));
  const panToHer = smooth(rango(t, 18.18, 19.65));
  const panBack = smooth(rango(t, B.still - 0.38, B.cute + 0.15));
  const px = lerp(lerp(540, 688, panToHer), 540, panBack);
  const py = lerp(lerp(1060, 1090, panToHer), 1070, panBack);
  const z = lerp(lerp(1.06, 1.24, panToHer), 1.12, panBack);
  const himX = lerp(320, 424, scootU);
  const herX = lerp(755, 700, scootU);
  const himShiv = (1 - peekU) * Math.sin(t * 58) * 2.4;

  W(() => {
    applyCam(ctx, z, px, py, null);

    fillSky([
      [0, warmU > 0.5 ? '#261e45' : '#121a3b'],
      [0.45, warmU > 0.5 ? '#4a2e5c' : '#1d2752'],
      [1, warmU > 0.5 ? '#754666' : '#2a3868']
    ]);
    drawRadialGlow(560, 1060, 760, `rgba(255,196,136,${0.18 + 0.36 * warmU})`, 'rgba(255,160,110,0)');
    drawGoldDust(t, 0.58 * warmU);

    box(-60, 770, 1200, 146, 36, '#8a5a38', 10);
    drawTickingRect(-26, 886, 1132, 1260, 42);
    box(lerp(130, 234, scootU), 926, 380, 232, 74, '#f0f4fa', 8);
    box(lerp(565, 510, scootU), 926, 380, 232, 74, '#ffffff', 8);

    drawTopDoubleCocoon(herX, 1000, t, 0.4 + smileU * 0.6, lerp(0.06, -0.22, scootU), 1.12);
    drawWarmRipples(t, herX, 1240, 0.4 + 0.6 * smooth(rango(t, B.warm - 0.3, B.cocoon)));

    W(() => {
      ctx.translate(himX + himShiv, 1000);
      ctx.rotate(scootU * 0.14);
      ctx.scale(1.12, 1.12);
      oval(0, 380, 120, 230, 'rgba(10,8,16,0.16)', 0);
      box(-48, 232, 38, 300, 18, '#6fa8d6', 7);
      box(10, 232, 38, 300, 18, '#6fa8d6', 7);
      oval(-30, 540, 24, 34, lerp(0, 1, peekU) > 0.5 ? '#f8d4ad' : '#bfe7ff', 6, -0.15);
      oval(30, 540, 24, 34, lerp(0, 1, peekU) > 0.5 ? '#f8d4ad' : '#bfe7ff', 6, 0.15);
      W(() => { ctx.translate(0, 214); bedBody(HIM_BED); });
      const cuteOn = t >= B.cute - 0.08;
      drawCuteHead({
        ...HIM_BED,
        expr: cuteOn ? 'happy' : (peekU > 0.4 ? 'grumpy' : 'sleep'),
        lookX: peekU > 0.3 ? 1 : 0,
        blink: cuteOn && Math.sin(t * 2.5) > 0.92 ? 1 : 0
      });
      if (!cuteOn && (1 - peekU) > 0.1) coldTint(0.8 * (1 - peekU));
    });

    drawBathTowel(himX + himShiv * 0.4, 1372, 248, 232, 0.03 + scootU * 0.05);

    W(() => {
      ctx.translate(himX + himShiv, 1000 + 214 * 1.12);
      ctx.rotate(scootU * 0.14);
      ctx.scale(1.12, 1.12);
      drawCuteStickArm(-52, -84, -104, -18, -94, 42, HIM_BED.skinCol);
      drawCuteStickArm(50, -84, lerp(104, 132, scootU), lerp(-18, -14, scootU), lerp(94, 168, scootU), lerp(42, 8, scootU), HIM_BED.skinCol);
    });

    if (t >= B.still - 0.05) {
      hearts(t, 560, 900, 6, 1.0);
    }

    ctx.fillStyle = `rgba(255,190,140,${0.12 * warmU})`;
    ctx.fillRect(-500, -500, 2100, 3000);
  });
}

SCENES.push(
  { start: 11.02, end: 12.77, fade: 0.30, fn: s07 },
  { start: 12.45, end: 14.72, fade: 0.08, fn: s08 },
  { start: 14.40, end: 16.32, fade: 0.08, fn: s09 },
  { start: 16.00, end: 17.17, fade: 0.08, fn: s10, cover: true },
  { start: 16.85, end: 18.50, fade: 0.08, fn: s11 },
  { start: 18.18, end: 21.78, fade: 0.30, fn: s12 }
);

FLASHES.push(
  [B.arms, 0.22, 0.16],
  [B.chicken, 0.28, 0.25],
  [B.sheet, 0.26, 0.28],
  [B.towel, 0.18, 0.12],
  [B.cute, 0.30, 0.18]
);
