/* REVIEW: t=1.85s,2.43s HIM torso floats slightly above counter -> lower hipY in s02 so torso rests behind counter; t=7.56s,8.08s HIM ketchup bottle tucked behind torso and HER hand hidden behind basket with bright tong paddles overlapping her hair -> hold ketchup bottle in frontArm across chest and raise HER tong hand centered between heads with darker steel tongs. */
const WORDS_DATA = WORDS_JSON_PLACEHOLDER;

const B = {
  order: say('order'),
  dinner: say('dinner'),
  girlfriend: say('girlfriend'),
  offer: say('offer'),
  fries: say('fries'),
  says: say('says'),
  not: say('not'),
  hungry: say('hungry'),
  food: say('food'),
  arrives: say('arrives'),
  hand: say('hand'),
  arrives2: say('arrives', 1),
  immediately: say('immediately'),
  damn1: say('damn'),
  crispy: say('crispy'),
  long: say('long'),
  now: say('now'),
  built: say('built'),
  napkin: say('napkin'),
  pile: say('pile'),
  four: say('four'),
  cold: say('cold'),
  fries2: say('fries', 1),
  left: say('left'),
  asks: say('asks'),
  why: say('why'),
  stressed: say('stressed'),
  push: say('push'),
  basket: say('basket'),
  toward: say('toward'),
  herEnd: say('her', 3),
  damn2: say('damn', 1),
};

// Cuts: a moment before the first word of each sentence (0.35 s before the first Damn, so the stare lands in silence)
const C = {
  s02: say('you', 1) - 0.08, s03: say('she') - 0.08, s04: say('your', 1) - 0.08, s05: say('her', 1) - 0.06, s06: B.damn1 - 0.35, s07: say('she', 2) - 0.06,
  s08: say('she', 3) - 0.12, s09: B.now - 0.06, s10: say('you', 2) - 0.08, s11: say('she', 5) - 0.08, s12: say('you', 4) - 0.08, end: say('send') + 0.1,
};

const WAITER = { outfit: 'suit', bodyCol: '#f5efe2', trimCol: '#141216', hairCol: '#4b382a', mustache: true };

const FRY_R = rng(202509);
const FRIES_FULL = Array.from({ length: 48 }, (_, i) => {
  const row = i / 48;
  const ang = FRY_R() * Math.PI * 2;
  const rad = Math.sqrt(FRY_R());
  return {
    dx: Math.cos(ang) * rad * 150,
    dy: Math.sin(ang) * rad * 84 - row * 20,
    len: 76 + FRY_R() * 48,
    w: 15 + FRY_R() * 5,
    rot: (FRY_R() - 0.5) * 2.2,
    crisp: FRY_R() > 0.72,
    shade: FRY_R(),
  };
});
const FRIES_HALF = FRIES_FULL.slice(0, 22).map((f, i) => ({
  ...f,
  dx: f.dx * 0.92 + (i % 2 ? -55 : 42),
  dy: f.dy * 0.78 + 18,
  rot: f.rot + 0.35,
}));
const FRIES_STOLEN = Array.from({ length: 16 }, (_, i) => ({
  dx: (i - 7.5) * 7 + (FRY_R() - 0.5) * 16,
  dy: (FRY_R() - 0.5) * 22,
  len: 108 + FRY_R() * 44,
  w: 16 + FRY_R() * 4,
  rot: (FRY_R() - 0.5) * 0.48 - 0.08,
  crisp: i % 3 === 0,
}));
const SALT_SPECS = Array.from({ length: 44 }, () => ({
  x: 110 + FRY_R() * 860,
  y: 650 + FRY_R() * 1080,
  r: 2.5 + FRY_R() * 3.5,
  a: 0.4 + FRY_R() * 0.45,
}));
const FLY_SALT = Array.from({ length: 24 }, () => ({
  ang: FRY_R() * Math.PI * 2,
  sp: 120 + FRY_R() * 260,
  r: 4 + FRY_R() * 6,
  gold: FRY_R() > 0.6,
}));
const BOKEH_ORBS = Array.from({ length: 26 }, () => ({
  x: FRY_R() * 1360 - 140,
  y: 520 + FRY_R() * 1260,
  r: 24 + FRY_R() * 56,
  ph: FRY_R() * 6.28,
  col: FRY_R() > 0.45 ? 'rgba(255,212,135,' : 'rgba(255,140,168,',
}));
const FROST_SPECS = Array.from({ length: 38 }, () => ({
  x: FRY_R() * 1400 - 160,
  y: FRY_R() * 1900,
  r: 2.5 + FRY_R() * 4.5,
  sp: 30 + FRY_R() * 55,
  ph: FRY_R() * 6.28,
}));
const STEAM_PUFFS = Array.from({ length: 12 }, (_, i) => ({
  dx: (i - 5.5) * 28,
  ph: i * 0.27,
  sp: 0.8 + FRY_R() * 0.5,
  r: 22 + FRY_R() * 18,
}));
const FRY_STARS = Array.from({ length: 10 }, (_, i) => ({
  ang: (i / 10) * Math.PI * 2,
  dist: 120 + (i % 2) * 58,
  ph: FRY_R() * 6.28,
  r: 14 + (i % 3) * 8,
}));

const seatReach = (x, hipY, s, facing, side, X, Y, bend = 0) =>
  armTo(side, (X - x) / (s * facing), (Y - hipY) / s, bend);

function drawStarSpark(x, y, r, col = '#fff8cf', rot = 0) {
  if (r <= 1) return;
  at(x, y, 1, () => {
    ctx.fillStyle = col;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rr = i % 2 === 0 ? r : r * 0.28;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
    ink(3);
    ctx.stroke();
  }, rot);
}

function drawCrunchBurst(x, y, u, rMax, col = '#ffc94a') {
  if (u <= 0 || u >= 1) return;
  W(() => {
    ctx.translate(x, y);
    ctx.globalAlpha = 1 - u;
    const r0 = rMax * (0.28 + u * 0.55);
    const r1 = rMax * (0.58 + u * 0.92);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.14;
      line([[Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(a) * r1, Math.sin(a) * r1]], 10 * (1 - u * 0.45), col);
    }
    ctx.strokeStyle = '#fff9d6';
    ctx.lineWidth = Math.max(1.5, 10 * (1 - u));
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(1, rMax * (0.3 + u * 0.85)), 0, Math.PI * 2);
    ctx.stroke();
  });
}

function drawFry(x, y, len, w, rot, col = '#f6bc3c', crisp = false, frost = 0) {
  at(x, y, 1, () => {
    const body = frost > 0.2 ? '#d6d4be' : (crisp ? '#e58e24' : col);
    const hi = frost > 0.2 ? '#ebe9da' : (crisp ? '#ffd666' : '#ffe484');
    const sh = frost > 0.2 ? '#9ea3a8' : (crisp ? '#a95814' : '#c7851c');
    box(-len / 2, -w / 2, len, w, Math.min(w * 0.42, 6), body, 4.5);
    ctx.fillStyle = hi;
    ctx.fillRect(-len / 2 + 4, -w / 2 + 3, Math.max(2, len - 8), Math.max(2, w * 0.32));
    ctx.fillStyle = sh;
    ctx.fillRect(-len / 2 + 4, w / 2 - w * 0.3 - 2, Math.max(2, len - 8), Math.max(2, w * 0.25));
    if (crisp) {
      for (let i = -1; i <= 1; i++) {
        disc(i * len * 0.24, (i % 2 ? -1 : 1) * 1.5, 2.5, '#9d4f10', 0);
      }
    }
    if (frost > 0.2) {
      ctx.fillStyle = `rgba(175,235,255,${Math.min(1, frost * 0.85)})`;
      ctx.beginPath();
      ctx.arc(len * 0.42, 0, Math.max(2, w * 0.44), 0, Math.PI * 2);
      ctx.fill();
      line([[len * 0.44, -w * 0.4], [len * 0.56, -w * 0.72]], 3, '#c8f5ff');
      line([[len * 0.46, w * 0.25], [len * 0.62, w * 0.58]], 3, '#c8f5ff');
    }
  }, rot);
}

function drawCheckeredMat(x, y, w, h, rot = 0, sq = 46) {
  W(() => {
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = 'rgba(10,6,12,0.34)';
    ctx.beginPath();
    ctx.roundRect(-w / 2 + 12, -h / 2 + 16, w, h, 14);
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, 10);
    ctx.clip();
    ctx.fillStyle = '#fff9ee';
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.fillStyle = '#d73a43';
    for (let gy = -h / 2; gy < h / 2 + sq; gy += sq) {
      const rIdx = Math.floor((gy + h / 2) / sq);
      for (let gx = -w / 2; gx < w / 2 + sq; gx += sq) {
        const cIdx = Math.floor((gx + w / 2) / sq);
        if ((rIdx + cIdx) % 2 === 0) ctx.fillRect(gx, gy, sq + 1, sq + 1);
      }
    }
    ctx.restore();
    box(-w / 2, -h / 2, w, h, 10, 'rgba(0,0,0,0)', 7);
  });
}

function drawFryBasketSide(x, y, s, count = 48, o = {}) {
  at(x, y, s, () => {
    oval(0, 6, 156, 20, 'rgba(10,8,16,0.28)', 0);
    poly([[-130, -82], [-156, -138], [-98, -118], [-76, -158], [0, -116], [76, -154], [108, -120], [158, -134], [132, -82]], '#fff7ea', 6);
    if (count > 0) {
      const n = Math.min(count, 48);
      const pileH = o.pileH !== undefined ? o.pileH : clamp(n / 48, 0.16, 1);
      for (let i = 0; i < n; i++) {
        const u = n === 1 ? 0.5 : i / (n - 1);
        const layer = i % 3;
        const fx = (u - 0.5) * 204 * (0.68 + layer * 0.16);
        const arch = Math.cos((u - 0.5) * 2.55) * 96 * pileH;
        const fy = -84 - Math.max(0, arch) - layer * 22 * pileH;
        const ang = (u - 0.5) * 0.92 - Math.PI / 2 + (layer - 1) * 0.12;
        const len = 82 + (i * 19 % 34);
        drawFry(fx, fy, len, 17, ang, i % 4 === 0 ? '#e6a026' : '#f7c143', o.crisp || i % 5 === 0, o.frost || 0);
      }
    }
    ctx.fillStyle = '#cf2637';
    ctx.beginPath();
    ctx.moveTo(-144, -84);
    ctx.lineTo(144, -84);
    ctx.lineTo(116, 0);
    ctx.quadraticCurveTo(0, 14, -116, 0);
    ctx.closePath();
    ctx.fill();
    ink(7);
    ctx.stroke();
    ctx.fillStyle = '#fff3e0';
    for (let i = -3; i <= 3; i++) {
      box(i * 34 - 8, -68, 16, 48, 5, i % 2 ? '#e6d8c3' : '#fff3e0', 3.5);
    }
    box(-152, -98, 304, 22, 11, '#e83747', 6.5);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(-138, -94, 276, 6);
  }, o.rot || 0);
}

