/* REVIEW: t=2.52s NO SOLO covered by wax seal and front hand hidden behind hair -> shifted NO SOLO left/smaller seal and moved front arm clear of hair; t=7.93s legless torso floating in doorway -> extended doorway down and switched to standing who() legs extending off bottom edge; t=10.40s/11.25s BUSTED stamp overlapping MIDNIGHT and hand covering 42:00 -> centered camera at py=960 with TV bezel at y=712 and lowered hand below 42:00 */
const WORDS_DATA = WORDS_JSON_PLACEHOLDER;

const B = {
  show: say('show'), boyfriend: say('boyfriend'),
  one: say('one'), rule: say('rule'), never: say('never'), watch: say('watch'), ahead: say('ahead'),
  home: say('home'), early: say('early'),
  living: say('living'), dark: say('dark'), hear: say('hear'), theme: say('theme'), song: say('song'),
  damn1: say('damn'),
  dives: say('dives'), remote: say('remote'),
  too: say('too'), late: say('late'), ep9w: say('episode'), nine: say('nine'),
  you4: say('you', 3), ep4w: say('episode', 1), four: say('four'),
  damn2: say('damn', 1),
  swears: say('swears'), fell: say('fell'), asleep: say('asleep'),
  five1: say('five'), straight: say('straight'), episodes: say('episodes'),
  sit: say('sit'), down: say('down'), anyway: say('anyway'),
  rewinds: say('rewinds'), ep5w: say('episode', 2), five2: say('five', 1),
  fakes: say('fakes'), gasp: say('gasp'), twist: say('twist'),
  worth: say('worth'), it: say('it'),
};

const RS = rng(20250919);
const POP_BURST = Array.from({ length: 24 }, () => ({
  vx: (RS() - 0.5) * 620,
  vy: -220 - RS() * 440,
  r: 10 + RS() * 11,
  rot: RS() * 6.28,
  vr: (RS() - 0.5) * 9,
  col: RS() > 0.35 ? '#fff3c4' : '#ffd573',
}));
const SPARKS = Array.from({ length: 16 }, () => ({
  a: RS() * 6.28, sp: 0.5 + RS() * 0.9, r: 5 + RS() * 8,
}));
const RUG_DIAMONDS = Array.from({ length: 7 }, (_, i) => i);

const lerpCol = (c1, c2, u) => {
  const k = clamp(u, 0, 1);
  const p = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const a = p(c1), b = p(c2);
  return `rgb(${Math.round(lerp(a[0], b[0], k))},${Math.round(lerp(a[1], b[1], k))},${Math.round(lerp(a[2], b[2], k))})`;
};

function popcornKernel(x, y, r, rot, col = '#fff3c4') {
  at(x, y, r / 14, () => {
    disc(-6, 2, 9, col, 4);
    disc(6, 2, 9, col, 4);
    disc(0, -6, 10, col, 4);
    disc(0, 1, 5, '#e8b95c', 0);
  }, rot);
}

function popcornBucket(s = 1, tilt = 0, overflow = 1) {
  at(0, 0, s, () => {
    if (overflow > 0) {
      [[-32, -52, 17], [-10, -64, 19], [16, -60, 18], [34, -48, 16], [-20, -40, 16], [6, -42, 18], [26, -34, 15]].forEach(([px, py, pr]) => {
        disc(px, py * overflow, pr, '#fff4cf', 4.5);
        disc(px + 2, py * overflow + 2, pr * 0.35, '#ebbc58', 0);
      });
    }
    poly([[-48, -46], [48, -46], [34, 42], [-34, 42]], '#f7f1de', 6);
    W(() => {
      ctx.beginPath();
      ctx.moveTo(-48, -46); ctx.lineTo(48, -46); ctx.lineTo(34, 42); ctx.lineTo(-34, 42);
      ctx.closePath(); ctx.clip();
      [-32, 0, 32].forEach(sx => poly([[sx - 9, -50], [sx + 9, -50], [sx + 7, 46], [sx - 7, 46]], '#d7283a', 0));
      box(-32, -16, 64, 30, 6, '#ffc94a', 4);
    });
    poly([[-48, -46], [48, -46], [34, 42], [-34, 42]], 'rgba(0,0,0,0)', 6);
  }, tilt);
}

function sodaCup(s = 1, tilt = 0) {
  at(0, 0, s, () => {
    line([[6, -46], [16, -90], [42, -98]], 13, '#141216');
    line([[6, -46], [16, -90], [42, -98]], 7, '#ff6a5a');
    poly([[-34, -46], [34, -46], [24, 40], [-24, 40]], '#f5efe2', 6);
    W(() => {
      ctx.beginPath();
      ctx.moveTo(-34, -46); ctx.lineTo(34, -46); ctx.lineTo(24, 40); ctx.lineTo(-24, 40);
      ctx.closePath(); ctx.clip();
      ctx.fillStyle = '#2a8fb0'; ctx.fillRect(-40, -14, 80, 26);
      ctx.fillStyle = '#ffc94a'; ctx.fillRect(-40, -20, 80, 6);
    });
    poly([[-34, -46], [34, -46], [24, 40], [-24, 40]], 'rgba(0,0,0,0)', 6);
    box(-40, -56, 80, 14, 6, '#f5efe2', 6);
  }, tilt);
}

function tvRemote(s = 1, rot = 0) {
  at(0, 0, s, () => {
    box(-26, -68, 52, 136, 14, '#2a2f3d', 6);
    disc(0, -44, 10, '#ff4d5a', 4);
    box(-14, -22, 28, 28, 8, '#464f66', 4);
    disc(0, -8, 6, '#c5d0e0', 0);
    [[-11, 22, '#7bea8a'], [11, 22, '#ffc94a'], [-11, 42, '#8fe0ff'], [11, 42, '#e2708a']].forEach(([bx, by, c]) => disc(bx, by, 6, c, 3));
  }, rot);
}

function groceryBag(s = 1, droop = 0) {
  at(0, 0, s, () => {
    W(() => {
      ctx.translate(-26, -74);
      ctx.rotate(-0.28);
      box(-17, -96, 34, 130, 17, '#e2a655', 6);
      [-64, -42, -20].forEach(sy => line([[-9, sy], [9, sy - 10]], 5, '#b87630'));
    });
    W(() => {
      ctx.translate(22, -62);
      const bend = droop * 1.48;
      line([[0, 20], [Math.sin(bend) * 32, -28 + droop * 24], [Math.sin(bend) * 68, -76 + droop * 102]], 22, '#141216');
      line([[0, 20], [Math.sin(bend) * 32, -28 + droop * 24], [Math.sin(bend) * 68, -76 + droop * 102]], 13, '#88c962');
      const lx = Math.sin(bend) * 74, ly = -82 + droop * 116;
      at(lx, ly, 1, () => {
        oval(-12, -10, 15, 11, '#4f9c46', 5, -0.4);
        oval(12, -10, 15, 11, '#63b551', 5, 0.4);
        oval(0, -18, 13, 14, '#7bc961', 5);
      }, droop * 1.7);
    });
    poly([[-54, -74], [54, -74], [48, 56], [-48, 56]], '#c99762', 7);
    poly([[-54, -74], [-36, -60], [-18, -74], [0, -60], [18, -74], [36, -60], [54, -74]], '#b4824f', 5);
    ctx.fillStyle = 'rgba(0,0,0,0.09)'; ctx.fillRect(10, -62, 36, 114);
    heart(0, -4, 0.44, '#e2708a', 0, 4);
  });
}

function keyRing(s = 1) {
  at(0, 0, s, () => {
    ctx.strokeStyle = '#141216'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ffc94a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.stroke();
    at(-10, 22, 1, () => { box(-6, 0, 12, 42, 4, '#ffd15c', 5); box(4, 24, 12, 8, 2, '#ffd15c', 4); box(4, 34, 9, 7, 2, '#ffd15c', 4); }, 0.35);
    at(14, 20, 1, () => { box(-6, 0, 12, 38, 4, '#e0a938', 5); box(-15, 22, 10, 8, 2, '#e0a938', 4); }, -0.25);
  });
}

function pottedPlant(x, g, s = 1, dark = 0) {
  at(x, g, s, () => {
    oval(0, 2, 54, 13, 'rgba(10,8,16,0.28)', 0);
    const leaf = lerpCol('#4f8f58', '#203b3a', dark);
    const leaf2 = lerpCol('#68ac6c', '#2a4d4c', dark);
    const pot = lerpCol('#c96f4a', '#5a332f', dark);
    [[-52, -165, -0.58], [48, -172, 0.56], [-18, -222, -0.18], [26, -206, 0.22], [0, -148, 0]].forEach(([lx, ly, r], i) => {
      line([[0, -82], [lx * 0.6, ly + 42], [lx, ly + 10]], 8, '#141216');
      at(lx, ly, 1, () => oval(0, 0, 32, 48, i % 2 ? leaf2 : leaf, 6, r));
    });
    poly([[-46, -84], [46, -84], [34, 0], [-34, 0]], pot, 7);
    box(-52, -104, 104, 26, 8, lerpCol('#d9805b', '#6b3f39', dark), 7);
  });
}

