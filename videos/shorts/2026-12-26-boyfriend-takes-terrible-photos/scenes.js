/* REVIEW: t=3.24s,3.83s who() draws longHair on top of raised holdBack so HER ponytail sliced off the left finger of peaceHand turning it into one stick -> moved HER backArm out to x=168 with peaceHand(1.20); t=2.48s ponytail clipped left edge of oneFingerHand -> moved HER backArm to x=136 with oneFingerHand(1.12); t=7.41s,7.90s ponytail overlapped left edge of held phone -> nudged HER backArm to x=154 */
const WORDS_DATA = WORDS_JSON_PLACEHOLDER;

const B = {
  photo: say('photo'), one: say('one'), sunset: say('sunset'),
  stand: say('stand'), flowers: say('flowers'),
  crouches: say('crouches'), pro: say('pro'),
  takes: say('takes'), shots47: say('fortyseven'), shots: say('shots'),
  check: say('check'), phone: say('phone'),
  forehead: say('forehead'), gone: say('gone'), trash: say('trash'), looks: say('looks'), stunning: say('stunning'),
  blink: say('blink'), fortysix: say('fortysix'),
  last: say('last'), sneeze: say('sneeze'),
  great1: say('great'),
  delete: say('delete'), swears: say('swears'), did: say('did'),
  dinner: say('dinner'), lights: say('lights'),
  lock: say('lock'), screen: say('screen'),
  loves: say('loves'), great2: say('great', 1),
};

const GOLD = {
  sky: [[0, '#4a3d88'], [0.32, '#b85678'], [0.54, '#f28a63'], [0.76, '#ffcf80'], [1, '#ffeeb0']],
  sun: '#fff4c4', glow: 'rgba(255,212,130,0.62)', cloud: 'rgba(255,214,198,0.62)',
  far: '#7d5b85', hill: '#6d704f', tree: '#475c3c', ground: '#8fa354', ground2: '#7a8f46',
  blade: '#253322', blade2: '#637a38',
};
const GOLD_DEEP = {
  sky: [[0, '#2e2462'], [0.34, '#8b3e6d'], [0.58, '#d96a62'], [0.82, '#ffb570'], [1, '#ffd996']],
  sun: '#ffe8a8', glow: 'rgba(255,175,105,0.58)', cloud: 'rgba(255,180,175,0.48)',
  far: '#5d4270', hill: '#524f4a', tree: '#363b3c', ground: '#78844c', ground2: '#667340',
  blade: '#1d2224', blade2: '#505e33',
};
const PRO_SKY = {
  sky: [[0, '#131133'], [0.34, '#3c2262'], [0.62, '#a84d6c'], [0.86, '#f28b5e'], [1, '#ffbd78']],
  sun: '#fff0bd', glow: 'rgba(255,188,110,0.72)', far: '#31234d', hill: '#231c3b',
  path: '#5a5064', path2: '#483f54', blade: '#181426',
};
const STROBE_A = ['#fff5d6', '#ffd978', '#c6ecff', '#ffd1dc', '#d9f5c4'];
const STROBE_B = ['#ffe8a8', '#ffbf5e', '#9ed9f7', '#ffb3c6', '#bde89d'];

const R2 = rng(202604);
const BOKEH = Array.from({ length: 20 }, () => ({
  x: R2() * 1300 - 110, y: R2() * 1700 + 220, r: 18 + R2() * 48,
  sp: 0.4 + R2() * 0.9, ph: R2() * 6.28, a: 0.1 + R2() * 0.18,
}));
const PEBBLES = Array.from({ length: 30 }, () => ({
  x: R2() * 1860 - 390, y: R2(), r: 5 + R2() * 8,
  col: ['#b0a48b', '#9c927d', '#c7baa0'][Math.floor(R2() * 3)],
}));
const BIRDS = Array.from({ length: 5 }, (_, i) => ({
  x: 110 + i * 195 + R2() * 60, y: 740 + R2() * 180, s: 0.75 + R2() * 0.55, sp: 45 + R2() * 25, ph: R2() * 6.28,
}));
const PETALS = Array.from({ length: 18 }, () => ({
  x: R2() * 1160 - 40, y: R2(), sp: 0.25 + R2() * 0.35, ph: R2() * 6.28,
  col: ['#ff8fa0', '#ffe28a', '#ffc94a', '#ffffff'][Math.floor(R2() * 4)],
}));

function sparkle(x, y, r, col = '#fff8cf', rot = 0) {
  if (r <= 1) return;
  at(x, y, 1, () => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(r * 0.16, -r * 0.16, r, 0);
    ctx.quadraticCurveTo(r * 0.16, r * 0.16, 0, r);
    ctx.quadraticCurveTo(-r * 0.16, r * 0.16, -r, 0);
    ctx.quadraticCurveTo(-r * 0.16, -r * 0.16, 0, -r);
    ctx.closePath();
    ctx.fill();
    ink(Math.max(2, r * 0.08));
    ctx.stroke();
  }, rot);
}