function drawFryBasketTop(x, y, s, friesArr, o = {}) {
  at(x, y, s, () => {
    oval(10, 18, 228, 148, 'rgba(10,6,12,0.34)', 0);
    oval(0, 0, 226, 146, '#cf2637', 9);
    oval(0, 0, 198, 122, '#9e1928', 6);
    W(() => {
      ctx.beginPath();
      ctx.ellipse(0, 0, 194, 118, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = '#fff8ec';
      ctx.fillRect(-200, -130, 400, 260);
      ctx.fillStyle = '#de454e';
      for (let gy = -140; gy < 140; gy += 36) {
        for (let gx = -220; gx < 220; gx += 36) {
          if (((gx + 220) / 36 + (gy + 140) / 36) % 2 === 0) ctx.fillRect(gx, gy, 36, 36);
        }
      }
      if (o.crater) {
        oval(48, 0, 88, 60, 'rgba(165,112,54,0.32)', 0);
      }
    });
    poly([[-168, -68], [-222, -112], [-126, -98]], '#fff8ec', 5.5);
    poly([[168, -72], [224, -108], [134, -96]], '#fff8ec', 5.5);
    poly([[-154, 86], [-210, 118], [-112, 106]], '#fff8ec', 5.5);
    poly([[158, 84], [218, 122], [116, 108]], '#fff8ec', 5.5);
    for (const f of friesArr) {
      drawFry(f.dx, f.dy, f.len, f.w, f.rot, f.shade > 0.65 ? '#e6a026' : '#f7c143', f.crisp, o.frost || 0);
    }
    ctx.strokeStyle = '#ff6b78';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(0, 0, 214, 134, 0, Math.PI * 1.1, Math.PI * 1.85);
    ctx.stroke();
    oval(0, 0, 226, 146, 'rgba(0,0,0,0)', 9);
  }, o.rot || 0);
}

function ketchupBottle(s = 1, mustard = false) {
  at(0, 0, s, () => {
    const col = mustard ? '#f0b62b' : '#d7283a';
    const hi = mustard ? '#ffe17a' : '#ff6b78';
    const lbl = mustard ? '#ffe89a' : '#fff5df';
    poly([[-12, -158], [12, -158], [6, -184], [-6, -184]], '#f7f1de', 5);
    box(-18, -158, 36, 16, 5, col, 5);
    box(-38, -142, 76, 142, 22, col, 6.5);
    box(-30, -132, 12, 118, 6, hi, 0);
    box(-30, -96, 60, 56, 8, lbl, 4.5);
    word(mustard ? 'MUST' : 'KETCH', 0, -68, 17, '#141216');
  });
}

function dinerMenu(s = 1, facing = 1) {
  at(0, 0, s, () => {
    ctx.scale(facing, 1);
    box(-74, -104, 148, 172, 10, '#fff7e6', 6.5);
    box(-64, -94, 128, 152, 6, '#e8d9be', 0);
    line([[0, -104], [0, 68]], 5, '#141216');
    box(-56, -84, 48, 22, 4, '#d7283a', 0);
    word('DINER', -32, -73, 13, '#fff');
    for (let i = 0; i < 4; i++) {
      line([[-54, -44 + i * 24], [-10, -44 + i * 24]], 5, 'rgba(20,18,22,0.45)');
      line([[12, -44 + i * 24], [54, -44 + i * 24]], 5, 'rgba(20,18,22,0.45)');
    }
    disc(34, -74, 12, '#f0a63b', 3);
    box(22, -74, 24, 6, 3, '#5c9445', 0);
  });
}

function sodaCup(x, y, s, stripeCol = '#2a8fb0', topDown = false) {
  at(x, y, s, () => {
    if (topDown) {
      disc(6, 10, 66, 'rgba(10,6,12,0.28)', 0);
      disc(0, 0, 64, stripeCol, 6.5);
      disc(0, 0, 56, '#fff8ed', 5);
      disc(0, 0, 44, '#e5f2f7', 4);
      line([[-20, -10], [20, 10]], 3, 'rgba(20,18,22,0.25)');
      line([[10, -22], [-10, 22]], 3, 'rgba(20,18,22,0.25)');
      disc(0, 0, 11, '#fff', 4);
      line([[0, 0], [34, -26]], 14, '#141216');
      line([[0, 0], [34, -26]], 8, stripeCol);
      disc(34, -26, 6, '#141216', 2);
      return;
    }
    oval(0, 4, 42, 10, 'rgba(10,8,16,0.2)', 0);
    line([[8, -96], [20, -158], [52, -168]], 14, '#141216');
    line([[8, -96], [20, -158], [52, -168]], 8, stripeCol);
    poly([[-34, 0], [-42, -96], [42, -96], [34, 0]], '#fff8ed', 6);
    for (let i = -2; i <= 2; i += 2) {
      poly([[i * 11 - 5, -96], [i * 11 + 5, -96], [i * 9 + 4, 0], [i * 9 - 4, 0]], stripeCol, 0);
    }
    poly([[-34, 0], [-42, -96], [42, -96], [34, 0]], 'rgba(0,0,0,0)', 6);
    box(-48, -108, 96, 18, 8, '#f0f5f7', 6);
  });
}

function waterGlass(x, y, s, t) {
  at(x, y, s, () => {
    oval(0, 4, 46, 10, 'rgba(10,8,16,0.22)', 0);
    line([[10, -86], [26, -182], [58, -192]], 15, '#141216');
    line([[10, -86], [26, -182], [58, -192]], 9, '#ff8fa0');
    disc(-42, -124, 24, '#ffd84d', 5);
    disc(-42, -124, 17, '#fff29c', 3);
    poly([[-38, 0], [-48, -126], [48, -126], [38, 0]], 'rgba(210,240,255,0.52)', 6.5);
    poly([[-35, -6], [-43, -98], [43, -98], [35, -6]], 'rgba(145,216,245,0.68)', 0);
    const bob = Math.sin(t * 2.6) * 3;
    at(-14, -74 + bob, 1, () => box(-16, -14, 30, 26, 6, 'rgba(255,255,255,0.75)', 3.5), -0.2);
    at(16, -66 - bob, 1, () => box(-14, -14, 28, 26, 6, 'rgba(255,255,255,0.75)', 3.5), 0.18);
    poly([[-34, -116], [-24, -116], [-18, -18], [-28, -18]], 'rgba(255,255,255,0.45)', 0);
    oval(0, -126, 48, 8, 'rgba(240,252,255,0.85)', 5);
  });
}

function burgerSide(x, y, s, flag = false) {
  at(x, y, s, () => {
    oval(0, 6, 128, 22, 'rgba(10,8,16,0.25)', 0);
    oval(0, 0, 130, 24, '#f7f3ea', 6.5);
    box(-86, -28, 172, 28, 12, '#d99a4e', 6);
    box(-92, -52, 184, 28, 10, '#5a3222', 6);
    poly([[-92, -52], [92, -52], [86, -42], [46, -26], [18, -42], [-28, -28], [-62, -44], [-88, -42]], '#ffc93b', 5);
    box(-92, -78, 184, 28, 10, '#693927', 6);
    ctx.fillStyle = '#5eb048';
    ctx.beginPath();
    ctx.moveTo(-98, -76);
    for (let i = -96; i <= 96; i += 24) ctx.quadraticCurveTo(i + 12, i % 48 === 0 ? -94 : -68, i + 24, -78);
    ctx.lineTo(98, -68);
    ctx.lineTo(-98, -68);
    ctx.closePath();
    ctx.fill();
    ink(5);
    ctx.stroke();
    box(-84, -92, 168, 16, 8, '#e33b3f', 5);
    dome(0, -88, 88, '#e4a656', 6.5);
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.ellipse(-26, -138, 30, 13, -0.35, 0, Math.PI * 2);
    ctx.fill();
    [[-46, -124], [-18, -144], [18, -148], [46, -126], [0, -118], [-24, -108], [32, -108]].forEach(([sx, sy]) => {
      oval(sx, sy, 6, 3.2, '#fff4d2', 0, sx * 0.01);
    });
    if (flag) {
      line([[0, -172], [0, -238]], 6, '#e8cfa0');
      poly([[2, -236], [56, -218], [2, -200]], '#d7283a', 4.5);
      disc(0, -240, 7, '#ffc94a', 3);
    }
  });
}

function burgerTop(x, y, s) {
  at(x, y, s, () => {
    disc(8, 14, 150, 'rgba(10,6,12,0.32)', 0);
    disc(0, 0, 148, '#fffaf0', 8);
    disc(0, 0, 118, '#efe6d6', 4);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      disc(Math.cos(a) * 94, Math.sin(a) * 94, 24, '#5eb048', 4.5);
    }
    poly([[-98, -74], [-40, -106], [84, -84], [108, 42], [-22, 108], [-102, 48]], '#ffc93b', 4);
    disc(0, 0, 102, '#e2a350', 7.5);
    drawRadialGlow(-28, -28, 70, 'rgba(255,235,175,0.45)', 'rgba(255,235,175,0)');
    [[-46, -28], [-16, -54], [24, -46], [50, -14], [42, 30], [8, 52], [-34, 42], [-56, 8], [0, 0], [18, -10], [-20, 14]].forEach(([sx, sy], i) => {
      oval(sx, sy, 8, 4.2, '#fff5d4', 0, i * 0.65);
    });
  });
}