function coffeeTable(x, g, s = 1, dark = 0) {
  at(x, g, s, () => {
    oval(0, 6, 178, 16, 'rgba(10,8,16,0.32)', 0);
    const legCol = lerpCol('#6a452a', '#261a24', dark);
    const topCol = lerpCol('#96633d', '#3a2936', dark);
    line([[-126, -106], [-146, 0]], 18, '#141216'); line([[-126, -106], [-146, 0]], 10, legCol);
    line([[126, -106], [146, 0]], 18, '#141216'); line([[126, -106], [146, 0]], 10, legCol);
    box(-172, -138, 344, 38, 12, topCol, 7);
    ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fillRect(-156, -130, 312, 8);
  });
}

function sofaBack(x, g, s = 1, dark = 0) {
  at(x, g, s, () => {
    oval(0, 6, 420, 22, 'rgba(10,8,16,0.32)', 0);
    const baseCol = lerpCol('#c99235', '#423859', dark);
    const cushCol = lerpCol('#e0a846', '#544a72', dark);
    const legCol = lerpCol('#5e3b24', '#1d1626', dark);
    [-335, 310].forEach(lx => box(lx, -56, 26, 58, 6, legCol, 7));
    box(-365, -365, 730, 240, 50, baseCol, 8);
    [-168, 168].forEach(cx => {
      box(cx - 160, -352, 320, 212, 40, cushCol, 7);
      ctx.fillStyle = 'rgba(255,255,255,0.13)';
      ctx.beginPath(); ctx.roundRect(cx - 140, -336, 280, 32, 16); ctx.fill();
      [-76, 76].forEach(bx => disc(cx + bx, -254, 7, baseCol, 4));
    });
    box(-360, -182, 720, 92, 24, cushCol, 7);
  });
}

function sofaFront(x, g, s = 1, dark = 0) {
  at(x, g, s, () => {
    const armCol = lerpCol('#cf9838', '#453c5e', dark);
    const apronCol = lerpCol('#b88228', '#332b4a', dark);
    const legCol = lerpCol('#5e3b24', '#1d1626', dark);
    [-345, 318].forEach(lx => box(lx, -56, 28, 58, 6, legCol, 7));
    box(-360, -124, 720, 74, 18, apronCol, 7);
    [-165, 165].forEach(cx => {
      line([[cx - 140, -110], [cx + 140, -110]], 5, 'rgba(20,18,22,0.18)');
    });
    [-392, 322].forEach(ax => {
      box(ax, -264, 70, 198, 28, armCol, 8);
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.beginPath(); ctx.roundRect(ax + 12, -250, 46, 22, 10); ctx.fill();
    });
  });
}

function knittedBlanket(x, y, w, h, col = '#e2708a') {
  W(() => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y);
    ctx.quadraticCurveTo(x - w * 0.25, y - 22, x, y + 6);
    ctx.quadraticCurveTo(x + w * 0.25, y - 20, x + w / 2, y + 4);
    ctx.lineTo(x + w / 2 + 12, y + h);
    ctx.lineTo(x - w / 2 - 12, y + h);
    ctx.closePath();
    ctx.fill(); ink(8); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 6; ctx.setLineDash([12, 14]);
    for (let i = 1; i <= 3; i++) {
      const yy = y + (h / 4) * i;
      ctx.beginPath(); ctx.moveTo(x - w / 2 + 24, yy); ctx.lineTo(x + w / 2 - 24, yy); ctx.stroke();
    }
    ctx.setLineDash([]);
  });
}

function tvGlowCone(x0, y0, x1, yTop, yBot, a = 0.45, col = '77,224,255') {
  if (a <= 0.01) return;
  const g = ctx.createLinearGradient(x0, (yTop + yBot) / 2, x1, (yTop + yBot) / 2);
  g.addColorStop(0, `rgba(${col},${a})`);
  g.addColorStop(0.55, `rgba(${col},${a * 0.35})`);
  g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x0, y0 - 150); ctx.lineTo(x1, yTop); ctx.lineTo(x1, yBot); ctx.lineTo(x0, y0 + 170);
  ctx.closePath(); ctx.fill();
}

function livingRoom(t, o = {}) {
  const dark = o.dark || 0;
  const lampOn = o.lampOn || 0;
  const wall = lerpCol('#4b7470', '#0d152c', dark);
  const panel = lerpCol('#7d5135', '#1d1c36', dark);
  const rail = lerpCol('#b07c52', '#343658', dark);
  const floor = lerpCol('#96643f', '#1c182c', dark);
  drawRoom(t, {
    wall, panel, rail, floor, floorY: 1470,
    gx: lampOn > 0 ? 880 : 540, gy: 900,
    glow: dark > 0.6 ? 'rgba(65,120,200,0.10)' : 'rgba(255,216,145,0.34)',
  });

  poly([[-120, 1605], [1200, 1605], [1340, 1850], [-260, 1850]], lerpCol('#8c4952', '#261e38', dark), 7);
  RUG_DIAMONDS.forEach(i => {
    const rx = 20 + i * 172;
    poly([[rx, 1665], [rx + 60, 1720], [rx, 1775], [rx - 60, 1720]], lerpCol('#d9a441', '#383058', dark), 4);
  });

  const winSky = dark > 0.5 ? '#10183a' : '#ffd0a4';
  drawWindow(255, 685, 220, 300, winSky, lerpCol('#d46978', '#2a2f52', dark));
  if (dark > 0.5) {
    disc(215, 765, 28, '#f0ecd0', 0);
    [[295, 745], [320, 825], [205, 885]].forEach(([sx, sy]) => disc(sx, sy, 3.5, '#fff', 0));
  } else {
    drawSun(t, 255, 835, 38, '#fff4c8', 'rgba(255,220,130,0.45)');
  }

  at(595, 805, 1, () => {
    box(-92, -120, 184, 240, 10, lerpCol('#2b3648', '#15192e', dark), 7);
    box(-76, -104, 152, 208, 4, lerpCol('#e2708a', '#2c2748', dark), 4);
    disc(0, -14, 48, lerpCol('#fff0c4', '#4d4870', dark), 0);
    heart(0, -14, 0.52, lerpCol('#ff5d73', '#6b3350', dark), 0, 0);
    word('EP. 1', 0, 72, 34, lerpCol('#ffffff', '#6d7094', dark));
  });

  if (o.noLamp !== true) {
    const lx = o.lampX || 940, lg = o.lampG || 1615;
    if (lampOn > 0.01) {
      drawRadialGlow(lx, lg - 510, 480 * lampOn, `rgba(255,212,115,${0.55 * lampOn})`, 'rgba(255,190,85,0)');
    }
    at(lx, lg, 1, () => {
      oval(0, 2, 52, 12, 'rgba(10,8,16,0.32)', 0);
      box(-38, -22, 76, 22, 8, lerpCol('#b88b3a', '#39384a', dark), 6);
      line([[0, -22], [0, -520]], 12, '#141216');
      line([[0, -22], [0, -520]], 6, lerpCol('#d4a64c', '#4a4a64', dark));
      if (lampOn > 0.1) disc(0, -502, 26, '#fff5c2', 0);
      poly([[-44, -588], [44, -588], [76, -502], [-76, -502]], lerpCol('#f5e6c4', '#39405e', dark), 7);
    });
  }

  if (o.doorOpen) {
    box(800, 620, 320, 960, 4, '#241812', 8);
    if (o.hallwayLit) {
      const hg = ctx.createLinearGradient(810, 1000, 1080, 1000);
      hg.addColorStop(0, '#ffd485');
      hg.addColorStop(1, '#c98842');
      ctx.fillStyle = hg; ctx.fillRect(808, 628, 300, 944);
      poly([[808, 1572], [1100, 1572], [1100, 1860], [665, 1745]], 'rgba(255,215,125,0.20)', 0);
      poly([[995, 628], [1085, 650], [1085, 1565], [995, 1572]], '#7d4d32', 7);
    }
  }

  if (o.tvGlow > 0.01) {
    tvGlowCone(0, 1260, 960, 880, 1790, o.tvGlow * 0.42, '77,224,255');
  }
}