function drawBokeh(t, col = '255,232,168') {
  for (const b of BOKEH) {
    const bx = b.x + Math.sin(t * b.sp + b.ph) * 28;
    const by = posMod(b.y - t * 24 * b.sp, 2000) - 80;
    ctx.fillStyle = `rgba(${col},${b.a * (0.65 + 0.35 * Math.sin(t * 1.8 + b.ph))})`;
    ctx.beginPath();
    ctx.arc(bx, by, b.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBirds(t, a = 1) {
  if (a <= 0.01) return;
  W(() => {
    ctx.globalAlpha = a;
    ctx.strokeStyle = '#2d1c30';
    ctx.lineCap = 'round';
    for (const b of BIRDS) {
      const bx = posMod(b.x + t * b.sp, 1380) - 150;
      const by = b.y + Math.sin(t * 2 + b.ph) * 14;
      const fl = Math.sin(t * 7 + b.ph) * 12 * b.s;
      ctx.lineWidth = 5 * b.s;
      ctx.beginPath();
      ctx.moveTo(bx - 22 * b.s, by - fl);
      ctx.quadraticCurveTo(bx - 8 * b.s, by - 8 * b.s, bx, by);
      ctx.quadraticCurveTo(bx + 8 * b.s, by - 8 * b.s, bx + 22 * b.s, by - fl);
      ctx.stroke();
    }
  });
}

function uprightPhone(s = 1, screenCol = '#8fe0ff', glow = 0, rot = 0) {
  at(0, 0, s, () => {
    if (glow > 0.01) drawRadialGlow(0, -30, 120 * glow, `rgba(140,230,255,${0.62 * glow})`, 'rgba(140,230,255,0)');
    box(-26, -78, 52, 98, 12, '#23202a', 6);
    box(-20, -70, 40, 78, 6, screenCol, 0);
    box(-10, -66, 20, 6, 3, '#141216', 0);
    if (glow > 0.01) {
      ctx.fillStyle = `rgba(255,255,255,${0.45 * glow})`;
      ctx.beginPath();
      ctx.roundRect(-20, -70, 40, 78, 6);
      ctx.fill();
    }
  }, rot);
}

function sidePhone(s = 1, flashA = 0) {
  at(0, 0, s, () => {
    box(-16, -42, 86, 52, 11, '#23202a', 6);
    box(-8, -34, 62, 36, 5, '#4c7ea3', 0);
    box(58, -30, 14, 28, 4, '#3a3645', 4);
    disc(66, -16, 6, '#90c8f0', 3);
    if (flashA > 0.01) {
      drawRadialGlow(76, -16, 150 * flashA, `rgba(255,255,240,${0.95 * flashA})`, 'rgba(255,245,190,0)');
    }
  });
}

function oneFingerHand(s = 1, skin = '#f8d4ad') {
  at(0, 0, s, () => {
    line([[0, -6], [0, -56]], 23, '#141216');
    line([[0, -6], [0, -56]], 11, skin);
    disc(12, -16, 10, skin, 5);
    disc(-12, -12, 9, skin, 5);
  });
}

function peaceHand(s = 1, skin = '#f8d4ad') {
  at(0, 0, s, () => {
    line([[-4, -6], [-18, -50]], 21, '#141216');
    line([[-4, -6], [-18, -50]], 9, skin);
    line([[4, -6], [16, -52]], 21, '#141216');
    line([[4, -6], [16, -52]], 9, skin);
  });
}

function drawParkBg(t, P, o = {}) {
  fillSky(P.sky);
  drawSun(t, o.sunX || 820, o.sunY || 790, o.sunR || 86, P.sun, P.glow);
  drawClouds(t, P.cloud, o.cloudDy || 0);
  drawRidge(1150, 95, 0.0044, 0.5, P.far);
  drawRidge(1225, 65, 0.0062, 2.2, P.hill);
  for (const h of TREES) drawTree(h.x, 1255 + h.v * 26, 0.7 * h.s, P.tree);
  ctx.fillStyle = P.ground;
  ctx.fillRect(-440, 1265, 1960, 1100);
  ctx.fillStyle = P.ground2;
  ctx.beginPath();
  ctx.moveTo(-440, 2360);
  for (let x = -440; x <= 1520; x += 60) ctx.lineTo(x, 1590 + Math.sin(x * 0.0055) * 28);
  ctx.lineTo(1520, 2360);
  ctx.closePath();
  ctx.fill();
  if (o.fence !== false) {
    const fy = o.fenceY || 1425;
    box(-440, fy - 70, 1960, 18, 0, '#785236', 5);
    box(-440, fy - 34, 1960, 18, 0, '#6a472e', 5);
    for (let x = -360; x <= 1440; x += 190) box(x - 10, fy - 92, 20, 108, 4, '#875c3c', 5);
  }
  if (o.lamp) {
    at(o.lamp, 1460, 1, () => {
      box(-10, -340, 20, 344, 4, '#2f343f', 6);
      box(-22, -16, 44, 22, 6, '#2f343f', 6);
      drawRadialGlow(0, -364, 130, 'rgba(255,224,140,0.45)', 'rgba(255,210,120,0)');
      poly([[-24, -340], [24, -340], [34, -392], [-34, -392]], '#ffeaa3', 6);
      poly([[-42, -392], [42, -392], [0, -422]], '#2f343f', 6);
    });
  }
  if (o.path) {
    ctx.fillStyle = '#b9a88e';
    ctx.fillRect(-440, 1650, 1960, 710);
    line([[-440, 1650], [1520, 1650]], 6, 'rgba(40,30,22,0.35)');
  }
  for (const p of PEBBLES) {
    oval(p.x, lerp(1640, 1820, p.y), p.r, p.r * 0.52, p.col, 0);
  }
  drawTufts(P.blade2, 1470, 1620);
}

function flowerBush(x, g, s, t) {
  at(x, g, s, () => {
    oval(0, 4, 185, 22, 'rgba(14,12,18,0.22)', 0);
    const sw = Math.sin(t * 2.2) * 3;
    [[-108, -74, 72], [108, -70, 70], [-56, -118, 82], [60, -114, 78], [0, -138, 86], [0, -64, 128]].forEach(([bx, by, br], i) => {
      disc(bx + sw * 0.5, by, br, i % 2 ? '#3f7840' : '#4f8f4b', 7);
    });
    ctx.fillStyle = 'rgba(255,245,195,0.16)';
    ctx.beginPath();
    ctx.ellipse(-28, -168, 76, 36, -0.2, 0, Math.PI * 2);
    ctx.fill();
    [[-106, -98, 22, '#ff6d87'], [-42, -162, 26, '#ffc94a'], [48, -158, 24, '#ff8fa0'], [114, -96, 22, '#fff5dc'], [8, -104, 24, '#ff6d87'], [-64, -56, 20, '#ffe28a'], [68, -62, 20, '#ff8fa0']].forEach(([fx, fy, fr, fc], i) => {
      const fx2 = fx + Math.sin(t * 2.6 + i) * 4;
      for (let k = 0; k < 6; k++) {
        const a = k * Math.PI / 3 + t * 0.08 * (i % 2 ? 1 : -1);
        disc(fx2 + Math.cos(a) * fr * 0.62, fy + Math.sin(a) * fr * 0.62, fr * 0.42, fc, 4);
      }
      disc(fx2, fy, fr * 0.36, fc === '#ffc94a' ? '#6b4226' : '#ffe26a', 4);
    });
  });
}

function trashCan(x, g, s, t, o = {}) {
  at(x, g, s, () => {
    if (o.heroGlow) {
      drawRadialGlow(0, -130, 260, `rgba(255,226,130,${0.65 * o.heroGlow})`, 'rgba(255,210,110,0)');
    }
    oval(0, 4, 88, 17, 'rgba(10,8,16,0.28)', 0);
    at(-24, -198, 1, () => {
      poly([[-24, -44], [24, -44], [18, 10], [-18, 10]], '#f7f2e8', 6);
      poly([[-22, -26], [22, -26], [20, -4], [-20, -4]], '#d7524f', 4);
      box(-28, -54, 56, 12, 5, '#e8e0d2', 5);
    }, -0.26);
    ctx.fillStyle = '#387d63';
    ctx.beginPath();
    ctx.moveTo(-76, -182);
    ctx.lineTo(76, -182);
    ctx.lineTo(66, -112);
    ctx.lineTo(58, -94);
    ctx.lineTo(64, -76);
    ctx.lineTo(58, 0);
    ctx.lineTo(-58, 0);
    ctx.lineTo(-68, -104);
    ctx.closePath();
    ctx.fill();
    ink(7);
    ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    poly([[26, -178], [72, -178], [56, -4], [20, -4]], 'rgba(0,0,0,0.14)', 0);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    poly([[-58, -172], [-34, -172], [-28, -12], [-46, -12]], 'rgba(255,255,255,0.22)', 0);
    [-34, -10, 14, 38].forEach(rx => line([[rx, -162], [rx * 0.88, -16]], 5, 'rgba(20,18,22,0.45)'));
    line([[42, -104], [58, -94], [46, -84]], 5, '#141216');
    box(-86, -198, 172, 26, 12, '#479476', 7);
    line([[-72, -188], [30, -188]], 5, 'rgba(255,255,255,0.35)');
    at(28, -196, 1.05, () => {
      ctx.fillStyle = '#ffe14a';
      ctx.beginPath();
      ctx.moveTo(-2, -34);
      ctx.quadraticCurveTo(-34, -16, -42, 18);
      ctx.quadraticCurveTo(-24, 10, -8, -4);
      ctx.quadraticCurveTo(0, 26, -4, 52);
      ctx.quadraticCurveTo(16, 42, 16, 4);
      ctx.quadraticCurveTo(36, 16, 52, 34);
      ctx.quadraticCurveTo(50, -8, 12, -32);
      ctx.closePath();
      ctx.fill();
      ink(6);
      ctx.stroke();
      box(-8, -44, 16, 14, 4, '#6b4726', 4);
    }, 0.08);
    if (o.glint) {
      const p = 0.5 + 0.5 * Math.sin(t * 7);
      sparkle(56, -182, 16 + p * 12, '#fff9d6', t * 1.4);
    }
    if (o.heroSparkles) {
      [[ -82, -238, 22, 0 ], [ 88, -212, 28, 1.2 ], [ 48, -276, 18, 2.4 ], [ -96, -98, 16, 3.6 ]].forEach(([sx, sy, sr, ph]) => {
        const u = 0.45 + 0.55 * Math.sin(t * 4.5 + ph);
        sparkle(sx, sy + Math.sin(t * 2 + ph) * 6, sr * u, '#fff8c4', t * 0.8 + ph);
      });
    }
  });
}

function drawViewfinder(x0, y0, x1, y1, snapU, t) {
  const ins = lerp(54, 0, snapU);
  const a = x0 + ins, b = y0 + ins, c = x1 - ins, d = y1 - ins;
  const L = 74;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,250,235,0.92)';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  [[a, b, 1, 1], [c, b, -1, 1], [a, d, 1, -1], [c, d, -1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(x + sx * L, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + sy * L);
    ctx.stroke();
  });
  const mx = (a + c) / 2, my = (b + d) / 2;
  ctx.lineWidth = 4;
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.moveTo(mx - 24, my); ctx.lineTo(mx + 24, my);
  ctx.moveTo(mx, my - 24); ctx.lineTo(mx, my + 24);
  ctx.stroke();
  ctx.globalAlpha = 0.9;
  if (Math.sin(t * 8) > -0.2) disc(a + 44, d - 44, 11, '#ff4d5a', 0);
  ctx.fillStyle = '#fff5dc';
  ctx.font = "800 28px 'Figtree', sans-serif";
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('4K  f/1.4', a + 68, d - 43);
  ctx.restore();
}

function drawFocusBox(x, y, w, h, col, u) {
  if (u <= 0.01) return;
  const sc = lerp(1.55, 1, easeOutBack(u));
  at(x, y, sc, () => {
    ctx.globalAlpha = Math.min(1, u * 2.5);
    const L = Math.min(w, h) * 0.28;
    const hw = w / 2, hh = h / 2;
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    [[-hw, -hh, 1, 1], [hw, -hh, -1, 1], [-hw, hh, 1, -1], [hw, hh, -1, -1]].forEach(([px, py, sx, sy]) => {
      ctx.beginPath();
      ctx.moveTo(px + sx * L, py); ctx.lineTo(px, py); ctx.lineTo(px, py + sy * L);
      ctx.stroke();
    });
    ctx.strokeStyle = col;
    ctx.lineWidth = 8;
    [[-hw, -hh, 1, 1], [hw, -hh, -1, 1], [-hw, hh, 1, -1], [hw, hh, -1, -1]].forEach(([px, py, sx, sy]) => {
      ctx.beginPath();
      ctx.moveTo(px + sx * L, py); ctx.lineTo(px, py); ctx.lineTo(px, py + sy * L);
      ctx.stroke();
    });
  });
}

function drawCutScissors(x, y, s, snip) {
  at(x, y, s, () => {
    const ang = 0.22 + Math.abs(Math.sin(snip)) * 0.32;
    [-1, 1].forEach(d => {
      W(() => {
        ctx.rotate(d * ang);
        poly([[-6, 0], [82, -10 * d], [88, 0], [-6, 10 * d]], '#dfe6ee', 6);
        oval(-34, 24 * d, 24, 17, '#ff5d6b', 6);
        oval(-34, 24 * d, 11, 7, '#141216', 0);
      });
    });
    disc(0, 0, 8, '#ffc94a', 4);
  });
}

function drawViewerPhone(x, y, s, rot, drawScreen, o = {}) {
  at(x, y, s, () => {
    const Wp = 600, Hp = 1044;
    ctx.fillStyle = 'rgba(8,10,20,0.34)';
    ctx.beginPath();
    ctx.roundRect(-Wp / 2 + 16, -Hp / 2 + 20, Wp, Hp, 74);
    ctx.fill();
    box(-Wp / 2, -Hp / 2, Wp, Hp, 72, '#1f1e28', 11);
    const sw = 556, sh = 1000;
    W(() => {
      ctx.beginPath();
      ctx.roundRect(-sw / 2, -sh / 2, sw, sh, 54);
      ctx.clip();
      ctx.fillStyle = o.bg || '#141824';
      ctx.fillRect(-sw / 2, -sh / 2, sw, sh);
      ctx.translate(-sw / 2, -sh / 2);
      if (drawScreen) drawScreen(sw, sh);
    });
    box(-68, -Hp / 2 + 34, 136, 30, 15, '#141216', 0);
    disc(46, -Hp / 2 + 49, 7, '#2d3b54', 0);
  }, rot);
}

// ===== SCENES: PART 1 (0.00 -> 11.03) =====