function drawDinerTongs(s = 1, holdFry = true, sparkle = 0) {
  at(0, 0, s, () => {
    line([[0, 0], [-20, -162]], 17, '#141216');
    line([[0, 0], [20, -162]], 17, '#141216');
    line([[0, 0], [-20, -162]], 8.5, '#95a8b5');
    line([[0, 0], [20, -162]], 8.5, '#b4c5d1');
    disc(0, 0, 12, '#7d8e99', 4.5);
    oval(-25, -172, 15, 25, '#8fa2af', 5, -0.2);
    oval(25, -172, 15, 25, '#b0c2cf', 5, 0.2);
    if (holdFry) {
      drawFry(0, -176, 178, 24, -Math.PI / 2 + 0.06, '#f0a623', true, 0);
      if (sparkle > 0.01) {
        drawRadialGlow(0, -190, 96 * sparkle, 'rgba(255,220,100,0.65)', 'rgba(255,210,80,0)');
        drawStarSpark(-48, -238, 20 * sparkle, '#fff8c9', sparkle * 0.6);
        drawStarSpark(52, -198, 24 * sparkle, '#ffe26a', -sparkle * 0.5);
      }
    }
  });
}

function drawBoothBack(x, yTop, w, h, col = '#b82d3e') {
  box(x - w / 2 - 12, yTop - 10, w + 24, h + 18, 28, '#5c3926', 8);
  box(x - w / 2, yTop, w, h, 22, col, 7.5);
  box(x - w / 2 + 16, yTop + 10, w - 32, 22, 10, 'rgba(255,190,195,0.28)', 0);
  for (let i = 1; i < 4; i++) {
    line([[x - w / 2 + (w / 4) * i, yTop + 12], [x - w / 2 + (w / 4) * i, yTop + h - 12]], 6, 'rgba(60,8,16,0.34)');
  }
}

function drawDinerTableSide(topY, w = 760, o = {}) {
  const x = o.x || 540;
  box(x - 36, topY + 26, 72, 420, 4, '#7d8a96', 7);
  box(x - 160, topY + 340, 320, 34, 14, '#5a6672', 7);
  box(x - w / 2 + 14, topY + 18, w - 28, 30, 8, '#8a593b', 7);
  box(x - w / 2, topY - 12, w, 38, 12, o.topCol || '#f2e8d2', 8);
  ctx.fillStyle = '#c9d4dd';
  ctx.fillRect(x - w / 2 + 6, topY + 6, w - 12, 14);
  line([[x - w / 2 + 8, topY + 13], [x + w / 2 - 8, topY + 13]], 3, '#fff');
}

function drawDinerWindow(x, y, w, h, mood = 'dusk', t = 0) {
  const palettes = {
    dusk: ['#29346e', '#7d4d82', '#e88b72'],
    sunset: ['#51265a', '#c94f56', '#ffb95e'],
    purple: ['#1e1640', '#5a2d6b', '#d95d7a'],
    night: ['#090f29', '#16254f', '#283d70'],
  };
  const cols = palettes[mood] || palettes.dusk;
  box(x - w / 2 - 18, y - 18, w + 36, h + 36, 12, '#fff2d8', 8);
  W(() => {
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y, w, h, 4);
    ctx.clip();
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, cols[0]);
    g.addColorStop(0.6, cols[1]);
    g.addColorStop(1, cols[2]);
    ctx.fillStyle = g;
    ctx.fillRect(x - w / 2, y, w, h);
    if (mood === 'night') {
      for (let i = 0; i < 16; i++) {
        const sx = x - w / 2 + 24 + ((i * 79) % (w - 48));
        const sy = y + 20 + ((i * 53) % (h * 0.55));
        ctx.fillStyle = `rgba(255,250,220,${0.45 + 0.5 * Math.sin(t * 2.5 + i)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      disc(x + w * 0.3, y + h * 0.28, 30, '#fff4cf', 0);
      disc(x + w * 0.3 - 10, y + h * 0.28 - 8, 28, cols[0], 0);
      drawRadialGlow(x - w * 0.24, y + h * 0.65, 130, 'rgba(255,95,145,0.45)', 'rgba(255,95,145,0)');
    } else {
      const sunY = mood === 'sunset' ? y + h * 0.72 : mood === 'purple' ? y + h * 0.85 : y + h * 0.68;
      drawRadialGlow(x - w * 0.14, sunY, 130, 'rgba(255,220,140,0.65)', 'rgba(255,200,120,0)');
      disc(x - w * 0.14, sunY, 34, '#fff4c8', 0);
    }
    ctx.fillStyle = mood === 'night' ? '#0e1733' : '#3a2b44';
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y + h);
    ctx.lineTo(x - w / 2, y + h * 0.78);
    ctx.quadraticCurveTo(x - w * 0.18, y + h * 0.62, x + w * 0.08, y + h * 0.76);
    ctx.quadraticCurveTo(x + w * 0.34, y + h * 0.66, x + w / 2, y + h * 0.8);
    ctx.lineTo(x + w / 2, y + h);
    ctx.closePath();
    ctx.fill();
    [x - w * 0.28, x + w * 0.26].forEach(lx => {
      line([[lx, y + h], [lx, y + h * 0.68]], 6, '#181420');
      drawRadialGlow(lx, y + h * 0.68, 42, 'rgba(255,226,145,0.75)', 'rgba(255,226,145,0)');
      disc(lx, y + h * 0.68, 8, '#fff7cc', 0);
    });
    poly([[x - w * 0.2, y + h], [x + w * 0.02, y], [x + w * 0.12, y], [x - w * 0.1, y + h]], 'rgba(255,255,255,0.16)', 0);
  });
  box(x - w / 2, y, w, h, 4, 'rgba(0,0,0,0)', 7);
  line([[x, y], [x, y + h]], 10, '#fff2d8');
  line([[x - w / 2, y + h * 0.56], [x + w / 2, y + h * 0.56]], 10, '#fff2d8');
  for (let i = 0; i < 6; i++) {
    const vx = x - w / 2 + i * (w / 6);
    ctx.fillStyle = i % 2 ? '#fff7ea' : '#cf2637';
    ctx.beginPath();
    ctx.moveTo(vx, y);
    ctx.lineTo(vx + w / 6 + 1, y);
    ctx.lineTo(vx + w / 6 + 1, y + 40);
    ctx.quadraticCurveTo(vx + w / 12, y + 66, vx, y + 40);
    ctx.closePath();
    ctx.fill();
  }
  line([[x - w / 2 - 22, y + 2], [x + w / 2 + 22, y + 2]], 10, '#5c3926');
}

function drawDinerBooth(t, mood = 'dusk') {
  const dark = mood === 'night' || mood === 'purple';
  const wall = mood === 'sunset' ? '#df9973' : dark ? '#344f5c' : '#539499';
  const panel = mood === 'sunset' ? '#8c4c38' : dark ? '#2a3742' : '#7d4a30';
  const rail = mood === 'sunset' ? '#bd6c4e' : dark ? '#4d6070' : '#b87f52';
  const glow = mood === 'sunset' ? 'rgba(255,196,115,0.45)' : dark ? 'rgba(255,195,120,0.28)' : 'rgba(255,232,175,0.38)';
  ctx.fillStyle = wall;
  ctx.fillRect(-440, -400, 1960, 2800);
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.035)' : 'rgba(255,255,255,0.08)';
  for (let i = 0; i < 19; i++) ctx.fillRect(-440 + i * 108, -400, 52, 2800);
  drawRadialGlow(540, 790, 820, glow, 'rgba(255,210,140,0)');
  box(-440, 1210, 1960, 270, 0, panel, 7);
  for (let i = 0; i < 11; i++) box(-410 + i * 180, 1244, 144, 182, 10, 'rgba(0,0,0,0.12)', 5);
  box(-440, 1194, 1960, 24, 0, rail, 6);
  ctx.fillStyle = dark ? '#2a2b36' : '#efe3cc';
  ctx.fillRect(-440, 1470, 1960, 960);
  for (let row = 0; row < 9; row++) {
    const ty = 1470 + row * 94;
    for (let col = -5; col < 15; col++) {
      if ((row + col) % 2 === 0) {
        ctx.fillStyle = dark ? '#1a1c26' : '#c93a46';
        ctx.fillRect(col * 124, ty, 124, 94);
      }
    }
  }
  line([[-440, 1470], [1520, 1470]], 7, '#141216');
  drawDinerWindow(540, 690, 540, 360, mood, t);
  box(48, 725, 168, 210, 10, '#fff4df', 7);
  box(60, 737, 144, 186, 6, mood === 'night' ? '#3a3048' : '#2a8fb0', 0);
  burgerSide(132, 868, 0.42, false);
  disc(955, 815, 76, '#cf2637', 7);
  disc(955, 815, 62, '#fff8ea', 5);
  const hAng = mood === 'dusk' ? 0.5 : mood === 'sunset' ? 1.1 : mood === 'purple' ? 1.7 : 2.5;
  line([[955, 815], [955 + Math.cos(hAng) * 32, 815 + Math.sin(hAng) * 32]], 6, '#141216');
  line([[955, 815], [955 + Math.cos(t * 0.25 + hAng * 5) * 46, 815 + Math.sin(t * 0.25 + hAng * 5) * 46]], 4, '#cf2637');
  disc(955, 815, 6, '#141216', 0);
  drawLamp(140, 560, t, '#d6a43e');
  drawLamp(940, 560, t, '#d6a43e');
}

function drawOverheadTable(t, o = {}) {
  ctx.fillStyle = o.wood || '#5b3926';
  ctx.fillRect(-440, -400, 1960, 2800);
  ctx.strokeStyle = 'rgba(20,10,6,0.22)';
  ctx.lineWidth = 7;
  for (let i = 0; i < 16; i++) {
    const gy = -260 + i * 165;
    ctx.beginPath();
    ctx.moveTo(-440, gy);
    ctx.bezierCurveTo(100, gy + Math.sin(i * 1.3) * 28, 660, gy - Math.cos(i) * 24, 1520, gy + 10);
    ctx.stroke();
  }
  drawRadialGlow(540, 1180, 760, 'rgba(255,220,165,0.22)', 'rgba(255,200,120,0)');
  drawCheckeredMat(540, 1190, 910, 1140, -0.02, o.sq || 54);
  ctx.fillStyle = '#fffef5';
  for (const sp of SALT_SPECS) {
    W(() => {
      ctx.globalAlpha = sp.a;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }
}

function drawArmHorizontal(x, y, s, sleeveCol, skinCol, side = 1, o = {}) {
  at(x, y, s, () => {
    ctx.scale(side, 1);
    if (o.alpha !== undefined) ctx.globalAlpha = o.alpha;
    const armLen = o.armLen || 740;
    if (!o.noShadow) {
      ctx.fillStyle = 'rgba(10,6,12,0.26)';
      ctx.beginPath();
      ctx.roundRect(-24, -18, armLen, 116, 48);
      ctx.fill();
    }
    box(-18, -36, 98, 72, 28, skinCol, 7);
    box(52, -58, armLen, 116, 36, sleeveCol, 9);
    box(66, -42, armLen - 30, 22, 10, 'rgba(255,255,255,0.18)', 0);
    box(46, -62, 34, 124, 14, sleeveCol, 7.5);
    line([[60, -56], [60, 56]], 4, 'rgba(0,0,0,0.22)');
    if (o.holdFries) {
      ctx.save();
      ctx.translate(-32, 0);
      o.holdFries();
      ctx.restore();
    }
    oval(-38, 0, 52, 46, skinCol, 8.5);
    if (o.grab) {
      for (let i = -1; i <= 1; i++) oval(-72, i * 24, 24, 14, skinCol, 6);
      oval(-26, -44, 26, 15, skinCol, 6, 0.35);
    } else {
      for (let i = -1; i <= 1; i++) {
        oval(-82 + Math.abs(i) * 10, i * 22, 28, 12, skinCol, 6, i * 0.2);
      }
      oval(-38, -48, 28, 14, skinCol, 6, -0.55);
    }
  }, o.rot || 0);
}

// ===== SCENE 1: 0.00 -> 1.32 s | "You order dinner with your girlfriend." =====
function s01(t) {
  const uIn = easeOut3(rango(t, 0, 0.46));
  const joy = t >= B.girlfriend;
  const h1 = joy ? hop(t, 10, 28) : 0;
  const h2 = joy ? hop(t, 10, 28, 0.5) : 0;
  const himX = lerp(-240, 285, uIn);
  const herX = lerp(1320, 795, uIn);
  const camZ = lerp(1.44, 1.04, easeOut3(rango(t, 0, 0.52))) + 0.03 * rango(t, 0.52, C.s02);

  W(() => {
    applyCam(ctx, camZ, 540, 1240, shakeAt(t, 0.44, 0.35, 13));
    drawDinerBooth(t, 'dusk');
    if (t < 0.55) drawStreaks(t, 0.9 * (1 - uIn), 1);

    drawBoothBack(285, 1215, 290, 345, '#b82d3e');
    drawBoothBack(795, 1215, 290, 345, '#b82d3e');

    seat(himX, 1510 - h1, 1.38, {
      ...HIM,
      facing: 1,
      expr: 'happy',
      lookX: 1,
      bodyLean: (1 - uIn) * 0.22 + (joy ? 0.05 : 0),
      backArm: armTo('back', 112, joy ? -40 : -92, -16),
      holdBack: () => dinerMenu(0.95, 1),
      frontArm: armTo('front', -92, joy ? -168 : -30, 22),
    });
    seat(herX, 1510 - h2, 1.38, {
      ...HER,
      facing: -1,
      expr: 'happy',
      lookX: 1,
      bodyLean: (1 - uIn) * 0.22 + (joy ? 0.05 : 0),
      backArm: armTo('back', 112, joy ? -40 : -92, -16),
      holdBack: () => dinerMenu(0.95, -1),
      frontArm: armTo('front', -92, joy ? -168 : -30, 22),
    });

    drawDinerTableSide(1568, 820);
    sodaCup(360, 1560, 0.92, '#2a8fb0', false);
    sodaCup(720, 1560, 0.92, '#e2708a', false);
    at(468, 1558, 0.65, () => ketchupBottle(1, false));
    at(612, 1558, 0.65, () => ketchupBottle(1, true));
    box(506, 1480, 68, 80, 10, '#cfd8e0', 6);
    box(516, 1488, 48, 56, 6, '#fff8ed', 3);

    drawDust(285, 1545, rango(t, 0.34, 0.95), 0.72, '235,210,190');
    drawDust(795, 1545, rango(t, 0.34, 0.95), 0.72, '235,210,190');
    if (joy) {
      hearts(t, 540, 1140, 5, 0.92);
      drawCrunchBurst(540, 1140, rango(t, B.girlfriend, B.girlfriend + 0.4), 130, '#ff8aa3');
    }
    poly([[-440, 2340], [-440, 1580], [-20, 1980], [80, 2340]], 'rgba(18,12,24,0.65)', 0);
    poly([[1520, 2340], [1520, 1580], [1100, 1980], [1000, 2340]], 'rgba(18,12,24,0.65)', 0);
  });
}

// ===== SCENE 2: 1.32 -> 2.52 s | "You offer to buy her fries." =====
function s02(t) {
  const slideIn = easeOut3(rango(t, B.offer - 0.18, B.offer + 0.22));
  const hit = t >= B.fries;
  const popU = hit ? pop(t, B.fries, 0.32) : 0;
  const lift = hit ? Math.sin(rango(t, B.fries, B.fries + 0.35) * Math.PI) * 28 : 0;

  W(() => {
    cam(t, B.offer - 0.18, 2.52, 1.0, 1.08, 1210, shakeAt(t, B.fries, 0.3, 10));
    drawBurst(t, '#d98f2b', '#f2b84b', 670, 1270);
    for (let i = 0; i < 18; i++) {
      const sx = -80 + ((i * 157) % 1240);
      const sy = posMod(1900 - t * 90 - i * 110, 1500) + 460;
      ctx.fillStyle = `rgba(255,248,200,${0.35 + 0.35 * Math.sin(t * 4 + i)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 5 + (i % 3) * 3, 0, Math.PI * 2);
      ctx.fill();
    }

    const himX = lerp(180, 395, slideIn);
    const hipY = 1642;
    const basketX = 720;
    const basketY = 1368 - lift;

    drawRadialGlow(basketX, basketY - 40, 220 + popU * 140, 'rgba(255,240,145,0.68)', 'rgba(255,215,90,0)');

    seat(himX, hipY, 1.66, {
      ...HIM,
      facing: 1,
      expr: 'happy',
      lookX: 1,
      bodyLean: 0.05,
      frontArm: armTo('front', -108, -72, -22),
      backArm: seatReach(himX, hipY, 1.66, 1, 'back', basketX - 35, basketY - 10, 22),
      holdBack: () => {
        drawFryBasketSide(38, 18, 0.72, 40, { pileH: 0.92, rot: -0.06 + (hit ? Math.sin((t - B.fries) * 14) * 0.04 : 0) });
      },
    });

    if (hit) {
      drawCrunchBurst(basketX, basketY - 55, rango(t, B.fries, B.fries + 0.45), 185, '#fff5b8');
      for (const st of FRY_STARS) {
        const a = st.ang + t * 0.9;
        drawStarSpark(
          basketX + Math.cos(a) * st.dist,
          basketY - 55 + Math.sin(a) * st.dist * 0.72,
          st.r * Math.min(1, popU) * (0.7 + 0.3 * Math.sin(t * 9 + st.ph)),
          '#fff9c4',
          t * 1.4
        );
      }
    }

    box(-440, 1665, 1960, 720, 0, '#222733', 9);
    box(-440, 1660, 1960, 34, 0, '#aeb9c7', 7);
    line([[-440, 1672], [1520, 1672]], 5, '#eef5fa');
    box(920, 1590, 56, 72, 12, '#1f232e', 6);
    dome(948, 1592, 26, '#8794a3', 5);
  });

  badge(t, B.fries - 0.14, '$3.99', '#ffc94a', 76, -0.025);
}

