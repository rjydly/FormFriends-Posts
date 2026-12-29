/* REVIEW: t=1.24s/2.85s indoor clouds leaking outside kitchen window -> clip clouds inside window pane behind bars and curtains; t=5.84s/6.20s HER floating torso with no legs in s03 -> ground her on the floorboards with who(375, 1915, 1.82, ...) */
const WORDS_DATA = WORDS_JSON_PLACEHOLDER;

const B = {
  asked: say('asked'),
  one: say('one'),
  chore: say('chore'),
  trash1: say('trash'),
  tied: say('tied'),
  bag1: say('bag'),
  parked: say('parked'),
  door: say('door'),
  damn1: say('damn'),
  that: say('that'),
  tuesday: say('tuesday'),
  now: say('now'),
  hurdles: say('hurdles'),
  today: say('today'),
  walks1: say('walks'),
  straight: say('straight'),
  past: say('past'),
  empty: say('empty'),
  handed: say('handed'),
  text: say('text'),
  forgot: say('forgot'),
  trash2: say('trash', 1),
  texts: say('texts'),
  tomorrow: say('tomorrow'),
  sure: say('sure'),
  trash3: say('trash', 2),
  day: say('day'),
  yesterday: say('yesterday'),
  damn2: say('damn', 1),
  then: say('then'),
  walks2: say('walks', 1),
  two: say('two'),
  iced: say('iced'),
  coffees: say('coffees'),
  trips: say('trips'),
  bag2: say('bag', 1),
  spills: say('spills'),
  his: say('his'),
  saves: say('saves'),
  yours: say('yours'),
  marry: say('marry'),
  end: 24.38
};

const TR_R = rng(42069);
const FLY_SEEDS = Array.from({ length: 6 }, (_, i) => ({
  ph: TR_R() * 6.28,
  rx: 56 + TR_R() * 58,
  ry: 24 + TR_R() * 34,
  sp: 3.1 + TR_R() * 1.9,
  dy: -165 - i * 18 - TR_R() * 28
}));
const DUST_MOTES = Array.from({ length: 20 }, () => ({
  x: TR_R(),
  y: TR_R(),
  sp: 0.25 + TR_R() * 0.4,
  r: 3 + TR_R() * 4.5,
  ph: TR_R() * 6.28
}));

function sparkleStar(x, y, r, col = '#fff8c8', rot = 0) {
  if (r <= 0.5) return;
  at(x, y, 1, () => {
    ctx.fillStyle = col;
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = Math.max(2, r * 0.14);
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }, rot);
}

function drawFlies(t, x, y, n, s = 1) {
  for (let i = 0; i < Math.min(n, FLY_SEEDS.length); i++) {
    const f = FLY_SEEDS[i];
    const ang = t * f.sp + f.ph;
    const fx = x + Math.sin(ang) * f.rx * s;
    const fy = y + f.dy * s + Math.sin(ang * 2.1 + f.ph) * f.ry * s;
    const wing = Math.abs(Math.sin(t * 48 + f.ph)) * 9 * s;
    ctx.save();
    ctx.strokeStyle = 'rgba(20,18,22,0.28)';
    ctx.lineWidth = 2.5 * s;
    ctx.setLineDash([5 * s, 6 * s]);
    ctx.beginPath();
    ctx.ellipse(x, y + f.dy * s, f.rx * s * 0.85, f.ry * s * 0.72, 0, ang - 1.3, ang - 0.15);
    ctx.stroke();
    ctx.restore();
    oval(fx - 5 * s, fy - 7 * s - wing * 0.4, 7 * s, 4 * s + wing * 0.35, 'rgba(255,255,255,0.75)', 2.5 * s, -0.5);
    oval(fx + 5 * s, fy - 7 * s - wing * 0.4, 7 * s, 4 * s + wing * 0.35, 'rgba(255,255,255,0.75)', 2.5 * s, 0.5);
    disc(fx, fy, 7 * s, '#1b1d24', 3 * s);
  }
}