function s01(t) {
  const u = easeOut3(rango(t, 0, 0.46));
  const sunU = smooth(rango(t, B.sunset - 0.14, B.sunset + 0.36));
  const showPhoto = t >= B.photo - 0.08;
  const showOne = t >= B.one - 0.08;
  const z = lerp(1.38, 1.06, easeOut3(rango(t, 0, 0.52))) + 0.04 * rango(t, 0.52, 2.70);
  const sh = shakeAt(t, 0.45, 0.34, 14);
  const herX = lerp(-260, 325, u);
  const himX = lerp(1340, 755, u);
  const hBounce = showOne ? Math.abs(Math.sin((t - B.one) * 9)) * 18 * (1 - smooth(rango(t, B.one, B.one + 0.45))) : 0;

  W(() => {
    applyCam(ctx, z, 540, 1255, sh);
    drawBurst(t, '#e26a67', '#f08a6b', 540, 1180);
    if (sunU > 0.01) {
      W(() => {
        ctx.globalAlpha = sunU;
        fillSky(GOLD.sky);
        drawSun(t, 540, lerp(1320, 955, sunU), 240, '#fff2b8', 'rgba(255,204,110,0.75)');
        drawClouds(t, 'rgba(255,216,188,0.52)', 60);
        drawBirds(t, sunU);
        drawRidge(1290, 92, 0.0046, 0.8, '#5a3a66');
        drawRidge(1430, 56, 0.0068, 2.4, '#3c2e4f');
      });
    }
    if (t < 0.52) drawStreaks(t, 0.9 * (1 - u), 1);

    ctx.fillStyle = sunU > 0.05 ? '#6e8c48' : '#76b064';
    ctx.fillRect(-440, 1660, 1960, 720);
    ctx.fillStyle = sunU > 0.05 ? '#5c783c' : '#659e54';
    ctx.fillRect(-440, 1745, 1960, 635);
    line([[-440, 1660], [1520, 1660]], 7, '#141216');
    drawTufts(sunU > 0.05 ? '#486030' : '#4f8241', 1685, 1775);

    drawByDepth([
      [1688, () => who(herX, 1688 - hBounce, 1.40, {
        ...HER,
        facing: 1,
        expr: showOne ? 'happy' : (u < 0.95 ? 'shock' : 'happy'),
        lookX: 1,
        moving: u < 0.98,
        walkPhase: t * 22,
        bodyLean: 0.20 * (1 - u),
        frontArm: armTo('front', -84, -22),
        backArm: showOne ? armTo('back', 136, -184, 30) : armTo('back', 102, -48),
        holdBack: showOne ? () => oneFingerHand(1.12) : null,
      })],
      [1690, () => who(himX, 1690, 1.40, {
        ...HIM,
        facing: -1,
        expr: 'happy',
        lookX: 1,
        moving: u < 0.98,
        walkPhase: t * 22 + 1.2,
        bodyLean: 0.20 * (1 - u),
        frontArm: armTo('front', -84, -22),
        backArm: showPhoto ? armTo('back', 126, -152, 24) : armTo('back', 104, -52),
        holdBack: showPhoto ? () => uprightPhone(0.95, '#8fe0ff', 0.25) : null,
      })],
    ]);

    if (showOne && t < B.sunset) {
      const spU = pop(t, B.one, 0.28);
      sparkle(504, 1170, 26 * spU, '#fff8c8', t * 3);
      hearts(t, 540, 1080, 3, 0.65);
    }
    drawDust(330, 1700, rango(t, 0.34, 0.96), 1.0, '230,220,180');
    drawDust(750, 1700, rango(t, 0.34, 0.96), 1.0, '230,220,180');
    drawNearGrass(t, sunU > 0.3 ? '#262436' : '#2f4e2a');
  });
}

function s02(t) {
  const poseU = easeOutBack(rango(t, B.flowers - 0.14, B.flowers + 0.18));
  const sway = Math.sin(t * 2.5) * 0.03;
  W(() => {
    cam(t, B.stand - 0.19, B.crouches - 0.17, 1.02, 1.09, 1235);
    drawParkBg(t, GOLD, { sunX: 250, sunY: 790, sunR: 92, lamp: 105, fenceY: 1450 });
    drawByDepth([
      [1620, () => flowerBush(625, 1620, 0.82, t)],
      [1632, () => flowerBush(290, 1632, 1.18, t)],
      [1665, () => trashCan(915, 1665, 1.02, t, { glint: t > B.flowers - 0.25 })],
      [1700, () => who(465, 1700 - Math.max(0, Math.sin(rango(t, B.flowers - 0.1, B.flowers + 0.18) * Math.PI)) * 18, 1.48, {
        ...HER,
        facing: 1,
        expr: 'happy',
        lookX: 1,
        blink: t > B.flowers + 0.35 && t < B.flowers + 0.45 ? 1 : 0,
        bodyLean: 0.05 * poseU + sway,
        frontArm: armTo('front', -86, -24),
        backArm: armTo('back', 168, lerp(-118, -162, clamp(poseU, 0, 1)), 28),
        holdBack: t > B.stand ? () => peaceHand(1.20) : null,
      })],
    ]);
    if (t > B.flowers - 0.05) {
      const u = pop(t, B.flowers - 0.05, 0.28);
      sparkle(250, 1255, 22 * u, '#fff9d6', t * 2.2);
      sparkle(675, 1140, 26 * u, '#fff9d6', -t * 1.8);
      sparkle(955, 1420, 24 * u, '#fff4b8', t * 3);
    }
    drawNearGrass(t, GOLD.blade);
  });
}

function s03(t) {
  const dropU = easeOut3(rango(t, B.crouches - 0.16, B.crouches + 0.16));
  const proSnap = smooth(rango(t, B.pro - 0.06, B.pro + 0.16));
  const sh = shakeAt(t, B.pro, 0.32, 13);
  W(() => {
    cam(t, B.crouches - 0.17, B.takes - 0.09, 1.00, 1.14, 1270, sh);
    fillSky(PRO_SKY.sky);
    drawSun(t, -20, 1080, 165, PRO_SKY.sun, PRO_SKY.glow);
    ctx.save();
    ctx.fillStyle = 'rgba(255,214,145,0.09)';
    poly([[-100, 960], [1160, 1480], [1160, 1780], [-100, 1200]], 'rgba(255,214,145,0.10)', 0);
    poly([[-100, 720], [1220, 1080], [1220, 1240], [-100, 860]], 'rgba(255,224,160,0.07)', 0);
    ctx.restore();
    drawRidge(1240, 90, 0.0046, 1.2, PRO_SKY.far);
    drawRidge(1355, 62, 0.0068, 2.7, PRO_SKY.hill);
    ctx.fillStyle = PRO_SKY.path;
    ctx.fillRect(-440, 1525, 1960, 860);
    ctx.fillStyle = PRO_SKY.path2;
    ctx.fillRect(-440, 1665, 1960, 720);
    line([[-440, 1525], [1520, 1525]], 7, '#141216');
    drawTufts('#2d253b', 1535, 1630);
    if (dropU < 0.96) drawStreaks(t, 0.65 * (1 - dropU), -1);

    drawDust(560, 1735, rango(t, B.crouches + 0.02, B.crouches + 0.62), 1.1, '190,175,205');
    who(555, 1725 - (1 - dropU) * 185, 1.52, {
      ...HIM,
      facing: -1,
      expr: 'angry',
      lookX: 1,
      sweat: 1,
      walkPhase: t * 0.65,
      kneeBend: lerp(0.1, 0.88, dropU),
      bodyLean: lerp(0.04, 0.24, dropU),
      backArm: armTo('back', 158, -142, 16),
      holdBack: () => sidePhone(1.18, proSnap > 0.2 ? (1 - proSnap) * 0.9 : 0),
      frontArm: armTo('front', 132, -124, 18),
    });
    if (proSnap > 0.05) {
      sparkle(250, 1280, 42 * Math.sin(proSnap * Math.PI), '#fffbe0', t * 2);
    }
    drawNearGrass(t, PRO_SKY.blade);
  });
  drawViewfinder(84, 650, 996, 1775, proSnap, t);
  if (t >= B.pro - 0.04) badge(t, B.pro - 0.04, 'PRO MODE', '#ffc94a', 72, -0.02);
}

function s04(t) {
  const t0 = B.takes - 0.08, t1 = B.shots + 0.08;
  const prog = rango(t, t0, t1);
  const n = Math.min(47, Math.max(1, 1 + Math.floor(prog * 46.99)));
  const locked = n >= 47;
  const frac = posMod(prog * 46.99, 1);
  const cIdx = locked ? 0 : n % STROBE_A.length;
  const flashPop = locked ? Math.max(0, 1 - rango(t, B.shots, B.shots + 0.35)) : (1 - frac) * 0.85;
  const sh = locked ? shakeAt(t, B.shots, 0.34, 16) : { x: Math.sin(t * 95) * (4 + prog * 7), y: Math.cos(t * 110) * (3 + prog * 5) };
  const tap = locked ? 0 : Math.sin(t * 70) * 14;

  W(() => {
    cam(t, B.takes - 0.09, B.check - 0.14, 1.02, 1.12, 1245, sh);
    drawBurst(t * (1 + prog * 2.5), STROBE_A[cIdx], STROBE_B[cIdx], 295, 1345);
    for (let i = 0; i < 3; i++) {
      const ru = posMod(t * (3.2 + prog * 3.5) + i / 3, 1);
      ctx.strokeStyle = `rgba(255,255,255,${0.7 * (1 - ru)})`;
      ctx.lineWidth = 10 * (1 - ru * 0.5);
      ctx.beginPath();
      ctx.arc(285, 1350, 70 + ru * 340, 0, Math.PI * 2);
      ctx.stroke();
    }
    seat(655, 1665, 1.90, {
      ...HIM,
      facing: -1,
      expr: locked ? 'happy' : (n % 3 === 0 ? 'panting' : 'angry'),
      lookX: 1,
      sweat: 1,
      walkPhase: t * 2.8,
      bodyLean: locked ? 0.06 : 0.14 + Math.sin(t * 50) * 0.02,
      backArm: armTo('back', 158, -124, 18),
      holdBack: () => sidePhone(1.28, flashPop),
      frontArm: armTo('front', 124, -108 + tap, 22),
    });
    if (flashPop > 0.15) {
      sparkle(250, 1335, 95 * flashPop, '#fffdf0', t * 5);
    }
    if (!locked) {
      ctx.strokeStyle = '#141216';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(375, 1390, 56, -0.5, 0.7);
      ctx.stroke();
    }
  });
  const bump = locked ? pop(t, B.shots, 0.25) : 1 + 0.12 * (1 - frac);
  drawBadgeBox(540, 540, [
    { text: `SHOT ${n}`, font: "800 88px 'Figtree', sans-serif", size: 88, color: locked ? '#ff6a5a' : '#ffc94a' },
  ], { shadow: true, minW: 420, scale: bump });
}