// ===== SCENE 3: 2.52 -> 3.84 s | "She says she is not hungry." =====
function s03(t) {
  const haloOn = t >= B.hungry;
  const hU = haloOn ? pop(t, B.hungry, 0.28) : 0;
  const rumble = haloOn ? Math.sin((t - B.hungry) * 48) * 6 * (1 - rango(t, B.hungry + 0.35, 3.84)) : 0;
  const wave = Math.sin(t * 15) * 26;

  W(() => {
    cam(t, B.says - 0.2, 3.84, 1.0, 1.07, 1210, shakeAt(t, B.hungry, 0.25, 8));
    ctx.fillStyle = '#d48a94';
    ctx.fillRect(-440, -400, 1960, 2800);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    for (let i = 0; i < 18; i++) ctx.fillRect(-440 + i * 112, -400, 54, 2800);
    box(-440, 1230, 1960, 320, 0, '#945464', 7);
    box(-440, 1214, 1960, 24, 0, '#c27988', 6);

    drawWindow(985, 700, 210, 420, '#bce8f5', '#fff4e0');
    poly([[840, 660], [1160, 660], [640, 1700], [180, 1700]], 'rgba(255,244,200,0.18)', 0);

    box(46, 770, 160, 190, 10, '#fff7e8', 7);
    poly([[84, 895], [168, 895], [126, 825]], '#e6a04a', 5);
    disc(126, 820, 11, '#d7283a', 4);

    if (haloOn) {
      drawRadialGlow(510, 995, 340 * Math.min(1, hU), 'rgba(255,235,140,0.52)', 'rgba(255,230,120,0)');
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + t * 0.4;
        line([
          [510 + Math.cos(a) * 180, 1120 + Math.sin(a) * 180],
          [510 + Math.cos(a) * 280, 1120 + Math.sin(a) * 280],
        ], 9, `rgba(255,240,165,${0.32 * Math.min(1, hU)})`);
      }
    }

    drawBoothBack(510, 1265, 390, 345, '#b82d3e');

    seat(510, 1585, 1.80, {
      ...HER,
      facing: -1,
      expr: 'happy',
      blink: 1,
      bodyLean: Math.sin(t * 7) * 0.025,
      backArm: seatReach(510, 1585, 1.80, -1, 'back', 240, 1345 + wave, 22),
      frontArm: armTo('front', -48 + rumble * 0.3, -24, -22),
    });

    if (haloOn) {
      at(510, 922, hU, () => {
        oval(0, 0, 108, 26, 'rgba(255,232,120,0.28)', 0);
        ctx.strokeStyle = '#141216';
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.ellipse(0, 0, 104, 24, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#ffd84d';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.ellipse(0, 0, 104, 24, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
    }

    box(-440, 1625, 1960, 740, 0, '#f2e8d2', 8);
    box(-440, 1625, 1960, 20, 0, '#c9d4dd', 6);
    waterGlass(265, 1622, 1.12, t);

    if (haloOn) {
      W(() => {
        ctx.translate(510 + rumble, 1495);
        ctx.strokeStyle = '#7a2538';
        ctx.lineWidth = 7;
        [-1, 1].forEach(d => {
          ctx.beginPath();
          ctx.arc(d * 88, 0, 24, d > 0 ? -0.7 : Math.PI - 0.7, d > 0 ? 0.7 : Math.PI + 0.7);
          ctx.stroke();
        });
      });
    }
  });

  bubble(810, 895, pop(t, B.not, 0.24), 'just water', 645, 1110, { size: 46, col: '#ffffff' });
}

// ===== SCENE 4: 3.84 -> 4.86 s | "Your food arrives." =====
function s04(t) {
  const slideU = easeOut3(rango(t, B.food - 0.14, B.arrives + 0.04));
  const trayX = lerp(1360, 540, slideU);
  const locked = t >= B.arrives;

  W(() => {
    cam(t, B.food - 0.16, C.s05, 1.04, 1.11, 1260, shakeAt(t, B.arrives, 0.32, 12));
    ctx.fillStyle = '#57999f';
    ctx.fillRect(-440, -400, 1960, 2800);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 4;
    for (let gx = -440; gx < 1520; gx += 100) line([[gx, -400], [gx, 1520]], 4, 'rgba(255,255,255,0.2)');
    for (let gy = -400; gy < 1520; gy += 100) line([[-440, gy], [1520, gy]], 4, 'rgba(255,255,255,0.2)');

    [300, 550].forEach(dx => {
      box(dx, 800, 230, 710, 8, '#b6c2cc', 7.5);
      box(dx + 14, 1170, 202, 16, 4, '#6d7a85', 4);
      disc(dx + 115, 960, 44, '#364656', 6);
      poly([[dx + 96, 946], [dx + 122, 922], [dx + 134, 932], [dx + 108, 956]], 'rgba(255,255,255,0.35)', 0);
    });

    box(-440, 640, 1960, 28, 6, '#87939e', 6);
    for (let i = 0; i < 6; i++) {
      box(120 + i * 165, 654, 72, 92, 4, '#fff8e8', 4.5);
      line([[132 + i * 165, 678], [180 + i * 165, 678]], 4, 'rgba(20,18,22,0.35)');
      line([[132 + i * 165, 698], [172 + i * 165, 698]], 4, 'rgba(20,18,22,0.35)');
    }

    [320, 760].forEach(lx => {
      poly([[lx - 26, 626], [lx + 26, 626], [lx + 210, 1510], [lx - 210, 1510]], 'rgba(255,195,95,0.16)', 0);
      dome(lx, 626, 56, '#c7cfd6', 6);
      disc(lx, 632, 18, '#ffda78', 0);
    });

    seat(540, 1385, 1.16, {
      ...WAITER,
      expr: 'happy',
      lookX: slideU < 1 ? 1 : 0,
      frontArm: seatReach(540, 1385, 1.16, 1, 'front', clamp(trayX - 245, 210, 440), 1505, -24),
      backArm: seatReach(540, 1385, 1.16, 1, 'back', clamp(trayX + 245, 640, 860), 1505, 24),
    });

    box(-440, 1510, 1960, 860, 0, '#7c8a96', 9);
    box(-440, 1502, 1960, 56, 0, '#cfd8e0', 8);
    line([[-440, 1522], [1520, 1522]], 6, '#eef5fa');

    if (slideU < 0.96) drawStreaks(t, 0.75 * (1 - slideU), 1);

    at(trayX, 1595, 1, () => {
      oval(0, 10, 325, 26, 'rgba(10,8,16,0.34)', 0);
      oval(0, 0, 320, 34, '#e4edf4', 8);
      oval(0, -4, 290, 22, '#f8fbfd', 4);
      burgerSide(-152, -16, 1.0, true);
      drawFryBasketSide(128, -14, 1.06, 48, { pileH: 1.08 });
    });

    for (const st of STEAM_PUFFS) {
      const u = posMod(t * st.sp * 0.9 + st.ph, 1);
      ctx.fillStyle = `rgba(255,252,240,${0.48 * (1 - u)})`;
      ctx.beginPath();
      ctx.arc(trayX + st.dx * 0.8 + Math.sin(u * 6 + st.ph) * 20, 1345 - u * 210, Math.max(2, st.r * (0.5 + u * 0.9)), 0, Math.PI * 2);
      ctx.fill();
    }

    if (locked) {
      drawCrunchBurst(trayX + 125, 1410, rango(t, B.arrives, B.arrives + 0.42), 180, '#ffdf75');
      drawStarSpark(trayX + 260, 1330, 24 * Math.max(0.1, 1 - rango(t, B.arrives, C.s05)), '#fff8c8', t);
      drawStarSpark(trayX - 40, 1355, 18 * Math.max(0.1, 1 - rango(t, B.arrives, C.s05)), '#ffe47a', -t);
    }
  });

  badge(t, B.arrives, '48 FRIES', '#ffc94a', 76, -0.02);
}

// ===== SCENE 5: 4.86 -> 6.46 s | "Her hand arrives immediately." =====
function s05(t) {
  const himU = smooth(rango(t, C.s05, C.s05 + 0.7));
  const grab = t >= B.immediately;
  const hitU = rango(t, B.immediately, B.immediately + 0.45);
  const strikeU = easeOut3(rango(t, B.arrives2 + 0.02, B.immediately));
  const pullU = smooth(rango(t, B.immediately + 0.08, 6.24));
  const herHandX = t < B.hand ? 1360
    : t < B.arrives2 + 0.02 ? lerp(1360, 1310, smooth(rango(t, B.hand, B.arrives2)))
    : !grab ? lerp(1310, 580, strikeU)
    : lerp(580, 1380, pullU);
  const tremble = grab && t < B.immediately + 0.42 ? Math.sin((t - B.immediately) * 44) * 5 * (1 - rango(t, B.immediately, B.immediately + 0.42)) : 0;

  W(() => {
    cam(t, C.s05, C.s06, 1.0, 1.06, 1210, shakeAt(t, B.immediately, 0.38, 16));
    drawOverheadTable(t);

    sodaCup(190, 1075, 1.05, '#2a8fb0', true);
    sodaCup(860, 1015, 1.05, '#e2708a', true);
    disc(225, 755, 36, '#dfe6ee', 6);
    disc(225, 755, 22, '#9faab6', 4);
    disc(318, 725, 36, '#2b2a33', 6);
    disc(318, 725, 22, '#555464', 4);
    disc(808, 800, 74, '#fff8ed', 7);
    disc(808, 800, 54, '#cf2637', 5);
    oval(796, 788, 16, 8, 'rgba(255,255,255,0.4)', 0, -0.5);
    box(760, 1520, 148, 132, 10, '#fff9ee', 7);
    box(748, 1532, 148, 132, 10, '#fff4df', 7);
    burgerTop(255, 1515, 0.96);

    drawFryBasketTop(525, 1205, 1.16, grab ? FRIES_HALF : FRIES_FULL, { rot: grab ? 0.05 : -0.02, crater: grab });

    drawArmHorizontal(lerp(185, 375, himU) + tremble, lerp(1960, 1455, himU), 0.94, '#3f8fb5', '#f8d4ad', -1, {
      rot: -1.12,
      grab: false,
    });

    if (t >= B.arrives2 + 0.02 && t <= B.immediately + 0.08) {
      drawStreaks(t, 0.95, 1);
      [0.16, 0.34, 0.56].forEach((lag, idx) => {
        const gx = lerp(1310, 580, Math.max(0, strikeU - lag));
        drawArmHorizontal(gx, 1205, 0.98, '#e2708a', '#f8d4ad', 1, {
          alpha: 0.14 + idx * 0.08,
          noShadow: true,
          grab: false,
        });
      });
    }

    if (grab) {
      drawCrunchBurst(545, 1205, hitU, 240, '#ffc94a');
      for (const fl of FLY_SALT) {
        if (hitU <= 0 || hitU >= 1) continue;
        const px = 540 + Math.cos(fl.ang) * fl.sp * hitU * 1.15;
        const py = 1205 + Math.sin(fl.ang) * fl.sp * hitU * 0.95;
        disc(px, py, fl.r * (1 - hitU * 0.5), fl.gold ? '#f6bc3c' : '#fffef5', fl.gold ? 3 : 0);
      }
      drawFry(lerp(470, 290, smooth(rango(t, B.immediately, 6.2))), lerp(1150, 910, smooth(rango(t, B.immediately, 6.2))), 84, 15, hitU * 4.5, '#f7c143', true);
      drawFry(lerp(560, 650, smooth(rango(t, B.immediately, 6.2))), lerp(1320, 1560, smooth(rango(t, B.immediately, 6.2))), 78, 14, -hitU * 3.8, '#e6a026', false);
    }

    if (t >= B.hand - 0.02) {
      drawArmHorizontal(herHandX, 1205, 0.98, '#e2708a', '#f8d4ad', 1, {
        grab,
        holdFries: grab ? () => {
          for (const f of FRIES_STOLEN) {
            drawFry(f.dx, f.dy, f.len, f.w, f.rot, f.crisp ? '#e58e24' : '#f7c143', f.crisp);
          }
        } : null,
      });
    }
  });

  badge(t, B.immediately + 0.04, '0.12 SEC', '#ff6a5a', 76, -0.04);
}

// ===== SCENE 6: 6.46 -> 7.08 s | "Damn." (THUMBNAIL: cover = true) =====
function s06(t) {
  const push = t >= B.damn1 ? lerp(1.04, 1.16, smooth(rango(t, B.damn1, B.damn1 + 0.55))) : lerp(1.0, 1.04, rango(t, C.s06, B.damn1));
  const crumbU = rango(t, C.s06, C.s07);
  const escX = lerp(895, 965, rango(t, C.s06, C.s07));

  W(() => {
    applyCam(ctx, push, 460, 1180, null);
    fillSky([[0, '#182236'], [0.55, '#26344d'], [1, '#1c2638']]);
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    for (let i = 0; i < 16; i++) ctx.fillRect(-440 + i * 118, -400, 56, 2800);
    poly([[330, 320], [590, 320], [880, 1740], [40, 1740]], 'rgba(185,215,255,0.14)', 0);
    drawRadialGlow(460, 1160, 480, 'rgba(195,220,255,0.18)', 'rgba(180,210,255,0)');

    drawBoothBack(455, 1180, 430, 440, '#6e283a');

    seat(455, 1580, 2.08, {
      ...dead(HIM),
      blink: 0,
      frontArm: seatReach(455, 1580, 2.08, 1, 'front', 270, 1650, -20),
      backArm: seatReach(455, 1580, 2.08, 1, 'back', 640, 1650, 20),
    });

    box(-440, 1645, 1960, 720, 0, '#5a4337', 9);
    box(-440, 1640, 1960, 26, 0, '#8d99a6', 7);
    drawFryBasketSide(465, 1720, 0.94, 14, { pileH: 0.34, rot: 0.04 });

    at(715 + Math.sin(crumbU * 8) * 14, 1190 + crumbU * 290, 1, () => {
      oval(0, 0, 11, 7, '#f7c143', 4, crumbU * 4);
    });

    drawArmHorizontal(escX, 1345, 0.72, '#e2708a', '#f8d4ad', 1, {
      grab: true,
      noShadow: true,
      holdFries: () => {
        for (const f of FRIES_STOLEN.slice(0, 11)) {
          drawFry(f.dx, f.dy, f.len * 0.92, f.w * 0.92, f.rot, '#f7c143', f.crisp);
        }
      },
    });
  });
}

// ===== SCENE 7: 7.08 -> 8.31 s | "She takes the crispy ones." =====
function s07(t) {
  const liftU = easeOutBack(rango(t, B.crispy - 0.16, B.crispy + 0.18));
  const crispOn = t >= B.crispy;
  const fryY = lerp(1490, 1275, Math.min(1.05, liftU));
  const handX = 582;
  const handY = fryY + 115;
  const himHip = 1550;
  const herHip = 1550;

  W(() => {
    cam(t, C.s07, C.s08 + 0.3, 1.02, 1.09, 1255, shakeAt(t, B.crispy, 0.28, 9), 555);
    drawDinerBooth(t, 'sunset');

    drawBoothBack(285, 1245, 290, 345, '#b82d3e');
    drawBoothBack(775, 1245, 290, 345, '#b82d3e');

    seat(285, himHip, 1.42, {
      ...HIM,
      facing: 1,
      expr: 'shock',
      lookX: 1,
      sweat: crispOn ? 1 : 0,
      walkPhase: t * 2,
      frontArm: armTo('front', 16, -24, -26),
      holdFront: () => at(0, 32, 0.58, () => ketchupBottle(1, false)),
      backArm: armTo('back', 68, -12, 14),
    });

    seat(775, herHip, 1.42, {
      ...HER,
      facing: -1,
      expr: 'happy',
      monocle: true,
      lookX: 1,
      bodyLean: 0.05,
      frontArm: armTo('front', -76, -10, 12),
      backArm: seatReach(775, herHip, 1.42, -1, 'back', handX, handY, -22),
      holdBack: () => at(0, 0, 0.66, () => drawDinerTongs(1, true, crispOn ? Math.min(1, pop(t, B.crispy, 0.25)) : 0.2), 0.26),
    });

    drawDinerTableSide(1595, 860);
    burgerSide(235, 1592, 0.72, false);
    drawFryBasketSide(530, 1598, 0.88, 22, { pileH: 0.56 });
    poly([[705, 1594], [835, 1594], [818, 1576], [722, 1576]], '#fff8ec', 5.5);

    if (crispOn) {
      const spkX = 536;
      const spkY = fryY - 45;
      drawCrunchBurst(spkX, spkY, rango(t, B.crispy, B.crispy + 0.4), 135, '#ffd84d');
      drawStarSpark(spkX - 46, spkY - 34, 19, '#fff8c9', t * 2);
      drawStarSpark(spkX + 48, spkY + 10, 15, '#ffe066', -t * 1.8);
    }
  });

  badge(t, B.crispy, 'TOP 1%', '#ffc94a', 76, -0.025);
}

const SCENES = [
  { start: 0, end: C.s02 + 0.3, fade: 0, fn: s01 },
  { start: C.s02, end: C.s03 + 0.3, fade: 0.08, fn: s02 },
  { start: C.s03, end: C.s04 + 0.3, fade: 0.08, fn: s03 },
  { start: C.s04, end: C.s05 + 0.3, fade: 0.08, fn: s04 },
  { start: C.s05, end: C.s06 + 0.3, fade: 0.08, fn: s05 },
  { start: C.s06, end: C.s07 + 0.3, fade: 0.08, fn: s06, cover: true },
  { start: C.s07, end: C.s08 + 0.3, fade: 0.08, fn: s07 },
];

const FLASHES = [
  [0.44, 0.22, 0.24],
  [B.fries, 0.22, 0.16],
  [B.arrives, 0.24, 0.22],
  [B.immediately, 0.26, 0.26],
];

// ===== PART 2 =====
const FRIES_NUBS = Array.from({ length: 9 }, (_, i) => ({
  dx: -120 + (i % 3) * 58 + (FRY_R() - 0.5) * 28,
  dy: -48 + Math.floor(i / 3) * 44 + (FRY_R() - 0.5) * 18,
  len: 42 + FRY_R() * 24,
  w: 16 + FRY_R() * 3,
  rot: (FRY_R() - 0.5) * 1.4,
  crisp: false,
  shade: FRY_R(),
}));

const LONG_FRIES = [
  { dx: 295, dy: -52, len: 470, w: 23, rot: -0.10, crisp: true },
  { dx: 332, dy: 0, len: 550, w: 25, rot: 0.0, crisp: false },
  { dx: 280, dy: 52, len: 452, w: 23, rot: 0.09, crisp: true },
];

const NAPKIN_STACK_FRIES = Array.from({ length: 34 }, (_, i) => {
  const tier = Math.floor(Math.sqrt((34 - i) * 1.18));
  const row = 5 - Math.min(5, tier);
  const spread = (1 - row / 5.7) * 96 + 18;
  const col = ((i * 37) % 100) / 100 - 0.5;
  return {
    dx: col * spread * 1.9,
    dy: -row * 34 - ((i * 19) % 18) - 8,
    len: 74 + (i * 23 % 34),
    w: 16,
    rot: (col * 0.85) - Math.PI / 2 + ((i % 2 ? 1 : -1) * 0.24),
    crisp: i % 3 === 0,
  };
});

const COLD_FRIES = [
  { x: 350, y: 1326, len: 108, rot: -1.16, bend: -26, ph: 0.4 },
  { x: 482, y: 1296, len: 118, rot: -1.78, bend: 28, ph: 1.9 },
  { x: 612, y: 1312, len: 96, rot: 1.32, bend: -22, ph: 3.1 },
  { x: 734, y: 1344, len: 104, rot: 0.84, bend: 24, ph: 4.7 },
];

function drawRuler(x, y, w, h, sc = 1, rot = 0) {
  at(x, y, sc, () => {
    box(-w / 2 + 6, -h / 2 + 10, w, h, 10, 'rgba(10,6,12,0.28)', 0);
    box(-w / 2, -h / 2, w, h, 8, '#ffd24a', 7);
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(-w / 2 + 8, -h / 2 + 6, w - 16, 16);
    const left = -w / 2 + 22;
    const step = (w - 44) / 14;
    for (let i = 0; i <= 14; i++) {
      const tx = left + i * step;
      const tall = i % 2 === 0;
      line([[tx, -h / 2 + 2], [tx, -h / 2 + (tall ? 28 : 18)]], tall ? 4.5 : 3.2, '#141216');
    }
    line([[left, -h / 2 - 22], [left + w - 44, -h / 2 - 22]], 4.5, '#fff8ed');
    poly([[left - 2, -h / 2 - 22], [left + 16, -h / 2 - 33], [left + 16, -h / 2 - 11]], '#fff8ed', 3);
    poly([[left + w - 42, -h / 2 - 22], [left + w - 60, -h / 2 - 33], [left + w - 60, -h / 2 - 11]], '#fff8ed', 3);
    word('14 IN.', 0, 14, 34, '#141216');
  }, rot);
}

function drawColdFry(x, y, len, rot, bend, frost = 1, w = 22) {
  at(x, y, 1, () => {
    const drawCurve = (offY, lw, col) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = lw;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-len / 2, offY);
      ctx.quadraticCurveTo(0, bend + offY, len / 2, offY);
      ctx.stroke();
    };
    drawCurve(8, w + 8, 'rgba(5,12,24,0.34)');
    drawCurve(0, w + 10, '#141216');
    drawCurve(0, w, '#c9c5ae');
    drawCurve(-w * 0.2, Math.max(2, w * 0.34), '#e6e4d5');
    drawCurve(w * 0.22, Math.max(2, w * 0.24), '#8f98a0');
    if (frost > 0.1) {
      const a = Math.min(1, frost);
      [[-len / 2, -1], [len / 2, 1]].forEach(([ex, d]) => {
        ctx.fillStyle = `rgba(165,235,255,${0.86 * a})`;
        ctx.beginPath();
        ctx.arc(ex, 0, Math.max(2, w * 0.44), 0, Math.PI * 2);
        ctx.fill();
        line([[ex, -w * 0.3], [ex + d * 14, -w * 0.72]], 4, '#c8f5ff');
        line([[ex, w * 0.25], [ex + d * 16, w * 0.6]], 3.5, '#c8f5ff');
        line([[ex + d * 4, 0], [ex + d * 20, -2]], 3.5, '#dffaff');
      });
    }
  }, rot);
}