function hallway(t, o = {}) {
  const open = o.doorOpen || 0;
  ctx.fillStyle = '#394a5f'; ctx.fillRect(-440, -400, 1960, 2800);
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  for (let i = 0; i < 16; i++) ctx.fillRect(-440 + i * 124, -400, 56, 2800);
  drawRadialGlow(650, 980, 420, 'rgba(255,216,130,0.42)', 'rgba(255,200,100,0)');
  box(-440, 1340, 1960, 190, 0, '#2c3a4c', 7);
  box(-440, 1326, 1960, 22, 0, '#d8cfb8', 6);
  ctx.fillStyle = '#75533e'; ctx.fillRect(-440, 1525, 1960, 820);
  line([[-440, 1525], [1520, 1525]], 7, '#141216');
  poly([[-220, 1615], [1300, 1615], [1420, 1815], [-340, 1815]], '#8a3f4a', 7);
  line([[-240, 1645], [1320, 1645]], 6, '#e8cfa0');
  line([[-300, 1785], [1380, 1785]], 6, '#e8cfa0');

  box(130, 745, 340, 800, 12, '#e8dec8', 8);
  box(156, 770, 288, 760, 6, '#0a1228', 6);
  if (open > 0.01) {
    ctx.fillStyle = `rgba(63,210,255,${clamp(open * 1.4, 0, 1)})`;
    ctx.fillRect(156, 770, 288, 760);
    poly([[156, 1530], [156 + 260 * open, 1530], [720 * open + 220, 1820], [156, 1820]], `rgba(63,210,255,${0.48 * open})`, 0);
  }
  W(() => {
    const dw = 288 * (1 - open * 0.42);
    box(156, 770, dw, 760, 4, '#855234', 7);
    if (dw > 120) {
      box(184, 816, dw - 56, 260, 8, 'rgba(0,0,0,0.12)', 5);
      box(184, 1126, dw - 56, 350, 8, 'rgba(0,0,0,0.12)', 5);
      box(156 + dw / 2 - 52, 900, 104, 62, 10, '#f3c65e', 5);
      word('4B', 156 + dw / 2, 932, 40, '#3a2210');
      disc(156 + dw / 2, 1018, 9, '#2b2420', 3);
      disc(156 + dw - 34, 1218, 16, '#f3c65e', 5);
    }
  });
  poly([[118, 1555], [472, 1555], [500, 1625], [90, 1625]], '#b88a55', 6);
  word('HOME', 295, 1592, 26, '#4d3018');

  at(650, 995, 1, () => {
    box(-18, -14, 36, 56, 8, '#c99b44', 6);
    poly([[-26, -14], [26, -14], [38, -74], [-38, -74]], '#fff2c2', 6);
  });
  at(860, 910, 1, () => {
    box(-74, -104, 148, 208, 8, '#f5efe2', 7);
    box(-56, -86, 112, 172, 4, '#6aa0b5', 4);
    poly([[-56, 52], [-10, -24], [34, 24], [56, 0], [56, 86], [-56, 86]], '#3f6e5c', 0);
    disc(22, -48, 14, '#fff2b8', 0);
  });
  pottedPlant(925, 1625, 0.96, 0.1);
}

function tvBezelScreen(t, drawScreen, o = {}) {
  const glow = o.glowCol || '#3fc8ff';
  ctx.fillStyle = o.wall || '#0b1024';
  ctx.fillRect(-440, -400, 1960, 2800);
  drawRadialGlow(540, 1130, 740, o.aura || 'rgba(220,45,75,0.28)', 'rgba(0,0,0,0)');

  box(-120, 1575, 1320, 560, 12, '#3d2822', 8);
  box(-120, 1565, 1320, 40, 8, '#5b3c32', 8);
  [210, 870].forEach(kx => disc(kx, 1765, 14, '#d9a441', 5));
  box(470, 1535, 140, 54, 6, '#14151e', 7);
  box(340, 1565, 400, 22, 10, '#232533', 7);

  box(82, 712, 916, 846, 36, '#1b1d28', 10);
  W(() => {
    ctx.beginPath();
    ctx.roundRect(114, 744, 852, 782, 20);
    ctx.clip();
    ctx.fillStyle = o.screenBg || '#0f1526';
    ctx.fillRect(114, 744, 852, 782);
    ctx.translate(114, 744);
    if (drawScreen) drawScreen(852, 782);
  });
  W(() => {
    ctx.beginPath(); ctx.roundRect(114, 744, 852, 782, 20); ctx.clip();
    poly([[180, 744], [350, 744], [114, 1060], [114, 880]], 'rgba(255,255,255,0.055)', 0);
  });
  disc(540, 1542, 6, glow, 0);
}

function ruleScroll(t, sealU = 0) {
  box(-12, -16, 182, 26, 12, '#7d4f2e', 6);
  disc(-12, -3, 14, '#c99b44', 5);
  disc(170, -3, 14, '#c99b44', 5);
  box(0, 4, 158, 226, 6, '#f6eed8', 6);
  box(-10, 220, 178, 24, 12, '#7d4f2e', 6);
  disc(-10, 232, 13, '#c99b44', 5);
  disc(168, 232, 13, '#c99b44', 5);
  word('RULE #1', 79, 44, 30, '#141216');
  line([[22, 68], [136, 68]], 4, '#c99b44');
  box(38, 90, 82, 52, 8, '#28364d', 5);
  disc(79, 116, 12, '#8fe0ff', 0);
  ctx.strokeStyle = '#d7283a'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(79, 116, 44, 0, Math.PI * 2); ctx.stroke();
  line([[48, 147], [110, 85]], 10, '#d7283a');
  word('NO SOLO', 58, 194, 22, '#d7283a');
  if (sealU > 0.01) {
    at(132, 200, lerp(2.2, 1, easeOutBack(sealU)), () => {
      disc(0, 0, 18, '#c82032', 4);
      disc(0, 0, 12, '#e03545', 3);
      heart(0, 2, 0.18, '#ffd0da', 0, 0);
    });
  }
}

function s01(t) {
  const u = easeOut3(rango(t, 0, 0.44));
  const landed = t > 0.42;
  const sq = landed ? Math.sin(clamp((t - 0.42) / 0.36, 0, 1) * Math.PI * 2.5) * Math.exp(-(t - 0.42) * 5) * 28 : 0;
  const showPop = t > B.show;
  const lift = showPop ? easeOutBack(rango(t, B.show, B.show + 0.22)) : 0;
  const sh = shakeAt(t, 0.44, 0.34, 15);
  const zoom = lerp(1.46, 1.07, easeOut3(rango(t, 0, 0.56))) + 0.03 * rango(t, 0.56, 1.6);

  W(() => {
    applyCam(ctx, zoom, 540, 1255, sh);
    livingRoom(t, { dark: 0.08, lampOn: 0.45, tvGlow: showPop ? 0.36 + 0.1 * Math.sin(t * 16) : 0 });
    pottedPlant(105, 1620, 0.92, 0.05);
    if (t < 0.55) drawStreaks(t, 0.9 * (1 - u), 1);

    sofaBack(540, 1665 + sq * 0.28, 1.10, 0);

    const herX = lerp(-430, 340, u);
    const himX = lerp(1510, 740, u);
    const hipY = 1495 + sq;

    seat(herX, hipY, 1.28, {
      ...HER, facing: 1, expr: 'happy', lookX: 1,
      bodyLean: (1 - u) * 0.35 + lift * 0.06,
      backArm: armTo('back', 112, lerp(-110, -172, lift), 28),
      holdBack: () => popcornBucket(0.95, 0.14, 1),
      frontArm: armTo('front', -94, showPop ? -158 : -40, 22),
    });
    seat(himX, hipY, 1.28, {
      ...HIM, facing: -1, expr: 'happy', lookX: 1,
      bodyLean: (1 - u) * 0.35 + lift * 0.06,
      backArm: armTo('back', 112, lerp(-110, -172, lift), 28),
      holdBack: () => sodaCup(0.95, 0.12),
      frontArm: armTo('front', -94, showPop ? -150 : -40, 22),
    });

    sofaFront(540, 1665 + sq * 0.28, 1.10, 0);

    if (landed) {
      drawDust(330, 1670, rango(t, 0.42, 0.98), 0.95, '235,215,175');
      drawDust(750, 1670, rango(t, 0.42, 0.98), 0.95, '235,215,175');
      const pt = t - 0.42;
      if (pt < 1.1) {
        for (let i = 0; i < 16; i++) {
          const p = POP_BURST[i];
          const px = 540 + p.vx * pt * 0.72;
          const py = 1390 + p.vy * pt + 620 * pt * pt;
          if (py < 1890) popcornKernel(px, py, p.r, p.rot + p.vr * pt, p.col);
        }
      }
    }
    if (showPop) hearts(t, 540, 1110, 4, 0.78);

    box(-80, 1812, 1240, 200, 22, '#24171a', 8);
    W(() => { ctx.translate(540, 1818); ctx.rotate(1.42); tvRemote(0.86); });
  });

  if (showPop) badge(t, B.show, 'EP 1', '#ffc94a', 76, -0.02);
}