function s05(t) {
  const got = t >= B.phone - 0.04;
  const walkU = easeOut3(rango(t, B.check - 0.14, B.phone - 0.10));
  const herX = lerp(255, 315, walkU);
  const sh = shakeAt(t, B.phone, 0.22, 7);
  W(() => {
    cam(t, B.check - 0.14, B.forehead - 0.15, 1.00, 1.08, 1240, sh);
    drawParkBg(t, GOLD_DEEP, { sunX: 200, sunY: 860, sunR: 88, lamp: 85, fenceY: 1450 });
    drawByDepth([
      [1620, () => flowerBush(195, 1620, 1.06, t)],
      [1625, () => trashCan(955, 1625, 0.92, t, { glint: true })],
      [1700, () => who(herX, 1700, 1.40, {
        ...HER,
        facing: 1,
        expr: got ? 'grumpy' : 'happy',
        lookX: 1,
        lookY: got ? 1 : 0,
        moving: !got && walkU < 0.95,
        walkPhase: t * 14,
        bodyLean: got ? 0.04 : 0.08 * (1 - walkU),
        frontArm: armTo('front', -82, -18),
        backArm: got ? armTo('back', 154, -110, 22) : armTo('back', 124, -108, 22),
        holdBack: got ? () => uprightPhone(0.92, '#4a7fa8', 0.18, -0.26) : null,
      })],
      [1701, () => who(725, 1700, 1.40, {
        ...HIM,
        facing: -1,
        expr: 'happy',
        lookX: 1,
        backArm: got ? armTo('back', 62, -74, 24) : armTo('back', 148, -108, 20),
        holdBack: got ? null : () => uprightPhone(0.92, '#8fe0ff', 0.22, 0.2),
        frontArm: got ? armTo('front', -52, -70, -24) : armTo('front', -82, -20),
      })],
    ]);
    if (got) {
      const su = pop(t, B.phone, 0.3);
      sparkle(865, 1145, 20 * su, '#fff7c4', t * 2);
    }
    drawNearGrass(t, GOLD_DEEP.blade);
  });
}

function drawGalleryPhoto(t, sw, sh) {
  const panU = smooth(rango(t, B.trash - 0.14, B.trash + 0.32));
  const stunU = pop(t, B.stunning - 0.06, 0.28);
  const camX = lerp(265, 745, panU);
  const snipU = rango(t, B.gone - 0.06, B.gone + 0.36);

  ctx.save();
  ctx.translate(sw / 2 - camX, 0);

  const sg = ctx.createLinearGradient(0, 0, 0, sh);
  sg.addColorStop(0, '#5a3678');
  sg.addColorStop(0.38, '#d45e73');
  sg.addColorStop(0.68, '#ffae63');
  sg.addColorStop(1, '#ffe8a8');
  ctx.fillStyle = sg;
  ctx.fillRect(-100, 0, 1400, sh);

  drawRadialGlow(790, 310, 420, 'rgba(255,232,140,0.85)', 'rgba(255,190,100,0)');
  disc(790, 310, 138, '#fff4bf', 0);

  ctx.fillStyle = 'rgba(255,244,188,0.16)';
  poly([[740, 220], [520, 666], [640, 666]], 'rgba(255,244,188,0.15)', 0);
  poly([[790, 220], [720, 666], [880, 666]], 'rgba(255,244,188,0.18)', 0);
  poly([[835, 220], [980, 666], [1110, 666]], 'rgba(255,244,188,0.14)', 0);

  ctx.fillStyle = '#6c4d70';
  ctx.beginPath(); ctx.moveTo(-100, 666);
  for (let x = -100; x <= 1300; x += 40) ctx.lineTo(x, 425 - Math.sin(x * 0.008) * 32);
  ctx.lineTo(1300, 666); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#698544';
  ctx.fillRect(-100, 470, 1400, 220);
  ctx.fillStyle = '#587237';
  ctx.fillRect(-100, 560, 1400, 130);

  flowerBush(190, 535, 0.92, t);
  flowerBush(610, 530, 0.72, t);

  W(() => {
    ctx.translate(265, 535);
    drawCuteStickArm(56, -152, 165, -205, 228, -245, '#f8d4ad', () => peaceHand(1.2));
    drawCuteStickArm(-72, -148, -116, -65, -96, 10, '#f8d4ad');
    W(() => {
      ctx.translate(0, -108);
      ctx.scale(1.62, 1.62);
      drawCuteTorso('#e2708a', '#fff', 'hoodie', null, 1);
    });
    W(() => {
      ctx.translate(0, -472);
      ctx.scale(2.05, 2.05);
      drawCuteHead({ ...HER, expr: 'happy', lookX: 1, walkPhase: t });
      if (HER.onHead) HER.onHead();
    });
  });

  trashCan(790, 610, 1.62, t, { glint: true, heroGlow: 0.95, heroSparkles: true });

  for (const p of PETALS) {
    const px = 540 + p.x * 0.45 + Math.sin(t * 2 + p.ph) * 24;
    const py = posMod(p.y * 660 + t * 48 * p.sp, 660);
    oval(px, py, 9, 5, p.col, 0, t * 2 + p.ph);
  }

  if (panU < 0.7 && t >= B.gone - 0.14) {
    ctx.save();
    ctx.strokeStyle = '#ff4d5e';
    ctx.lineWidth = 8;
    ctx.setLineDash([22, 16]);
    ctx.beginPath();
    ctx.moveTo(20, 14);
    ctx.lineTo(520, 14);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    if (snipU > 0 && snipU < 1.2) {
      drawCutScissors(lerp(60, 480, clamp(snipU, 0, 1)), 22, 0.85, t * 24);
    }
  }

  if (t >= B.stunning - 0.08) {
    drawFocusBox(815, 290, 235, 195, '#ffc94a', stunU);
    if (stunU > 0.3) sparkle(932, 196, 26 * stunU, '#fff8c4', t * 3);
  }
  ctx.restore();
}

function s06(t) {
  const stunHit = shakeAt(t, B.stunning, 0.28, 12);
  const goneHit = shakeAt(t, B.gone, 0.22, 9);
  const sh = { x: stunHit.x + goneHit.x, y: stunHit.y + goneHit.y };
  const punch = t >= B.stunning - 0.06 ? 1.0 + 0.055 * easeOutBack(rango(t, B.stunning - 0.06, B.stunning + 0.22)) : 1.0;
  const fav = t >= B.stunning - 0.02;

  W(() => {
    cam(t, B.forehead - 0.15, 11.03, 1.00, 1.05, 1210, sh);
    drawBurst(t * 0.65, '#19435c', '#245e80', 540, 1220);
    drawBokeh(t, '255,232,168');

    drawViewerPhone(540, 1225, punch, Math.sin(t * 1.4) * 0.015, (sw, shH) => {
      ctx.fillStyle = '#141722';
      ctx.fillRect(0, 0, sw, 124);
      line([[34, 86], [52, 70]], 6, '#e8eef5');
      line([[34, 86], [52, 102]], 6, '#e8eef5');
      word('1 / 47', sw / 2, 86, 34, '#f5f0e6');
      ctx.textAlign = 'right';
      ctx.fillStyle = '#5ab8e0';
      ctx.font = "700 28px 'Figtree', sans-serif";
      ctx.fillText('Edit', sw - 28, 86);

      W(() => {
        ctx.beginPath();
        ctx.rect(0, 124, sw, 666);
        ctx.clip();
        ctx.translate(0, 124);
        drawGalleryPhoto(t, sw, 666);
      });

      ctx.fillStyle = '#141722';
      ctx.fillRect(0, 790, sw, shH - 790);
      for (let i = 0; i < 5; i++) {
        const tx = 76 + i * 86;
        box(tx, 812, 72, 60, 8, i === 0 ? '#ffc94a' : '#2d354a', i === 0 ? 5 : 2);
        if (i === 0) {
          box(tx + 5, 817, 62, 50, 5, '#479476', 0);
        }
      }
      box(98, 916, 40, 32, 6, 'transparent', 0);
      line([[102, 922], [102, 944], [134, 944], [134, 922]], 5, '#d5deea');
      line([[118, 932], [118, 902]], 5, '#d5deea');
      heart(sw / 2, 924, fav ? 0.56 * pop(t, B.stunning - 0.02, 0.25) : 0.44, fav ? '#ff4d63' : '#6b758a', 0, 4);
      line([[414, 908], [450, 908]], 5, '#d5deea');
      box(418, 912, 28, 32, 4, 'transparent', 4);
      ctx.strokeStyle = '#d5deea'; ctx.lineWidth = 4; ctx.strokeRect(418, 912, 28, 32);
      box(sw / 2 - 90, 976, 180, 9, 5, 'rgba(255,255,255,0.45)', 0);
    });
  });

  if (t >= B.stunning - 0.04) badge(t, B.stunning - 0.04, '10 / 10', '#ffc94a', 76, 0.03);
}

const CUTS = [
  [0, s01],
  [B.stand - 0.19, s02],
  [B.crouches - 0.17, s03],
  [B.takes - 0.09, s04],
  [B.check - 0.14, s05],
  [B.forehead - 0.15, s06],
];

const SCENES = CUTS.map(([start, fn], i) => ({
  start,
  end: CUTS[i + 1] ? CUTS[i + 1][0] + 0.32 : 11.03,
  fade: i === 0 ? 0 : 0.08,
  fn,
}));

const FLASHES = [
  [0.45, 0.16, 0.15],
  [B.sunset, 0.24, 0.18],
  [B.pro, 0.20, 0.22],
  [B.shots, 0.28, 0.42],
  [B.gone, 0.18, 0.22],
  [B.stunning, 0.22, 0.26],
];

// ===== PART 2 =====
const DUSK_PARK = {
  sky: [[0, '#141336'], [0.38, '#2d235c'], [0.68, '#6e3a6e'], [0.90, '#c86b68'], [1, '#f0a678']],
  sun: '#ffd8a6', glow: 'rgba(255,160,115,0.28)', cloud: 'rgba(130,105,170,0.26)',
  far: '#2a224d', hill: '#231f42', tree: '#1b1d36', ground: '#37424a', ground2: '#2c353d',
  blade: '#121324', blade2: '#222b33',
};

const R3 = rng(904721);
const GRID_DOTS = Array.from({ length: 24 }, () => ({
  x: R3() * 1240 - 80, y: R3() * 1800 + 180, r: 14 + R3() * 32, sp: 0.3 + R3() * 0.7, ph: R3() * 6.28,
}));
const CITY_BLDG = Array.from({ length: 11 }, (_, i) => ({
  x: i * 52 - 18, w: 38 + R3() * 26, h: 75 + R3() * 135,
  wins: Array.from({ length: 6 }, () => R3() > 0.35),
}));
const STEAM_WISPS = [0, 1, 2];
const BLINK_CARDS = [
  { cx: 302, cy: 960, rot: -0.038, num: 43, kind: 0 },
  { cx: 778, cy: 952, rot: 0.032, num: 44, kind: 1 },
  { cx: 308, cy: 1482, rot: 0.028, num: 45, kind: 2 },
  { cx: 772, cy: 1490, rot: -0.034, num: 46, kind: 3 },
];
const SNEEZE_DROPS = Array.from({ length: 22 }, (_, i) => ({
  ang: Math.PI + (R3() - 0.5) * 0.92,
  dist: 0.35 + R3() * 0.95,
  r: 5 + R3() * 11,
  ph: R3() * 6.28,
  col: i % 3 === 0 ? '#ffffff' : '#c8f2ff',
}));