function drawMineFlag(s = 1) {
  at(0, 0, s, () => {
    line([[0, 0], [0, -108]], 7, '#e8cfa0');
    line([[0, 0], [0, -108]], 3, '#141216');
    box(0, -110, 108, 52, 8, '#cf2637', 6);
    box(8, -102, 92, 36, 4, '#fff7e8', 0);
    word('MINE', 54, -83, 28, '#cf2637');
    disc(0, -114, 7, '#ffc94a', 4);
  });
}

function drawNapkinPile(x, baseY, s, buildU, fryU, flagIn) {
  at(x, baseY, s, () => {
    oval(0, 6, 152, 22, 'rgba(10,8,16,0.28)', 0);
    const nSheets = Math.max(0, Math.min(4, Math.floor(buildU * 4.99)));
    for (let i = 0; i < nSheets; i++) {
      const yy = -i * 15;
      const w = 258 - i * 18;
      const rot = (i % 2 ? 0.04 : -0.04);
      at(0, yy, 1, () => {
        poly([[-w / 2, 0], [-w / 2 + 24, -28], [w / 2 - 18, -28], [w / 2, 0]], i % 2 ? '#f4ebdc' : '#fffaf0', 6);
        line([[-w / 2 + 20, -14], [w / 2 - 20, -14]], 3.5, 'rgba(20,18,22,0.16)');
      }, rot);
    }
    const nFries = Math.floor(NAPKIN_STACK_FRIES.length * clamp(fryU, 0, 1));
    for (let i = 0; i < nFries; i++) {
      const f = NAPKIN_STACK_FRIES[i];
      drawFry(f.dx, f.dy - 46, f.len, f.w, f.rot, f.crisp ? '#e58e24' : '#f7c143', f.crisp);
    }
    if (flagIn > 0.01) {
      at(0, -258, flagIn, () => drawMineFlag(1), -0.04);
    }
  });
}