function s02(t) {
  const slammed = t > B.rule;
  const warned = t > B.ahead;
  const sh = shakeAt(t, B.rule, 0.30, 13);
  const sh2 = shakeAt(t, B.ahead, 0.28, 12);
  const s = { x: sh.x + sh2.x, y: sh.y + sh2.y };

  W(() => {
    cam(t, B.one - 0.05, B.home - 0.3, 1.00, 1.09, 1230, s);
    drawBurst(t, '#22183f', '#312456', 540, 1180);
    poly([[330, -200], [750, -200], [1080, 1730], [0, 1730]], 'rgba(255,226,145,0.14)', 0);
    ctx.fillStyle = '#18132c'; ctx.fillRect(-440, 1690, 1960, 700);
    oval(540, 1705, 500, 38, 'rgba(255,226,145,0.22)', 0);

    const sealU = rango(t, B.rule, B.rule + 0.26);
    const dart = t > B.watch ? (Math.sin(t * 11) > 0 ? 1 : -1) : 1;

    drawByDepth([
      [1690, () => who(265, 1690, 1.28, {
        ...HER, facing: 1,
        expr: warned ? 'angry' : (slammed ? 'angry' : 'grumpy'),
        bodyLean: slammed ? 0.05 : 0,
        backArm: armTo('back', 148, -182 + (slammed ? Math.sin(clamp((t - B.rule) / 0.2, 0, 1) * Math.PI) * 18 : 0), 34),
        holdBack: () => ruleScroll(t, sealU),
        frontArm: armTo('front', slammed ? -132 : -94, slammed ? -156 : -40, 26),
      })],
      [1692, () => who(815, 1690, 1.28, {
        ...HIM, facing: -1,
        expr: warned ? 'shock' : (t > B.never ? 'grumpy' : 'happy'),
        lookX: dart, sweat: t > B.watch ? 1 : 0, walkPhase: t * 1.4,
        backArm: armTo('back', 102, -214, 30),
        frontArm: armTo('front', -48, -56, 36),
        holdFront: () => tvRemote(0.92, -0.14),
      })],
    ]);

    if (slammed && t < B.rule + 0.45) {
      const ru = rango(t, B.rule, B.rule + 0.45);
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        line([[540 + Math.cos(a) * (80 + ru * 70), 1370 + Math.sin(a) * (80 + ru * 70)],
              [540 + Math.cos(a) * (120 + ru * 130), 1370 + Math.sin(a) * (120 + ru * 130)]], 9, '#ffc94a');
      }
    }
  });

  if (warned) stamp(t, B.ahead, 'SWORN OATH', '#ff5d73', -0.05);
}

function s03(t) {
  const walkU = rango(t, 3.88, B.early);
  const hx = lerp(795, 580, easeOut3(walkU));
  const openU = smooth(rango(t, B.early + 0.14, 5.02));
  const reached = t > B.home;
  const clickU = rango(t, B.early, B.early + 0.35);

  W(() => {
    cam(t, 3.88, 5.15, 1.00, 1.12, 1255, shakeAt(t, B.early, 0.22, 8));
    hallway(t, { doorOpen: openU * 0.46 });

    const reaching = reachTo(hx, 1690, 1.30, -1, 'back', lerp(495, 412, easeOut3(rango(t, B.home, B.early))), 1345, -18);
    who(hx, 1690, 1.30, {
      ...HER, facing: -1,
      expr: openU > 0.2 ? 'shock' : 'happy',
      moving: walkU < 0.99,
      walkPhase: (t - 3.88) * 12,
      bodyLean: walkU < 0.99 ? 0.06 : 0,
      frontArm: armTo('front', -76, -12, 26),
      holdFront: () => at(0, 12, 0.92, () => groceryBag(1, 0)),
      backArm: reached ? reaching : armTo('back', 84, -36, 22),
      holdBack: reached ? () => keyRing(0.85) : null,
    });

    if (openU > 0.05) {
      drawRadialGlow(410, 1300, 290 * openU, `rgba(77,224,255,${0.32 * openU})`, 'rgba(77,224,255,0)');
    }
    if (clickU > 0 && clickU < 1) {
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3 + 0.3;
        line([[408 + Math.cos(a) * (16 + clickU * 26), 1342 + Math.sin(a) * (16 + clickU * 26)],
              [408 + Math.cos(a) * (34 + clickU * 52), 1342 + Math.sin(a) * (34 + clickU * 52)]], 8, '#ffe28a');
      }
    }
  });

  badge(t, B.early, '5:30 PM', '#fff3c4', 70, 0.02);
}

function s04(t) {
  const songOn = t > B.hear - 0.1;
  const hitSong = t > B.song;
  const flicker = 0.78 + 0.22 * Math.sin(t * 21) + (t > B.dark && t < B.dark + 0.25 ? 0.35 : 0);
  const sh = shakeAt(t, B.song, 0.38, 13);

  W(() => {
    cam(t, 5.00, 7.60, 1.00, 1.09, 1250, sh);
    livingRoom(t, { dark: 0.96, lampOn: 0, tvGlow: flicker, doorOpen: 1, hallwayLit: 1 });
    pottedPlant(175, 1595, 0.85, 0.95);

    sofaBack(425, 1630, 0.92, 0.96);
    seat(425, 1485, 1.08, {
      ...HIM, facing: -1, expr: 'happy', lookX: 1, bodyLean: 0.14,
      backArm: armTo('back', 84, -76, 30),
      holdBack: () => popcornBucket(0.8, 0.1, 1),
      frontArm: armTo('front', -76, -24, 24),
    });
    drawRadialGlow(350, 1255, 195, 'rgba(77,224,255,0.28)', 'rgba(77,224,255,0)');
    sofaFront(425, 1630, 0.92, 0.96);

    drawByDepth([
      [1710, () => who(845, 1710, 1.22, {
        ...HER, facing: -1,
        expr: hitSong ? 'shock' : 'grumpy',
        lookX: 1,
        frontArm: armTo('front', -78, -14, 24),
        holdFront: () => at(0, 14, 0.86, () => groceryBag(1, 0)),
        backArm: armTo('back', 78, -32, 20),
        holdBack: () => keyRing(0.75),
      })],
    ]);

    box(-90, 960, 210, 980, 18, '#0b0e1c', 9);
    box(96, 980, 24, 620, 6, '#4de0ff', 0);

    if (songOn) {
      [0, 1, 2].forEach(i => {
        const u = posMod((t - B.hear) * 2.1 + i / 3, 1);
        ctx.strokeStyle = `rgba(90,228,255,${0.75 * (1 - u)})`;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(120, 1235, 80 + u * 480, -0.58, 0.58);
        ctx.stroke();
      });
      ['♪', '♫', '♪'].forEach((n, i) => {
        const u = posMod((t - B.hear) * 1.45 + i * 0.34, 1);
        const nx = 185 + u * 440;
        const ny = 1065 + Math.sin(u * 6 + i * 2) * 44 - u * 42;
        W(() => {
          ctx.globalAlpha = Math.sin(u * Math.PI);
          ctx.font = "800 84px 'Figtree', sans-serif";
          ctx.lineJoin = 'round'; ctx.lineWidth = 14; ctx.strokeStyle = '#141216';
          ctx.strokeText(n, nx, ny);
          ctx.fillStyle = i % 2 ? '#ffc94a' : '#72dcff';
          ctx.fillText(n, nx, ny);
        });
      });
    }
    if (hitSong) {
      at(410, 975, pop(t, B.song, 0.22), () => {
        ctx.font = "800 72px 'Figtree', sans-serif";
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round'; ctx.lineWidth = 18; ctx.strokeStyle = '#141216';
        ctx.strokeText('DUN-DUN!', 0, 0);
        ctx.fillStyle = '#ffc94a'; ctx.fillText('DUN-DUN!', 0, 0);
      }, -0.06);
    }
  });
}

function s05(t) {
  const droop = smooth(rango(t, B.damn1, B.damn1 + 0.36));
  W(() => {
    cam(t, 7.45, 8.65, 1.00, 1.05, 1120);
    ctx.fillStyle = '#0c1226'; ctx.fillRect(-440, -400, 1960, 2800);
    box(165, 515, 750, 1780, 20, '#3a2218', 10);
    const hg = ctx.createLinearGradient(540, 520, 540, 1950);
    hg.addColorStop(0, '#ffd482');
    hg.addColorStop(0.55, '#f0a852');
    hg.addColorStop(1, '#c97b38');
    ctx.fillStyle = hg; ctx.fillRect(190, 540, 700, 1740);
    drawRadialGlow(540, 860, 520, 'rgba(255,235,175,0.45)', 'rgba(255,210,120,0)');

    who(540, 2140, 2.25, {
      ...dead(HER), facing: 1, blink: 0, lookX: 0, noShadow: true, legLen: 205,
      frontArm: armTo('front', -94, -22, 18),
      backArm: armTo('back', 94, -18, 18),
    });

    drawRadialGlow(300, 1140, 255, 'rgba(72,224,255,0.28)', 'rgba(72,224,255,0)');

    at(795, 1690, 1.48, () => groceryBag(1, droop), -0.06);
  });
}