function drawSneezeHair(col, wild) {
  [-1, 1].forEach(d => {
    const spread = wild ? 1.28 : 1.0;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(d * 72, -62);
    ctx.quadraticCurveTo(d * 132 * spread, -42, d * (138 + (wild ? 32 : 0)), wild ? -6 : 36);
    ctx.quadraticCurveTo(d * (148 + (wild ? 28 : 0)), wild ? 58 : 78, d * (112 + (wild ? 24 : 0)), wild ? 88 : 90);
    ctx.quadraticCurveTo(d * (92 + (wild ? 12 : 0)), 44, d * 88, -6);
    ctx.closePath();
    ctx.fill();
    ink(6.5);
    ctx.stroke();
  });
  if (wild) {
    [[-64, -74, -124, -138, -166, -108], [-18, -88, -42, -158, -94, -154], [28, -88, 62, -152, 114, -136], [72, -68, 134, -112, 168, -62]].forEach(([x, y, cx, cy, tx, ty]) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(x - 14, y + 6);
      ctx.quadraticCurveTo(cx, cy, tx, ty);
      ctx.quadraticCurveTo(cx + 18, cy + 28, x + 16, y + 4);
      ctx.closePath();
      ctx.fill();
      ink(6);
      ctx.stroke();
    });
  }
}