function drawStressVein(x, y, s, col = '#ff4957') {
  if (s <= 0.01) return;
  at(x, y, s, () => {
    [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach(a => {
      at(0, 0, 1, () => {
        ctx.strokeStyle = '#141216';
        ctx.lineWidth = 15;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, -28, 17, Math.PI * 0.22, Math.PI * 0.78);
        ctx.stroke();
        ctx.strokeStyle = col;
        ctx.lineWidth = 8.5;
        ctx.beginPath();
        ctx.arc(0, -28, 17, Math.PI * 0.22, Math.PI * 0.78);
        ctx.stroke();
      }, a + Math.PI / 4);
    });
  });
}

function drawKetchupSmudge() {
  oval(58, 18, 12, 8.5, '#d7283a', 4, -0.22);
  oval(56, 15, 4.5, 2.5, 'rgba(255,205,205,0.65)', 0);
  box(60, 29, 13, 6.5, 2, '#f6bc3c', 2.5);
}

function drawCandleJar(x, y, s, t) {
  at(x, y, s, () => {
    const fl = Math.sin(t * 14) * 3;
    drawRadialGlow(0, -68, 150 + fl * 5, 'rgba(255,200,115,0.52)', 'rgba(255,165,80,0)');
    oval(0, 4, 38, 9, 'rgba(10,6,12,0.32)', 0);
    box(-28, -58, 56, 58, 12, 'rgba(255,244,218,0.82)', 5.5);
    box(-24, -40, 48, 36, 8, '#ffda8a', 0);
    line([[0, -56], [0, -70]], 4, '#141216');
    poly([[-9, -70], [0, -98 - fl], [9, -70], [0, -64]], '#ff9d2e', 3.5);
    poly([[-4, -71], [0, -86 - fl * 0.6], [4, -71]], '#fff6bf', 0);
    box(-30, -62, 60, 8, 4, '#fff7e8', 4);
  });
}