function s06(t) {
  const u = easeOut3(rango(t, 8.52, B.remote));
  const hit = t > B.remote;
  const dv = rango(t, B.remote, 9.75);
  const sh = shakeAt(t, B.remote, 0.32, 16);

  W(() => {
    cam(t, 8.52, 9.80, 1.03, 1.11, 1340, sh, lerp(495, 585, u));
    livingRoom(t, { dark: 0.96, lampOn: 0, tvGlow: 0.95, noLamp: true });

    sofaBack(80, 1655, 0.94, 0.96);
    sofaFront(80, 1655, 0.94, 0.96);

    drawStreaks(t, 0.72 * (1 - dv * 0.7), 1);

    const hx = lerp(205, 420, u) + (hit ? dv * 24 : 0);
    const hy = lerp(1505, 1585, u) - Math.sin(u * Math.PI) * 72 + (hit ? dv * 40 : 0);
    oval(hx + 75, 1745, lerp(145, 200, u), 22, 'rgba(10,8,16,0.42)', 0);

    coffeeTable(845, 1720, 1.05, 0.65);

    const bx = lerp(180, 345, u), by = lerp(1280, 1210, u) + dv * 190;
    at(bx, by, 1, () => popcornBucket(0.88, -2.0 - u * 1.5 - dv * 2.2, 0));
    const kt = Math.max(0.05, t - 8.52);
    for (let i = 0; i < 18; i++) {
      const p = POP_BURST[i];
      const px = 220 + p.vx * 0.42 * kt + kt * 130;
      const py = 1290 + p.vy * 0.55 * kt + 500 * kt * kt;
      if (py < 1820) popcornKernel(px, py, p.r * 0.9, p.rot + p.vr * kt, p.col);
    }

    const rot = lerp(1.28, 1.45, u) + (hit ? dv * 0.08 : 0);
    W(() => {
      ctx.translate(hx, hy);
      ctx.rotate(rot);
      drawCuteCharacter(0, 0, 1.18, {
        ...HIM, noShadow: true, dangling: true, walkPhase: t * 22,
        expr: 'shock', sweat: 1, lookX: 1, lookY: hit ? -1 : 0,
        backArm: armTo('back', 92, -268, 22),
        frontArm: armTo('front', -92, -268, -22),
      });
    });

    if (!hit) {
      at(785, 1564, 1, () => tvRemote(0.95, 1.38));
    } else {
      const rx = 785 + dv * 190;
      const ry = 1564 - Math.sin(clamp(dv * 1.15, 0, 1) * Math.PI) * 320 - dv * 60;
      at(rx, ry, 0.95, () => tvRemote(1, 1.38 + dv * 11));
      if (dv < 0.45) {
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          line([[712 + Math.cos(a) * (16 + dv * 70), 1566 + Math.sin(a) * (16 + dv * 70)],
                [712 + Math.cos(a) * (36 + dv * 120), 1566 + Math.sin(a) * (36 + dv * 120)]], 8, '#ffe28a');
        }
      }
    }
  });
}

function s07(t) {
  const late = t > B.late;
  const nine = t > B.nine;
  const sh1 = shakeAt(t, B.late, 0.25, 11);
  const sh2 = shakeAt(t, B.nine, 0.36, 18);
  const sh = { x: sh1.x + sh2.x, y: sh1.y + sh2.y };
  const zoom = nine ? lerp(1.02, 1.11, easeOut3(rango(t, B.nine, B.nine + 0.32))) : lerp(1.00, 1.03, rango(t, 9.66, B.nine));

  W(() => {
    applyCam(ctx, zoom, 540, 960, sh);
    tvBezelScreen(t, (w, h) => {
      const bg = ctx.createLinearGradient(0, 0, 0, 390);
      bg.addColorStop(0, '#141a33');
      bg.addColorStop(1, '#3b152a');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, 390);
      poly([[470, 0], [525, 0], [472, 150], [516, 150], [442, 340], [462, 182], [420, 182]], nine ? '#ff5464' : '#e02a3c', 0);
      poly([[0, 390], [0, 320], [260, 290], [340, 390]], '#0b0e1a', 0);
      poly([[560, 390], [640, 275], [852, 260], [852, 390]], '#0b0e1a', 0);
      disc(215, 224, 24, '#0b0e1a', 0); box(198, 248, 34, 62, 10, '#0b0e1a', 0);
      disc(695, 204, 24, '#0b0e1a', 0); box(678, 228, 34, 62, 10, '#0b0e1a', 0);

      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.font = "800 54px 'Figtree', sans-serif";
      ctx.fillStyle = '#ffffff';
      ctx.fillText('MIDNIGHT', 44, 86);
      ctx.fillStyle = '#ff5464';
      ctx.fillText('BETRAYAL', 44, 146);
      box(44, 184, 72, 34, 8, '#e02a3c', 0);
      word('S1', 80, 202, 24, '#fff');

      [5, 6, 7, 8].forEach((ep, i) => {
        const tx = 44 + i * 116;
        box(tx, 434, 102, 102, 16, '#1f2b45', 5);
        word(`EP ${ep}`, tx + 51, 470, 28, '#b8c4db');
        disc(tx + 51, 508, 16, '#43c978', 0);
        line([[tx + 43, 508], [tx + 49, 514], [tx + 60, 501]], 5, '#ffffff');
      });

      const ep9Scale = nine ? (1 + 0.09 * easeOutBack(rango(t, B.nine, B.nine + 0.25)) + Math.sin(t * 16) * 0.02) : 1;
      at(668, 485, ep9Scale, () => {
        if (nine) drawRadialGlow(0, 0, 210, 'rgba(255,60,80,0.65)', 'rgba(255,60,80,0)');
        box(-140, -76, 280, 152, 22, '#e02a3c', 8);
        box(-128, -64, 256, 128, 14, 'rgba(0,0,0,0)', 4);
        word('NOW PLAYING', 0, -34, 23, '#ffd2d7');
        word('EP 9', 0, 22, 68, '#ffffff');
      });

      box(44, 618, 764, 26, 13, '#252f4a', 0);
      const prog = 0.76 + 0.008 * (t - 9.66);
      box(44, 618, 764 * prog, 26, 13, '#e02a3c', 0);
      disc(44 + 764 * prog, 631, 20, '#ffffff', 5);
      ctx.textAlign = 'left'; ctx.font = "700 32px 'Figtree', sans-serif";
      ctx.fillStyle = '#d0daed'; ctx.fillText('32:14', 44, 682);
      ctx.textAlign = 'right'; ctx.fillText('42:00', 808, 682);
      word('⏸  PLAYING', 426, 682, 30, '#ff6a78');
    }, { aura: nine ? 'rgba(255,40,70,0.52)' : 'rgba(220,45,75,0.28)', glowCol: '#ff3b52' });

    if (late) {
      const sl = easeOut3(rango(t, B.late, B.late + 0.14));
      const drag = smooth(rango(t, B.late + 0.18, 11.45)) * 105;
      const hx = 900, hy = 1520 + drag;
      at(hx, hy, lerp(1.38, 1.0, sl), () => {
        line([[0, 22], [115, 290]], 64, '#141522');
        disc(0, 0, 44, '#1b1d2c', 6);
        [[-36, -54, -0.35], [-12, -74, -0.1], [16, -70, 0.14], [38, -50, 0.38]].forEach(([fx, fy, fr]) => {
          at(fx, fy, 1, () => box(-10, -28, 20, 56, 10, '#1b1d2c', 5), fr);
        });
      });
    }
  });

  if (nine) stamp(t, B.nine, 'BUSTED', '#ff4d5a', -0.06);
}

const CUTS1 = [
  [0, s01],
  [1.54, s02],
  [3.88, s03],
  [5.00, s04],
  [7.45, s05],
  [8.52, s06],
  [9.66, s07],
];

const SCENES = CUTS1.map(([start, fn], i) => ({
  start,
  end: CUTS1[i + 1] ? CUTS1[i + 1][0] + 0.30 : 11.53,
  fade: i === 0 ? 0 : 0.08,
  fn,
  cover: fn === s05,
}));

const FLASHES = [
  [0.44, 0.22, 0.22],
  [B.rule, 0.22, 0.24],
  [B.song, 0.26, 0.28],
  [B.damn1, 0.20, 0.16],
  [B.remote, 0.22, 0.26],
  [B.nine, 0.30, 0.38],
];

// ===== PART 2 =====
/* REVIEW: t=12.08s/12.79s 5 AHEAD badge overlapping CONTINUE WATCHING bar -> shifted s08 camera pivot py from 1140 to 960 so the UI header sits cleanly below the badge */
const EVIDENCE_ITEMS = [
  { ep: '5', type: 'pizza', tOff: 0.00, x: 225, col: '#e8a84a' },
  { ep: '6', type: 'can',   tOff: 0.22, x: 382, col: '#5be082' },
  { ep: '7', type: 'pizza', tOff: 0.44, x: 540, col: '#e0584a' },
  { ep: '8', type: 'can',   tOff: 0.66, x: 698, col: '#4de0ff' },
  { ep: '9', type: 'mega',  tOff: 0.88, x: 858, col: '#ff4d8c' },
];

function uiMiniFace(x, y, s, bg, opts) {
  box(x - 56 * s, y - 56 * s, 112 * s, 112 * s, 22 * s, bg, 6);
  W(() => {
    ctx.beginPath();
    ctx.roundRect(x - 52 * s, y - 52 * s, 104 * s, 104 * s, 18 * s);
    ctx.clip();
    at(x, y + 18 * s, 0.44 * s, () => {
      drawCuteHead(opts);
      if (opts.onHead) opts.onHead();
    });
  });
}