function drawSneezeHead(t, phase, wild = true) {
  const hairCol = HER.hairCol;
  const skinCol = '#f8d4ad';
  if (!wild) {
    ctx.save();
    ctx.rotate(-0.14 + Math.sin(t * 48) * 0.025);
    drawCuteHead({ ...HER, expr: 'shock', lookY: -1, walkPhase: t });
    drawSneezeHair(hairCol, false);
    oval(-54, 18, 22, 12, 'rgba(238,112,102,0.82)', 0);
    oval(54, 18, 22, 12, 'rgba(238,112,102,0.82)', 0);
    ctx.fillStyle = skinCol;
    ctx.beginPath();
    ctx.ellipse(0, 26, 26, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ink(5);
    ctx.strokeStyle = '#141216';
    ctx.beginPath();
    ctx.arc(0, 22, 10, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ctx.restore();
    return;
  }

  ctx.save();
  ctx.rotate(-0.08 + Math.sin(t * 36 + phase) * 0.015);
  drawSneezeHair(hairCol, true);

  ctx.beginPath();
  ctx.ellipse(0, 0, 104, 92, 0, 0, Math.PI * 2);
  ctx.fillStyle = skinCol;
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(0, 0, 104, 92, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = hairCol;
  ctx.beginPath();
  ctx.ellipse(0, -64, 112, 48, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-108, -42);
  ctx.quadraticCurveTo(-24, -72, 26, -46);
  ctx.quadraticCurveTo(72, -38, 108, -56);
  ctx.lineTo(108, -104);
  ctx.lineTo(-108, -104);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.ellipse(-18, -68, 52, 13, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#141216';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-108, -42);
  ctx.quadraticCurveTo(-22, -70, 26, -46);
  ctx.quadraticCurveTo(72, -38, 108, -54);
  ctx.stroke();
  ctx.restore();

  ctx.lineWidth = 7.5;
  ctx.strokeStyle = '#141216';
  ctx.beginPath();
  ctx.ellipse(0, 0, 104, 92, 0, 0, Math.PI * 2);
  ctx.stroke();

  oval(-52, 20, 24, 12, 'rgba(235,88,82,0.82)', 0);
  oval(52, 20, 24, 12, 'rgba(235,88,82,0.82)', 0);
  oval(-6, 12, 13, 10, 'rgba(235,102,96,0.52)', 0);

  line([[-48, -10], [-20, 2], [-48, 14]], 7.5, '#141216');
  line([[48, -10], [20, 2], [48, 14]], 7.5, '#141216');
  line([[-52, -26], [-18, -14]], 6, '#141216');
  line([[52, -26], [18, -14]], 6, '#141216');
  disc(-56, 14, 7.5, '#8ce2ff', 3.5);
  disc(56, 14, 7.5, '#8ce2ff', 3.5);

  ctx.fillStyle = '#731b26';
  ctx.beginPath();
  ctx.ellipse(-6, 40, 34, 29, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-36, 10, 62, 16);
  ctx.fillStyle = '#ff7b8a';
  ctx.beginPath();
  ctx.ellipse(-4, 62, 24, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ink(6);
  ctx.beginPath();
  ctx.ellipse(-6, 40, 34, 29, -0.08, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawSneezeSpray(x, y, s, t, burstU) {
  at(x, y, s, () => {
    const p = 0.72 + 0.28 * Math.sin(t * 28);
    const sp = 0.45 + 0.55 * clamp(burstU, 0, 1);
    for (const d of SNEEZE_DROPS) {
      const rDist = (70 + d.dist * 215 * sp) * (0.94 + 0.06 * Math.sin(t * 14 + d.ph));
      const px = Math.cos(d.ang) * rDist;
      const py = Math.sin(d.ang) * rDist;
      disc(px, py, d.r * p, d.col, 3);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.72)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    [-0.28, -0.04, 0.22].forEach((a, i) => {
      const r0 = 86 + i * 16;
      const r1 = 175 + sp * 95;
      ctx.beginPath();
      ctx.moveTo(Math.cos(Math.PI + a) * r0, Math.sin(Math.PI + a) * r0);
      ctx.lineTo(Math.cos(Math.PI + a) * r1, Math.sin(Math.PI + a) * r1);
      ctx.stroke();
    });
  });
}

function drawMiniSunset(t, w, h, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#4f3274');
  g.addColorStop(0.38, '#d45e73');
  g.addColorStop(0.70, '#ffae63');
  g.addColorStop(1, '#ffe8a8');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  const sx = o.sunX !== undefined ? o.sunX : w * 0.72;
  const sy = o.sunY !== undefined ? o.sunY : h * 0.44;
  drawRadialGlow(sx, sy, w * 0.62, 'rgba(255,232,145,0.82)', 'rgba(255,190,100,0)');
  disc(sx, sy, w * 0.16, '#fff4bf', 0);

  ctx.fillStyle = 'rgba(255,244,188,0.16)';
  poly([[sx - 20, sy], [sx - w * 0.36, h], [sx - w * 0.12, h]], 'rgba(255,244,188,0.14)', 0);
  poly([[sx, sy], [sx + w * 0.04, h], [sx + w * 0.28, h]], 'rgba(255,244,188,0.17)', 0);

  ctx.fillStyle = '#6c4d70';
  ctx.beginPath();
  ctx.moveTo(-20, h);
  for (let x = -20; x <= w + 20; x += 28) {
    ctx.lineTo(x, h * 0.64 - Math.sin(x * 0.012 + 0.5) * (h * 0.045));
  }
  ctx.lineTo(w + 20, h);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#698544';
  ctx.fillRect(0, h * 0.72, w, h * 0.3);
  ctx.fillStyle = '#567036';
  ctx.fillRect(0, h * 0.84, w, h * 0.2);

  if (o.bush !== false) flowerBush(w * 0.18, h * 0.81, w / 680, t);
  trashCan(o.canX !== undefined ? o.canX : w * 0.78, o.canY !== undefined ? o.canY : h * 0.91, o.canS !== undefined ? o.canS : w / 520, t, {
    glint: true, heroGlow: 0.72, heroSparkles: !!o.sparkles,
  });
}

function drawPolaroid(cx, cy, w, h, rot, label, drawPhoto, o = {}) {
  at(cx, cy, o.scale || 1, () => {
    const pad = o.pad || 22;
    const chin = o.chin || 96;
    const pw = w - pad * 2;
    const ph = h - pad - chin;
    ctx.fillStyle = 'rgba(8,6,18,0.36)';
    ctx.beginPath();
    ctx.roundRect(-w / 2 + 12, -h / 2 + 16, w, h, 14);
    ctx.fill();
    box(-w / 2, -h / 2, w, h, 12, '#faf5ea', 8);
    W(() => {
      ctx.beginPath();
      ctx.rect(-w / 2 + pad, -h / 2 + pad, pw, ph);
      ctx.clip();
      ctx.translate(-w / 2 + pad, -h / 2 + pad);
      drawPhoto(pw, ph);
    });
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = 6;
    ctx.strokeRect(-w / 2 + pad, -h / 2 + pad, pw, ph);
    if (label) {
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = `800 ${o.fontSize || 38}px 'Figtree', sans-serif`;
      ctx.fillStyle = '#2d253b';
      ctx.fillText(label, -w / 2 + pad + 8, h / 2 - chin * 0.50);
    }
    if (o.badgeX) {
      const bx = w / 2 - pad - 24, by = h / 2 - chin * 0.50;
      disc(bx, by, 21, '#e84855', 4);
      line([[bx - 8, by - 8], [bx + 8, by + 8]], 5.5, '#fff');
      line([[bx + 8, by - 8], [bx - 8, by + 8]], 5.5, '#fff');
    }
    if (o.heartDoodle) {
      heart(w / 2 - pad - 42, h / 2 - chin * 0.50, 0.44, LOVE, 0.16, 4);
    }
  }, rot);
}

function drawStringLights(t, yLeft, yMid, yRight) {
  ctx.save();
  ctx.strokeStyle = '#141216';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-60, yLeft);
  ctx.quadraticCurveTo(540, yMid, 1140, yRight);
  ctx.stroke();
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    const bx = lerp(-40, 1120, u);
    const by = (1 - u) * (1 - u) * yLeft + 2 * (1 - u) * u * yMid + u * u * yRight;
    const tw = 0.78 + 0.22 * Math.sin(t * 2.8 + i * 1.4);
    drawRadialGlow(bx, by + 18, 54 * tw, `rgba(255,216,130,${0.48 * tw})`, 'rgba(255,190,90,0)');
    box(bx - 5, by, 10, 12, 3, '#2d253b', 3);
    disc(bx, by + 18, 12, ['#ffe99c', '#ffd07d', '#fff4cc'][i % 3], 4);
  }
  ctx.restore();
}

function trashIconBubble(x, y, s, tx, ty) {
  if (s <= 0.01) return;
  at(x, y, s, () => {
    const dx = clamp((tx - x) * 0.35, -36, 36);
    box(-86, -74, 172, 148, 42, '#fffaf0', 8);
    poly([[dx - 22, 66], [dx + 22, 66], [clamp(tx - x, -80, 80), 116]], '#fffaf0', 7);
    ctx.fillStyle = '#fffaf0';
    ctx.fillRect(dx - 24, 52, 48, 22);
    at(0, 6, 0.96, () => {
      box(-32, -32, 64, 72, 8, '#dfe5ec', 6);
      line([[-14, -18], [-14, 24]], 5, '#6e7785');
      line([[0, -18], [0, 24]], 5, '#6e7785');
      line([[14, -18], [14, 24]], 5, '#6e7785');
      box(-40, -44, 80, 14, 6, '#c7ced8', 6);
      box(-14, -56, 28, 12, 5, '#c7ced8', 5);
      line([[-44, -44], [44, 42]], 13, '#ffffff');
      line([[-44, -44], [44, 42]], 8.5, '#e83e4c');
      line([[44, -44], [-44, 42]], 13, '#ffffff');
      line([[44, -44], [-44, 42]], 8.5, '#e83e4c');
    });
  });
}

function drawFork(s = 1, pasta = true, rot = 0) {
  at(0, 0, s, () => {
    line([[0, 0], [0, -78]], 14, '#141216');
    line([[0, 0], [0, -78]], 7, '#d3dbe3');
    poly([[-16, -78], [16, -78], [13, -104], [-13, -104]], '#d3dbe3', 5);
    [-11, 0, 11].forEach(dx => line([[dx, -100], [dx, -124]], 5, '#141216'));
    if (pasta) {
      oval(0, -112, 20, 12, '#f5c256', 4.5, 0.14);
      line([[-10, -114], [10, -108]], 4, '#b86d24');
      line([[-8, -107], [8, -115]], 4, '#b86d24');
    }
  }, rot);
}

function drawBistro(t, warmU = 0) {
  ctx.fillStyle = '#5a2631';
  ctx.fillRect(-440, -400, 1960, 2800);
  ctx.fillStyle = 'rgba(255,215,190,0.045)';
  for (let i = 0; i < 20; i++) ctx.fillRect(-440 + i * 100, -400, 44, 2800);

  if (warmU > 0.01) {
    drawRadialGlow(540, 1120, 860, `rgba(255,148,142,${0.26 * warmU})`, 'rgba(255,148,142,0)');
  }

  const fy = 1480;
  box(-440, fy - 245, 1960, 260, 0, '#3e1e26', 7);
  for (let i = 0; i < 11; i++) {
    box(-410 + i * 180, fy - 210, 144, 180, 10, 'rgba(0,0,0,0.16)', 5);
  }
  box(-440, fy - 262, 1960, 26, 0, '#8c5c3e', 6);
  ctx.fillStyle = '#2d161d';
  ctx.fillRect(-440, fy, 1960, 900);

  W(() => {
    const wx = 540, wy = 695, ww = 490, wh = 345;
    box(wx - ww / 2 - 20, wy - 20, ww + 40, wh + 40, 12, '#e6d4b5', 7);
    W(() => {
      ctx.beginPath();
      ctx.rect(wx - ww / 2, wy, ww, wh);
      ctx.clip();
      const wg = ctx.createLinearGradient(0, wy, 0, wy + wh);
      wg.addColorStop(0, '#0f1636');
      wg.addColorStop(1, '#2a3769');
      ctx.fillStyle = wg;
      ctx.fillRect(wx - ww / 2, wy, ww, wh);
      drawStars(t, 0.85);
      disc(wx - 115, wy + 74, 30, '#fff2c9', 0);
      for (const b of CITY_BLDG) {
        const bx = wx - ww / 2 + b.x;
        ctx.fillStyle = '#181c36';
        ctx.fillRect(bx, wy + wh - b.h, b.w, b.h + 10);
        b.wins.forEach((on, k) => {
          if (on) {
            ctx.fillStyle = '#ffe08a';
            ctx.fillRect(bx + 8 + (k % 2) * 14, wy + wh - b.h + 14 + Math.floor(k / 2) * 20, 7, 10);
          }
        });
      }
      ctx.fillStyle = 'rgba(255,214,150,0.08)';
      poly([[wx - 80, wy], [wx + 20, wy], [wx - 90, wy + wh], [wx - 190, wy + wh]], 'rgba(255,255,255,0.07)', 0);
    });
    line([[wx, wy], [wx, wy + wh]], 9, '#e6d4b5');
    line([[wx - ww / 2, wy + wh * 0.56], [wx + ww / 2, wy + wh * 0.56]], 9, '#e6d4b5');
    [-1, 1].forEach(d => {
      poly([
        [wx + d * (ww / 2 + 44), wy - 36],
        [wx + d * ww * 0.24, wy - 36],
        [wx + d * ww * 0.42, wy + wh * 0.58],
        [wx + d * (ww / 2 + 10), wy + wh + 36],
        [wx + d * (ww / 2 + 54), wy + wh + 36],
      ], '#7d283d', 6);
    });
  });

  [[160, 910, -0.04], [920, 910, 0.04]].forEach(([px, py, pr]) => {
    at(px, py, 1, () => {
      box(-64, -76, 128, 152, 8, '#f0e2c8', 6);
      box(-50, -62, 100, 124, 4, '#6e3445', 4);
      heart(0, 4, 0.62, '#ff8096', 0, 4);
    }, pr);
  });

  drawLamp(180, 560, t, '#9e3e38');
  drawLamp(900, 560, t + 1.1, '#9e3e38');
}

function drawChairBack(x, y, s = 1) {
  at(x, y, s, () => {
    box(-108, -162, 216, 200, 44, '#592e29', 8);
    box(-86, -138, 172, 150, 28, '#7a3c35', 5);
  });
}

function drawPastaPlate(x, y, s, t, eaten = 0) {
  at(x, y, s, () => {
    oval(0, 6, 118, 28, 'rgba(10,8,16,0.2)', 0);
    oval(0, 0, 118, 26, '#fffdf7', 6.5);
    oval(0, -2, 88, 18, '#efe8da', 4);
    const sc = 1 - eaten * 0.25;
    at(0, -8, sc, () => {
      oval(0, -6, 68, 26, '#f6c453', 5.5);
      line([[-44, -10], [28, -14], [48, -2]], 5, '#c98026');
      line([[-32, 0], [18, -4], [42, 6]], 5, '#c98026');
      disc(-20, -14, 15, '#c73b32', 4.5);
      disc(18, -10, 16, '#c73b32', 4.5);
      disc(0, -24, 13, '#c73b32', 4.5);
      oval(0, -34, 12, 6, '#4f8f4b', 3, -0.3);
    });
    for (const i of STEAM_WISPS) {
      const u = posMod(t * 0.65 + i / 3, 1);
      ctx.strokeStyle = `rgba(255,248,236,${0.46 * (1 - u)})`;
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      const sx = (i - 1) * 28 + Math.sin(t * 3 + i * 2) * 8;
      ctx.moveTo(sx, -40 - u * 64);
      ctx.quadraticCurveTo(sx + 10, -56 - u * 64, sx - 4, -76 - u * 64);
      ctx.stroke();
    }
  });
}

function drawWineGlass(x, y, s) {
  at(x, y, s, () => {
    oval(0, 0, 26, 8, '#e3eef7', 4.5);
    line([[0, -2], [0, -54]], 7, '#141216');
    line([[0, -2], [0, -54]], 3.5, '#e3eef7');
    ctx.fillStyle = 'rgba(232,244,255,0.72)';
    ctx.beginPath();
    ctx.moveTo(-26, -106);
    ctx.lineTo(26, -106);
    ctx.quadraticCurveTo(28, -50, 0, -50);
    ctx.quadraticCurveTo(-28, -50, -26, -106);
    ctx.closePath();
    ctx.fill();
    ink(5);
    ctx.stroke();
    ctx.fillStyle = '#8f2438';
    ctx.beginPath();
    ctx.moveTo(-22, -82);
    ctx.lineTo(22, -82);
    ctx.quadraticCurveTo(22, -55, 0, -55);
    ctx.quadraticCurveTo(-22, -55, -22, -82);
    ctx.closePath();
    ctx.fill();
    line([[-15, -96], [-12, -68]], 4, 'rgba(255,255,255,0.65)');
  });
}

function drawCandle(x, y, t, s = 1, warmBoost = 0) {
  at(x, y, s, () => {
    oval(0, 4, 34, 10, '#c99b44', 5);
    box(-14, -76, 28, 76, 6, '#f7efe0', 5);
    poly([[-10, -76], [-2, -58], [6, -76]], '#fff9eb', 0);
    line([[0, -76], [0, -88]], 4, '#141216');
    const fl = Math.sin(t * 14) * 4;
    drawRadialGlow(0, -104, 195 + warmBoost * 80, `rgba(255,198,108,${0.48 + warmBoost * 0.14})`, 'rgba(255,180,90,0)');
    ctx.fillStyle = '#ff9838';
    ctx.beginPath();
    ctx.moveTo(0, -82);
    ctx.quadraticCurveTo(-20, -102, fl * 0.4, -134 + Math.sin(t * 19) * 5);
    ctx.quadraticCurveTo(20, -102, 0, -82);
    ctx.closePath();
    ctx.fill();
    ink(4);
    ctx.stroke();
    oval(0, -98, 7, 13, '#fff6b8', 0);
  });
}

function drawTablePhone(x, y, litU, t) {
  at(x, y, 1, () => {
    poly([[-64, -18], [52, -18], [80, 26], [-48, 26]], '#1f1e28', 6);
    poly([[-52, -13], [44, -13], [67, 20], [-39, 20]], litU > 0.05 ? '#c6f2ff' : '#323a4f', 0);
    if (litU > 0.05) {
      for (let i = 0; i < 3; i++) {
        const ru = posMod(t * 2.8 + i / 3, 1);
        ctx.strokeStyle = `rgba(145,232,255,${0.78 * (1 - ru) * litU})`;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.ellipse(8, 2, 56 + ru * 105, 16 + ru * 34, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.save();
      const cg = ctx.createLinearGradient(8, 8, 8, -620);
      cg.addColorStop(0, `rgba(145,235,255,${0.62 * litU})`);
      cg.addColorStop(0.45, `rgba(145,235,255,${0.26 * litU})`);
      cg.addColorStop(1, 'rgba(145,235,255,0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.moveTo(-46, 0);
      ctx.lineTo(64, 0);
      ctx.lineTo(295, -620);
      ctx.lineTo(-275, -620);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  });
}

function drawDinnerTable(t, o = {}) {
  const ty = 1545;
  ctx.fillStyle = '#f2e8d6';
  ctx.fillRect(-440, ty, 1960, 820);
  ctx.fillStyle = '#dfd2bc';
  ctx.fillRect(-440, ty + 78, 1960, 740);
  ctx.fillStyle = 'rgba(20,18,22,0.08)';
  for (let i = 0; i < 12; i++) ctx.fillRect(-380 + i * 160, ty + 90, 26, 730);
  line([[-440, ty], [1520, ty]], 7, '#141216');
  line([[-440, ty + 78], [1520, ty + 78]], 6, '#141216');

  drawWineGlass(195, ty + 16, 1.0);
  drawWineGlass(885, ty + 16, 1.0);
  drawPastaPlate(340, ty + 20, 0.98, t, o.eaten || 0);
  drawPastaPlate(740, ty + 20, 0.98, t, o.eaten || 0);
  if (o.droppedFork) {
    at(690, ty + 22, 0.85, () => drawFork(0.85, false, -1.2));
  }
  drawCandle(o.candleX || 515, ty + 6, t, 0.95, o.warm || 0);
  if (o.phone) {
    drawTablePhone(650, ty + 26, o.phoneLit || 0, t);
  }
}

// ===== SCENES: PART 2 (10.73 -> 21.87) =====

function s07(t) {
  const prog = rango(t, 10.80, B.fortysix);
  const n = Math.min(46, Math.max(1, 1 + Math.floor(prog * 45.99)));
  const locked = n >= 46;
  const frac = posMod(prog * 45.99, 1);
  const sh = locked ? shakeAt(t, B.fortysix, 0.28, 12) : null;

  W(() => {
    cam(t, 10.73, 12.74, 1.00, 1.05, 1235, sh);
    fillSky([[0, '#1e1638'], [0.55, '#342454'], [1, '#23183b']]);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 3;
    for (let x = -400; x <= 1480; x += 90) line([[x, -400], [x, 2320]], 3, 'rgba(255,255,255,0.05)');
    for (let y = -360; y <= 2320; y += 90) line([[-440, y], [1520, y]], 3, 'rgba(255,255,255,0.05)');
    for (const d of GRID_DOTS) {
      const py = posMod(d.y - t * 28 * d.sp, 2000) - 80;
      ctx.fillStyle = `rgba(210,175,255,${0.08 + 0.05 * Math.sin(t * 2 + d.ph)})`;
      ctx.beginPath();
      ctx.arc(d.x + Math.sin(t * d.sp + d.ph) * 20, py, d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    BLINK_CARDS.forEach((c, idx) => {
      const popU = easeOutBack(rango(t, 10.76 + idx * 0.06, 11.02 + idx * 0.06));
      const shotNum = locked ? c.num : Math.max(1, n - (3 - idx));
      const wob = locked ? 0 : Math.sin(t * 26 + idx * 2) * 0.014;
      const bounce = locked ? 1.0 : 0.985 + 0.03 * (1 - frac);

      drawPolaroid(c.cx, c.cy, 412, 488, c.rot + wob, `#${shotNum}`, (pw, ph) => {
        drawMiniSunset(t + idx * 0.4, pw, ph, { canX: pw * 0.78, canY: ph * 0.92, canS: 0.78, bush: true });
        W(() => {
          const smear = c.kind === 2 ? Math.sin(t * 18) * 10 : 0;
          if (c.kind === 2) {
            ctx.save();
            ctx.globalAlpha = 0.28;
            ctx.translate(154 + smear + 14, 246);
            ctx.scale(0.95, 0.95);
            drawCuteHead({ ...HER, expr: 'grumpy', blink: 1 });
            ctx.restore();
          }
          ctx.translate(148 + smear, 312);
          ctx.scale(0.96, 0.96);
          drawCuteTorso(HER.bodyCol, '#fff', 'hoodie', null, 1);
          ctx.save();
          ctx.translate(0, -142);
          ctx.rotate(c.kind === 1 ? 0.16 : (c.kind === 3 ? -0.18 : 0.04 * Math.sin(t * 3 + idx)));
          drawCuteHead({
            ...HER,
            expr: c.kind === 0 ? 'sleep' : (c.kind === 1 ? 'angry' : (c.kind === 3 ? 'shock' : 'grumpy')),
            blink: 1,
          });
          if (HER.onHead) HER.onHead();
          ctx.restore();
          if (c.kind === 0 || c.kind === 3) {
            line([[-34, -142], [-18, -138]], 6, '#141216');
            line([[18, -138], [34, -142]], 6, '#141216');
          }
        });
        if (!locked && idx === n % 4) {
          ctx.fillStyle = `rgba(255,255,245,${0.32 * (1 - frac)})`;
          ctx.fillRect(0, 0, pw, ph);
        }
      }, { scale: popU * bounce, pad: 20, chin: 94, fontSize: 38, badgeX: locked });
    });
  });

  const bump = locked ? pop(t, B.fortysix, 0.24) : 1 + 0.1 * (1 - frac);
  drawBadgeBox(540, 540, [
    { text: `${n} / 47`, font: "800 84px 'Figtree', sans-serif", size: 84, color: locked ? '#ff6a5a' : '#ffc94a' },
  ], { shadow: true, minW: 410, scale: bump });
}

function s08(t) {
  const snz = t >= B.sneeze - 0.08;
  const slideU = easeOut3(rango(t, 12.42, 12.78));
  const burstU = rango(t, B.sneeze - 0.08, B.sneeze + 0.34);
  const sh = snz ? shakeAt(t, B.sneeze - 0.08, 0.40, 18) : { x: Math.sin(t * 50) * 3 * rango(t, 12.9, 13.31), y: 0 };
  const z = snz ? lerp(1.00, 1.09, easeOutBack(rango(t, B.sneeze - 0.08, B.sneeze + 0.22))) : lerp(0.98, 1.02, rango(t, 12.42, 13.31));

  W(() => {
    applyCam(ctx, z, 540, 1255, sh);
    drawBurst(t * (snz ? 0.9 : 0.35), '#4d1b28', '#7d3034', 540, 1235);
    drawRadialGlow(540, 1235, 620, snz ? 'rgba(255,212,115,0.52)' : 'rgba(255,195,115,0.34)', 'rgba(255,180,90,0)');
    drawBokeh(t, '255,224,148');

    const dy = (1 - slideU) * 230;
    const rot = snz ? -0.025 + Math.sin(t * 2.2) * 0.008 : Math.sin(t * 14) * 0.012 * rango(t, 12.9, 13.31);
    drawPolaroid(540, 1235 + dy, 766, 916, rot, '#47', (pw, ph) => {
      drawMiniSunset(t, pw, ph, { sunX: 540, sunY: 270, canX: 598, canY: 668, canS: 1.15, bush: false, sparkles: true });

      if (snz) {
        W(() => {
          ctx.translate(310, 385);
          for (let i = 0; i < 16; i++) {
            const ang = i * (Math.PI * 2 / 16) + t * 0.3;
            ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.22)' : 'rgba(255,232,140,0.18)';
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.arc(0, 0, 620, ang, ang + 0.14);
            ctx.closePath();
            ctx.fill();
          }
        });
      }

      W(() => {
        ctx.translate(310, 665);
        ctx.scale(1.62, 1.62);
        drawCuteTorso(HER.bodyCol, '#fff', 'hoodie', null, 1);
      });

      W(() => {
        ctx.translate(snz ? 302 : 318, snz ? 378 : 394);
        ctx.scale(2.04, 2.04);
        drawSneezeHead(t, 0, snz);
      });

      if (snz) {
        drawSneezeSpray(255, 452, 1.05, t, burstU);
        sparkle(602, 412, 34 * (0.7 + 0.3 * Math.sin(t * 7)), '#fff8c4', t * 2);
      } else {
        const inhale = rango(t, 12.75, 13.31);
        ctx.strokeStyle = `rgba(255,255,255,${0.5 * inhale})`;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(318, 394, 240 - inhale * 42, 0, Math.PI * 2);
        ctx.stroke();
      }
    }, { pad: 28, chin: 162, fontSize: 66, heartDoodle: snz });
  });
}

function s09(t) {
  const petalU = rango(t, 14.00, 14.88);
  W(() => {
    cam(t, 14.00, 14.88, 1.00, 1.03, 1210);
    fillSky([[0, '#171738'], [0.46, '#2f275c'], [0.82, '#5a3b69'], [1, '#784e6f']]);
    drawBokeh(t * 0.4, '255,204,168');
    drawRadialGlow(540, 1260, 560, 'rgba(200,155,225,0.18)', 'rgba(200,155,225,0)');

    seat(540, 1745, 2.24, { ...dead(HER), blink: 0, frontArm: armTo('front', -84, 0), backArm: armTo('back', 84, 0) });

    oval(lerp(720, 390, petalU), lerp(1040, 1620, petalU) + Math.sin(petalU * 7) * 28, 22, 13, '#ff8fa0', 5, petalU * 5.2);

    ctx.fillStyle = '#181428';
    ctx.beginPath();
    ctx.moveTo(-440, 2320);
    for (let x = -440; x <= 1520; x += 64) {
      ctx.lineTo(x, 1825 - Math.abs(Math.sin(x * 0.011)) * 68);
    }
    ctx.lineTo(1520, 2320);
    ctx.closePath();
    ctx.fill();
  });
}

function s10(t) {
  const beatB = t >= B.swears - 0.08;
  const didHit = t >= B.did - 0.06;
  const snapPop = beatB ? easeOutBack(rango(t, B.swears - 0.08, B.swears + 0.16)) : 0;
  const glow = beatB ? 0.55 + 0.45 * Math.sin(t * 14) : 0;
  const sh = shakeAt(t, B.swears, 0.18, 7);

  W(() => {
    cam(t, 14.56, 17.27, 1.00, 1.08, 1255, sh);
    drawParkBg(t, DUSK_PARK, { sunX: 165, sunY: 960, sunR: 60, lamp: 105, fenceY: 1455, path: true });
    drawStringLights(t, 660, 745, 650);

    drawByDepth([
      [1495, () => trashCan(150, 1495, 0.52, t, { glint: false })],
      [1705, () => who(325, 1705, 1.40, {
        ...HER,
        facing: 1,
        expr: beatB ? 'grumpy' : 'angry',
        lookX: 1,
        bodyLean: beatB ? 0.02 : 0.06,
        frontArm: armTo('front', -84, -20),
        backArm: beatB ? armTo('back', 84, -22) : armTo('back', 156, -118, 22),
        holdBack: beatB ? null : () => uprightPhone(0.92, '#4a7fa8', 0.22, -0.22),
      })],
      [1706, () => who(760, 1705 - (beatB ? Math.sin(clamp(snapPop, 0, 1) * Math.PI) * 18 : 0), 1.40, {
        ...HIM,
        facing: -1,
        expr: beatB ? 'happy' : 'shock',
        lookX: didHit ? -1 : 1,
        blink: beatB && t > B.swears + 0.16 && t < B.swears + 0.28 ? 1 : 0,
        sweat: !beatB || didHit ? 1 : 0,
        walkPhase: t * 1.4,
        bodyLean: beatB ? 0 : -0.06,
        frontArmBehind: beatB,
        frontArm: beatB ? armTo('front', -112, -18, -16) : armTo('front', -94, -112, -26),
        holdFront: beatB ? () => uprightPhone(0.88, '#8fe0ff', glow, -0.32) : null,
        backArm: beatB ? armTo('back', 120, -208, 26) : armTo('back', 108, -124, 24),
      })],
    ]);

    if (!beatB && t >= B.delete - 0.14) {
      trashIconBubble(335, 925, pop(t, B.delete - 0.14, 0.25), 325, 1110);
    }
    if (beatB) {
      const sp = pop(t, B.swears - 0.04, 0.28);
      sparkle(638, 1082, 24 * sp, '#fff9d6', t * 3);
      sparkle(868, 1060, 18 * sp, '#fff9d6', -t * 2.4);
      if (glow > 0.1) {
        drawRadialGlow(920, 1485, 125 * glow, `rgba(145,235,255,${0.48 * glow})`, 'rgba(145,235,255,0)');
      }
    }
    drawNearGrass(t, DUSK_PARK.blade);
  });
}

function s11(t) {
  const lit = t >= B.lights - 0.04;
  const litU = smooth(rango(t, B.lights - 0.04, B.lights + 0.16));
  const sh = shakeAt(t, B.lights, 0.30, 13);

  W(() => {
    cam(t, 16.95, 18.77, 1.00, 1.09, 1245, sh);
    drawBistro(t, 0);
    drawChairBack(295, 1520, 1.0);
    drawChairBack(785, 1520, 1.0);

    seat(295, 1520, 1.36, {
      ...HER,
      facing: 1,
      expr: lit ? 'grumpy' : 'happy',
      lookX: 1,
      lookY: lit ? 1 : 0,
      frontArm: armTo('front', -76, -12),
      backArm: lit ? armTo('back', 92, -104, 22) : armTo('back', 102, -88 + Math.sin(t * 4) * 6, 22),
      holdBack: () => drawFork(0.86, true, 0.18),
    });

    seat(785, 1520, 1.36, {
      ...HIM,
      facing: -1,
      expr: lit ? 'shock' : 'happy',
      lookX: 1,
      lookY: lit ? 1 : 0,
      sweat: lit ? 1 : 0,
      walkPhase: t * 2.1,
      bodyLean: lit ? 0.10 : 0,
      frontArm: armTo('front', -76, -12),
      backArm: lit ? armTo('back', 106, 22, 18) : armTo('back', 102, -88 + Math.sin(t * 4 + 1) * 6, 22),
      holdBack: lit ? null : () => drawFork(0.86, true, 0.18),
    });

    drawDinnerTable(t, { candleX: 515, phone: true, phoneLit: litU, droppedFork: lit });

    if (lit) {
      drawRadialGlow(785, 1210, 260, `rgba(145,235,255,${0.28 * litU})`, 'rgba(145,235,255,0)');
    }
  });
}

function s12(t) {
  const lockPop = t >= B.lock - 0.06;
  const punch = lockPop ? 1.0 + 0.055 * easeOutBack(rango(t, B.lock - 0.06, B.lock + 0.22)) : 1.0;
  const sheenU = rango(t, B.lock - 0.08, B.lock + 0.48);
  const sh = shakeAt(t, B.lock, 0.24, 9);

  W(() => {
    cam(t, 18.45, 20.27, 1.00, 1.06, 1215, sh);
    drawBurst(t * 0.55, '#1d214a', '#522960', 540, 1215);
    drawBokeh(t, '255,190,225');
    [[118, 920, 0.65], [962, 1020, 0.72], [116, 1510, 0.58], [968, 1560, 0.68]].forEach(([hx, hy, hs], i) => {
      heart(hx, hy + Math.sin(t * 2.6 + i) * 20, hs, i % 2 ? '#ffd0da' : '#ff6d87', Math.sin(t * 1.8 + i) * 0.16, 5);
    });

    drawViewerPhone(540, 1215, punch, 0.022 + Math.sin(t * 1.8) * 0.006, (sw, shH) => {
      drawMiniSunset(t, sw, shH, { sunX: 390, sunY: 420, canX: 468, canY: 912, canS: 1.05, bush: false, sparkles: true });

      W(() => {
        ctx.translate(238, 882);
        ctx.scale(1.66, 1.66);
        drawCuteTorso(HER.bodyCol, '#fff', 'hoodie', null, 1);
      });
      W(() => {
        ctx.translate(235, 598);
        ctx.scale(1.94, 1.94);
        drawSneezeHead(t, 1.4, true);
      });
      drawSneezeSpray(205, 672, 0.96, t, 1);

      const topG = ctx.createLinearGradient(0, 0, 0, 340);
      topG.addColorStop(0, 'rgba(18,14,38,0.68)');
      topG.addColorStop(1, 'rgba(18,14,38,0)');
      ctx.fillStyle = topG;
      ctx.fillRect(0, 0, sw, 340);

      at(sw / 2, 92, lockPop ? 1 + 0.25 * Math.sin(clamp(rango(t, B.lock - 0.06, B.lock + 0.22), 0, 1) * Math.PI) : 1, () => {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 5.5;
        ctx.beginPath();
        ctx.arc(0, -10, 11, Math.PI, 0);
        ctx.stroke();
        box(-16, -8, 32, 26, 6, '#ffffff', 0);
      });
      word('Saturday', sw / 2, 150, 30, 'rgba(255,255,255,0.92)');
      ctx.save();
      ctx.font = "800 128px 'Figtree', sans-serif";
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(14,12,28,0.34)';
      ctx.fillText('7:42', sw / 2 + 4, 246);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('7:42', sw / 2, 240);
      ctx.restore();

      [[94, 898], [sw - 94, 898]].forEach(([bx, by], i) => {
        disc(bx, by, 40, 'rgba(20,18,32,0.58)', 0);
        if (i === 0) {
          box(-9, -8, 18, 24, 4, '#fff', 0);
          poly([[-13, -18], [13, -18], [9, -8], [-9, -8]], '#fff', 0);
        } else {
          at(bx, by, 1, () => {
            box(-19, -12, 38, 26, 6, '#fff', 0);
            disc(0, 1, 7, '#1d1b28', 0);
          });
        }
      });
      disc(94, 898, 40, 'rgba(20,18,32,0.58)', 0);
      at(94, 898, 1, () => {
        box(-8, -6, 16, 22, 4, '#fff', 0);
        poly([[-13, -17], [13, -17], [8, -6], [-8, -6]], '#fff', 0);
      });
      const hb = 0.70 + 0.08 * Math.sin(t * 7);
      heart(sw / 2, 898, hb, LOVE, 0, 5);
      box(sw / 2 - 92, 964, 184, 9, 5, 'rgba(255,255,255,0.68)', 0);

      if (sheenU > 0 && sheenU < 1) {
        const sx = lerp(-240, sw + 240, sheenU);
        ctx.fillStyle = 'rgba(255,255,255,0.34)';
        poly([[sx, 0], [sx + 110, 0], [sx - 180, shH], [sx - 290, shH]], 'rgba(255,255,255,0.32)', 0);
      }
    });
  });
}

function s13(t) {
  const loveU = t >= B.loves - 0.12;
  const warmU = smooth(rango(t, B.great2 - 0.10, B.great2 + 0.30));
  const soft = t >= B.great2 - 0.08;
  const centerHeart = pop(t, B.great2 - 0.06, 0.32);

  W(() => {
    cam(t, 19.95, 21.87, 1.02, 1.13, 1225);
    drawBistro(t, warmU);
    drawChairBack(315, 1520, 1.0);
    drawChairBack(765, 1520, 1.0);

    if (loveU) {
      hearts(t, 765, 1110, 5, 0.70);
    }

    seat(315, 1520, 1.38, soft ? {
      ...HER,
      facing: 1,
      expr: 'happy',
      lookX: 1,
      blink: t > B.great2 + 0.28 && t < B.great2 + 0.42 ? 1 : 0,
      bodyLean: 0.055 * warmU,
      frontArm: armTo('front', -76, -12),
      backArm: armTo('back', 84, -22, 18),
    } : {
      ...dead(HER),
      facing: 1,
      blink: 0,
      frontArm: armTo('front', -76, -12),
      backArm: armTo('back', 84, -22, 18),
    });

    seat(765, 1520, 1.38, {
      ...HIM,
      facing: -1,
      expr: 'happy',
      lookX: 1,
      blink: Math.sin(t * 3.8) > 0.72 ? 1 : 0,
      bodyLean: 0.05,
      frontArm: armTo('front', -58, -68, -16),
      backArm: armTo('back', 124, -76, 20),
      holdBack: () => uprightPhone(0.86, '#ffb2c8', 0.52, 0.16),
    });

    drawDinnerTable(t, { candleX: 540, phone: false, eaten: 0.45, warm: warmU });

    if (soft && centerHeart > 0.01) {
      const pulse = 1 + 0.05 * Math.sin(t * 6);
      drawRadialGlow(540, 1105, 160 * centerHeart, 'rgba(255,112,142,0.42)', 'rgba(255,112,142,0)');
      heart(540, 1105 - warmU * 14, 0.96 * centerHeart * pulse, LOVE, Math.sin(t * 3) * 0.08, 6);
      sparkle(485, 1055, 18 * centerHeart, '#fff6c8', t * 2);
      sparkle(596, 1066, 15 * centerHeart, '#fff6c8', -t * 2);
    }
  });
}

SCENES.push(
  { start: 10.73, end: 12.74, fade: 0.30, fn: s07 },
  { start: 12.42, end: 14.32, fade: 0.08, fn: s08, cover: true },
  { start: 14.00, end: 14.88, fade: 0.05, fn: s09 },
  { start: 14.56, end: 17.27, fade: 0.08, fn: s10 },
  { start: 16.95, end: 18.77, fade: 0.22, fn: s11 },
  { start: 18.45, end: 20.27, fade: 0.08, fn: s12 },
  { start: 19.95, end: 21.87, fade: 0.08, fn: s13 },
);

FLASHES.push(
  [B.fortysix, 0.16, 0.14],
  [B.sneeze - 0.08, 0.28, 0.46],
  [B.lights, 0.24, 0.34],
  [B.lock, 0.16, 0.18],
);