// ===== SCENE 8: 8.01 -> 9.66 s | "She takes the long ones." =====
function s08(t) {
  const slamU = easeOut3(rango(t, B.long - 0.16, B.long + 0.02));
  const grabOn = t >= B.long + 0.24;
  const strikeU = easeOut3(rango(t, B.long + 0.16, B.long + 0.28));
  const pullU = smooth(rango(t, B.long + 0.30, 9.32));
  const armX = t < B.long + 0.14 ? 1420
    : !grabOn ? lerp(1420, 685, strikeU)
    : lerp(685, 1460, pullU);
  const shimmer = Math.sin(t * 14) * 3;
  const rulerSc = t < B.long - 0.16 ? 0 : lerp(1.65, 1.0, slamU);

  W(() => {
    cam(t, C.s08, C.s09 + 0.3, 1.01, 1.08, 1220, shakeAt(t, B.long, 0.30, 13));
    drawOverheadTable(t, { sq: 60 });

    disc(855, 815, 76, '#fff8ed', 7);
    disc(855, 815, 56, '#cf2637', 5);
    oval(842, 802, 16, 8, 'rgba(255,255,255,0.4)', 0, -0.4);
    disc(175, 785, 36, '#dfe6ee', 6);
    disc(175, 785, 22, '#9faab6', 4);
    burgerTop(148, 1640, 0.92);

    drawFryBasketTop(275, 1245, 1.12, FRIES_NUBS, { rot: -0.04, crater: true });

    if (rulerSc > 0.01) {
      drawRuler(595, 1402, 570, 82, rulerSc, -0.015);
      if (t >= B.long && t < B.long + 0.42) {
        drawCrunchBurst(595, 1385, rango(t, B.long, B.long + 0.42), 205, '#ffe066');
      }
    }

    if (!grabOn) {
      for (const f of LONG_FRIES) {
        drawFry(295 + f.dx, 1245 + f.dy + shimmer * 0.4, f.len, f.w, f.rot, f.crisp ? '#e58e24' : '#f7c143', f.crisp);
      }
      if (t >= B.long) {
        drawStarSpark(845, 1205, 24, '#fff8c8', t * 2);
        drawStarSpark(740, 1290, 18, '#ffe066', -t * 2);
      }
    }

    drawArmHorizontal(165 + Math.sin(t * 26) * 3, 1710, 0.88, '#3f8fb5', '#f8d4ad', -1, {
      rot: -0.78,
      grab: false,
    });

    if (t >= B.long + 0.16 && t <= 9.25) {
      drawStreaks(t, 0.9 * (grabOn ? 1 - pullU * 0.4 : 1), 1);
    }

    if (t >= B.long + 0.14) {
      drawArmHorizontal(armX, 1245, 0.98, '#e2708a', '#f8d4ad', 1, {
        grab: grabOn,
        holdFries: grabOn ? () => {
          for (const f of LONG_FRIES) {
            drawFry(f.dx - 390, f.dy, f.len, f.w, f.rot, f.crisp ? '#e58e24' : '#f7c143', f.crisp);
          }
        } : null,
      });
    }
  });

  badge(t, B.long, '14 INCHES', '#ffc94a', 74, -0.025);
}

// ===== SCENE 9: 9.36 -> 11.74 s | "Now she has built her own napkin pile." =====
function s09(t) {
  const buildU = easeOut3(rango(t, B.now + 0.04, B.napkin - 0.1));
  const fryU = smooth(rango(t, B.built + 0.02, B.pile - 0.08));
  const flagDrop = easeOutBack(rango(t, B.pile - 0.12, B.pile + 0.12));
  const flagSet = t >= B.pile - 0.02;
  const himHip = 1545;
  const herHip = 1545;
  const handTargetX = flagSet ? 610 : lerp(675, 610, smooth(rango(t, B.pile - 0.25, B.pile - 0.02)));
  const handTargetY = flagSet ? 1335 : 1190;

  W(() => {
    cam(t, C.s09, C.s10 + 0.3, 1.0, 1.07, 1245, shakeAt(t, B.pile, 0.30, 11));
    drawDinerBooth(t, 'purple');

    drawBoothBack(225, 1240, 275, 345, '#9d2736');
    drawBoothBack(855, 1240, 275, 345, '#9d2736');

    seat(225, himHip, 1.30, {
      ...HIM,
      facing: 1,
      expr: 'grumpy',
      lookX: 1,
      bodyLean: flagSet ? 0.05 : 0.02,
      sweat: flagSet ? 1 : 0,
      walkPhase: t * 1.4,
      frontArm: seatReach(225, himHip, 1.30, 1, 'front', 148, 1600, -18),
      backArm: seatReach(225, himHip, 1.30, 1, 'back', 302, 1600, 18),
    });

    seat(855, herHip, 1.30, {
      ...HER,
      facing: -1,
      expr: 'happy',
      lookX: 1,
      blink: flagSet && t < B.pile + 0.45 ? 1 : 0,
      frontArm: seatReach(855, herHip, 1.30, -1, 'front', 908, 1595, 18),
      backArm: t >= B.pile - 0.28
        ? seatReach(855, herHip, 1.30, -1, 'back', handTargetX, handTargetY, -22)
        : seatReach(855, herHip, 1.30, -1, 'back', 715, 1465 - Math.sin(t * 14) * 18, -16),
      holdBack: (t >= B.pile - 0.28 && !flagSet) ? () => drawMineFlag(0.95) : null,
    });

    drawDinerTableSide(1598, 920);
    burgerSide(152, 1592, 0.72, false);
    drawFryBasketSide(322, 1598, 0.72, 4, { pileH: 0.22 });
    drawFryBasketSide(405, 1598, 0.001, 0);
    oval(462, 1594, 48, 16, '#fff8ed', 5);
    oval(462, 1592, 34, 10, '#cf2637', 3);

    drawNapkinPile(610, 1598, 1.0, buildU, fryU, flagSet ? Math.min(1.04, flagDrop) : 0);

    if (flagSet) {
      drawDust(610, 1598, rango(t, B.pile, B.pile + 0.55), 0.72, '245,236,220');
      drawCrunchBurst(610, 1285, rango(t, B.pile, B.pile + 0.45), 145, '#ffd84d');
      drawStarSpark(540, 1255, 22, '#fff8c8', t * 2);
      drawStarSpark(690, 1245, 19, '#ffe26a', -t * 2);
    }
  });
}