function evidenceProp(x, g, item, u, t) {
  if (u <= 0.01) return;
  const sc = easeOutBack(u);
  const dy = (1 - easeOut3(u)) * -180;
  at(x, g + dy, sc, () => {
    oval(0, 4, 62, 12, 'rgba(10,8,16,0.34)', 0);
    if (item.type === 'pizza') {
      box(-64, -36, 128, 36, 6, '#e6cfb0', 6);
      box(-68, -68, 136, 36, 8, '#f5e4cb', 6);
      box(-46, -62, 92, 24, 5, item.col, 4);
      word(`EP ${item.ep}`, 0, -49, 20, '#ffffff');
      poly([[18, -36], [56, -36], [50, -24], [14, -24]], '#d7403a', 0);
    } else if (item.type === 'can') {
      const tilt = item.ep === '6' ? -0.10 : 0.09;
      W(() => {
        ctx.rotate(tilt);
        box(-38, -118, 76, 118, 16, item.col, 6);
        box(-34, -124, 68, 14, 7, '#d8dde6', 5);
        box(-34, -8, 68, 12, 6, '#b8c0cc', 5);
        box(-32, -88, 64, 54, 8, '#141216', 0);
        word(`EP ${item.ep}`, 0, -60, 24, item.col);
        line([[-24, -104], [-24, -22]], 6, 'rgba(255,255,255,0.35)');
      });
    } else {
      const wob = Math.sin(t * 24) * 0.04;
      W(() => {
        ctx.rotate(wob);
        drawRadialGlow(0, -82, 110, 'rgba(255,77,140,0.42)', 'rgba(255,77,140,0)');
        box(-46, -156, 92, 156, 18, item.col, 7);
        box(-42, -162, 84, 15, 7, '#eef2f6', 6);
        box(-42, -9, 84, 12, 6, '#c2cbd6', 5);
        box(-38, -114, 76, 70, 10, '#141216', 0);
        word('EP 9', 0, -88, 28, '#ff73a5');
        word('ZAP!', 0, -58, 18, '#ffc94a');
        line([[-28, -140], [-28, -26]], 7, 'rgba(255,255,255,0.36)');
      });
    }
  });
}

function dreamCloudFrame(t) {
  fillSky([[0, '#1a204a'], [0.55, '#2b366f'], [1, '#1e2754']]);
  drawStars(t, 0.9);
  for (let i = 0; i < 8; i++) {
    const px = 110 + i * 124;
    const py = posMod(1780 - t * (34 + (i % 3) * 14) + i * 210, 1260) + 560;
    W(() => {
      ctx.globalAlpha = 0.25 + 0.2 * Math.sin(t * 3 + i);
      disc(px, py, 5 + (i % 3) * 2, '#ffe9a6', 0);
    });
  }

  const puffs = [
    [190, 1080, 190], [380, 910, 215], [620, 885, 225], [845, 1005, 195],
    [910, 1240, 200], [870, 1485, 195], [675, 1615, 215], [410, 1625, 215],
    [200, 1500, 190], [140, 1290, 185], [540, 1270, 340],
  ];
  const traceCloud = (pad) => {
    ctx.beginPath();
    puffs.forEach(([cx, cy, r]) => {
      const rr = r + pad + Math.sin(t * 2 + cx * 0.01) * 5;
      ctx.moveTo(cx + rr, cy);
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
    });
  };
  ctx.fillStyle = '#141216';
  traceCloud(12);
  ctx.fill();
  ctx.fillStyle = '#f2eefc';
  traceCloud(0);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  puffs.forEach(([cx, cy, r]) => {
    const rr = r - 18 + Math.sin(t * 2 + cx * 0.01) * 5;
    ctx.moveTo(cx + rr, cy);
    ctx.arc(cx, cy, rr, 0, Math.PI * 2);
  });
  ctx.clip();
  fillSky([[0, '#6a7ec7'], [0.65, '#a2b4ef'], [1, '#e8e4fb']]);
  drawStars(t, 0.55);
  disc(760, 1015, 58, '#fff7cf', 0);
  disc(786, 1002, 50, '#7c8fd1', 0);
  oval(540, 1665, 520, 115, '#eef0fc', 0);
  ctx.restore();

  disc(215, 1790, 34, '#f2eefc', 7);
  disc(145, 1858, 22, '#f2eefc', 6);
}

function s08(t) {
  const ping = t > B.four;
  const pingU = pop(t, B.four, 0.30);
  const sh = shakeAt(t, B.four, 0.28, 12);

  W(() => {
    cam(t, 11.23, 13.05, 1.00, 1.05, 960, sh);
    ctx.fillStyle = '#162235';
    ctx.fillRect(-440, -400, 1960, 2800);
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    for (let i = 0; i < 16; i++) ctx.fillRect(-440 + i * 124, -400, 56, 2800);
    drawRadialGlow(540, 1040, 760, 'rgba(63,190,255,0.16)', 'rgba(0,0,0,0)');

    box(66, 704, 948, 72, 20, '#0f1828', 6);
    word('CONTINUE WATCHING', 540, 742, 34, '#c7d5eb');

    box(66, 816, 948, 326, 30, '#1e334d', 8);
    if (ping) {
      drawRadialGlow(762, 932, 165, 'rgba(255,208,90,0.28)', 'rgba(255,208,90,0)');
    }
    uiMiniFace(156, 916, 1.0, '#e2708a', { ...HER, expr: 'happy', lookX: 1 });
    word('YOU', 156, 1016, 34, '#ffffff');
    [1, 2, 3, 4].forEach((ep, i) => {
      const tx = 248 + i * 148;
      const isFour = ep === 4;
      const sc = isFour && ping ? (1 + 0.10 * Math.sin(clamp((t - B.four) / 0.25, 0, 1) * Math.PI)) : 1;
      at(tx + 60, 934, sc, () => {
        box(-62, -62, 124, 124, 18, isFour ? '#2a8fb0' : '#244b66', isFour && ping ? 8 : 5);
        if (isFour && ping) {
          ctx.strokeStyle = '#ffc94a'; ctx.lineWidth = 8;
          ctx.beginPath(); ctx.roundRect(-68, -68, 136, 136, 22); ctx.stroke();
        }
        word(`EP ${ep}`, 0, -18, 28, '#ffffff');
        if (ep < 4) {
          disc(0, 26, 17, '#43c978', 0);
          line([[-8, 26], [-2, 32], [10, 18]], 5, '#ffffff');
        } else {
          poly([[-12, 12], [-12, 42], [16, 27]], '#ffc94a', 3);
        }
      });
    });
    box(248, 1038, 568, 22, 11, '#122236', 0);
    box(248, 1038, 240, 22, 11, '#4da6d6', 0);
    word('Waiting together ♥', 532, 1094, 28, '#9fd9f5');

    const spill = easeOut3(rango(t, 11.45, B.four + 0.15));
    box(66, 1188, 948 + spill * 90, 344, 30, '#331a29', 8);
    ctx.strokeStyle = '#ff4d5a'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.roundRect(66, 1188, 948 + spill * 90, 344, 30); ctx.stroke();
    uiMiniFace(156, 1292, 1.0, '#3f8fb5', { ...HIM, expr: 'shock', sweat: 1, lookX: -1, walkPhase: t * 2 });
    word('HIM', 156, 1394, 34, '#ff9aa4');

    [5, 6, 7, 8, 9].forEach((ep, i) => {
      const tx = 248 + i * 144 + spill * i * 6;
      const isNine = ep === 9;
      const sc = isNine ? (1 + (ping ? 0.08 + Math.sin(t * 18) * 0.03 : 0.02)) : 1;
      at(tx + 58, 1310, sc, () => {
        if (isNine) drawRadialGlow(0, 0, 140, 'rgba(255,60,80,0.48)', 'rgba(255,60,80,0)');
        box(-58, -62, 116, 124, 18, isNine ? '#e02a3c' : '#7e2438', isNine ? 8 : 5);
        word(`EP ${ep}`, 0, -18, 28, '#ffffff');
        if (!isNine) {
          disc(0, 26, 16, '#ff6a78', 0);
          line([[-8, 26], [-2, 32], [10, 18]], 5, '#ffffff');
        } else {
          word('!', 0, 28, 52, '#ffe28a');
        }
      }, isNine ? 0.05 : 0);
    });

    if (ping) {
      for (let i = 0; i < 6; i++) {
        const u = posMod(t * 2.2 + i / 6, 1);
        const fx = 915 + Math.sin(u * 6 + i) * 32 + u * 60;
        const fy = 1235 - u * 115;
        W(() => {
          ctx.globalAlpha = 1 - u;
          disc(fx, fy, 16 + u * 22, i % 2 ? '#ff6a5a' : '#ffc94a', 0);
        });
      }
    }

    box(248, 1418, 722, 24, 12, '#1e0e18', 0);
    box(248, 1418, lerp(360, 718, spill), 24, 12, '#ff4d5a', 0);
    word('3:14 AM  •  NO SLEEP', 580, 1478, 28, '#ff9aa4');

    const peekY = lerp(1995, 1915, easeOut3(rango(t, 11.4, B.four)));
    drawCuteCharacter(765, peekY, 0.94, {
      ...HIM, noLegs: true, noShadow: true, expr: 'shock', sweat: 1,
      lookX: -1, lookY: -1, walkPhase: t * 2,
    });
    box(-440, 1765, 1960, 620, 0, '#0d1422', 9);
    box(-440, 1756, 1960, 22, 8, '#233048', 7);
    [700, 830].forEach(hx => disc(hx, 1766, 17, '#f8d4ad', 6));
  });

  if (ping) badge(t, B.four, '5 AHEAD', '#ff5d73', 76, -0.02);
}