function drawStinkWaves(t, x, y, n, s = 1, alpha = 0.72) {
  if (n <= 0 || alpha <= 0.01) return;
  ctx.save();
  for (let i = 0; i < n; i++) {
    const u = posMod(t * 0.48 + i / n, 1);
    const ox = (i - (n - 1) / 2) * 46 * s;
    const baseX = x + ox + Math.sin(u * 6.28 + i) * 14 * s;
    const baseY = y - 160 * s - u * 155 * s;
    ctx.globalAlpha = alpha * Math.min(1, u * 4) * (1 - u);
    ctx.strokeStyle = '#6db852';
    ctx.lineWidth = 10 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let k = 0; k <= 12; k++) {
      const v = k / 12;
      const wx = baseX + Math.sin(v * 7.2 + t * 5 + i) * 14 * s;
      const wy = baseY - v * 68 * s;
      if (k === 0) ctx.moveTo(wx, wy); else ctx.lineTo(wx, wy);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawMushrooms(x, g, s = 1) {
  at(x, g, s, () => {
    [[-26, 0.72, -0.2], [0, 1.0, 0.05], [24, 0.8, 0.22]].forEach(([dx, ms, rot]) => {
      at(dx, 0, ms, () => {
        box(-8, -32, 16, 36, 5, '#e8dcc0', 4.5);
        ctx.fillStyle = '#a86048';
        ctx.beginPath();
        ctx.ellipse(0, -32, 26, 17, 0, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ink(4.5);
        ctx.stroke();
        disc(-9, -38, 4, '#f5e8c8', 0);
        disc(10, -40, 3.2, '#f5e8c8', 0);
      }, rot);
    });
  });
}

function drawTrafficCone(x, g, s = 1, rot = 0) {
  at(x, g, s, () => {
    if (Math.abs(rot) < 0.25) oval(0, 4, 48, 11, 'rgba(10,8,16,0.26)', 0);
    W(() => {
      ctx.rotate(rot);
      box(-42, -16, 84, 20, 6, '#e05824', 6);
      poly([[-30, -14], [30, -14], [11, -104], [-11, -104]], '#ff742c', 6);
      poly([[-23, -46], [23, -46], [19, -66], [-19, -66]], '#f7f3e8', 5);
      box(-10, -108, 20, 8, 4, '#ff742c', 4);
    });
  });
}

function drawParkingBay(cx, cy, w, h, prog = 1) {
  if (prog <= 0.01) return;
  const u = easeOut3(clamp(prog, 0, 1));
  ctx.save();
  ctx.globalAlpha = Math.min(1, u * 1.4);
  ctx.strokeStyle = '#ffd147';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  const hw = (w / 2) * u;
  const hh = h / 2;
  ctx.beginPath();
  ctx.moveTo(cx - hw, cy - hh + 24);
  ctx.lineTo(cx - hw, cy - hh);
  ctx.lineTo(cx - hw + 44 * u, cy - hh);
  ctx.moveTo(cx + hw - 44 * u, cy - hh);
  ctx.lineTo(cx + hw, cy - hh);
  ctx.lineTo(cx + hw, cy - hh + 24);
  ctx.moveTo(cx - hw, cy + hh - 24);
  ctx.lineTo(cx - hw, cy + hh);
  ctx.lineTo(cx - hw + 44 * u, cy + hh);
  ctx.moveTo(cx + hw - 44 * u, cy + hh);
  ctx.lineTo(cx + hw, cy + hh);
  ctx.lineTo(cx + hw, cy + hh - 24);
  ctx.moveTo(cx - hw, cy - hh + 42);
  ctx.lineTo(cx - hw, cy + hh - 42);
  ctx.moveTo(cx + hw, cy - hh + 42);
  ctx.lineTo(cx + hw, cy + hh - 42);
  ctx.stroke();
  ctx.restore();
}

function drawTrashBag(x, g, s, t, o = {}) {
  const tie = o.tieProg !== undefined ? o.tieProg : 1;
  const bloat = o.bloat || 0;
  const squish = o.squish || 0;
  const droop = o.bowDroop || 0;
  const wSc = 1 + bloat * 0.2 + squish * 0.42;
  const hSc = 1 + bloat * 0.08 - squish * 0.5;
  const bagCol = bloat > 0.55 ? '#263226' : '#232732';

  ctx.save();
  ctx.translate(x, g);
  ctx.scale(s, s);
  if (!o.noShadow) {
    oval(0, 6, 128 * wSc, 22, 'rgba(10,8,16,0.28)', 0);
  }
  if (o.glow) {
    drawRadialGlow(0, -100 * hSc, 185 * wSc, `rgba(110,195,84,${0.3 * o.glow})`, 'rgba(110,195,84,0)');
  }
  if (o.stink) drawStinkWaves(t, 0, -10 * hSc, o.stink, 0.95);
  if (squish > 0.45) {
    disc(112, -16, 18, '#f4efe2', 4.5);
    poly([[-118, -12], [-152, -32], [-128, -44], [-102, -22]], '#f2c94c', 4.5);
  }

  ctx.save();
  ctx.scale(wSc, hSc);
  const wob = Math.sin(t * 2.2) * (2.5 + bloat * 2);
  ctx.fillStyle = bagCol;
  ctx.beginPath();
  ctx.moveTo(-98, -6);
  ctx.quadraticCurveTo(-132 - wob, -68, -98, -138);
  ctx.quadraticCurveTo(-76, -172, -30, -196);
  ctx.lineTo(30, -196);
  ctx.quadraticCurveTo(76, -172, 98, -138);
  ctx.quadraticCurveTo(132 + wob, -68, 98, -6);
  ctx.quadraticCurveTo(0, 12, -98, -6);
  ctx.closePath();
  ctx.fill();
  ink(7.5);
  ctx.stroke();

  ctx.save();
  ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.ellipse(-54, -106, 22, 54, 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath();
  ctx.ellipse(66, -78, 34, 68, -0.22, 0, Math.PI * 2);
  ctx.fill();
  line([[-48, -142], [-22, -96]], 5, 'rgba(0,0,0,0.32)');
  line([[52, -138], [26, -86]], 5, 'rgba(0,0,0,0.32)');
  line([[-26, -56], [30, -48]], 5, 'rgba(0,0,0,0.24)');
  ctx.restore();

  // Bag top ruff
  ctx.fillStyle = '#313747';
  ctx.beginPath();
  ctx.moveTo(-26, -194);
  ctx.lineTo(-56, -242);
  ctx.quadraticCurveTo(-24, -226, 0, -244);
  ctx.quadraticCurveTo(26, -226, 56, -242);
  ctx.lineTo(26, -194);
  ctx.closePath();
  ctx.fill();
  ink(6.5);
  ctx.stroke();

  // White drawstring tie and bow
  ctx.save();
  ctx.translate(0, -196);
  ctx.rotate(droop * 0.28);
  if (tie < 0.35) {
    tube([[-30, 0], [-68, -28 + tie * 10], [-74, 6]], 9, '#f5f1e6');
    tube([[30, 0], [68, -28 + tie * 10], [74, 6]], 9, '#f5f1e6');
  } else {
    const bw = 0.55 + tie * 0.55;
    at(0, 0, bw, () => {
      ctx.fillStyle = '#f5f1e6';
      ctx.beginPath();
      ctx.ellipse(-40, -10 + droop * 14, 34, 18, -0.3 + droop * 0.4, 0, Math.PI * 2);
      ctx.ellipse(40, -10 + droop * 18, 34, 18, 0.3 + droop * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ink(6);
      ctx.stroke();
      tube([[-10, 4], [-28, 36 + droop * 10]], 8, '#f5f1e6');
      tube([[10, 4], [26, 40 + droop * 10]], 8, '#f5f1e6');
      disc(0, -2, 13, '#f5f1e6', 6);
    });
  }
  box(-34, -9, 68, 18, 8, '#f5f1e6', 6);
  ctx.restore();

  if (o.note) {
    at(-24, -104, 1, () => {
      box(-42, -34, 84, 68, 4, '#ffe66d', 5);
      box(-18, -42, 36, 14, 3, 'rgba(255,255,255,0.65)', 3);
      word(o.note, 0, 2, 30, '#d7283a');
    }, -0.14);
  }
  if (o.brakeLights) {
    const pulse = 0.55 + 0.45 * Math.sin(t * 28);
    [-96, 96].forEach(lx => {
      drawRadialGlow(lx, -34, 34, `rgba(255,58,58,${0.85 * pulse})`, 'rgba(255,58,58,0)');
      box(lx - 11, -43, 22, 18, 6, '#ff4747', 4);
    });
  }
  ctx.restore();

  if (o.sparkle && o.sparkle > 0.05) {
    sparkleStar(42 * wSc, -220 * hSc, 28 * o.sparkle, '#fff7bd', t * 2);
  }
  if (o.mushrooms) drawMushrooms(-84 * wSc, 4, 0.92);
  if (o.flies) drawFlies(t, 0, -56 * hSc, o.flies, 1);
  ctx.restore();
}

function drawKitchenBin(x, g, s = 1, lidPop = 0) {
  at(x, g, s, () => {
    oval(0, 6, 108, 18, 'rgba(10,8,16,0.26)', 0);
    // Overflowing trash items sticking above rim
    W(() => {
      ctx.translate(0, -lidPop * 18);
      poly([[-74, -222], [-58, -284], [48, -260], [32, -214]], '#d8aa6e', 6);
      word('PIZZA', -12, -252, 21, '#9e3828');
      box(10, -296, 54, 80, 5, '#e8f1f5', 6);
      box(10, -296, 54, 22, 4, '#4e8bb5', 5);
      // Black bag bulge
      ctx.fillStyle = '#252936';
      ctx.beginPath();
      ctx.ellipse(-6, -228, 86, 42, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ink(7);
      ctx.stroke();
      // Banana peel draped over rim
      ctx.fillStyle = '#f2c94c';
      ctx.beginPath();
      ctx.moveTo(-58, -238);
      ctx.quadraticCurveTo(-86, -212, -98, -166);
      ctx.quadraticCurveTo(-76, -184, -64, -206);
      ctx.quadraticCurveTo(-48, -180, -32, -168);
      ctx.quadraticCurveTo(-36, -216, -58, -238);
      ctx.closePath();
      ctx.fill();
      ink(5);
      ctx.stroke();
    });
    // Stainless pedal body
    poly([[-84, -222], [84, -222], [72, -14], [-72, -14]], '#c3cdd4', 7);
    poly([[-76, -216], [-38, -216], [-34, -20], [-68, -20]], 'rgba(255,255,255,0.42)', 0);
    poly([[46, -216], [76, -216], [68, -20], [42, -20]], 'rgba(0,0,0,0.12)', 0);
    box(-88, -228, 176, 18, 6, '#909ba6', 6);
    box(-26, -20, 52, 16, 4, '#2f343d', 5);
    // Hinged lid popped upward on left edge
    W(() => {
      ctx.translate(-86, -228);
      ctx.rotate(-0.46 - lidPop * 0.42);
      box(-4, -24, 178, 22, 10, '#aeb9c2', 7);
    });
    drawFlies(0.8, 0, -140, 1, 0.72);
  });
}

function drawCurbBin(x, g, s = 1, lidOpen = 1, insideFn = null) {
  at(x, g, s, () => {
    oval(0, 8, 92, 18, 'rgba(10,8,16,0.26)', 0);
    // Rear wheels
    disc(-58, -26, 26, '#23262e', 6);
    disc(-58, -26, 10, '#8d96a1', 4);
    if (lidOpen > 0.2) {
      W(() => {
        ctx.translate(-74, -238);
        ctx.rotate(-2.15 * lidOpen);
        box(-6, -18, 162, 22, 8, '#4f5d6b', 7);
        box(-26, -14, 24, 12, 4, '#343e47', 5);
      });
    }
    if (insideFn) insideFn();
    // Bin body
    poly([[-76, -238], [76, -238], [62, -16], [-62, -16]], '#5d6d7c', 7);
    [-32, 0, 32].forEach(rx => line([[rx * 1.1, -210], [rx * 0.88, -36]], 7, 'rgba(20,24,30,0.24)'));
    box(-84, -246, 168, 24, 8, '#475563', 7);
    poly([[-70, -246], [70, -246], [62, -232], [-62, -232]], '#1f262e', 0);
    if (lidOpen <= 0.2) {
      box(-88, -264, 176, 22, 8, '#4f5d6b', 7);
    }
    box(-100, -246, 22, 12, 4, '#2f3840', 5);
  });
}

function drawCalendar(x, y, s, dayTxt, flipProg = 0, nextTxt = 'THU') {
  at(x, y, s, () => {
    box(-96, -104, 192, 214, 14, '#1b1d24', 0);
    box(-90, -110, 180, 206, 14, '#f7f2e4', 7);
    box(-90, -110, 180, 58, [14, 14, 0, 0], '#d7283a', 7);
    [-46, 0, 46].forEach(rx => {
      box(rx - 7, -130, 14, 34, 7, '#d9dfe6', 5);
    });
    word(flipProg > 0.08 ? nextTxt : dayTxt, 0, 20, 62, '#141216');
    if (flipProg > 0.02 && flipProg < 0.98) {
      const f = smooth(flipProg);
      ctx.save();
      ctx.translate(0, -52);
      ctx.scale(1, Math.cos(f * Math.PI));
      box(-86, 0, 172, 144, [0, 0, 12, 12], f < 0.5 ? '#f7f2e4' : '#e0d9c8', 6);
      if (f < 0.5) word(dayTxt, 0, 72, 62, '#141216');
      ctx.restore();
    }
  });
}

function drawCoffeeCup(s, label, o = {}) {
  at(0, 0, s, () => {
    const spill = o.spill || 0;
    // Straw
    box(8, -112, 14, 78, 4, '#3fa35d', 5);
    // Dome lid
    ctx.fillStyle = 'rgba(235,248,255,0.82)';
    ctx.beginPath();
    ctx.arc(0, -48, 40, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ink(5);
    ctx.stroke();
    // Clear cup
    poly([[-40, -48], [40, -48], [30, 66], [-30, 66]], 'rgba(230,245,255,0.75)', 6);
    if (spill < 0.9) {
      const lvl = lerp(-40, 28, spill);
      poly([[-36 + spill * 4, lvl], [36 - spill * 4, lvl], [28, 63], [-28, 63]], '#8c5330', 0);
      poly([[-34 + spill * 4, lvl], [34 - spill * 4, lvl], [32, lvl + 16], [-32, lvl + 16]], '#e6cca8', 0);
      [[-12, lvl + 20], [10, lvl + 28]].forEach(([ix, iy]) => {
        if (iy < 52) box(ix - 9, iy - 9, 18, 18, 3, 'rgba(230,250,255,0.82)', 3);
      });
    }
    // Cardboard sleeve
    poly([[-38, -8], [38, -8], [34, 34], [-34, 34]], '#d9b589', 5);
    if (label) word(label, 0, 14, Math.min(20, 96 / label.length), '#3a2214');
    // Rim and sheen
    box(-44, -54, 88, 12, 6, '#eef8ff', 5);
    box(-26, -34, 7, 82, 3, 'rgba(255,255,255,0.45)', 0);
  });
}

function coffeeSplatterOnBody() {
  [[-26, -82, 22, 16, 0.3], [18, -46, 26, 18, -0.2], [-10, -16, 30, 14, 0.1], [34, -92, 12, 12, 0]].forEach(([x, y, rx, ry, r]) => {
    oval(x, y, rx, ry, 'rgba(92,50,24,0.68)', 0, r);
  });
}

function drawThumbBadge(t, x, y, col = '#ffc94a') {
  ctx.save();
  ctx.translate(x, y);
  box(-10, -34, 20, 32, 9, '#f8d4ad', 5);
  sparkleStar(24, -36, 14 + Math.sin(t * 14) * 3, col, t * 3);
  ctx.restore();
}

function drawMusicNote(x, y, s, glyph, col = '#fff8c8') {
  at(x, y, s, () => {
    ctx.font = "800 58px 'Figtree', sans-serif";
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 11;
    ctx.strokeStyle = '#141216';
    ctx.strokeText(glyph, 0, 0);
    ctx.fillStyle = col;
    ctx.fillText(glyph, 0, 0);
  });
}

function worldKitchen(t) {
  ctx.fillStyle = '#e8c98e';
  ctx.fillRect(-440, -400, 1960, 2800);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  for (let i = 0; i < 16; i++) ctx.fillRect(-440 + i * 124, -400, 58, 1800);
  // Tile backsplash
  ctx.fillStyle = '#f5efe2';
  ctx.fillRect(-440, 1020, 1960, 220);
  ctx.strokeStyle = 'rgba(130,115,90,0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = -440; x <= 1520; x += 68) { ctx.moveTo(x, 1020); ctx.lineTo(x, 1240); }
  for (let y = 1020; y <= 1240; y += 55) { ctx.moveTo(-440, y); ctx.lineTo(1520, y); }
  ctx.stroke();
  // Window on left with clouds clipped inside the glass behind bars and curtains
  box(62, 662, 296, 336, 10, '#e8d9b8', 7);
  box(80, 680, 260, 300, 4, '#9bd6f0', 6);
  W(() => {
    ctx.beginPath();
    ctx.rect(80, 680, 260, 300);
    ctx.clip();
    drawClouds(t * 0.4, 'rgba(255,255,255,0.75)', 120);
  });
  line([[210, 680], [210, 980]], 9, '#e8d9b8');
  line([[80, 830], [340, 830]], 9, '#e8d9b8');
  [-1, 1].forEach(d => poly([[210 + d * 170, 646], [210 + d * 42, 646], [210 + d * 104, 860], [210 + d * 136, 1020], [210 + d * 180, 1020]], '#e08b6f', 6));
  // Wall clock center & framed print right
  at(540, 790, 0.9, () => {
    disc(0, 0, 76, '#f5efe2', 7);
    disc(0, 0, 62, '#fffdf7', 3);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      line([[Math.cos(a) * 48, Math.sin(a) * 48], [Math.cos(a) * 56, Math.sin(a) * 56]], 4, '#141216');
    }
    line([[0, 0], [Math.cos(-1.05) * 32, Math.sin(-1.05) * 32]], 7, '#141216');
    line([[0, 0], [Math.cos(t * 0.4 - 1.57) * 44, Math.sin(t * 0.4 - 1.57) * 44]], 5, '#d7283a');
    disc(0, 0, 6, '#141216', 0);
  });
  at(870, 810, 1, () => {
    box(-92, -108, 184, 216, 8, '#f7f2e4', 7);
    oval(0, -10, 40, 50, '#f0cc54', 5, 0.15);
    oval(22, -56, 22, 10, '#5d8a55', 4, -0.5);
  });
  // Sage lower cabinets & countertop
  box(-440, 1185, 1960, 220, 0, '#5f8772', 7);
  for (let i = 0; i < 10; i++) {
    const cx = -360 + i * 190;
    box(cx, 1218, 154, 156, 8, '#537864', 5);
    disc(cx + 128, 1295, 7, '#e6c265', 3);
  }
  box(-440, 1162, 1960, 28, 0, '#b58456', 7);
  // Countertop props
  at(170, 1162, 0.92, () => {
    box(-38, -58, 76, 58, 14, '#d95b43', 6);
    box(-24, -76, 48, 22, 6, '#c89b60', 5);
    box(38, -36, 12, 14, 4, '#23202a', 4);
  });
  at(370, 1162, 0.9, () => {
    box(-22, -46, 44, 46, 8, '#4e8bb5', 5);
    ctx.strokeStyle = '#141216'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(22, -24, 11, -1.4, 1.4); ctx.stroke();
  });
  at(870, 1162, 1, () => {
    poly([[-26, -48], [26, -48], [20, 0], [-20, 0]], '#c96f4b', 5);
    oval(-16, -68, 14, 22, '#5c9455', 4, -0.45);
    oval(14, -72, 14, 24, '#6aa660', 4, 0.45);
    oval(0, -80, 12, 22, '#4d8246', 4, 0);
  });
  // Diagonal morning sunbeam
  ctx.save();
  ctx.fillStyle = 'rgba(255,244,196,0.22)';
  poly([[90, 680], [340, 680], [740, 1740], [180, 1740]], 'rgba(255,244,196,0.18)', 0);
  ctx.restore();
  // Checkered linoleum floor
  ctx.fillStyle = '#ede3cc';
  ctx.fillRect(-440, 1400, 1960, 960);
  const rows = [1400, 1495, 1610, 1750, 1920, 2150];
  for (let r = 0; r < rows.length - 1; r++) {
    for (let c = -4; c < 14; c++) {
      if ((r + c) % 2 !== 0) continue;
      const y0 = rows[r], y1 = rows[r + 1];
      const sp0 = 135 + r * 28, sp1 = 135 + (r + 1) * 28;
      const x0 = 540 + (c - 4.5) * sp0, x1 = 540 + (c - 3.5) * sp0;
      const x2 = 540 + (c - 3.5) * sp1, x3 = 540 + (c - 4.5) * sp1;
      poly([[x0, y0], [x1, y0], [x2, y1], [x3, y1]], '#b6ccb5', 0);
    }
  }
  line([[-440, 1400], [1520, 1400]], 7, '#141216');
}

function worldEntryway(t, o = {}) {
  drawRoom(t, { wall: '#4f7582', panel: '#5e3c28', rail: '#8f5e3e', floor: '#8f6342', floorY: 1400, gx: o.doorOpen ? 840 : 540, glow: o.doorOpen ? 'rgba(255,232,165,0.52)' : 'rgba(255,220,160,0.28)' });
  if (!o.closeUp) {
    // Coat rack on left
    at(95, 1410, 1, () => {
      line([[0, -490], [0, 0]], 16, '#5c3b24');
      line([[-36, 0], [0, -56], [36, 0]], 12, '#5c3b24');
      line([[0, -430], [-46, -468]], 10, '#5c3b24');
      line([[0, -430], [46, -468]], 10, '#5c3b24');
      // Hanging red scarf
      poly([[-24, -440], [12, -440], [26, -240], [-8, -240]], '#d45a62', 5);
    });
    // Framed landscape
    at(520, 825, 0.92, () => {
      box(-108, -82, 216, 164, 8, '#f3ead8', 7);
      box(-92, -66, 184, 132, 4, '#92c7dc', 4);
      poly([[-92, 66], [-42, -16], [12, 34], [52, -26], [92, 66]], '#5d8a64', 0);
      disc(44, -36, 16, '#ffe58f', 0);
    });
    // Wall calendar
    drawCalendar(305, 920, 0.72, o.day || 'TUE', o.flip || 0, o.nextDay || 'THU');
  }
  // Mustard front door on right
  const dx = 835, dw = 240, dh = 540, dy = 1400 - dh;
  const open = o.doorOpen || 0;
  box(dx - dw / 2 - 18, dy - 18, dw + 36, dh + 18, 8, '#6e472c', 7);
  if (open > 0.02) {
    box(dx - dw / 2, dy, dw, dh, 2, '#99d5f0', 6);
    ctx.fillStyle = '#9cc067';
    ctx.fillRect(dx - dw / 2, 1280, dw, 120);
    disc(dx + 46, 980, 44, '#fff6cf', 0);
  }
  W(() => {
    ctx.translate(dx + dw / 2, dy);
    ctx.scale(1 - open * 0.78, 1);
    box(-dw, 0, dw, dh, 2, '#d49b38', 7);
    box(-dw + 34, 46, dw - 68, 168, 8, open > 0.1 ? '#d7f2ff' : '#96c9db', 6);
    box(-dw + 34, 248, dw - 68, 224, 6, 'rgba(0,0,0,0.08)', 5);
    disc(-dw + 32, 300, 14, '#ffe180', 5);
  });
  if (open > 0.15) {
    poly([[dx - dw / 2, dy], [dx + dw / 2, dy], [620, 1820], [-80, 1820]], `rgba(255,240,175,${0.26 * open})`, 0);
  }
  // Welcome mat & bay
  poly([[dx - 135, 1420], [dx + 135, 1420], [dx + 165, 1500], [dx - 165, 1500]], '#a37146', 6);
  if (!o.closeUp) word('WELCOME', dx, 1462, 26, '#4d3018');
  if (o.bay) drawParkingBay(o.bayX || 735, o.bayY || 1735, 250, 108, o.bay);
  if (o.stinkTint) {
    drawRadialGlow(830, 1580, 460, `rgba(110,185,78,${o.stinkTint})`, 'rgba(110,185,78,0)');
  }
}

function worldStadium(t, o = {}) {
  fillSky([[0, '#141d38'], [0.42, '#22335c'], [0.7, '#1b2646'], [1, '#141a30']]);
  drawStars(t, 0.35);
  // Steel rafters
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 10;
  for (let i = -3; i < 12; i++) line([[i * 180, -100], [i * 180 + 280, 620]], 8, 'rgba(160,185,235,0.09)');
  // Crowd tier
  box(-440, 1040, 1960, 360, 0, '#1a243f', 0);
  drawCrowd(t, 1170, !!o.cheer, { rows: 2, noHats: true });
  box(-440, 1368, 1960, 36, 0, '#2e3e66', 7);
  // Giant wall calendar behind center
  drawCalendar(540, 860, 1.12, o.day || 'TUE', o.flip || 0, 'THU');
  // Red Olympic running track
  ctx.fillStyle = '#a83c38';
  ctx.fillRect(-440, 1404, 1960, 956);
  [1455, 1555, 1665, 1795].forEach(ly => line([[-440, ly], [1520, ly]], 8, 'rgba(255,250,240,0.68)'));
  line([[-440, 1404], [1520, 1404]], 8, '#141216');
  // Spotlights
  if (o.coldSpot) {
    poly([[460, -120], [620, -120], [740, 1780], [340, 1780]], `rgba(195,228,255,${0.26 * o.coldSpot})`, 0);
    drawRadialGlow(540, 1690, 220, `rgba(195,228,255,${0.28 * o.coldSpot})`, 'rgba(195,228,255,0)');
  }
  if (o.goldSpot) {
    const sw = Math.sin(t * 4.5) * 90;
    poly([[-120, -100], [60, -100], [680 + sw, 1780], [260 + sw, 1780]], `rgba(255,224,130,${0.24 * o.goldSpot})`, 0);
    poly([[1020, -100], [1200, -100], [820 - sw, 1780], [400 - sw, 1780]], `rgba(255,224,130,${0.24 * o.goldSpot})`, 0);
  }
}

function worldPorch(t, o = {}) {
  fillSky(DAYL.sky);
  drawSun(t, 885, 725, 72, DAYL.sun, DAYL.glow);
  drawClouds(t, DAYL.cloud, 30);
  drawRidge(1235, 68, 0.0046, 1.1, DAYL.far);
  drawRidge(1310, 46, 0.0065, 2.3, DAYL.hill);
  for (const h of TREES) { if (h.x > 460) drawTree(h.x, 1335 + h.v * 20, 0.62 * h.s, DAYL.tree); }
  // White picket fence
  ctx.fillStyle = '#f5f0e6';
  for (let x = 510; x <= 1480; x += 48) {
    poly([[x - 12, 1465], [x - 12, 1345], [x, 1326], [x + 12, 1345], [x + 12, 1465]], '#f5f0e6', 4.5);
  }
  box(500, 1368, 1020, 16, 4, '#ede5d5', 4.5);
  box(500, 1426, 1020, 16, 4, '#ede5d5', 4.5);
  // Grass lawn & concrete sidewalk
  ctx.fillStyle = '#9cc067';
  ctx.fillRect(-440, 1460, 1960, 900);
  ctx.fillStyle = '#d8d4ca';
  ctx.fillRect(-440, 1585, 1960, 215);
  line([[-440, 1585], [1520, 1585]], 7, '#141216');
  line([[-440, 1800], [1520, 1800]], 7, '#141216');
  ctx.strokeStyle = 'rgba(20,18,22,0.18)';
  ctx.lineWidth = 6;
  for (let i = 0; i < 8; i++) {
    const sx = -240 + i * 260;
    line([[sx, 1585], [sx - 70, 1800]], 5, 'rgba(20,18,22,0.18)');
  }
  // House facade on left
  box(-440, 740, 955, 845, 0, '#e6d8be', 8);
  ctx.strokeStyle = 'rgba(130,108,78,0.22)';
  ctx.lineWidth = 4;
  for (let y = 785; y < 1580; y += 44) line([[-440, y], [512, y]], 3, 'rgba(130,108,78,0.24)');
  // Porch roof overhang
  poly([[-440, 780], [545, 780], [575, 868], [-440, 868]], '#7d5044', 8);
  // Open mustard door on far left
  box(16, 1082, 190, 502, 4, '#2a3642', 7);
  W(() => {
    ctx.translate(16, 1082);
    ctx.scale(0.28, 1);
    box(-190, 0, 190, 502, 4, '#d49b38', 10);
  });
  // Large porch picture window with clipped callback
  const wx = 370, wy = 1090, ww = 220, wh = 230;
  box(wx - ww / 2 - 18, wy - 18, ww + 36, wh + 36, 10, '#f5efe2', 7);
  box(wx - ww / 2, wy, ww, wh, 4, '#364d5c', 6);
  ctx.save();
  ctx.beginPath();
  ctx.rect(wx - ww / 2, wy, ww, wh);
  ctx.clip();
  if (o.inWindow) o.inWindow();
  poly([[wx - ww / 2 + 12, wy + wh], [wx - ww / 2 + 78, wy], [wx - ww / 2 + 108, wy], [wx - ww / 2 + 42, wy + wh]], 'rgba(255,255,255,0.16)', 0);
  ctx.restore();
  line([[wx, wy], [wx, wy + wh]], 8, '#f5efe2');
  line([[wx - ww / 2, wy + wh / 2], [wx + ww / 2, wy + wh / 2]], 8, '#f5efe2');
  box(wx - ww / 2 - 22, wy + wh + 6, ww + 44, 22, 6, '#e0d6c2', 6);
}

function worldStreet(t) {
  fillSky([[0, '#627a8f'], [0.42, '#9ab0bd'], [0.72, '#cfd8dc'], [1, '#e1e7e8']]);
  drawClouds(t * 0.6, 'rgba(240,245,248,0.65)', 50);
  // Distant townhomes
  for (let i = -2; i < 8; i++) {
    const bx = i * 240 - 80, bh = 310 + ((i * 53 + 120) % 130);
    box(bx, 1400 - bh, 234, bh, 4, ['#8c9da6', '#9ea194', '#7e9199', '#a39991'][(i + 6) % 4], 6);
    for (let k = 0; k < 4; k++) {
      box(bx + 36 + (k % 2) * 102, 1450 - bh + Math.floor(k / 2) * 110, 56, 68, 4, '#5a6c75', 4);
    }
  }
  // Low street hedge
  for (let x = -440; x <= 1520; x += 96) oval(x, 1420, 74, 52, '#4f6e52', 5);
  // Asphalt road
  ctx.fillStyle = '#585f66';
  ctx.fillRect(-440, 1465, 1960, 265);
  line([[-440, 1595], [1520, 1595]], 10, '#d9d4c2');
  line([[-440, 1465], [1520, 1465]], 7, '#141216');
  // Gutter & sewer grate
  box(740, 1692, 130, 26, 4, '#2d3338', 5);
  for (let gx = 758; gx <= 854; gx += 18) line([[gx, 1694], [gx, 1716]], 5, '#4c545c');
  // Near curb & grass strip
  ctx.fillStyle = '#ccc8be';
  ctx.fillRect(-440, 1720, 1960, 52);
  line([[-440, 1720], [1520, 1720]], 7, '#141216');
  ctx.fillStyle = '#6f8f54';
  ctx.fillRect(-440, 1772, 1960, 580);
  line([[-440, 1772], [1520, 1772]], 7, '#141216');
  drawTufts('#526e3c', 1805, 1910);
}

// ===== SCENES: PART 1 (0.00 -> 11.49 s) =====
function s01(t) {
  const entry = easeOut3(rango(t, 0, 0.46));
  const ask = t >= B.one - 0.12;
  const trashHit = t >= B.trash1 - 0.04;
  const lid = trashHit ? easeOutBack(rango(t, B.trash1 - 0.04, B.trash1 + 0.25)) : 0;
  const z = t < 0.55
    ? lerp(1.42, 1.04, easeOut3(rango(t, 0, 0.55)))
    : t < B.trash1 - 0.12
      ? lerp(1.04, 1.08, smooth(rango(t, 0.55, B.trash1 - 0.12)))
      : lerp(1.08, 1.24, easeOut3(rango(t, B.trash1 - 0.12, B.trash1 + 0.22)));
  const py = t < B.trash1 - 0.12 ? 1280 : lerp(1280, 1380, smooth(rango(t, B.trash1 - 0.12, B.trash1 + 0.22)));
  const sh = {
    x: shakeAt(t, 0.46, 0.34, 13).x + shakeAt(t, B.trash1, 0.32, 11).x,
    y: shakeAt(t, 0.46, 0.34, 13).y + shakeAt(t, B.trash1, 0.32, 11).y
  };
  const herX = lerp(-280, 285, entry);
  const himX = lerp(1360, 795, entry);
  const hopH = trashHit ? Math.max(0, Math.sin(rango(t, B.trash1, B.trash1 + 0.28) * Math.PI)) * 18 : 0;

  W(() => {
    applyCam(ctx, z, 540, py, sh);
    worldKitchen(t);
    if (entry < 1) drawStreaks(t, 0.9 * (1 - entry), 1);

    drawByDepth([
      [1715, () => who(herX, 1715, 1.22, {
        ...HER,
        facing: 1,
        expr: ask ? 'grumpy' : 'happy',
        lookX: 1,
        lookY: t > B.chore ? 0.5 : 0,
        moving: entry < 1,
        walkPhase: t * 20,
        bodyLean: entry < 1 ? 0.14 : 0.04,
        frontArm: ask
          ? armTo('front', -108, -248, -20)
          : armTo('front', -82, -16, -24),
        holdFront: ask ? () => {
          box(-9, -46, 18, 42, 8, '#f8d4ad', 5);
          if (t < B.one + 0.4) sparkleStar(-2, -62, 18 * pop(t, B.one, 0.22), '#fff5b8', t * 3);
        } : null,
        backArm: entry < 0.7
          ? armTo('back', 84, -40, 20)
          : reachTo(herX, 1715, 1.22, 1, 'back', 470, 1515, -18)
      })],
      [1715, () => who(himX, 1715 - hopH, 1.22, {
        ...HIM,
        facing: -1,
        expr: 'happy',
        lookX: 1,
        moving: entry < 1,
        walkPhase: t * 20,
        bodyLean: entry < 1 ? -0.14 : 0,
        backArm: trashHit
          ? armTo('back', 102, -142, 24)
          : armTo('back', 68, -238, -28),
        holdBack: trashHit ? () => drawThumbBadge(t, 0, 0) : null,
        frontArm: armTo('front', -76, -12, -20)
      })],
      [1735, () => drawKitchenBin(540, 1735, 1.06, lid)]
    ]);

    drawDust(285, 1720, rango(t, 0.36, 0.92), 0.78, '215,200,175');
    drawDust(795, 1720, rango(t, 0.36, 0.92), 0.78, '215,200,175');
    if (trashHit) drawFlies(t, 540, 1450, 2, 0.85);
    // Foreground dark kitchen silhouettes for depth
    oval(1055, 1910, 96, 150, '#222b26', 0, -0.3);
    oval(1025, 1945, 78, 120, '#19211c', 0, -0.7);
    box(-80, 1850, 160, 120, 18, '#29221d', 0);
  });
}

function s02(t) {
  const tie = easeOutBack(rango(t, B.tied - 0.14, B.tied + 0.24));
  const pushU = smooth(rango(t, 4.02, 4.58));
  const conePhase = t >= 4.62 && t < 4.86;
  const stepBack = smooth(rango(t, 4.86, 5.26));
  const bagX = lerp(525, 735, pushU);
  const himX = t < 4.02
    ? 345
    : t < 4.86
      ? lerp(345, 552, pushU)
      : lerp(552, 335, stepBack);
  const bayProg = rango(t, B.parked - 0.18, B.parked + 0.18);
  const sh = {
    x: shakeAt(t, B.tied, 0.25, 6).x + shakeAt(t, B.parked + 0.24, 0.32, 11).x,
    y: shakeAt(t, B.tied, 0.25, 6).y + shakeAt(t, B.parked + 0.24, 0.32, 11).y
  };
  const bagSp = t >= B.tied && t < B.parked ? 1 : 0;

  W(() => {
    cam(t, 3.1, 5.48, 1.0, 1.07, 1260, sh);
    worldEntryway(t, { day: 'TUE', bay: bayProg, bayX: 735, bayY: 1735 });

    const himBackArm = t < 4.02
      ? reachTo(himX, 1715, 1.22, 1, 'back', bagX + 18, 1518 - tie * 10, -24)
      : t < 4.62
        ? reachTo(himX, 1715, 1.22, 1, 'back', bagX - 78, 1568, 14)
        : conePhase
          ? reachTo(himX, 1715, 1.22, 1, 'back', 602, lerp(1640, 1720, rango(t, 4.62, 4.81)), -20)
          : armTo('back', 86, -12, 24);
    const himFrontArm = t < 4.02
      ? reachTo(himX, 1715, 1.22, 1, 'front', bagX - 24, 1524 - tie * 10, 20)
      : t < 4.62
        ? reachTo(himX, 1715, 1.22, 1, 'front', bagX - 88, 1598, 22)
        : armTo('front', -86, -12, -24);

    drawByDepth([
      [1715, () => who(himX, 1715, 1.22, {
        ...HIM,
        facing: 1,
        expr: 'happy',
        lookX: t > 4.95 ? 0 : 1,
        moving: (pushU > 0 && pushU < 1) || (stepBack > 0 && stepBack < 1),
        walkPhase: t * 14,
        bodyLean: t < 4.02 ? 0.14 : (pushU > 0 && pushU < 1 ? 0.18 : 0),
        backArm: himBackArm,
        holdBack: conePhase ? () => drawTrafficCone(0, 32, 0.72) : null,
        frontArm: himFrontArm
      })],
      [1735, () => drawTrashBag(bagX, 1735, 1.0, t, {
        tieProg: tie,
        sparkle: bagSp ? Math.max(0, 1 - (t - B.tied) * 1.1) : 0,
        brakeLights: t >= B.parked - 0.05 && t < B.door + 0.18
      })],
      t >= 4.81 ? [1750, () => drawTrafficCone(602, 1750, 0.88)] : null
    ]);

    if (t >= B.parked && t < B.door) {
      at(bagX - 20, 1450, pop(t, B.parked, 0.2), () => {
        ctx.font = "800 38px 'Figtree', sans-serif";
        ctx.textAlign = 'center';
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#141216';
        ctx.strokeText('BEEP BEEP', 0, 0);
        ctx.fillStyle = '#ffd147';
        ctx.fillText('BEEP BEEP', 0, 0);
      }, -0.08);
    }
    drawDust(770, 1742, rango(t, 4.46, 5.02), 0.72, '220,206,185');
    // Foreground dark umbrella stand silhouette on left edge
    box(-40, 1775, 92, 180, 14, '#1b1a22', 0);
  });

  badge(t, B.parked, 'VALET', '#ffc94a', 76, -0.03);
}

function s03(t) {
  const z = lerp(1.08, 1.02, easeOut3(rango(t, 5.48, 5.72)));
  const flyU = smooth(rango(t, 5.52, 5.92));
  const fx = lerp(930, 845, flyU) + Math.sin(t * 20) * (1 - flyU) * 28;
  const fy = lerp(1310, 1510, flyU) + Math.cos(t * 17) * (1 - flyU) * 24;

  W(() => {
    applyCam(ctx, z, 540, 1220, null);
    worldEntryway(t, { closeUp: true, bay: 1, bayX: 845, bayY: 1715 });
    drawTrashBag(845, 1715, 0.94, t, { tieProg: 1, sparkle: 0.75 });
    drawTrafficCone(712, 1732, 0.84);

    // One tiny cartoon fly lands right on the pristine white bow
    const wing = flyU < 1 ? Math.abs(Math.sin(t * 50)) * 9 : Math.sin(t * 4) * 1.5;
    oval(fx - 7, fy - 9 - wing * 0.35, 9, 5 + wing * 0.3, 'rgba(255,255,255,0.8)', 3, -0.5);
    oval(fx + 7, fy - 9 - wing * 0.35, 9, 5 + wing * 0.3, 'rgba(255,255,255,0.8)', 3, 0.5);
    disc(fx, fy, 9, '#1b1d24', 4);

    // Grounded deadpan close-up standing on the floorboards
    who(375, 1915, 1.82, {
      ...dead(HER),
      facing: 1,
      blink: 0,
      frontArm: armTo('front', -86, 12),
      backArm: armTo('back', 84, -76, 18),
      holdBack: () => at(14, -4, 1.05, () => {
        box(-26, -24, 52, 54, 10, '#f5efe2', 6);
        ctx.strokeStyle = '#141216'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(26, 2, 14, -1.4, 1.4); ctx.stroke();
      })
    });
  });
}

function drawHurdler(x, y, s, t, u) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.rotate(lerp(0.32, 0.5, Math.sin(u * Math.PI)));
  // Back arm reaches forward for track hurdle balance
  drawCuteStickArm(46, -86, 98, -110, 148, -124, '#f8d4ad');
  // Hurdle split legs: trail leg bent behind, lead leg straight ahead
  ctx.strokeStyle = '#141216';
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-26, 22);
  ctx.quadraticCurveTo(-84, 34, -114, 10);
  ctx.moveTo(22, 22);
  ctx.quadraticCurveTo(88, 12, 138, 18);
  ctx.stroke();
  ctx.fillStyle = '#141216';
  ctx.beginPath();
  ctx.ellipse(-122, 14, 16, 12, -0.45, 0, Math.PI * 2);
  ctx.ellipse(144, 18, 14, 18, 0.28, 0, Math.PI * 2);
  ctx.fill();
  drawCuteTorso(HIM.bodyCol, '#ffffff', HIM.outfit, null, 1);
  // Front arm bent backward
  drawCuteStickArm(-46, -84, -92, -52, -126, -78, '#f8d4ad');
  ctx.save();
  ctx.translate(18, -206);
  ctx.rotate(-0.3);
  drawCuteHead({ ...HIM, expr: 'grumpy', lookX: 1, sweat: 1, walkPhase: t * 2 });
  ctx.restore();
  ctx.restore();
}

function s04(t) {
  const showHurdle = t >= B.now - 0.06;
  const flipU = rango(t, 7.04, 7.36);
  const jumpU = rango(t, 7.36, 8.20);
  const arc = 4 * jumpU * (1 - jumpU);
  const hx = jumpU <= 0.5
    ? lerp(-240, 540, jumpU * 2)
    : lerp(540, 885, (jumpU - 0.5) * 2);
  const hy = 1525 - arc * 205;
  const goldSpot = easeOut3(rango(t, B.now - 0.08, B.now + 0.14));
  const sh = shakeAt(t, B.hurdles, 0.34, 12);

  W(() => {
    cam(t, 6.26, 8.46, 1.0, 1.06, 1230, sh);
    worldStadium(t, {
      cheer: showHurdle,
      day: 'TUE',
      flip: flipU,
      coldSpot: showHurdle ? 1 - goldSpot * 0.7 : 1,
      goldSpot
    });

    // Red-white track hurdle bar tucked directly behind the parked trash bag
    if (showHurdle) {
      box(418, 1618, 16, 86, 4, '#d9dfe6', 5);
      box(646, 1618, 16, 86, 4, '#d9dfe6', 5);
      box(402, 1600, 276, 26, 4, '#d7283a', 5);
      for (let sx = 434; sx < 650; sx += 52) box(sx, 1600, 22, 26, 0, '#ffffff', 0);
    }

    drawByDepth([
      [1710, () => drawTrashBag(540, 1710, 1.0, t, { tieProg: 1, bloat: 0.25, flies: 2, stink: 1, glow: 0.4 })],
      [1720, () => drawTrafficCone(405, 1720, 0.88)]
    ]);

    if (jumpU > 0 && jumpU < 1) {
      drawStreaks(t, 0.85, 1);
      oval(hx, 1716, lerp(74, 42, arc), 14, `rgba(10,8,16,${lerp(0.28, 0.12, arc)})`, 0);
      drawHurdler(hx, hy, 1.2, t, jumpU);
    } else if (jumpU >= 1) {
      who(885, 1715, 1.2, {
        ...HIM,
        facing: 1,
        expr: 'happy',
        lookX: 0,
        backArm: armTo('back', 102, -168, 22),
        frontArm: armTo('front', -102, -168, -22)
      });
    }

    drawDust(885, 1720, rango(t, 8.15, 8.52), 0.9, '210,160,150');
    // Subtle dark cheering heads at very bottom frame
    ctx.save();
    ctx.translate(0, 128);
    drawBacks(t, showHurdle, '#0e1429');
    ctx.restore();
  });

  if (showHurdle) badge(t, B.hurdles + 0.12, '10 / 10', '#ffc94a', 82, -0.02);
}

function s05(t) {
  const walkU = smooth(rango(t, 8.5, 9.98));
  const empty = t >= B.empty - 0.06;
  const himX = lerp(128, 660, walkU);
  const z = t < B.empty - 0.06
    ? lerp(1.0, 1.04, smooth(rango(t, 8.46, B.empty - 0.06)))
    : lerp(1.04, 1.11, easeOut3(rango(t, B.empty - 0.06, B.empty + 0.35)));
  const px = t < B.empty - 0.06
    ? 540
    : lerp(540, 620, easeOut3(rango(t, B.empty - 0.06, B.empty + 0.35)));
  const sh = shakeAt(t, B.empty, 0.25, 6);

  W(() => {
    applyCam(ctx, z, px, 1300, sh);
    worldPorch(t, {
      inWindow: () => {
        seat(370, 1340, 0.72, {
          ...dead(HER),
          facing: 1,
          lookX: 1,
          blink: 0,
          frontArm: armTo('front', -76, 12),
          backArm: armTo('back', 76, 12)
        });
      }
    });

    drawByDepth([
      [1618, () => drawTrashBag(222, 1618, 0.88, t, { tieProg: 1, bloat: 0.45, note: 'PLS', flies: 3, stink: 2, glow: 0.55 })],
      [1628, () => drawTrafficCone(136, 1628, 0.78)],
      [1715, () => who(himX, 1715, 1.24, {
        ...HIM,
        facing: 1,
        expr: 'happy',
        lookX: empty ? 0 : 1,
        lookY: empty ? 0 : -0.35,
        moving: walkU > 0 && walkU < 1,
        walkPhase: t * 13,
        bodyLean: walkU > 0 && walkU < 1 ? 0.08 : 0,
        backArm: empty ? armTo('back', 118, -148, 22) : armTo('back', 74 + Math.sin(t * 13) * 26, -10),
        frontArm: empty ? armTo('front', -118, -148, -22) : armTo('front', -74 - Math.sin(t * 13) * 26, -10),
        holdBack: empty ? () => sparkleStar(0, -34, 20 + Math.sin(t * 16) * 4, '#fff8b8', t * 3) : null,
        holdFront: empty ? () => sparkleStar(0, -34, 20 + Math.cos(t * 16) * 4, '#fff8b8', -t * 3) : null
      })],
      [1720, () => drawCurbBin(925, 1720, 1.0, 1)]
    ]);

    // Whistling musical notes while strutting past the bag
    if (!empty && walkU > 0.05) {
      [0, 1].forEach(i => {
        const u = posMod((t - 8.5) * 1.1 + i * 0.5, 1);
        ctx.save();
        ctx.globalAlpha = Math.min(1, u * 4) * (1 - u);
        drawMusicNote(himX + 90 + u * 70, 1210 - u * 110, 0.85, i ? '♪' : '♫', '#fff8c8');
        ctx.restore();
      });
    }
    // Lonely tumbling green leaf drifting past empty curb bin
    if (empty) {
      const lu = posMod((t - B.empty) * 0.72, 1);
      at(890 + Math.sin(lu * 6) * 55, 1340 + lu * 250, 0.85, () => {
        oval(0, 0, 22, 10, '#6db852', 4, lu * 8);
        line([[-18, 0], [18, 0]], 3, '#3c6e2c');
      });
    }
    drawNearGrass(t, DAYL.blade);
  });

  badge(t, B.empty, '0 BAGS', '#ffffff', 78, -0.02);
}

const PART1_CUTS = [
  [0, s01, 0],
  [3.10, s02, 0.08],
  [5.48, s03, 0.08],
  [6.26, s04, 0.10],
  [8.46, s05, 0.10]
];

const SCENES = PART1_CUTS.map(([start, fn, fade], i) => ({
  start,
  end: PART1_CUTS[i + 1] ? PART1_CUTS[i + 1][0] + 0.32 : 11.49,
  fade,
  fn
}));

const FLASHES = [
  [B.trash1, 0.22, 0.28],
  [B.hurdles, 0.24, 0.32],
  [B.empty, 0.20, 0.22]
];

// ===== PART 2 =====
/* REVIEW: t=12.89s/14.70s subtitle touches phone top bezel -> shrink phone to 1.18 and shift down to y=1265; t=18.72s/19.88s hands cover HIS/YOURS cup labels and sparkles hit cheeks -> translate cups up -48px below sleeve, widen arms to +-146, place sparkles outside cups; t=21.32s/22.84s HIS spilling cup & brown ribbon cut behind head and hand covers YOURS -> drop HIS cup low/left into puddle after drawDivingHim rotated clockwise with lid pouring right, shift YOURS cup up -50px above hand; t=23.65s/24.11s HER hands cover YOURS label -> shift cup up -46px above hands */
function drawRaccoon(x, y, s, t, lookX = 0.7) {
  at(x, y, s, () => {
    // Ears
    [-34, 34].forEach(ex => {
      disc(ex, -40, 15, '#5b606b', 5);
      disc(ex, -40, 7, '#2a2c33', 0);
    });
    // Rounded shoulders peeking inside bin rim
    oval(0, 26, 48, 34, '#6b707c', 6);
    // Head
    oval(0, -8, 52, 40, '#787e8a', 6);
    // White muzzle
    oval(0, 6, 22, 16, '#e6e4dc', 0);
    // Bandit eye mask
    oval(-19, -8, 17, 11, '#262830', 0, -0.16);
    oval(19, -8, 17, 11, '#262830', 0, 0.16);
    // Eyes tracking the truck
    [-18, 18].forEach(ex => {
      disc(ex, -8, 6.5, '#ffffff', 0);
      disc(ex + lookX * 2.5, -8, 3.6, '#141216', 0);
    });
    // Flat grumpy eyebrows
    line([[-32, -21], [-8, -16]], 4.5, '#141216');
    line([[32, -21], [8, -16]], 4.5, '#141216');
    // Nose & tiny flat mouth
    oval(0, 2, 7.5, 5.5, '#141216', 0);
    line([[-8, 12], [8, 12]], 3.5, '#141216');
    // Tiny whiskers
    [-1, 1].forEach(d => {
      line([[d * 20, 4], [d * 40, 0]], 2.5, '#262830');
      line([[d * 20, 10], [d * 38, 12]], 2.5, '#262830');
    });
  });
}

function drawRaccoonPawsAndFork(x, rimY, s, t) {
  at(x, rimY, s, () => {
    // Left paw resting on bin rim
    oval(-36, 4, 14, 10, '#2a2c33', 4.5);
    // Right paw holding tiny upright silver fork
    at(42, -6 + Math.sin(t * 3.5) * 1.5, 1, () => {
      line([[0, 12], [0, -56]], 6, '#141216');
      line([[0, 12], [0, -56]], 3, '#d5dde3');
      box(-9, -62, 18, 10, 3, '#d5dde3', 3);
      [-6, 0, 6].forEach(tx => line([[tx, -62], [tx, -78]], 3, '#d5dde3'));
      oval(0, 8, 13, 10, '#2a2c33', 4.5);
    }, 0.14);
  });
}

function drawCurbSign(x, g, s, lines) {
  at(x, g, s, () => {
    oval(0, 4, 34, 9, 'rgba(10,8,16,0.28)', 0);
    box(-10, -214, 20, 218, 4, '#6e4c30', 6);
    const w = Math.max(...lines.map(l => l.length)) * 27 + 64;
    const h = 34 + lines.length * 46;
    box(-w / 2, -214 - h, w, h + 6, 12, '#f5efe2', 7);
    box(-w / 2 + 8, -214 - h + 8, w - 16, h - 10, 8, 'rgba(20,18,22,0)', 3.5);
    lines.forEach((l, i) => word(l, 0, -214 - h + 42 + i * 46, 38, i === 0 ? '#2f5e42' : '#d7283a'));
  });
}

function drawSpillRibbon(u, startX, startY, endX, endY) {
  if (u <= 0.01) return;
  const p = easeOut3(clamp(u, 0, 1));
  ctx.save();
  ctx.strokeStyle = '#6f3e20';
  ctx.lineWidth = lerp(24, 14, p);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  const cx = lerp(startX, endX, 0.45);
  const cy = lerp(startY, endY, 0.35) - 24 * Math.sin(p * Math.PI);
  ctx.quadraticCurveTo(cx, cy, lerp(startX, endX, p), lerp(startY, endY, p));
  ctx.stroke();

  ctx.strokeStyle = '#d9b589';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(startX, startY - 2);
  ctx.quadraticCurveTo(cx, cy - 6, lerp(startX, endX, p * 0.85), lerp(startY, endY, p * 0.85));
  ctx.stroke();

  // Airborne droplets and tumbling ice cubes
  for (let i = 0; i < 5; i++) {
    const f = i / 4;
    const dx = lerp(startX, endX, p * f) + Math.sin(i * 2.4 + u * 5) * 26;
    const dy = lerp(startY, endY, p * f) - Math.sin(f * Math.PI) * 32 + u * 12;
    if (i % 2 === 0) {
      disc(dx, dy, 8 + (i % 3) * 3, '#8c5330', 3.5);
    } else {
      at(dx, dy, 1, () => box(-9, -9, 18, 18, 3, 'rgba(225,248,255,0.88)', 3.5), u * 6 + i);
    }
  }
  ctx.restore();
}

function drawDivingHim(hx, hy, s, ang, cupX, cupY, hasHis, splat, t) {
  // Compute shoulder world coords in un-rotated frame from mirrored diving rig
  const ca = Math.cos(ang), sa = Math.sin(ang);
  const toWorld = (lx, ly) => ({
    x: hx - (lx * ca - ly * sa) * s,
    y: hy + (lx * sa + ly * ca) * s
  });

  // Back shoulder (upper arm holding YOURS straight up into the spotlight)
  const upSh = toWorld(-26, -86);
  const upWristY = cupY + 50;
  const upEx = lerp(upSh.x, cupX, 0.52) + 18;
  const upEy = lerp(upSh.y, upWristY, 0.5) + 16;

  // Lower arm reaching down-left toward spilling HIS cup
  const loSh = toWorld(44, -76);
  const loHand = hasHis
    ? { x: loSh.x - 95, y: loSh.y + 42 }
    : { x: loSh.x - 74, y: loSh.y + 72 };

  // Paint diving body
  ctx.save();
  ctx.translate(hx, hy);
  ctx.scale(-s, s);
  ctx.rotate(ang);

  // Trailing airborne/bent legs
  ctx.strokeStyle = '#141216';
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-22, 22);
  ctx.quadraticCurveTo(-56, 76, -98, 96);
  ctx.moveTo(22, 22);
  ctx.quadraticCurveTo(-24, 92, -68, 126);
  ctx.stroke();
  ctx.fillStyle = '#141216';
  ctx.beginPath();
  ctx.ellipse(-104, 98, 17, 13, -0.45, 0, Math.PI * 2);
  ctx.ellipse(-74, 128, 17, 13, -0.35, 0, Math.PI * 2);
  ctx.fill();

  drawCuteTorso(HIM.bodyCol, '#ffffff', HIM.outfit, null, -1);
  if (splat > 0.05) {
    ctx.save();
    ctx.globalAlpha = clamp(splat, 0, 1);
    coffeeSplatterOnBody();
    ctx.restore();
  }

  // Head turned desperately upward watching HER saved cup
  ctx.save();
  ctx.translate(8, -210);
  ctx.rotate(-ang * 0.72);
  drawCuteHead({ ...HIM, expr: 'shock', lookX: -1, lookY: -1, sweat: 1, walkPhase: t * 2 });
  ctx.restore();
  ctx.restore();

  // Lower diving arm in world coords
  drawCuteStickArm(loSh.x, loSh.y, lerp(loSh.x, loHand.x, 0.5), loSh.y + 42, loHand.x, loHand.y, '#f8d4ad', hasHis ? () => {
    at(0, 0, 1, () => W(() => { ctx.translate(0, -44); drawCoffeeCup(0.84, 'HIS', { spill: 0.35 }); }), 0.45);
  } : null);

  // Heroic upper vertical arm locked straight onto YOURS cup in golden spotlight
  drawCuteStickArm(upSh.x, upSh.y, upEx, upEy, cupX, upWristY, '#f8d4ad', () => W(() => {
    ctx.translate(0, -50);
    drawCoffeeCup(0.95, 'YOURS');
  }));
}

function drawSeatedHim(x, groundY, s, t) {
  const hipY = groundY - 58 * s;
  ctx.save();
  ctx.translate(x, hipY);
  ctx.scale(-s, s);

  // Seated shadow resting flat on puddle
  oval(0, 56, 122, 20, 'rgba(10,8,16,0.28)', 0);

  // Trailing arm leaning back on the floor for balance
  drawCuteStickArm(-46, -78, -94, -14, -108, 42, '#f8d4ad');

  // Bent resting stick legs seated forward
  ctx.strokeStyle = '#141216';
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(16, 20);
  ctx.quadraticCurveTo(68, -2, 102, 48);
  ctx.moveTo(-18, 22);
  ctx.quadraticCurveTo(38, 12, 74, 52);
  ctx.stroke();
  ctx.fillStyle = '#141216';
  ctx.beginPath();
  ctx.ellipse(106, 54, 18, 12, 0.25, 0, Math.PI * 2);
  ctx.ellipse(78, 56, 18, 12, 0.2, 0, Math.PI * 2);
  ctx.fill();

  drawCuteTorso(HIM.bodyCol, '#ffffff', HIM.outfit, null, -1);
  coffeeSplatterOnBody();

  // Leading arm offering a proud sheepish thumbs-up toward HER
  drawCuteStickArm(46, -84, 92, -98, 118, -140, '#f8d4ad', () => {
    W(() => { ctx.scale(-1, 1); drawThumbBadge(t, 0, 0, '#fff5b8'); });
  });

  // Sheepish happy head + tiny damp coffee drop on hair
  ctx.save();
  ctx.translate(0, -214);
  drawCuteHead({ ...HIM, expr: 'happy', lookX: -1, walkPhase: t });
  oval(-62, -46, 8, 14, '#7d4726', 3.5, 0.25);
  ctx.restore();
  ctx.restore();
}

// ===== SCENES: PART 2 (11.19 -> 24.53 s) =====
function s06(t) {
  const enter = easeOut3(rango(t, 11.19, 11.62));
  const sway = Math.sin(t * 2.6) * 0.024;
  const sh = {
    x: shakeAt(t, 11.60, 0.26, 8).x + shakeAt(t, B.tomorrow, 0.28, 9).x + shakeAt(t, B.sure, 0.22, 6).x,
    y: shakeAt(t, 11.60, 0.26, 8).y + shakeAt(t, B.tomorrow, 0.28, 9).y + shakeAt(t, B.sure, 0.22, 6).y
  };

  W(() => {
    cam(t, 11.19, 15.10, 1.0, 1.04, 1180, sh);
    drawBurst(t, '#2d6887', '#387da1', 540, 1180);

    // Subtle floating graphic icons behind the phone
    [[125, 810, 0], [955, 960, 1], [130, 1510, 1], [950, 1580, 0]].forEach(([ix, iy, isClk], i) => {
      ctx.save();
      ctx.globalAlpha = 0.22;
      ctx.translate(ix, iy + Math.sin(t * 2.2 + i * 1.4) * 18);
      ctx.rotate(Math.sin(t * 1.6 + i) * 0.14);
      if (isClk) {
        disc(0, 0, 44, '#8fe0ff', 5);
        line([[0, 0], [0, -24]], 6, '#141216');
        line([[0, 0], [20, 10]], 6, '#141216');
      } else {
        drawTrashBag(0, 56, 0.42, t, { tieProg: 1, noShadow: true });
      }
      ctx.restore();
    });

    phone(540, 1265 + (1 - enter) * 760, 1.18, sway - 0.02, () => {
      chatTop('Him ♥', '#3f8fb5');
      disc(82, 118, 9, '#57d17a', 3);
      word('8:14 AM', 194, 184, 28, '#8a8078');

      let y = 212;
      y += chatMsg(y, ['you forgot', 'the trash.'], true, pop(t, B.forgot - 0.14, 0.24)) + 8;

      if (t >= B.trash2 + 0.12) {
        ctx.save();
        ctx.globalAlpha = easeOut3(rango(t, B.trash2 + 0.12, B.trash2 + 0.36));
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#5a7f9e';
        ctx.font = "700 24px 'Figtree', sans-serif";
        ctx.fillText('Read 8:14 AM', 364, y + 14);
        ctx.restore();
      }
      y += 40;

      if (t >= B.texts - 0.06 && t < B.tomorrow - 0.06) {
        box(22, y + 6, 134, 72, 32, '#ffffff', 5);
        [0, 1, 2].forEach(i => disc(58 + i * 31, y + 42 - Math.max(0, Math.sin(t * 10 - i)) * 9, 8, '#8a8078', 0));
      } else if (t >= B.tomorrow - 0.06) {
        y += chatMsg(y + 4, ['tomorrow', 'for sure!'], false, pop(t, B.tomorrow - 0.06, 0.24)) + 16;
      }

      if (t >= B.sure - 0.04) {
        y += chatMsg(y, ['100%'], false, pop(t, B.sure - 0.04, 0.22)) + 10;
      }
    });
  });
}

function s07(t) {
  const driveU = smooth(rango(t, 14.96, 16.68));
  const truckX = lerp(340, 1520, driveU);
  const sh = shakeAt(t, B.yesterday, 0.32, 10);
  const lookX = clamp((truckX - 250) / 520, 0, 1);
  const bounce = hop(t, 15, 5) * 1.08;

  W(() => {
    cam(t, 14.98, 17.05, 1.0, 1.06, 1320, sh);
    worldStreet(t);

    // Exhaust puffs trailing behind departing garbage truck
    for (let i = 0; i < 4; i++) {
      const pu = posMod((t - 14.98) * 1.7 + i * 0.25, 1);
      ctx.fillStyle = `rgba(215,222,228,${0.6 * (1 - pu)})`;
      ctx.beginPath();
      ctx.arc(truckX - 310 * 1.08 - pu * 190, 1615 - pu * 90, 22 + pu * 44, 0, Math.PI * 2);
      ctx.fill();
    }

    // Municipal garbage truck rumbling away
    drawTruck(truckX, 1665, 1.08, t, {
      col: '#3f7852',
      bed: '#356646',
      text: 'TRASH',
      speed: 1,
      driver: { ...HIM, hat: 'cap', mustache: true, expr: 'grumpy', lookX: 1, hairCol: '#4a301e' },
      load: () => {
        drawTrashBag(-80, -82, 0.52, t, { tieProg: 1, noShadow: true });
        drawTrashBag(10, -86, 0.58, t, { tieProg: 1, noShadow: true });
        drawTrashBag(92, -80, 0.48, t, { tieProg: 1, noShadow: true });
      }
    });

    // Flashing amber beacon riding smoothly on truck cab roof
    const bOn = 0.5 + 0.5 * Math.sin(t * 22);
    const bx = truckX + 148 * 1.08, by = 1665 - 320 * 1.08 - bounce;
    drawRadialGlow(bx, by, 56, `rgba(255,190,50,${0.72 * bOn})`, 'rgba(255,190,50,0)');
    box(bx - 14, by - 12, 28, 22, 6, bOn > 0.5 ? '#ffd147' : '#d98a24', 4.5);

    // Lone fluttering "WED" page tumbling along wet asphalt
    const wu = rango(t, 15.10, 16.95);
    if (wu > 0) {
      at(lerp(420, 890, wu), 1658 + Math.sin(wu * 18) * 18 - Math.sin(wu * Math.PI) * 58, 0.72, () => {
        box(-42, -52, 84, 104, 6, '#f5efe2', 5);
        box(-42, -52, 84, 24, [6, 6, 0, 0], '#d7283a', 4);
        word('WED', 0, 14, 28, '#141216');
      }, wu * 7 - 0.6);
    }

    drawByDepth([
      [1745, () => {
        drawCurbBin(250, 1745, 1.18, 1, () => drawRaccoon(0, -242, 1.0, t, lookX));
        drawRaccoonPawsAndFork(250, 1745 - 246 * 1.18, 1.18, t);
      }],
      [1812, () => drawCurbSign(695, 1812, 0.86, ['TRASH', 'DAY: WED'])]
    ]);

    // Foreground dark bush silhouette on far right edge
    oval(1080, 1930, 120, 108, '#263322', 0);
    oval(995, 1975, 92, 86, '#1f2b1c', 0);
  });

  stamp(t, B.yesterday, 'TOO LATE', '#ff6a5a', -0.05);
}

function s08(t) {
  const z = lerp(1.07, 1.02, easeOut3(rango(t, 16.95, 17.20)));
  const flyU = smooth(rango(t, 17.0, 17.34));
  const fx = lerp(940, 842, flyU) + Math.sin(t * 22) * (1 - flyU) * 24;
  const fy = lerp(1280, 1502, flyU) + Math.cos(t * 18) * (1 - flyU) * 20;

  W(() => {
    applyCam(ctx, z, 540, 1220, null);
    worldEntryway(t, { closeUp: true, bay: 1, bayX: 845, bayY: 1715, stinkTint: 0.28 });

    drawTrashBag(845, 1715, 1.06, t, {
      tieProg: 1,
      bloat: 0.95,
      bowDroop: 1,
      note: 'PLS',
      mushrooms: true,
      flies: 4,
      stink: 3,
      glow: 1
    });
    drawTrafficCone(708, 1732, 0.88, -0.78);

    // Big callback fly landing right on the drooping bow
    const wing = flyU < 1 ? Math.abs(Math.sin(t * 50)) * 9 : Math.sin(t * 4) * 1.5;
    oval(fx - 7, fy - 9 - wing * 0.35, 9, 5 + wing * 0.3, 'rgba(255,255,255,0.8)', 3, -0.5);
    oval(fx + 7, fy - 9 - wing * 0.35, 9, 5 + wing * 0.3, 'rgba(255,255,255,0.8)', 3, 0.5);
    disc(fx, fy, 9, '#1b1d24', 4);

    // Grounded deadpan close-up mirroring s03
    who(375, 1915, 1.82, {
      ...dead(HER),
      facing: 1,
      blink: 0,
      frontArm: armTo('front', -86, 12),
      backArm: armTo('back', 86, -78, 18),
      holdBack: () => at(12, -16, 1, () => {
        drawRadialGlow(0, 0, 56, 'rgba(140,210,255,0.42)', 'rgba(140,210,255,0)');
        box(-22, -40, 44, 76, 9, '#23202a', 5);
        box(-16, -34, 32, 62, 5, '#bfe9ff', 0);
        box(-11, -18, 22, 12, 4, '#3f8fb5', 0);
      })
    });
  });
}

function s09(t) {
  const doorOpen = easeOut3(rango(t, 17.78, 18.22));
  const walkU = smooth(rango(t, 17.86, 19.22));
  const himX = lerp(940, 775, walkU);
  const excited = t >= B.coffees - 0.14;
  const herHop = excited ? Math.max(0, Math.sin(rango(t, B.coffees - 0.14, B.coffees + 0.24) * Math.PI)) * 22 : 0;
  const sp = excited ? pop(t, B.coffees - 0.08, 0.28) : 0;
  const sh = shakeAt(t, 18.02, 0.22, 7);

  W(() => {
    cam(t, 17.74, 20.14, 1.0, 1.06, 1280, sh);
    worldEntryway(t, { day: 'THU', doorOpen, bay: 1, bayX: 535, bayY: 1735, stinkTint: 0.14 });

    // Golden sun dust motes drifting across the warm doorway shaft
    if (doorOpen > 0.2) {
      ctx.save();
      for (const m of DUST_MOTES) {
        const mx = lerp(240, 880, posMod(m.x + t * m.sp * 0.05, 1));
        const my = lerp(840, 1680, posMod(m.y + Math.sin(t + m.ph) * 0.04, 1));
        ctx.fillStyle = `rgba(255,248,196,${0.48 * doorOpen})`;
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawByDepth([
      [1715, () => who(215, 1715 - herHop, 1.22, {
        ...HER,
        facing: 1,
        expr: excited ? 'happy' : 'grumpy',
        lookX: 1,
        frontArm: excited ? armTo('front', -48, -108, -28) : armTo('front', -86, -12, -24),
        backArm: excited ? armTo('back', 58, -110, 28) : reachTo(215, 1715, 1.22, 1, 'back', 420, 1550, -18)
      })],
      [1715, () => who(himX, 1715, 1.22, {
        ...HIM,
        facing: -1,
        expr: 'happy',
        lookX: 1,
        moving: walkU > 0 && walkU < 1,
        walkPhase: t * 14,
        backArm: armTo('back', 146, -92, 24),
        holdBack: () => W(() => {
          ctx.scale(-1, 1);
          ctx.translate(0, -48);
          drawCoffeeCup(0.92, 'YOURS');
          if (sp > 0.05) sparkleStar(-46, -68, 24 * sp, '#fff8b8', t * 3);
        }),
        frontArm: armTo('front', -146, -92, -24),
        holdFront: () => W(() => {
          ctx.scale(-1, 1);
          ctx.translate(0, -48);
          drawCoffeeCup(0.92, 'HIS');
          if (sp > 0.05) sparkleStar(46, -68, 24 * sp, '#fff8b8', -t * 3);
        })
      })],
      [1735, () => drawTrashBag(535, 1735, 0.92, t, {
        tieProg: 1,
        bloat: 0.9,
        bowDroop: 0.95,
        note: 'PLS',
        mushrooms: true,
        flies: 4,
        stink: 3,
        glow: 0.72
      })],
      [1748, () => drawTrafficCone(420, 1748, 0.80, -0.7)]
    ]);

    if (excited) hearts(t, 215, 1185, 3, 0.72);
    // Foreground dark umbrella stand silhouette on left edge
    box(-40, 1775, 92, 180, 14, '#1b1a22', 0);
  });
}

function s10(t) {
  const tripU = rango(t, 20.12, 22.24);
  const diveP = easeOut3(tripU);
  const landed = t >= 22.22;
  const spillU = rango(t, 21.02, 22.30);
  const savedU = rango(t, B.saves - 0.14, B.yours + 0.12);
  const spotAlpha = easeOut3(rango(t, B.saves - 0.25, B.yours));
  const puddleU = easeOut3(rango(t, 21.52, 22.55));
  const bagSquish = lerp(0.1, 0.86, easeOut3(rango(t, 20.14, 20.52)));
  const coneU = rango(t, 20.16, 21.45);
  const coneX = lerp(695, 975, coneU);
  const coneY = 1715 - 4 * coneU * (1 - coneU) * 640;

  const hx = lerp(685, 565, diveP);
  const hy = lerp(1555, 1644, smooth(tripU));
  const ang = lerp(0.32, 1.36, smooth(tripU));

  // Upright YOURS cup destination directly inside golden spotlight shaft
  const cupX = lerp(610, 515, smooth(rango(t, 20.12, 22.24)));
  const cupY = lerp(1410, 1345, smooth(rango(t, 20.12, 22.24)));

  const sh = {
    x: shakeAt(t, B.trips, 0.36, 15).x + shakeAt(t, 22.22, 0.3, 12).x,
    y: shakeAt(t, B.trips, 0.36, 15).y + shakeAt(t, 22.22, 0.3, 12).y
  };

  W(() => {
    cam(t, 20.06, 23.15, 1.0, 1.1, 1360, sh, 515);
    drawBurst(t * (spillU > 0 && !landed ? 0.28 : 0.7), '#163344', '#234d63', 515, 1200);

    // Subtle grounded floor plane
    ctx.fillStyle = '#0f222e';
    ctx.fillRect(-440, 1705, 1960, 680);
    line([[-440, 1705], [1520, 1705]], 7, '#141216');

    drawStreaks(t * (spillU > 0 && !landed ? 0.25 : 1), landed ? 0.14 : 0.62, -1);

    // Dramatic vertical golden spotlight shaft on the saved cup
    if (spotAlpha > 0.02) {
      poly([[cupX - 115, -160], [cupX + 115, -160], [cupX + 175, 1745], [cupX - 175, 1745]], `rgba(255,224,130,${0.25 * spotAlpha})`, 0);
      drawRadialGlow(cupX, cupY - 12, 165, `rgba(255,232,145,${0.48 * spotAlpha})`, 'rgba(255,232,145,0)');
    }

    // Spreading coffee puddle on the floor
    if (puddleU > 0.01) {
      oval(425, 1732, 235 * puddleU, 34 * puddleU, '#5e351c', 5);
      oval(385, 1728, 120 * puddleU, 14 * puddleU, 'rgba(230,204,168,0.28)', 0);
    }

    // Squished trash bag + flying orange cone + stink burst
    drawTrashBag(835, 1722, 0.96, t, { tieProg: 1, bloat: 0.65, squish: bagSquish, bowDroop: 1, flies: 3, stink: 2, glow: 0.5 });
    drawTrafficCone(coneX, coneY, 0.85, coneU * 9.5);
    drawDust(775, 1705, rango(t, 20.18, 21.0), 0.92, '140,195,110');

    // Heroic diving HIM holding upright YOURS cup
    drawDivingHim(hx, hy, 1.2, ang, cupX, cupY, spillU <= 0, rango(t, 22.16, 22.42), t);

    // Tumbling fallen HIS cup + coffee splash ribbon low and clear left of head
    if (spillU > 0) {
      const tcU = easeOut3(rango(t, 21.02, 22.10));
      const cX = lerp(395, 136, tcU);
      const cY = lerp(1668, 1736, tcU) - Math.sin(tcU * Math.PI) * 32;
      const cRot = lerp(0.55, 1.45, tcU);
      const lidX = cX + Math.sin(cRot) * 38;
      const lidY = cY - Math.cos(cRot) * 38;
      drawSpillRibbon(spillU, lidX, lidY, 355, 1732);
      at(cX, cY, 0.84, () => drawCoffeeCup(1, 'HIS', { spill: lerp(0.35, 0.98, tcU) }), cRot);
    }

    // Belly-flop coffee splash burst when hitting puddle
    if (t >= 22.18) {
      drawSplash(405, 1720, rango(t, 22.18, 22.92), 0.85, '#8c5330');
    }

    // Golden sparkle ring popping around the saved cup on "yours."
    if (savedU > 0.05) {
      const rp = pop(t, B.yours - 0.08, 0.3);
      for (let i = 0; i < 6; i++) {
        const a = i * (Math.PI / 3) + t * 1.6;
        sparkleStar(cupX + Math.cos(a) * 86 * rp, cupY - 12 + Math.sin(a) * 86 * rp, 18 * rp, '#fff8b8', t * 3 + i);
      }
    }
  });

  badge(t, B.yours - 0.02, '0 DROPS', '#ffc94a', 80, -0.02);
}

function s11(t) {
  const boom = t >= B.marry - 0.06;
  const herBlink = t >= B.marry + 0.55 && t < B.marry + 0.82 ? 1 : 0;

  W(() => {
    cam(t, 23.08, 24.53, 1.0, 1.07, 1340, null);
    drawBurst(t * 0.45, '#e87a8c', '#f79dac', 540, 1220);
    drawRadialGlow(540, 1260, 560, 'rgba(255,236,190,0.45)', 'rgba(255,236,190,0)');

    // Ground plane glow, puddle, crushed HIS cup, flattened trash bag corner
    oval(540, 1742, 480, 44, 'rgba(130,36,56,0.2)', 0);
    oval(735, 1748, 210, 30, '#5e351c', 5);
    at(915, 1746, 0.8, () => drawCoffeeCup(1, 'HIS', { spill: 1 }), -1.48);
    drawTrashBag(1035, 1756, 0.78, t, { tieProg: 1, squish: 0.9, bowDroop: 1 });

    drawByDepth([
      [1730, () => who(310, 1730, 1.36, {
        ...HER,
        facing: 1,
        expr: 'happy',
        lookX: 1,
        blink: herBlink,
        bodyLean: 0.07,
        backArm: armTo('back', 114, -28, 24),
        holdBack: () => W(() => {
          ctx.translate(0, -46);
          drawCoffeeCup(0.88, 'YOURS');
        }),
        frontArm: armTo('front', 94, -20, -24)
      })],
      [1745, () => drawSeatedHim(735, 1745, 1.36, t)]
    ]);

    if (boom) {
      hearts(t, 540, 1110, 6, 1.08);
      drawConfetti(t, B.marry - 0.06);
    }
  });
}

SCENES.push(
  { start: 11.19, end: 15.30, fade: 0.30, fn: s06 },
  { start: 14.98, end: 17.27, fade: 0.10, fn: s07 },
  { start: 16.95, end: 18.06, fade: 0.08, fn: s08, cover: true },
  { start: 17.74, end: 20.38, fade: 0.08, fn: s09 },
  { start: 20.06, end: 23.40, fade: 0.08, fn: s10 },
  { start: 23.08, end: 24.53, fade: 0.22, fn: s11 }
);

FLASHES.push(
  [B.yesterday, 0.20, 0.22],
  [B.trips, 0.25, 0.34],
  [B.yours, 0.24, 0.26]
);