// ===== SCENE 10: 11.44 -> 13.50 s | "You have four cold fries left." =====
function s10(t) {
  const coldOn = t >= B.four;
  const shiv = coldOn ? Math.sin(t * 36) * 2.4 : 0;
  const crumbU = rango(t, C.s10, C.s11 + 0.3);

  W(() => {
    cam(t, C.s10, C.s11 + 0.3, 1.0, 1.07, 1300, shakeAt(t, B.four, 0.28, 10));
    fillSky([[0, '#071020'], [0.46, '#112540'], [0.78, '#1a3554'], [1, '#0e1d33']]);
    poly([[355, 220], [725, 220], [990, 1780], [90, 1780]], 'rgba(135,215,255,0.14)', 0);
    drawRadialGlow(540, 1320, 520, 'rgba(135,220,255,0.22)', 'rgba(110,195,255,0)');

    for (const fr of FROST_SPECS) {
      const fy = posMod(fr.y + t * fr.sp, 1960) - 40;
      const fx = fr.x + Math.sin(t * 1.4 + fr.ph) * 24;
      ctx.fillStyle = `rgba(205,242,255,${0.25 + 0.35 * Math.sin(t * 3 + fr.ph)})`;
      ctx.beginPath();
      ctx.arc(fx, fy, Math.max(1.5, fr.r), 0, Math.PI * 2);
      ctx.fill();
    }

    box(-440, 1150, 1960, 1200, 0, '#122238', 8);
    line([[-440, 1150], [1520, 1150]], 8, '#3d6385');
    for (let i = 0; i < 16; i++) {
      const sx = 90 + ((i * 119) % 900);
      const sy = 1595 + ((i * 53) % 165);
      disc(sx, sy, 3.5, 'rgba(205,238,255,0.5)', 0);
    }

    at(lerp(185, 890, crumbU), 1655 + Math.sin(crumbU * 9) * 6, 1, () => {
      oval(0, 0, 13, 8, '#c9c5ae', 4, crumbU * 6);
    });

    drawFryBasketTop(540, 1345, 1.54, [], { crater: true });

    COLD_FRIES.forEach((f, idx) => {
      drawColdFry(f.x + shiv * (idx % 2 ? 1 : -1), f.y + Math.sin(t * 28 + f.ph) * 1.4, f.len, f.rot, f.bend, 1, 22);
      const markT = B.four + idx * 0.16;
      const mu = pop(t, markT, 0.25);
      if (mu > 0.01) {
        at(f.x, 1458, mu, () => {
          disc(0, 0, 32, '#0b1629', 6);
          ctx.strokeStyle = '#8fe0ff';
          ctx.lineWidth = 4.5;
          ctx.beginPath();
          ctx.arc(0, 0, 29, 0, Math.PI * 2);
          ctx.stroke();
          word(String(idx + 1), 0, 2, 34, '#8fe0ff');
        });
      }
    });

    for (let i = 0; i < 5; i++) {
      const u = posMod(t * 0.45 + i * 0.2, 1);
      const mx = 160 + u * 760;
      const my = 1235 + (i % 3) * 110 + Math.sin(t * 2 + i) * 12;
      ctx.fillStyle = `rgba(195,235,255,${0.14 * Math.sin(u * Math.PI)})`;
      ctx.beginPath();
      ctx.ellipse(mx, my, 120, 22, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const bu = pop(t, B.four, 0.3);
  if (bu > 0.01) {
    drawBadgeBox(540, 540, [
      { text: '4 / 48', font: "800 84px 'Figtree', sans-serif", size: 84, color: '#8fe0ff' },
    ], {
      bg: '#0b1629',
      stroke: '#8fe0ff',
      lineWidth: 7,
      scale: bu,
      shadow: true,
      rot: -0.02,
    });
  }
}

// ===== SCENE 11: 13.20 -> 15.06 s | "She asks why you look stressed." =====
function s11(t) {
  const mad = t >= B.stressed;
  const jitX = mad ? Math.sin(t * 58) * 5.5 : Math.sin(t * 28) * 2;
  const jitY = mad ? Math.cos(t * 52) * 3 : 0;
  const himHip = 1555;
  const herHip = 1555;

  W(() => {
    cam(t, C.s11, C.s12 + 0.3, 1.01, 1.07, 1235, shakeAt(t, B.stressed, 0.28, 12));
    drawDinerBooth(t, 'night');

    drawBoothBack(285, 1230, 290, 345, '#8c2234');
    drawBoothBack(785, 1230, 290, 345, '#8c2234');

    seat(285 + jitX, himHip + jitY, 1.44, {
      ...HIM,
      facing: 1,
      expr: mad ? 'angry' : 'shock',
      lookX: 1,
      sweat: 1,
      walkPhase: t * 2.2,
      frontArm: seatReach(285 + jitX, himHip + jitY, 1.44, 1, 'front', 180, 1600, -18),
      backArm: seatReach(285 + jitX, himHip + jitY, 1.44, 1, 'back', 392, 1600, 18),
    });

    seat(785, herHip, 1.44, {
      ...HER,
      facing: -1,
      expr: 'happy',
      lookX: 1,
      onHead: () => {
        HER.onHead();
        drawKetchupSmudge();
      },
      backArm: seatReach(785, herHip, 1.44, -1, 'back', 665, 1445, -18),
      frontArm: seatReach(785, herHip, 1.44, -1, 'front', 882, 1600, 18),
    });

    drawDinerTableSide(1600, 880);
    drawFryBasketSide(315, 1602, 0.78, 4, { pileH: 0.22, frost: 0.45 });
    drawNapkinPile(760, 1602, 0.78, 1, 1, 1);

    if (mad) {
      drawStressVein(160, 1110, pop(t, B.stressed, 0.22), '#ff4957');
      for (let i = 0; i < 4; i++) {
        const u = posMod((t - B.stressed) * 2.2 + i / 4, 1);
        ctx.fillStyle = `rgba(255,250,245,${0.82 * (1 - u)})`;
        ctx.beginPath();
        ctx.arc(140 - u * 95, 1205 - u * 55 + Math.sin(u * 8) * 10, Math.max(2, 15 + u * 26), 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 3; i++) {
        const u = posMod((t - B.stressed) * 2.0 + i / 3, 1);
        ctx.fillStyle = `rgba(255,250,245,${0.75 * (1 - u)})`;
        ctx.beginPath();
        ctx.arc(285 + (i - 1) * 44, 1085 - u * 95, Math.max(2, 14 + u * 22), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });

  bubble(800, 690, pop(t, B.asks + 0.16, 0.24), 'ok?', 790, 850, { size: 58, col: '#ffffff' });
}

// ===== SCENE 12: 14.76 -> 17.14 s | "You push the basket toward her. Damn." =====
function s12(t) {
  const slideU = smooth(rango(t, B.push - 0.06, B.herEnd));
  const basketX = lerp(398, 635, slideU);
  const leanU = smooth(rango(t, B.herEnd, B.damn2 + 0.35));
  const damnFlash = t >= B.damn2 - 0.08 && t < B.damn2 + 0.42;
  const warm = t >= B.damn2 + 0.42;
  const himX = 312 + 34 * leanU;
  const herX = 768 - 34 * leanU;
  const himHip = 1555;
  const herHip = 1555;
  const holdCenter = t >= B.herEnd + 0.04;
  const pushHandX = holdCenter ? 540 : basketX - 78;
  const pushHandY = holdCenter ? 1532 : 1562;
  const toastUp = easeOutBack(rango(t, B.herEnd - 0.06, B.herEnd + 0.26));
  const camZ = lerp(1.02, 1.13, smooth(rango(t, B.damn2 - 0.25, C.end)));

  W(() => {
    applyCam(ctx, camZ, 540, 1210, null);
    fillSky([[0, '#291529'], [0.46, '#57253e'], [0.8, '#873c50'], [1, '#4d2032']]);

    line([[-440, 640], [180, 705], [540, 665], [900, 705], [1520, 640]], 5, 'rgba(255,215,155,0.4)');
    for (let i = 0; i < 11; i++) {
      const bx = -10 + i * 110;
      const by = 682 + Math.sin(i * 1.45) * 18;
      drawRadialGlow(bx, by, 58, 'rgba(255,215,140,0.45)', 'rgba(255,195,105,0)');
      disc(bx, by, 10, '#fff2c2', 3.5);
    }

    for (const ob of BOKEH_ORBS) {
      const oy = ob.y - posMod(t * 24 + ob.ph * 20, 160);
      const a = 0.09 + 0.06 * Math.sin(t * 1.8 + ob.ph);
      ctx.fillStyle = `${ob.col}${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(ob.x + Math.sin(t * 0.9 + ob.ph) * 16, oy, ob.r, 0, Math.PI * 2);
      ctx.fill();
    }

    drawRadialGlow(540, 1240, 480 + (warm ? 160 * smooth(rango(t, B.damn2 + 0.42, C.end)) : 0), 'rgba(255,180,150,0.34)', 'rgba(255,140,145,0)');

    drawBoothBack(310, 1235, 310, 345, '#5e1e30');
    drawBoothBack(770, 1235, 310, 345, '#5e1e30');

    const himOpts = damnFlash
      ? { ...dead(HIM) }
      : warm
        ? { ...HIM, expr: 'happy', blink: 0, lookX: 1 }
        : { ...HIM, expr: t >= B.herEnd ? 'happy' : 'grumpy', lookX: 1 };

    seat(himX, himHip, 1.42, {
      ...himOpts,
      facing: 1,
      bodyLean: 0.06 * leanU,
      frontArm: seatReach(himX, himHip, 1.42, 1, 'front', himX - 96, 1595, -18),
      backArm: seatReach(himX, himHip, 1.42, 1, 'back', pushHandX, pushHandY, -16),
    });

    seat(herX, herHip, 1.42, {
      ...HER,
      facing: -1,
      expr: 'happy',
      lookX: 1,
      bodyLean: 0.06 * leanU,
      backArm: holdCenter
        ? seatReach(herX, herHip, 1.42, -1, 'back', 540, 1532, 16)
        : seatReach(herX, herHip, 1.42, -1, 'back', 680, 1592, 16),
      frontArm: seatReach(herX, herHip, 1.42, -1, 'front', herX + 162, lerp(1585, 1365, Math.min(1.06, toastUp)), 18),
      holdFront: holdCenter ? () => drawColdFry(0, -44, 86, -1.15, -14, 0.25, 16) : null,
    });

    if (warm) {
      drawRadialGlow(540, 1528, 72, 'rgba(255,145,170,0.45)', 'rgba(255,145,170,0)');
    }

    drawDinerTableSide(1600, 920, { topCol: '#f2e0d4' });
    drawCandleJar(118, 1595, 1.0, t);
    drawFryBasketSide(basketX, 1602, 0.86, holdCenter ? 3 : 4, { pileH: 0.24, frost: 0.35 });

    if (holdCenter) {
      hearts(t, 540, 1110, warm ? 6 : 4, warm ? 1.02 : 0.82);
    }
    if (warm) {
      drawStarSpark(430, 1080, 18, '#ffd9e3', t);
      drawStarSpark(655, 1060, 22, '#fff0c4', -t);
    }
  });
}

SCENES.push(
  { start: C.s08, end: C.s09 + 0.3, fade: 0.30, fn: s08 },
  { start: C.s09, end: C.s10 + 0.3, fade: 0.08, fn: s09 },
  { start: C.s10, end: C.s11 + 0.3, fade: 0.08, fn: s10 },
  { start: C.s11, end: C.s12 + 0.3, fade: 0.08, fn: s11 },
  { start: C.s12, end: C.end, fade: 0.30, fn: s12 }
);

FLASHES.push(
  [B.long, 0.22, 0.18],
  [B.pile, 0.22, 0.16],
  [B.four, 0.24, 0.18],
  [B.stressed, 0.20, 0.16]
);