function s09(t) {
  const blink = Math.sin(t * 9) > 0;
  const sweatU = smooth(rango(t, B.damn2, B.damn2 + 0.65));

  W(() => {
    cam(t, 12.90, 14.15, 1.00, 1.05, 1220);
    livingRoom(t, { dark: 0.96, lampOn: 0, tvGlow: 0.88 + 0.08 * Math.sin(t * 22), noLamp: true });
    sofaBack(540, 1610, 1.24, 0.95);
    sofaFront(540, 1610, 1.24, 0.95);

    ctx.fillStyle = '#181426'; ctx.fillRect(-440, 1595, 1960, 820);
    poly([[-180, 1605], [1260, 1605], [1400, 1875], [-320, 1875]], '#281e3a', 7);
    RUG_DIAMONDS.forEach(i => {
      const rx = 20 + i * 172;
      poly([[rx, 1685], [rx + 60, 1745], [rx, 1805], [rx - 60, 1745]], '#3c305c', 4);
    });

    oval(540, 1742, 265, 34, 'rgba(5,4,12,0.48)', 0);

    drawCuteStickLegs(0, 100, false, false, false, 0);
    line([[492, 1605], [335, 1678], [412, 1744]], 36, '#141216');
    oval(412, 1752, 42, 26, '#141216', 0, 0.2);
    line([[588, 1605], [745, 1678], [668, 1744]], 36, '#141216');
    oval(668, 1752, 42, 26, '#141216', 0, -0.2);

    seat(540, 1555, 2.12, {
      ...dead(HIM), facing: 1, blink: 0, lookX: 0,
      frontArm: armTo('front', -92, -6, 22),
      backArm: armTo('back', 92, -6, 22),
    });

    drawRadialGlow(300, 1105, 285, 'rgba(72,224,255,0.28)', 'rgba(72,224,255,0)');

    popcornKernel(512, 916, 22, 0.45, '#fff3c4');

    if (t > B.damn2 - 0.05) {
      const sy = lerp(1005, 1110, sweatU);
      at(715, sy, 1.55, () => {
        ctx.fillStyle = '#72dcff'; ctx.strokeStyle = '#141216'; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, -18);
        ctx.quadraticCurveTo(16, 8, 0, 18);
        ctx.quadraticCurveTo(-16, 8, 0, -18);
        ctx.fill(); ctx.stroke();
      });
    }

    at(180, 1715, 1.15, () => popcornBucket(1, -2.15, 0));
    [[265, 1732, 0.4], [308, 1762, 1.1], [235, 1785, 2.0], [772, 1745, 0.7], [830, 1768, 1.8], [462, 1770, 0.3], [615, 1778, 2.4]].forEach(([px, py, pr]) => {
      popcornKernel(px, py, 14, pr, '#fff3c4');
    });
    at(540, 1738, 1.0, () => {
      tvRemote(1.05, 1.38);
      if (blink) drawRadialGlow(-42, -8, 42, 'rgba(255,65,85,0.6)', 'rgba(255,65,85,0)');
    });
  });
}

function s10a(t) {
  const glow = t > B.asleep ? easeOutBack(rango(t, B.asleep, B.asleep + 0.3)) : 0;
  const hy = 1142 + Math.sin(t * 3.2) * 9;

  W(() => {
    cam(t, 14.00, 15.55, 1.00, 1.06, 1210);
    dreamCloudFrame(t);

    at(445, 1285, 1.0, () => {
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#141216'; ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(60, -85, 145, -75, 130, -10);
      ctx.bezierCurveTo(105, 25, 45, 35, 0, 0);
      ctx.fill(); ctx.stroke();
    }, Math.sin(t * 2.4) * 0.08);

    bedSide(545, 1605, 0.96, t, [{
      ...HIM, expr: 'sleep',
      arm: [-58, -196, 22, -238],
    }], { cover: '#7ec4e8' });

    at(340, hy, 1 + glow * 0.14, () => {
      drawRadialGlow(0, 0, 140 + glow * 85, `rgba(255,228,110,${0.48 + glow * 0.3})`, 'rgba(255,228,110,0)');
      ctx.strokeStyle = '#141216'; ctx.lineWidth = 22;
      ctx.beginPath(); ctx.ellipse(0, 0, 74, 22, -0.14, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ffd54a'; ctx.lineWidth = 12;
      ctx.beginPath(); ctx.ellipse(0, 0, 74, 22, -0.14, 0, Math.PI * 2); ctx.stroke();
      if (glow > 0.05) {
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3 + t * 0.4;
          line([[Math.cos(a) * 86, Math.sin(a) * 32],
                [Math.cos(a) * (108 + glow * 26), Math.sin(a) * (46 + glow * 20)]], 7, '#fff4b8');
        }
      }
    });

    zzz(t, 440, 1185, 1.05, 1);
  });

  badge(t, 14.08, 'HIS STORY', '#e0d2ff', 70, -0.02);
}

function s10b(t) {
  const sh = shakeAt(t, B.five1, 0.32, 16);
  const manic = Math.sin(t * 28);
  const jitX = Math.sin(t * 53) * 3;
  const jitY = Math.cos(t * 61) * 2;

  W(() => {
    cam(t, 15.36, 17.15, 1.02, 1.09, 1280, sh);
    livingRoom(t, { dark: 0.96, lampOn: 0, tvGlow: 1.0, noLamp: true });

    poly([[390, -200], [690, -200], [1040, 1880], [40, 1880]], 'rgba(255,244,195,0.16)', 0);
    sofaBack(540, 1615, 1.08, 0.90);

    seat(540 + jitX, 1445 + jitY, 1.28, {
      ...HIM, facing: 1,
      expr: manic > 0 ? 'shock' : 'panting',
      sweat: 1, walkPhase: t * 2.5,
      bodyLean: Math.sin(t * 34) * 0.028,
      onHead: () => {
        [-29, 29].forEach(ex => {
          oval(ex, 2, 17, 21, '#ffffff', 5);
          line([[ex - 14, -10], [ex - 8, -4]], 3, '#e0424f');
          line([[ex + 14, -10], [ex + 8, -4]], 3, '#e0424f');
          disc(ex + Math.sin(t * 37) * 3, 2 + Math.cos(t * 41) * 2, 5.5, '#141216', 0);
        });
        line([[-100, -54], [100, -54]], 10, '#141216');
        box(-78, -88, 156, 48, 22, '#53a8c9', 6);
        ctx.strokeStyle = '#141216'; ctx.lineWidth = 4;
        [-30, 30].forEach(mx => { ctx.beginPath(); ctx.arc(mx, -66, 12, 0.25, Math.PI - 0.25); ctx.stroke(); });
      },
      frontArm: armTo('front', -48, -32, 32),
      holdFront: () => popcornBucket(0.88, -0.08, 1),
      backArm: armTo('back', 20 + manic * 10, -172 + manic * 24, 34),
      holdBack: () => {
        popcornKernel(-8, -8, 12, 0.4);
        popcornKernel(12, -12, 12, 1.3);
        popcornKernel(4, 2, 11, -0.5);
      },
    });

    sofaFront(540, 1615, 1.08, 0.90);

    box(118, 1650, 844, 42, 12, '#4a3234', 8);
    box(156, 1692, 34, 240, 6, '#301f22', 7);
    box(890, 1692, 34, 240, 6, '#301f22', 7);
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(140, 1658, 800, 9);

    EVIDENCE_ITEMS.forEach(item => {
      const u = rango(t, B.five1 - 0.10 + item.tOff, B.five1 + 0.18 + item.tOff);
      evidenceProp(item.x, 1650, item, u, t);
    });
  });

  badge(t, 15.38, 'REALITY', '#ff4d5a', 76, 0.03);
}

function s11(t) {
  const lampU = smooth(rango(t, B.anyway - 0.05, B.anyway + 0.25));
  const dark = lerp(0.68, 0.05, lampU);
  const sitU = smooth(rango(t, B.sit - 0.05, B.anyway));
  const sq = t > B.anyway ? Math.sin(clamp((t - B.anyway) / 0.34, 0, 1) * Math.PI * 2.2) * Math.exp(-(t - B.anyway) * 5) * 24 : 0;
  const blU = easeOut3(rango(t, B.anyway + 0.02, B.anyway + 0.34));
  const soft = t > B.anyway + 0.16;

  W(() => {
    cam(t, 17.00, 18.18, 1.01, 1.08, 1265, shakeAt(t, B.anyway, 0.22, 8));
    livingRoom(t, { dark, lampOn: lampU, lampX: 935, lampG: 1645, tvGlow: 0.28 * (1 - lampU * 0.65) });

    sofaBack(540, 1665 + sq * 0.28, 1.10, dark);

    seat(345, 1498 + sq * 0.7, 1.24, {
      ...HIM, facing: 1,
      expr: soft ? 'happy' : (t > B.anyway ? 'shock' : 'grumpy'),
      lookX: 1, sweat: soft ? 0 : 1, walkPhase: t,
      bodyLean: soft ? 0.04 : -0.06,
      frontArm: armTo('front', -46, -12, 24),
      backArm: armTo('back', 48, -14, -24),
    });

    const herX = lerp(785, 735, sitU);
    const herY = lerp(1418, 1498, easeOut3(sitU)) + sq;
    seat(herX, herY, 1.24, {
      ...dead(HER), facing: -1,
      expr: soft ? 'grumpy' : 'grumpy',
      bodyLean: (1 - sitU) * 0.12,
      frontArm: armTo('front', -76, -18, 22),
      backArm: armTo('back', lerp(82, 118, blU), lerp(-24, -4, blU), 28),
    });

    sofaFront(540, 1665 + sq * 0.28, 1.10, dark);

    if (blU > 0.01) {
      knittedBlanket(540, lerp(1640, 1502, blU) + sq * 0.5, lerp(180, 620, blU), 148, '#e2708a');
    }

    if (t > B.anyway && t < B.anyway + 0.42) {
      const cu = rango(t, B.anyway, B.anyway + 0.42);
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        line([[935 + Math.cos(a) * (76 + cu * 35), 1100 + Math.sin(a) * (76 + cu * 35)],
              [935 + Math.cos(a) * (108 + cu * 75), 1100 + Math.sin(a) * (108 + cu * 75)]], 8, '#ffe28a');
      }
    }

    coffeeTable(540, 1872, 1.05, dark * 0.8);
  });
}

function s12(t) {
  const locked = t >= B.five2;
  const u = easeOut3(rango(t, B.rewinds - 0.05, B.five2));
  const curEp = lerp(9, 5, u);
  const sh = shakeAt(t, B.five2, 0.30, 14);
  const sec = Math.round(lerp(32 * 60 + 14, 0, u));
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');

  W(() => {
    applyCam(ctx, lerp(1.00, 1.08, smooth(rango(t, 18.02, 19.4))), 540, 960, sh);
    tvBezelScreen(t, (w, h) => {
      fillSky([[0, '#161330'], [1, '#261e4e']]);

      if (!locked) {
        for (let i = 0; i < 7; i++) {
          const sy = posMod(t * 760 + i * 118, h);
          ctx.fillStyle = i % 2 ? 'rgba(77,224,255,0.09)' : 'rgba(255,93,200,0.08)';
          ctx.fillRect(0, sy, w, 12 + (i % 3) * 8);
        }
      }

      const barCol = locked ? '#4de09c' : '#4de0ff';
      box(44, 52, 764, 96, 20, '#120f26', 6);
      if (!locked) {
        const pulse = 0.65 + 0.35 * Math.sin(t * 24);
        W(() => {
          ctx.globalAlpha = pulse;
          poly([[230, 100], [282, 70], [282, 130]], '#ff5dc8', 0);
          poly([[282, 100], [334, 70], [334, 130]], '#4de0ff', 0);
        });
        word('REWIND', 485, 102, 52, '#ffffff');
      } else {
        poly([[272, 72], [272, 128], [322, 100]], barCol, 0);
        word('EP 5 READY', 495, 102, 48, barCol);
      }

      [4, 5, 6, 7, 8, 9].forEach(ep => {
        const cx = 426 + (ep - curEp) * 268;
        if (cx < -180 || cx > w + 180) return;
        const isTarget = ep === 5 && locked;
        const popSc = isTarget ? (1 + 0.12 * easeOutBack(rango(t, B.five2, B.five2 + 0.25))) : (Math.abs(ep - curEp) < 0.45 ? 1.06 : 0.9);
        at(cx, 385, popSc, () => {
          if (isTarget) drawRadialGlow(0, 0, 195, 'rgba(77,224,156,0.48)', 'rgba(77,224,156,0)');
          box(-108, -134, 216, 268, 24, isTarget ? '#1c4d3e' : (ep > 5 ? '#3a2242' : '#243054'), 8);
          box(-90, -110, 180, 130, 14, ep === 5 ? '#2f7a68' : '#1b1830', 4);
          if (ep === 5) {
            heart(0, -45, 0.72, '#ffd0da', 0, 4);
          } else {
            poly([[10, -108], [-12, -45], [8, -45], [-8, 12]], '#ff5464', 0);
          }
          word(`EP ${ep}`, 0, 62, 54, isTarget ? '#7ef7bd' : '#ffffff');
          word(ep === 5 ? 'OUR TURN' : (ep > 5 ? 'SKIPPED' : 'WATCHED'), 0, 104, 22, isTarget ? '#bafae0' : '#a8b2d1');
        });
      });

      ctx.strokeStyle = locked ? '#4de09c' : '#ff5dc8';
      ctx.lineWidth = 10;
      ctx.beginPath(); ctx.roundRect(306, 238, 240, 294, 28); ctx.stroke();

      box(44, 608, 764, 30, 15, '#120f26', 0);
      const pw = Math.max(24, 764 * lerp(0.76, 0.03, u));
      box(44, 608, pw, 30, 15, barCol, 0);
      disc(44 + pw, 623, 21, '#ffffff', 5);
      if (!locked) {
        for (let i = 0; i < 6; i++) {
          const su = posMod(t * 5 + i / 6, 1);
          disc(44 + pw + su * 95, 623 + Math.sin(i * 2.4 + t * 20) * 28, 7 * (1 - su), i % 2 ? '#4de0ff' : '#ff5dc8', 0);
        }
      }
      word(`${mm}:${ss}`, 110, 682, 36, '#d9e3f5');
      word('EP 5  •  00:00', 690, 682, 30, barCol);
    }, {
      wall: '#120f24',
      aura: locked ? 'rgba(77,224,156,0.34)' : 'rgba(130,75,255,0.34)',
      glowCol: locked ? '#4de09c' : '#b26bff',
      screenBg: '#161330',
    });
  });
}

function s13(t) {
  const gasp = t > B.gasp;
  const fake = t > B.fakes && t < B.worth - 0.15;
  const warmU = smooth(rango(t, B.worth - 0.28, B.worth + 0.22));
  const twistFlash = pulseFlash(t, B.twist, 0.28, 0.35);
  const bounce = gasp && warmU < 0.1 ? Math.sin(clamp((t - B.gasp) / 0.26, 0, 1) * Math.PI) * -28 : 0;
  const sh = shakeAt(t, B.gasp, 0.24, 10);

  W(() => {
    cam(t, 19.38, 23.0, 1.04, 1.15, 1305, sh);
    livingRoom(t, { dark: 0.02, lampOn: 1.0, lampX: 935, lampG: 1645, tvGlow: twistFlash * 0.9 });

    if (warmU > 0.01) {
      drawRadialGlow(540, 1280, 740, `rgba(255,140,160,${0.26 * warmU})`, 'rgba(255,140,160,0)');
    }

    sofaBack(540, 1695, 1.18, 0);

    const hx = lerp(335, 362, warmU);
    const rx = lerp(745, 690, warmU);
    const hipY = 1555;
    const isBliss = warmU > 0.45;
    const blinkH = t > B.worth + 0.65 ? 1 : 0;
    const blinkR = t > B.worth + 0.52 ? 1 : 0;

    seat(hx, hipY + bounce, 1.38, {
      ...HIM, facing: 1,
      expr: isBliss ? 'happy' : (fake ? 'shock' : 'happy'),
      lookX: isBliss ? 1 : (gasp ? 1 : 0),
      sweat: fake && gasp ? 1 : 0,
      walkPhase: t,
      blink: isBliss ? blinkH : 0,
      bodyLean: lerp(fake && gasp ? -0.05 : 0, 0.11, warmU),
      frontArm: fake && gasp ? armTo('front', -94, -206, -26) : armTo('front', -82, -16, 22),
      backArm: fake && gasp ? armTo('back', 94, -206, 26) : armTo('back', 96, -24, 24),
    });

    seat(rx, hipY, 1.38, {
      ...(isBliss ? HER : dead(HER)), facing: -1,
      expr: isBliss ? 'happy' : 'grumpy',
      lookX: 1,
      blink: isBliss ? blinkR : 0,
      bodyLean: lerp(0, 0.13, warmU),
      frontArm: armTo('front', -80, -18, 22),
      backArm: armTo('back', lerp(82, 112, warmU), -26, 24),
    });

    sofaFront(540, 1695, 1.18, 0);
    knittedBlanket(540, 1528, 700, 195, '#e2708a');
    at(lerp(540, 520, warmU), 1535, 1.08, () => popcornBucket(1, -0.04 * warmU, 1));

    if (fake && gasp) {
      bubble(340, 930, pop(t, B.gasp, 0.24), 'WHOA?!', 340, 1098, { size: 74, col: '#fff7e0' });
    }
    if (warmU > 0.15) {
      hearts(t, 535, 1060, 6, 0.94);
    }
  });
}

const CUTS2 = [
  [11.23, s08, 0.30],
  [12.90, s09, 0.08],
  [14.00, s10a, 0.08],
  [15.36, s10b, 0.06],
  [17.00, s11, 0.30],
  [18.02, s12, 0.08],
  [19.38, s13, 0.08],
];

SCENES.push(...CUTS2.map(([start, fn, fade], i) => ({
  start,
  end: CUTS2[i + 1] ? CUTS2[i + 1][0] + 0.30 : 23.0,
  fade,
  fn,
})));

FLASHES.push(
  [B.four, 0.22, 0.20],
  [B.damn2, 0.20, 0.16],
  [15.36, 0.26, 0.36],
  [B.five1, 0.20, 0.20],
  [B.five2, 0.24, 0.24],
  [B.gasp, 0.26, 0.30],
  [B.worth, 0.36, 0.22],
);
