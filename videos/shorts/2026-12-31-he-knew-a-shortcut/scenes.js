/* REVIEW: t=3.72s,4.87s,10.06s,10.70s stray diagonal black line across top-left of windshield (lineWidth=0 ignored by Canvas) -> remove stray line in drawInteriorFrame; t=5.55s,6.10s floating rounded torso above empty bokeh and tall boxy headrest looking like a hat -> extend car seat backrest past bottom edge and lower/round headrest; t=8.58s,9.36s Cow #2 "moo." speech bubble drawn outside cam() covering her face and body -> move bubble() inside cam() above her head; t=10.06s,10.70s floating disembodied cow head over pasture and HIM's hand missing the volume knob (reachTo assumes feet groundY instead of seat hips) -> draw full grounded cow body with drawCow and aim HIM's hand onto the knob using armTo local coordinates. */
const WORDS_DATA = WORDS_JSON_PLACEHOLDER;

const BT = {
  airport: say('airport'),
  bf: say('boyfriend'),
  flight1: say('flight', 0),
  two: say('two'),
  pm: say('pm'),
  closes: say('closes'),
  map: say('map'),
  knows: say('knows'),
  shortcut: say('shortcut'),
  damn1: say('damn', 0),
  ten: say('ten'),
  gravel: say('gravel'),
  four: say('four'),
  cows1: say('cows', 0),
  block: say('block'),
  lane: say('lane'),
  turns: say('turns'),
  radio: say('radio'),
  down: say('down'),
  see: say('see'),
  phone: say('phone'),
  buzzes: say('buzzes'),
  flight2: say('flight', 1),
  delayed: say('delayed'),
  three: say('three'),
  hours: say('hours'),
  nods: say('nods'),
  genius: say('genius'),
  damn2: say('damn', 1),
  stops: say('stops'),
  farm: say('farm'),
  buys: say('buys'),
  pie: say('pie'),
  coffee: say('coffee'),
  share: say('share'),
  cows2: say('cows', 1),
  worth: say('worth'),
  end: 21.78
};

const R2 = rng(20260402);
const PEBBLES = Array.from({ length: 78 }, () => ({
  x: R2() * 2000 - 460,
  v: R2(),
  r: 4 + R2() * 8,
  col: ['#a89270', '#8f7b5b', '#c2ad8a', '#756248', '#d0be9b'][Math.floor(R2() * 5)]
}));
const FLOWERS_MEADOW = Array.from({ length: 28 }, () => ({
  x: R2() * 1900 - 400,
  v: R2(),
  s: 0.7 + R2() * 0.7,
  col: ['#fff4d2', '#ff9db0', '#ffd05c', '#ffffff'][Math.floor(R2() * 4)]
}));
const BOKEH = Array.from({ length: 18 }, () => ({
  x: R2() * 1600 - 260,
  y: 520 + R2() * 1040,
  r: 36 + R2() * 82,
  col: ['#ffe3a1', '#f7be7d', '#c6d99a', '#fff4d4'][Math.floor(R2() * 4)],
  a: 0.14 + R2() * 0.18
}));
const COW_SPOTS = [
  [[-42, -162, 34, 24, 0.2], [46, -124, 30, 22, -0.3], [-12, -110, 22, 16, 0.1]],
  [[38, -158, 36, 26, -0.25], [-52, -122, 28, 22, 0.3], [6, -182, 24, 14, 0.1]],
  [[-36, -138, 38, 28, -0.15], [48, -162, 26, 20, 0.2], [18, -108, 20, 14, -0.2]],
  [[44, -134, 34, 26, 0.3], [-48, -168, 30, 20, -0.2], [-4, -122, 24, 16, 0.25]]
];

const HWY_DAY = {
  sky: [[0, '#2a70b5'], [0.34, '#7ac0e6'], [0.54, '#e0f1eb'], [1, '#fff2d0']],
  sun: '#fff6cf', glow: 'rgba(255,238,165,0.55)', cloud: 'rgba(255,255,255,0.82)',
  far: '#8faec2', hill: '#7aa76a', tree: '#4e8648', ground: '#8cb35e', ground2: '#759c4c', blade: '#264424', blade2: '#5f833d'
};
const GOLD_DAY = {
  sky: [[0, '#3e84b8'], [0.36, '#96c9dc'], [0.54, '#fce6bd'], [1, '#ffefb8']],
  sun: '#fff3ba', glow: 'rgba(255,222,135,0.58)', cloud: 'rgba(255,250,238,0.78)',
  far: '#91a892', hill: '#8aa856', tree: '#547c3c', ground: '#9ab458', ground2: '#829c45', blade: '#2d3f1f', blade2: '#6b8236'
};
const SUNSET_DAY = {
  sky: [[0, '#1e1948'], [0.28, '#692d6a'], [0.46, '#d45a6f'], [0.62, '#ffab6e'], [1, '#ffe19e']],
  sun: '#ffe8a8', glow: 'rgba(255,180,105,0.68)', cloud: 'rgba(255,204,185,0.45)',
  far: '#5e446b', hill: '#4c3e59', tree: '#322d44', ground: '#6e6a4a', ground2: '#56553b', blade: '#1d1b2b', blade2: '#464530'
};
const FARMER = {
  outfit: 'farmer', bodyCol: '#708c54', trimCol: '#3d5a8c', hairCol: '#4f311f',
  hat: 'straw', mustache: true, skinCol: '#f2c9a0'
};

function drawSparkle4(x, y, r, col = '#fff6c4', rot = 0) {
  if (r <= 0.5) return;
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
    ink(3.5); ctx.stroke();
  }, rot);
}

function drawSquintEyes(skin = '#f8d4ad') {
  [-29, 29].forEach((x, i) => {
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.ellipse(x, 0, 22, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    const tilt = i === 0 ? 4 : -4;
    line([[x - 14, -4 - tilt * 0.4], [x + 14, -4 + tilt * 0.4]], 6, '#141216');
    line([[x - 14, 7], [x + 14, 7]], 4.5, '#141216');
  });
}

function drawAirplane(x, y, s, rot = 0, contrailLen = 0, col = '#f7f4ec') {
  at(x, y, s, () => {
    if (contrailLen > 2) {
      const g = ctx.createLinearGradient(-contrailLen, 0, -34, 0);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(1, 'rgba(255,255,255,0.68)');
      ctx.strokeStyle = g;
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-contrailLen, 8);
      ctx.lineTo(-42, 8);
      ctx.stroke();
    }
    poly([[-56, -4], [-86, -46], [-60, -46], [-26, -6]], '#d94f56', 5);
    poly([[-14, -8], [-42, -32], [-22, -32], [18, -8]], '#d6dce2', 5);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-66, 0);
    ctx.quadraticCurveTo(-52, -16, -24, -16);
    ctx.lineTo(42, -16);
    ctx.quadraticCurveTo(84, -12, 90, 4);
    ctx.quadraticCurveTo(80, 18, 36, 18);
    ctx.lineTo(-50, 16);
    ctx.closePath();
    ctx.fill();
    ink(5.5); ctx.stroke();
    poly([[-22, 6], [-56, 36], [-32, 36], [22, 8]], '#e4e8ee', 5);
    box(-8, 12, 26, 11, 5, '#596373', 4);
    ctx.fillStyle = '#3a6e98';
    ctx.beginPath();
    ctx.moveTo(52, -11); ctx.lineTo(72, -6); ctx.lineTo(70, 0); ctx.lineTo(50, -2); ctx.closePath();
    ctx.fill();
    for (let i = 0; i < 6; i++) disc(-28 + i * 13, -3, 3.2, '#3a6e98', 0);
  }, rot);
}

function drawPineFreshener(x, y, s, ang = 0, len = 76) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  line([[0, 0], [0, len]], 4, '#23202a');
  ctx.translate(0, len);
  ctx.scale(s, s);
  box(-8, 46, 16, 18, 3, '#6e472a', 4);
  poly([[0, -40], [-28, -4], [28, -4]], '#4aa35a', 5);
  poly([[0, -14], [-38, 26], [38, 26]], '#3f914e', 5);
  poly([[0, 12], [-44, 48], [44, 48]], '#337d41', 5);
  line([[-8, -22], [-20, 4]], 4, 'rgba(255,255,255,0.28)');
  line([[-10, 6], [-26, 34]], 4, 'rgba(255,255,255,0.24)');
  ctx.restore();
}

function drawSteam(t, x, y, s = 1, n = 3) {
  for (let i = 0; i < n; i++) {
    const u = posMod(t * 0.72 + i / n, 1);
    const sx = x + (i - (n - 1) / 2) * 34 * s + Math.sin(u * 5 + i * 2.1) * 14 * s;
    const sy = y - u * 115 * s;
    W(() => {
      ctx.globalAlpha = Math.min(1, u * 4) * (1 - u) * 0.85;
      ctx.strokeStyle = '#fffaf0';
      ctx.lineWidth = 9 * s;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, sy + 20 * s);
      ctx.quadraticCurveTo(sx - 12 * s, sy, sx + 4 * s, sy - 20 * s);
      ctx.stroke();
    });
  }
}

function drawCoffeeCup(s = 1) {
  at(0, 0, s, () => {
    poly([[-22, -48], [22, -48], [16, 12], [-16, 12]], '#f7f1e3', 5);
    poly([[-20, -28], [20, -28], [18, -2], [-18, -2]], '#c58c59', 4);
    box(-26, -58, 52, 12, 5, '#4b3b32', 4.5);
    box(-18, -66, 36, 9, 4, '#634f44', 4);
  });
}

function drawPiePlate(s = 1, sliceOut = false) {
  at(0, 0, s, () => {
    oval(0, 8, 92, 22, '#e8e2d5', 6);
    poly([[-86, 4], [-66, 26], [66, 26], [86, 4]], '#d4cab8', 6);
    oval(0, 0, 80, 20, '#d9913b', 6);
    if (!sliceOut) {
      for (let i = -3; i <= 3; i++) {
        line([[i * 18, -14], [i * 16 + 10, 14]], 6, '#f0bb66');
        line([[i * 18, 14], [i * 16 + 10, -14]], 6, '#f0bb66');
      }
    } else {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 0, 74, 17, 0, 0.35, Math.PI * 2 - 0.15);
      ctx.lineTo(0, 0); ctx.closePath(); ctx.clip();
      for (let i = -3; i <= 3; i++) {
        line([[i * 18, -16], [i * 16 + 10, 16]], 6, '#f0bb66');
        line([[i * 18, 16], [i * 16 + 10, -16]], 6, '#f0bb66');
      }
      ctx.restore();
      poly([[0, 0], [72, 6], [66, -10]], '#8c3b2a', 4);
    }
    oval(0, 0, 80, 20, 'rgba(0,0,0,0)', 5);
  });
}

function drawPieSlice(s = 1) {
  at(0, 0, s, () => {
    oval(0, 6, 52, 14, '#f5efe2', 5);
    poly([[-34, 4], [30, 8], [26, -12], [-34, -10]], '#c95634', 4.5);
    poly([[-38, -10], [28, -12], [-6, -28]], '#eab159', 5);
    box(-42, -16, 12, 22, 4, '#d9913b', 4);
  });
}

function drawSuitcase(x, y, w, h, col, strapCol, stickerCol) {
  at(x, y, 1, () => {
    line([[-22, -h], [-22, -h - 14], [22, -h - 14], [22, -h]], 8, '#141216');
    box(-w / 2, -h, w, h, 14, col, 6);
    box(-w / 2 + 26, -h, 16, h, 0, strapCol, 4);
    box(w / 2 - 42, -h, 16, h, 0, strapCol, 4);
    disc(-w / 2 + 12, -h + 12, 6, '#d9a441', 3);
    disc(w / 2 - 12, -h + 12, 6, '#d9a441', 3);
    box(-18, -h * 0.56, 36, 22, 4, stickerCol || '#f7f1de', 3.5);
  });
}

function drawRedBarn(x, groundY, s = 1) {
  at(x, groundY, s, () => {
    box(92, -238, 66, 238, 6, '#b8b2a6', 6);
    dome(125, -238, 34, '#8d97a4', 6);
    line([[94, -172], [156, -172]], 4, '#7d776b');
    line([[94, -110], [156, -110]], 4, '#7d776b');
    box(-126, -16, 252, 20, 4, '#7c756c', 5);
    box(-114, -168, 228, 156, 4, '#b83c3c', 7);
    poly([[-134, -160], [-82, -242], [0, -278], [82, -242], [134, -160]], '#5e3d35', 7);
    line([[-126, -160], [-80, -234], [0, -268], [80, -234], [126, -160]], 6, '#f5efe2');
    box(-30, -228, 60, 52, 4, '#2d1c1c', 5);
    line([[-30, -228], [30, -176]], 5, '#f5efe2');
    line([[30, -228], [-30, -176]], 5, '#f5efe2');
    box(-54, -116, 108, 104, 4, '#8a2828', 6);
    line([[-54, -116], [54, -12]], 6, '#f5efe2');
    line([[54, -116], [-54, -12]], 6, '#f5efe2');
    line([[0, -116], [0, -12]], 6, '#f5efe2');
    box(-54, -116, 108, 104, 4, 'rgba(0,0,0,0)', 6);
  });
}

function drawFence(y, x0, x1, step = 175, col = '#8c623d') {
  box(x0, y - 78, x1 - x0, 14, 4, col, 5);
  box(x0, y - 40, x1 - x0, 14, 4, col, 5);
  for (let x = x0; x <= x1; x += step) {
    box(x - 10, y - 98, 20, 104, 4, '#704b2d', 5);
  }
}

function drawRoadsideSign(x, groundY, s, lines, bg = '#2e7d52', fg = '#f7f5ee', arrow = '') {
  at(x, groundY, s, () => {
    oval(0, 2, 22, 7, 'rgba(20,18,22,0.28)', 0);
    box(-8, -228, 16, 232, 3, '#7b7f86', 5);
    const items = lines.map((txt, idx) => ({
      text: txt,
      font: `800 ${idx === 0 ? 40 : 34}px 'Figtree', sans-serif`,
      size: idx === 0 ? 40 : 34,
      color: fg
    }));
    if (arrow) {
      items[0].text = arrow === 'right' ? items[0].text + ' →' : arrow === 'up' ? items[0].text + ' ↑' : '← ' + items[0].text;
    }
    drawBadgeBox(0, -256, items, {
      bg,
      stroke: fg,
      lineWidth: 6,
      padX: 28,
      padY: 18,
      radius: 16,
      maxWidth: 420
    });
  });
}

function drawGravelRoad(yTop, yBot, scrollX = 0) {
  ctx.fillStyle = '#c8b38c';
  ctx.fillRect(-460, yTop, 2000, yBot - yTop);
  ctx.fillStyle = '#b49b72';
  ctx.fillRect(-460, yTop + (yBot - yTop) * 0.18, 2000, (yBot - yTop) * 0.16);
  ctx.fillRect(-460, yTop + (yBot - yTop) * 0.62, 2000, (yBot - yTop) * 0.18);
  line([[-460, yTop], [1540, yTop]], 7, '#6f6145');
  line([[-460, yBot], [1540, yBot]], 7, '#6f6145');
  for (const p of PEBBLES) {
    const px = posMod(p.x - scrollX, 2000) - 460;
    const py = lerp(yTop + 18, yBot - 18, p.v);
    oval(px, py, p.r * 1.35, p.r * 0.72, p.col, 2.5);
  }
}

function drawCowHead(x, y, s, t, opts = {}) {
  const blink = opts.blink || 0;
  const chew = opts.daisy ? Math.sin(t * 7 + (opts.phase || 0)) * 4 : 0;
  const headBob = Math.sin(t * 2.1 + (opts.phase || 0)) * 3;
  at(x, y + headBob, s, () => {
    [-1, 1].forEach(d => {
      ctx.fillStyle = '#e6c97a';
      ctx.beginPath();
      ctx.moveTo(d * 34, -44);
      ctx.quadraticCurveTo(d * 56, -78, d * 38, -92);
      ctx.quadraticCurveTo(d * 26, -76, d * 18, -46);
      ctx.closePath();
      ctx.fill(); ink(5.5); ctx.stroke();
    });
    [-1, 1].forEach(d => {
      oval(d * 68, -24, 28, 15, d === -1 ? '#26242a' : '#fbf7ee', 6, d * 0.35);
      oval(d * 68, -22, 16, 8, '#f0a6b2', 0, d * 0.35);
    });
    ctx.fillStyle = '#fbf7ee';
    ctx.beginPath();
    ctx.roundRect(-52, -52, 104, 102, 42);
    ctx.fill();
    W(() => {
      ctx.clip();
      oval(opts.flipSpot ? 28 : -28, -32, 34, 30, '#26242a', 0);
      if (opts.flipSpot) oval(-34, -6, 18, 16, '#26242a', 0);
    });
    ink(6.5);
    ctx.beginPath(); ctx.roundRect(-52, -52, 104, 102, 42); ctx.stroke();
    [-20, 20].forEach(ex => {
      if (blink > 0.5) {
        line([[ex - 9, -8], [ex + 9, -8]], 5, '#141216');
      } else {
        disc(ex, -8, 6.2, '#141216', 0);
        disc(ex - 2, -10.5, 2.2, '#fff', 0);
      }
    });
    oval(chew * 0.4, 30 + chew * 0.25, 52, 32, '#f5b2bd', 6);
    oval(-16 + chew * 0.4, 26 + chew * 0.25, 6, 8, '#542630', 0, -0.2);
    oval(16 + chew * 0.4, 26 + chew * 0.25, 6, 8, '#542630', 0, 0.2);
    line([[-14 + chew * 0.4, 44 + chew * 0.3], [14 + chew * 0.4, 44 + chew * 0.3]], 4.5, '#542630');
    if (opts.daisy) {
      at(26 + chew * 0.5, 44 + chew * 0.3, 0.9, () => {
        ctx.strokeStyle = '#4e8a45'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(-12, 0); ctx.quadraticCurveTo(18, -4, 38, -22); ctx.stroke();
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3;
          disc(38 + Math.cos(a) * 11, -22 + Math.sin(a) * 11, 6.5, '#fffdf5', 2.5);
        }
        disc(38, -22, 7.5, '#ffc94a', 2.5);
      });
    }
  }, opts.rot || 0);
}

function drawCow(x, groundY, s, t, opts = {}) {
  const idx = opts.spotIdx || 0;
  const lying = !!opts.lying;
  const tailAng = Math.sin(t * 3.1 + idx * 1.9) * 0.32;
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(s, s);
  oval(0, 4, lying ? 124 : 98, 16, 'rgba(10,8,16,0.25)', 0);
  if (!lying) {
    W(() => {
      ctx.translate(92, -138);
      ctx.rotate(tailAng);
      ctx.strokeStyle = '#141216'; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(28, 36, 22, 78); ctx.stroke();
      oval(22, 82, 9, 15, '#26242a', 4);
    });
    [[-64, -72], [-26, -68], [26, -68], [64, -72]].forEach(([lx, ly]) => {
      box(lx - 13, ly, 26, -ly - 10, 8, '#fbf7ee', 6);
      box(lx - 14, -18, 28, 18, 5, '#302b30', 5);
    });
  } else {
    box(-88, -32, 48, 24, 10, '#302b30', 5);
    box(40, -32, 48, 24, 10, '#302b30', 5);
  }
  const by = lying ? -68 : -138;
  ctx.fillStyle = '#fbf7ee';
  ctx.beginPath();
  ctx.ellipse(0, by, lying ? 116 : 108, lying ? 64 : 78, 0, 0, Math.PI * 2);
  ctx.fill();
  W(() => {
    ctx.beginPath();
    ctx.ellipse(0, by, lying ? 116 : 108, lying ? 64 : 78, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.fillRect(-130, by + 26, 260, 70);
    for (const sp of COW_SPOTS[idx % COW_SPOTS.length]) {
      oval(sp[0], sp[1] + (lying ? 70 : 0), sp[2], sp[3], '#26242a', 0, sp[4]);
    }
  });
  ink(7);
  ctx.beginPath();
  ctx.ellipse(0, by, lying ? 116 : 108, lying ? 64 : 78, 0, 0, Math.PI * 2);
  ctx.stroke();

  if (opts.bell) {
    box(-38, by - 54, 76, 16, 7, '#c73e3e', 5);
    poly([[-14, by - 38], [14, by - 38], [20, by - 8], [-20, by - 8]], '#f2be42', 5);
    disc(0, by - 6, 6, '#7a5812', 3);
  }

  drawCowHead(0, lying ? -128 : -204, 1.0, t, {
    blink: opts.blink,
    daisy: opts.daisy,
    phase: idx * 1.4,
    flipSpot: idx % 2 === 1
  });
  ctx.restore();
}

function drawHatchback(x, groundY, s, t, opts = {}) {
  const f = opts.facing || 1;
  const sp = opts.speed !== undefined ? opts.speed : 0;
  const bounce = opts.bounce || 0;
  const pitch = opts.pitch || 0;
  const bagBounce = opts.bagBounce || 0;
  const col = opts.col || '#f2c14e';
  const roofCol = opts.roofCol || '#f7f0de';

  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(s * f, s);
  oval(0, 4, 344, 22, 'rgba(10,8,16,0.28)', 0);

  [-202, 206].forEach(w => {
    disc(w + (w < 0 ? 10 : -10), -52, 50, '#18161d', 5);
  });

  ctx.save();
  ctx.translate(0, -bounce);
  ctx.rotate(pitch);

  box(-246, -372, 240, 12, 5, '#424652', 5);
  line([[-210, -360], [-222, -338]], 8, '#141216');
  line([[-44, -360], [-36, -338]], 8, '#141216');
  drawSuitcase(-128, -372 - bagBounce, 184, 62, '#d9534f', '#f7f1de', '#ffc94a');
  drawSuitcase(-134, -434 - bagBounce * 1.55, 134, 48, '#56b0a6', '#2a5d61', '#ff9db0');
  line([[-232, -368], [-196, -476 - bagBounce * 1.5], [-66, -476 - bagBounce * 1.5], [-20, -368]], 5, '#2b2730');

  ctx.fillStyle = '#33485c';
  ctx.beginPath();
  ctx.moveTo(-296, -148);
  ctx.lineTo(-270, -326);
  ctx.quadraticCurveTo(-260, -342, -230, -342);
  ctx.lineTo(132, -342);
  ctx.quadraticCurveTo(156, -340, 174, -310);
  ctx.lineTo(240, -148);
  ctx.closePath();
  ctx.fill();

  [-176, 36].forEach(sx => {
    box(sx - 44, -274, 86, 146, 22, '#3d4252', 5);
    oval(sx, -296, 32, 18, '#3d4252', 5);
  });

  if (opts.passenger) {
    seat(-168, -110, 0.72, { ...opts.passenger, noLegs: true, noShadow: true });
  }
  line([[188, -148], [134, -214]], 10, '#23202a');
  line([[116, -242], [150, -190]], 11, '#141216');

  if (opts.driver) {
    seat(48, -110, 0.72, { ...opts.driver, noLegs: true, noShadow: true });
  }

  poly([[-68, -340], [-48, -340], [-48, -146], [-68, -146]], '#2f2b36', 5);
  poly([[-250, -156], [-194, -330], [-146, -330], [-202, -156]], 'rgba(255,255,255,0.16)', 0);
  poly([[20, -156], [76, -330], [116, -330], [60, -156]], 'rgba(255,255,255,0.16)', 0);

  ctx.fillStyle = roofCol;
  ctx.beginPath();
  ctx.moveTo(-318, -148);
  ctx.lineTo(-288, -330);
  ctx.quadraticCurveTo(-278, -360, -238, -360);
  ctx.lineTo(136, -360);
  ctx.quadraticCurveTo(166, -358, 192, -314);
  ctx.lineTo(256, -150);
  ctx.lineTo(212, -150);
  ctx.lineTo(154, -312);
  ctx.quadraticCurveTo(140, -330, 120, -330);
  ctx.lineTo(-234, -330);
  ctx.quadraticCurveTo(-252, -330, -260, -312);
  ctx.lineTo(-284, -148);
  ctx.closePath();
  ctx.fill();
  ink(7); ctx.stroke();

  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(-346, -68);
  ctx.quadraticCurveTo(-360, -70, -360, -96);
  ctx.lineTo(-342, -146);
  ctx.quadraticCurveTo(-336, -162, -304, -162);
  ctx.lineTo(254, -162);
  ctx.quadraticCurveTo(334, -154, 348, -110);
  ctx.lineTo(352, -74);
  ctx.quadraticCurveTo(350, -56, 326, -56);
  ctx.lineTo(-336, -56);
  ctx.closePath();
  ctx.fill();
  W(() => {
    ctx.clip();
    ctx.fillStyle = 'rgba(0,0,0,0.09)';
    ctx.fillRect(-370, -96, 740, 46);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(-330, -156, 650, 18);
  });
  ink(7.5); ctx.stroke();

  line([[-60, -160], [-60, -58]], 5, 'rgba(20,18,22,0.45)');
  box(-142, -134, 30, 10, 4, '#cfd3d8', 4);
  box(16, -134, 30, 10, 4, '#cfd3d8', 4);
  box(-358, -142, 22, 34, 6, '#d94848', 5);
  box(-372, -74, 48, 22, 6, '#cfd3d8', 5);
  box(318, -74, 48, 22, 6, '#cfd3d8', 5);
  oval(338, -118, 16, 22, '#fff5bf', 6);
  if (opts.headlightBeam) {
    W(() => {
      const g = ctx.createLinearGradient(352, -118, 560, -118);
      g.addColorStop(0, 'rgba(255,246,190,0.34)');
      g.addColorStop(1, 'rgba(255,246,190,0)');
      ctx.fillStyle = g;
      poly([[352, -132], [560, -196], [560, -36], [352, -104]], g, 0);
    });
  }
  box(174, -172, 26, 18, 6, col, 4);

  [-202, 206].forEach(w => {
    ctx.fillStyle = '#242129';
    ctx.beginPath(); ctx.arc(w, -58, 66, Math.PI, 0); ctx.closePath(); ctx.fill();
  });
  ctx.restore();

  [-202, 206].forEach((w, wi) => {
    disc(w, -54, 54, '#292630', 7);
    const missing = (wi === 0 && opts.missingRearHub) || (wi === 1 && opts.missingFrontHub);
    if (!missing) {
      disc(w, -54, 29, '#dce0e6', 5.5);
      at(w, -54, 1, () => {
        line([[-19, 0], [19, 0]], 5, '#595f6b');
        line([[0, -19], [0, 19]], 5, '#595f6b');
        disc(0, 0, 8, '#8d93a1', 3);
      }, t * 14 * sp);
    } else {
      disc(w, -54, 24, '#3a3742', 5);
      for (let i = 0; i < 4; i++) {
        const a = t * 14 * sp + i * Math.PI / 2;
        disc(w + Math.cos(a) * 12, -54 + Math.sin(a) * 12, 4, '#b8bcc4', 2);
      }
    }
  });
  ctx.restore();
}

function drawRadioUnit(x, y, s, t, vol = 24, notesAlpha = 1) {
  at(x, y, s, () => {
    box(-182, -88, 364, 176, 18, '#2b2e3a', 8);
    box(-168, -74, 336, 148, 12, '#3a3f4f', 5);
    box(-62, -56, 206, 72, 10, '#142420', 6);
    word(`VOL ${String(vol).padStart(2, '0')}`, 42, -32, 34, vol > 0 ? '#7bea8a' : '#586e60');
    for (let i = 0; i < 8; i++) {
      const pct = vol / 24;
      const h = vol > 0 ? Math.max(6, (8 + Math.abs(Math.sin(t * 14 + i * 1.1)) * 22) * pct) : 4;
      ctx.fillStyle = vol === 0 ? '#3a4c42' : (i > 5 ? '#ff7661' : '#7bea8a');
      ctx.fillRect(-44 + i * 22, 6 - h, 15, h);
    }
    for (let i = 0; i < 4; i++) {
      box(-56 + i * 52, 28, 38, 22, 5, '#5b6274', 4);
    }
    disc(124, 39, 13, '#8890a2', 4);
    disc(-118, 12, 42, '#22242e', 6);
    disc(-118, 12, 32, '#5a6173', 4);
    const knobAng = lerp(-2.3, 1.4, vol / 24);
    at(-118, 12, 1, () => {
      line([[0, -8], [0, -28]], 6, '#ffc94a');
    }, knobAng);
    word('VOLUME', -118, -48, 18, '#cfd4de');
    if (notesAlpha > 0.02 && vol > 0) {
      const pct = vol / 24;
      for (let i = 0; i < 4; i++) {
        const u = posMod(t * 1.15 + i * 0.25, 1);
        W(() => {
          ctx.globalAlpha = notesAlpha * pct * Math.min(1, u * 5) * (1 - u);
          word(i % 2 ? '♪' : '♫', -10 + i * 48 + Math.sin(u * 6 + i) * 20, -96 - u * 160, 48 + u * 20, '#ffc94a');
        });
      }
    }
  });
}

function drawInteriorFrame(o = {}) {
  const trim = o.trim || '#262b38';
  ctx.fillStyle = trim;
  ctx.beginPath();
  ctx.moveTo(-460, -400); ctx.lineTo(1540, -400); ctx.lineTo(1540, 2340); ctx.lineTo(-460, 2340); ctx.closePath();
  ctx.roundRect(o.wx || 68, o.wy || 690, o.ww || 944, o.wh || 860, 88);
  ctx.fill('evenodd');
  ctx.strokeStyle = '#141216'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.roundRect(o.wx || 68, o.wy || 690, o.ww || 944, o.wh || 860, 88); ctx.stroke();
}

function s01(t) {
  const u = easeOut3(rango(t, 0, 0.50));
  const carX = lerp(-760, 540, u);
  const sh = shakeAt(t, 0.48, 0.36, 14);
  const camZ = lerp(1.44, 1.04, u);
  const camPx = lerp(330, 540, u);
  const sc = t * 920;
  W(() => {
    applyCam(ctx, camZ, camPx, 1340, sh);
    fillSky(HWY_DAY.sky);
    drawSun(t, 840, 680, 74, HWY_DAY.sun, HWY_DAY.glow);
    drawClouds(t, HWY_DAY.cloud);
    drawAirplane(lerp(560, 1180, rango(t, 0, 1.95)), lerp(960, 680, rango(t, 0, 1.95)), 1.05, -0.22, 240);
    drawRidge(1155, 86, 0.0044, 0.6, HWY_DAY.far);
    at(810, 1218, 0.92, () => {
      box(-140, -108, 280, 108, 6, '#e8e4da', 6);
      for (let i = 0; i < 4; i++) box(-114 + i * 62, -74, 42, 42, 4, '#5fa3c7', 4);
      box(-22, -252, 44, 146, 4, '#f2eee4', 6);
      poly([[-52, -252], [52, -252], [38, -296], [-38, -296]], '#84c6e0', 6);
      poly([[-60, -296], [60, -296], [48, -310], [-48, -310]], '#d9534f', 5);
      line([[0, -310], [0, -360]], 6, '#141216');
      disc(0, -362, 7, Math.sin(t * 14) > 0 ? '#ff4a4a' : '#7a2222', 3);
    });
    drawRidge(1228, 52, 0.006, 2.2, HWY_DAY.hill);
    for (const h of TREES) {
      const tx = posMod(h.x - sc * 0.25, 1980) - 440;
      drawTree(tx, 1254 + h.v * 18, 0.62 * h.s, HWY_DAY.tree);
    }
    ctx.fillStyle = HWY_DAY.ground; ctx.fillRect(-460, 1252, 2000, 1080);
    const signX = 1260 - t * 620;
    drawRoadsideSign(signX, 1384, 0.96, ['AIRPORT', '10 MIN'], '#26784f', '#f7f5ee', 'right');
    box(-460, 1356, 2000, 18, 3, '#b8bec7', 5);
    for (let i = 0; i < 14; i++) {
      const px = posMod(i * 150 - sc * 0.55, 2100) - 460;
      box(px, 1372, 14, 34, 2, '#69707a', 4);
    }
    ctx.fillStyle = '#535863'; ctx.fillRect(-460, 1404, 2000, 354);
    line([[-460, 1404], [1540, 1404]], 7, '#141216');
    line([[-460, 1758], [1540, 1758]], 7, '#141216');
    for (let i = 0; i < 12; i++) {
      const dx = posMod(i * 190 - sc, 2280) - 460;
      box(dx, 1568, 102, 14, 4, '#f7f0d2', 0);
    }
    ctx.fillStyle = HWY_DAY.ground2; ctx.fillRect(-460, 1758, 2000, 620);
    drawTufts(HWY_DAY.blade2, 1790, 1900);
    drawHatchback(carX, 1600, 1.0, t, {
      speed: 1.5,
      bounce: hop(t, 18, 4),
      bagBounce: hop(t, 18, 3, 1.1),
      headlightBeam: true,
      passenger: { ...HER, expr: 'happy', lookX: 1, backArm: armTo('back', 84, -148, 20), frontArm: armTo('front', -76, -110, 20) },
      driver: { ...HIM, expr: 'happy', lookX: 1, bodyLean: 0.05, backArm: armTo('back', 92, -138, 14), frontArm: armTo('front', -68, -40) }
    });
    drawDust(carX - 310, 1592, posMod(t * 2.8, 1), 0.9, '232,226,214');
    if (t < 0.65) drawStreaks(t, 0.9 * (1 - rango(t, 0.35, 0.65)), 1);
    drawNearGrass(t, HWY_DAY.blade);
  });
}

function s02(t) {
  const slide = easeOut3(rango(t, BT.flight1 - 0.1, BT.flight1 + 0.25));
  const twoPop = pop(t, BT.two, 0.26);
  const stampPop = pop(t, BT.two + 0.06, 0.28);
  const sh = shakeAt(t, BT.two, 0.26, 8);
  W(() => {
    cam(t, BT.flight1 - 0.1, BT.closes, 1.0, 1.06, 1080, sh);
    drawBurst(t, '#4d9bc2', '#5eabcf', 540, 1140);
    drawClouds(t, 'rgba(255,255,255,0.45)', 120);
    drawAirplane(posMod(t * 260, 1480) - 200, 740, 0.65, -0.08, 140, '#fffaf0');
    drawAirplane(posMod(t * 200 + 620, 1480) - 200, 1560, 0.52, -0.04, 110, '#fffaf0');
    phone(540, lerp(1760, 1140, slide), 1.32, -0.03 + Math.sin(t * 2.5) * 0.015, () => {
      ctx.fillStyle = '#f4efe4'; ctx.fillRect(0, 0, 388, 828);
      ctx.fillStyle = '#1e3a68'; ctx.fillRect(0, 0, 388, 156);
      word('BOARDING PASS', 194, 96, 30, '#cfe3fa');
      word('FLIGHT 402', 194, 134, 24, '#ffc94a');
      box(22, 184, 344, 158, 22, '#ffffff', 5);
      word('HOME', 82, 238, 34, '#1e3a68');
      word('SUN', 306, 238, 34, '#1e3a68');
      ctx.setLineDash([8, 8]);
      line([[128, 238], [260, 238]], 5, '#8fa0b5');
      ctx.setLineDash([]);
      at(194 + Math.sin(t * 3) * 14, 234, 0.36, () => drawAirplane(0, 0, 1, 0, 0, '#2a8fb0'));
      word('GATE B7  •  SEAT 14A', 194, 302, 25, '#687385');
      line([[14, 366], [374, 366]], 4, '#c7bfb0');
      disc(0, 366, 16, '#4d9bc2', 4);
      disc(388, 366, 16, '#4d9bc2', 4);
      box(22, 398, 344, 198, 24, '#ffffff', 5);
      word('DEPARTS', 194, 444, 28, '#687385');
      at(194, 518, t >= BT.two ? lerp(1.18, 1.0, smooth(rango(t, BT.two, BT.two + 0.25))) : 1, () => {
        word('2:00 PM', 0, 0, 74, '#141216');
      });
      if (stampPop > 0.01) {
        at(194, 650, stampPop, () => {
          box(-126, -34, 252, 68, 34, '#46a85d', 5);
          word('ON TIME ✓', 0, 2, 36, '#ffffff');
        }, -0.04);
      }
      for (let i = 0; i < 24; i++) {
        ctx.fillStyle = '#23202a';
        ctx.fillRect(48 + i * 12, 728, i % 3 === 0 ? 7 : 3, 56);
      }
    });
  });
}

function s03(t) {
  const closeU = smooth(rango(t, BT.closes, BT.map));
  const closed = t >= BT.map;
  const smug = t >= BT.knows;
  const swerve = smooth(rango(t, BT.shortcut - 0.08, BT.shortcut + 0.28));
  const jerk = t >= BT.shortcut ? Math.sin((t - BT.shortcut) * 14) * Math.exp(-(t - BT.shortcut) * 3.5) : 0;
  const sway = swerve * -0.11 + jerk * 0.04;
  const freshAng = swerve * 0.65 + Math.sin((t - BT.shortcut) * 11) * Math.exp(-Math.max(0, t - BT.shortcut) * 1.8) * 0.55 * (t >= BT.shortcut ? 1 : 0.12);
  const sh = shakeAt(t, BT.map, 0.30, 10);
  const sh2 = shakeAt(t, BT.shortcut, 0.32, 11);
  const totSh = { x: sh.x + sh2.x, y: sh.y + sh2.y };

  W(() => {
    cam(t, BT.closes - 0.08, BT.damn1 - 0.12, 1.0, 1.06, 1200, totSh);
    fillSky(HWY_DAY.sky);
    drawClouds(t, HWY_DAY.cloud, 60);
    drawRidge(1110, 62, 0.005, 1.1, HWY_DAY.far);
    ctx.fillStyle = HWY_DAY.ground; ctx.fillRect(-460, 1110, 2000, 600);
    poly([[460, 1110], [620, 1110], [980, 1520], [100, 1520]], '#595f6c', 0);
    line([[460, 1110], [100, 1520]], 6, '#363b45');
    line([[620, 1110], [980, 1520]], 6, '#363b45');
    for (let i = 0; i < 6; i++) {
      const u = posMod(t * 2.1 + i / 6, 1);
      const y = lerp(1116, 1510, u * u);
      const h = 10 + u * 26;
      box(540 - 4 - u * 4, y, 8 + u * 8, h, 2, '#f7f0d2', 0);
    }
    if (t < BT.shortcut + 0.1) {
      drawRoadsideSign(lerp(820, 240, rango(t, BT.closes - 0.1, BT.shortcut)), 1140, 0.56, ['AIRPORT'], '#26784f', '#f7f5ee', 'up');
    } else {
      drawRoadsideSign(lerp(880, 420, rango(t, BT.shortcut, BT.damn1)), 1140, 0.62, ['DIRT LN?'], '#a67644', '#f7f5ee', 'right');
    }

    drawInteriorFrame({ wx: 42, wy: 684, ww: 996, wh: 890 });
    poly([[140, 684], [260, 684], [150, 1120], [50, 1120]], 'rgba(255,255,255,0.12)', 0);
    box(462, 706, 156, 38, 12, '#22242e', 6);
    line([[540, 684], [540, 710]], 10, '#141216');
    drawPineFreshener(540, 742, 0.85, freshAng, 48);

    W(() => {
      ctx.translate(315, 1430);
      ctx.rotate(sway);
      box(-110, -250, 220, 280, 38, '#3a404f', 7);
      oval(0, -280, 66, 36, '#3a404f', 6);
    });
    W(() => {
      ctx.translate(765, 1430);
      ctx.rotate(sway);
      box(-110, -250, 220, 280, 38, '#3a404f', 7);
      oval(0, -280, 66, 36, '#3a404f', 6);
    });

    at(540, 1506, 1, () => {
      box(-16, -24, 32, 40, 5, '#2b2e3a', 5);
      const sy = closed ? lerp(1, 0.14, easeOut3(rango(t, BT.map, BT.map + 0.12))) : lerp(1, 0.88, closeU);
      ctx.save();
      ctx.translate(0, -24);
      ctx.scale(1, sy);
      box(-102, -124, 204, 124, 16, '#23202a', 7);
      if (!closed) {
        box(-90, -112, 180, 100, 10, '#dbe9d5', 4);
        line([[-50, -18], [-22, -48], [16, -54], [44, -92]], 8, '#36a853');
        disc(44, -92, 9, '#d7283a', 3);
        word('12 MIN', 0, -26, 22, '#1e3a68');
      } else {
        box(-90, -112, 180, 100, 10, '#161820', 4);
        const fl = 1 - rango(t, BT.map, BT.map + 0.18);
        if (fl > 0.05) {
          ctx.fillStyle = `rgba(255,255,255,${fl})`;
          ctx.fillRect(-82, -64, 164, 6);
        }
      }
      ctx.restore();
    });

    const himBack = !smug
      ? (closeU < 1 ? armTo('back', lerp(42, 190, closeU), lerp(-34, -22, closeU), -20) : armTo('back', lerp(190, 96, rango(t, BT.map, BT.map + 0.25)), lerp(-22, -30, rango(t, BT.map, BT.map + 0.25)), 18))
      : armTo('back', 124, -172, 22);
    seat(315, 1430, 1.18, {
      ...HIM,
      expr: 'happy',
      lookX: 1,
      bodyLean: sway + (closeU > 0.1 && !closed ? 0.08 * closeU : 0),
      backArm: himBack,
      holdBack: smug ? () => {
        ctx.fillStyle = '#f8d4ad';
        ctx.beginPath(); ctx.roundRect(-6, -34, 14, 28, 6); ctx.fill(); ink(4.5); ctx.stroke();
        drawSparkle4(22, -32, 16 * pop(t, BT.shortcut, 0.22), '#ffc94a', t * 3);
      } : undefined,
      frontArm: armTo('front', -72, 10, 16),
      onBody: () => {
        line([[-52, -114], [54, 28]], 16, '#141216');
        line([[-52, -114], [54, 28]], 10, '#2e3342');
      }
    });

    const herMood = t < BT.map ? 'happy' : 'grumpy';
    seat(765, 1430, 1.18, {
      ...HER,
      facing: -1,
      expr: herMood,
      lookX: 1,
      sweat: t >= BT.shortcut ? 1 : 0,
      walkPhase: t,
      bodyLean: sway,
      backArm: armTo('back', 84, t >= BT.shortcut ? -76 : -14, 18),
      frontArm: armTo('front', -76, t >= BT.shortcut ? -10 : 8, 12),
      onBody: () => {
        line([[-52, -114], [54, 28]], 16, '#141216');
        line([[-52, -114], [54, 28]], 10, '#2e3342');
      }
    });

    at(315, 1615, 1, () => {
      const wheelRot = swerve * 0.95 + jerk * 0.2;
      ctx.rotate(wheelRot);
      ctx.strokeStyle = '#141216'; ctx.lineWidth = 30;
      ctx.beginPath(); ctx.arc(0, 0, 114, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#333642'; ctx.lineWidth = 18;
      ctx.beginPath(); ctx.arc(0, 0, 114, 0, Math.PI * 2); ctx.stroke();
      line([[-108, 0], [108, 0]], 18, '#23202a');
      line([[0, 0], [0, 108]], 18, '#23202a');
      disc(0, 0, 32, '#484e5e', 6);
    });
    box(-460, 1510, 2000, 820, 0, '#1e222e', 9);
    line([[-460, 1510], [1540, 1510]], 8, '#383e52');
  });
}

function s04(t) {
  const sh = shakeAt(t, BT.damn1, 0.24, 7);
  const swing = Math.sin((t - 4.95) * 8.2) * 0.56 * Math.exp(-(t - 5.05) * 0.45);
  W(() => {
    cam(t, BT.damn1 - 0.14, BT.ten, 1.0, 1.09, 1250, sh);
    fillSky([[0, '#a3875c'], [0.55, '#c9ab78'], [1, '#7a684b']]);
    for (const b of BOKEH) {
      W(() => {
        ctx.globalAlpha = b.a;
        disc(posMod(b.x - t * 90, 1600) - 260, b.y, b.r, b.col, 0);
      });
    }
    box(280, 1210, 520, 1080, 96, '#3a404f', 10);
    box(330, 990, 420, 260, 104, '#303647', 9);
    seat(540, 1740, 2.25, {
      ...dead(HER),
      blink: 0,
      onBody: () => {
        line([[-54, -112], [58, 36]], 18, '#141216');
        line([[-54, -112], [58, 36]], 11, '#2d3240');
      }
    });
    line([[168, 560], [168, 590]], 8, '#141216');
    drawPineFreshener(168, 588, 1.48, swing, 118);
  });
}

function s05(t) {
  const sc = (t - BT.ten) * 620;
  const hitPothole = t >= BT.gravel;
  const uPop = rango(t, BT.gravel, BT.gravel + 0.85);
  const bump = hitPothole
    ? Math.max(0, Math.sin((t - BT.gravel) * 20) * 34 * Math.exp(-(t - BT.gravel) * 4.2))
    : hop(t, 24, 15);
  const pitch = Math.sin(t * 17) * 0.032 + (hitPothole ? Math.sin((t - BT.gravel) * 18) * 0.09 * Math.exp(-(t - BT.gravel) * 3.8) : 0);
  const sh = shakeAt(t, BT.gravel, 0.42, 15);
  const carX = 560;

  W(() => {
    cam(t, BT.ten - 0.1, BT.four - 0.1, 1.0, 1.06, 1330, sh);
    fillSky(GOLD_DAY.sky);
    drawSun(t, 240, 740, 68, GOLD_DAY.sun, GOLD_DAY.glow);
    drawClouds(t, GOLD_DAY.cloud);
    drawAirplane(lerp(940, 260, rango(t, BT.ten - 0.1, BT.four)), lerp(740, 690, rango(t, BT.ten - 0.1, BT.four)), 0.58, Math.PI + 0.08, 190);
    drawRidge(1152, 74, 0.0046, 0.9, GOLD_DAY.far);
    drawRidge(1222, 48, 0.0064, 1.7, GOLD_DAY.hill);
    drawRedBarn(posMod(1080 - sc * 0.18, 2200) - 420, 1236, 0.72);
    for (const h of TREES) {
      drawTree(posMod(h.x - sc * 0.25, 1980) - 440, 1252 + h.v * 18, 0.58 * h.s, GOLD_DAY.tree);
    }
    ctx.fillStyle = GOLD_DAY.ground; ctx.fillRect(-460, 1244, 2000, 1080);
    for (let i = 0; i < 6; i++) {
      const px = posMod(i * 440 - sc * 0.52, 2640) - 440;
      const nx = px + 440;
      box(px - 10, 1060, 20, 310, 3, '#6e4d30', 5);
      box(px - 58, 1094, 116, 12, 3, '#6e4d30', 4);
      ctx.strokeStyle = '#362d26'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(px - 44, 1100); ctx.quadraticCurveTo((px + nx) / 2, 1142, nx - 44, 1100); ctx.stroke();
    }
    drawFence(1368, -460, 1540, 185, '#8c623d');
    drawGravelRoad(1372, 1756, sc);
    ctx.fillStyle = GOLD_DAY.ground2; ctx.fillRect(-460, 1756, 2000, 600);
    drawTufts(GOLD_DAY.blade2, 1790, 1900);

    if (hitPothole && uPop < 1) {
      const hx = carX - 202 - uPop * 460;
      const hy = 1564 - Math.abs(Math.sin(uPop * 9)) * 120 * (1 - uPop);
      at(hx, hy, 1, () => {
        disc(0, 0, 29, '#dce0e6', 5.5);
        line([[-19, 0], [19, 0]], 5, '#595f6b');
        line([[0, -19], [0, 19]], 5, '#595f6b');
      }, -uPop * 18);
    }

    drawHatchback(carX, 1600, 1.0, t, {
      speed: 1.35,
      bounce: bump,
      pitch,
      bagBounce: bump * 0.6 + hop(t, 24, 9, 0.8),
      missingRearHub: hitPothole,
      passenger: { ...HER, expr: hitPothole ? 'dizzy' : 'shock', lookX: 1, sweat: 1, walkPhase: t, backArm: armTo('back', 68, -158, 12), frontArm: armTo('front', -68, -142, -16) },
      driver: { ...HIM, expr: 'happy', lookX: 1, sweat: 1, walkPhase: t, backArm: armTo('back', 92, -138, 14), frontArm: armTo('front', -66, -40) }
    });
    drawDust(carX - 300, 1596, posMod(t * 2.2, 1), 1.35, '210,186,142');
    drawDust(carX - 220, 1602, posMod(t * 1.9 + 0.4, 1), 1.0, '202,176,130');
    if (hitPothole) {
      drawSplash(carX - 180, 1602, rango(t, BT.gravel, BT.gravel + 0.6), 0.9, '#9e8968');
    }
    drawNearGrass(t, GOLD_DAY.blade);
  });
  if (t >= BT.ten) {
    drawBadgeBox(540, 540, [
      { text: '10 MIN LATER', font: "800 66px 'Figtree', sans-serif", size: 66, color: '#ffc94a' }
    ], {
      bg: 'rgba(20,28,42,0.88)',
      stroke: '#ffc94a',
      lineWidth: 8,
      padX: 38, padY: 22, radius: 20,
      shadow: true, scale: pop(t, BT.ten, 0.28), rot: -0.02
    });
  }
}

function s06(t) {
  const dip = 32 * Math.exp(-Math.max(0, t - BT.four) * 7) * Math.sin(Math.max(0, t - BT.four) * 14);
  const sh = shakeAt(t, BT.four, 0.34, 10);
  W(() => {
    cam(t, BT.four - 0.1, BT.turns - 0.1, 1.0, 1.06, 1270, sh);
    fillSky(GOLD_DAY.sky);
    drawSun(t, 220, 740, 70, GOLD_DAY.sun, GOLD_DAY.glow);
    drawClouds(t, GOLD_DAY.cloud);
    drawRidge(1126, 78, 0.0044, 0.5, GOLD_DAY.far);
    drawRidge(1192, 46, 0.006, 1.9, GOLD_DAY.hill);
    drawRedBarn(845, 1218, 0.62);
    for (const h of TREES) drawTree(h.x, 1226 + h.v * 14, 0.52 * h.s, GOLD_DAY.tree);
    ctx.fillStyle = GOLD_DAY.ground; ctx.fillRect(-460, 1212, 2000, 900);
    poly([[350, 1212], [730, 1212], [1180, 1780], [-100, 1780]], '#c8b38c', 0);
    line([[350, 1212], [-100, 1780]], 7, '#6f6145');
    line([[730, 1212], [1180, 1780]], 7, '#6f6145');
    for (let i = 0; i < PEBBLES.length; i++) {
      const p = PEBBLES[i];
      const u = p.v;
      const hw = lerp(190, 620, u);
      const px = 540 + (Math.sin(i * 19.7) * 0.9) * hw;
      const py = lerp(1235, 1715, u);
      oval(px, py, p.r * (0.5 + u * 0.9), p.r * (0.3 + u * 0.45), p.col, 2);
    }
    line([[330, 1224], [-60, 1520]], 11, '#8c623d');
    line([[330, 1254], [-60, 1580]], 11, '#8c623d');
    line([[750, 1224], [1140, 1520]], 11, '#8c623d');
    line([[750, 1254], [1140, 1580]], 11, '#8c623d');
    [0, 1, 2, 3].forEach(k => {
      const u = k / 3;
      const lp = lerp(320, -40, u), ly = lerp(1272, 1610, u);
      box(lp - 8, ly - 92 * (0.5 + u * 0.6), 16, 98 * (0.5 + u * 0.6), 3, '#704b2d', 4.5);
      const rp = lerp(760, 1120, u);
      box(rp - 8, ly - 92 * (0.5 + u * 0.6), 16, 98 * (0.5 + u * 0.6), 3, '#704b2d', 4.5);
    });

    drawByDepth([
      [1495, () => drawCow(185, 1495, 0.86, t, { spotIdx: 0, blink: Math.sin(t * 2.1 + 1) > 0.94 ? 1 : 0 })],
      [1502, () => drawCow(660, 1502, 0.87, t, { spotIdx: 2, blink: Math.sin(t * 1.9 + 3) > 0.94 ? 1 : 0 })],
      [1525, () => drawCow(420, 1525, 0.90, t, { spotIdx: 1, bell: true, daisy: true })],
      [1532, () => drawCow(900, 1532, 0.91, t, { spotIdx: 3 })]
    ]);

    if (t >= BT.cows1) {
      bubble(420, 1118, pop(t, BT.cows1, 0.25), 'moo.', 420, 1265, { size: 54 });
    }

    if (t >= BT.block) {
      drawDust(720, 1660, rango(t, BT.block, BT.block + 0.72), 0.75, '235,222,196');
    }

    W(() => {
      ctx.translate(0, dip);
      ctx.fillStyle = '#f2c14e';
      ctx.beginPath();
      ctx.moveTo(-120, 1790);
      ctx.quadraticCurveTo(540, 1648, 1200, 1790);
      ctx.lineTo(1200, 1980); ctx.lineTo(-120, 1980); ctx.closePath();
      ctx.fill(); ink(9); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath(); ctx.ellipse(540, 1726, 290, 22, 0, 0, Math.PI * 2); ctx.fill();
      line([[150, 1784], [460, 1732]], 13, '#141216');
      line([[590, 1780], [900, 1728]], 13, '#141216');
      box(-140, 1782, 1360, 420, 0, '#222634', 10);
      box(436, 1796, 208, 60, 10, '#142420', 5);
      word('VOL 24', 540, 1826, 28, '#7bea8a');
      for (let i = 0; i < 3; i++) {
        const u = posMod(t * 1.1 + i / 3, 1);
        W(() => {
          ctx.globalAlpha = Math.min(1, u * 4) * (1 - u);
          word(i % 2 ? '♪' : '♫', 515 + i * 28 + Math.sin(u * 5 + i) * 18, 1765 - u * 165, 50, '#ffc94a');
        });
      }
      box(-460, -400, 504, 2740, 0, '#262b38', 9);
      box(1036, -400, 504, 2740, 0, '#262b38', 9);
    });
  });
}

function s07(t) {
  const vol = t < BT.turns ? 24 : t < BT.radio ? 16 : t < BT.down ? 7 : 0;
  const knobShake = (t >= BT.turns && t < BT.down + 0.08) ? Math.sin(t * 50) * 4 : 0;
  const sh = shakeAt(t, BT.down, 0.22, 6);
  const nod = t >= BT.see ? Math.sin(rango(t, BT.see, BT.see + 0.28) * Math.PI) * 14 : 0;
  const squint = t >= BT.radio;
  const spU = pop(t, BT.see, 0.24);

  W(() => {
    cam(t, BT.turns - 0.1, 10.95, 1.0, t >= BT.see ? 1.11 : 1.05, 1200, sh);
    fillSky(GOLD_DAY.sky);
    drawClouds(t, GOLD_DAY.cloud, 50);
    drawRidge(1190, 52, 0.0055, 1.5, GOLD_DAY.hill);
    ctx.fillStyle = GOLD_DAY.ground; ctx.fillRect(-460, 1200, 2000, 700);
    drawFence(1340, -460, 1540, 165, '#8c623d');

    drawCow(855, 1475, 1.05, t, { spotIdx: 1, bell: true, daisy: true, blink: Math.sin(t * 2.4) > 0.9 ? 1 : 0 });
    poly([[700, 680], [880, 680], [720, 1500], [540, 1500]], 'rgba(255,255,255,0.16)', 0);

    drawInteriorFrame({ wx: 42, wy: 684, ww: 996, wh: 890 });
    box(250, 1050, 270, 380, 60, '#3a404f', 8);
    oval(385, 1020, 96, 52, '#3a404f', 7);

    box(-460, 1524, 2000, 790, 0, '#232836', 9);
    line([[-460, 1524], [1540, 1524]], 8, '#3f465c');
    drawRadioUnit(740, 1520, 1.08, t, vol, 1);

    seat(385, 1485 + nod * 0.4, 1.56, {
      ...HIM,
      expr: 'grumpy',
      lookX: 1,
      bodyLean: t >= BT.turns ? 0.07 : 0.02,
      backArm: armTo('back', (613 + knobShake - 385) / 1.56, (1533 - (1485 + nod * 0.4)) / 1.56, -28),
      frontArm: armTo('front', -86, 18, 12),
      onHead: () => { if (squint) drawSquintEyes(HIM.skinCol); },
      onBody: () => {
        line([[-52, -114], [54, 28]], 16, '#141216');
        line([[-52, -114], [54, 28]], 10, '#2e3342');
      }
    });

    if (spU > 0.01) {
      drawSparkle4(488, 1110, 34 * spU, '#fff6c4', 0.25);
      drawSparkle4(318, 1084, 24 * spU, '#ffc94a', -0.2);
    }

    at(286, 1650, 1, () => {
      ctx.strokeStyle = '#141216'; ctx.lineWidth = 30;
      ctx.beginPath(); ctx.arc(0, 0, 128, Math.PI, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#333642'; ctx.lineWidth = 18;
      ctx.beginPath(); ctx.arc(0, 0, 128, Math.PI, Math.PI * 2); ctx.stroke();
    });
    box(-460, 1614, 2000, 680, 0, '#1e222e', 9);
  });
}

const SCENES = [
  { start: 0,    end: 1.98,  fade: 0,    fn: s01 },
  { start: 1.68, end: 3.05,  fade: 0.08, fn: s02 },
  { start: 2.75, end: 5.35,  fade: 0.08, fn: s03 },
  { start: 5.05, end: 6.48,  fade: 0.08, fn: s04 },
  { start: 6.18, end: 8.20,  fade: 0.08, fn: s05 },
  { start: 7.90, end: 9.78,  fade: 0.08, fn: s06 },
  { start: 9.48, end: 10.95, fade: 0.08, fn: s07 }
];

const FLASHES = [
  [0.48, 0.22, 0.22],
  [BT.map, 0.16, 0.18],
  [BT.gravel, 0.22, 0.22],
  [BT.down, 0.12, 0.12]
];

// ===== PART 2 =====
/* REVIEW: t=14.97s "ALL PLANNED" stamp covers "d = v×t" and "2+2=COW" math doodles -> move math doodles, lightbulb and sparkles cleanly below the stamp; t=15.60s,16.14s HER's hand covers "PM" on the phone screen -> shift phone upward above the hand and slightly right so "5:00 PM" is fully readable; t=17.48s,18.73s farm stand chalkboard menu is hidden behind FARMER's head/hat and sparkle sits on HER's skull -> move chalkboard to the clear front counter panel between the crates and nudge HER's sparkle beside her head; t=20.16s,21.39s HER's long hair disappears because onHead overwrote HER.onHead, and the airplane flies right through the "the cows." caption -> call HER.onHead() inside onHead, widen himX/herX slightly for hair clearance, and raise the airplane path above the subtitles. */
function drawWarmClosedEyes(skin = '#f8d4ad') {
  [-29, 29].forEach(x => {
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.ellipse(x, 2, 18, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(x, 7, 11.5, Math.PI * 1.16, Math.PI * 1.84);
    ctx.stroke();
  });
}

function drawFarmStand(x, groundY, s, t) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(s, s);
  oval(0, 6, 260, 22, 'rgba(10,8,16,0.28)', 0);
  box(-226, -610, 452, 610, 8, '#6e4a2d', 7);
  for (let i = 0; i < 6; i++) {
    line([[-222, -520 + i * 68], [222, -520 + i * 68]], 4, 'rgba(20,18,22,0.24)');
  }
  box(-208, -590, 416, 330, 6, '#3a2a1e', 5);
  box(-186, -420, 372, 14, 4, '#9c6e44', 5);
  const jarCols = ['#d94f56', '#f2a83b', '#5e4b96', '#d94f56', '#72b55b'];
  for (let i = 0; i < 5; i++) {
    const jx = -140 + i * 68;
    box(jx - 16, -472, 32, 52, 8, jarCols[i], 4.5);
    box(jx - 13, -482, 26, 12, 4, '#f5efe2', 4);
    box(jx - 11, -456, 22, 18, 3, '#fff6df', 0);
  }
  box(-228, -616, 24, 622, 4, '#8a5d38', 6);
  box(204, -616, 24, 622, 4, '#8a5d38', 6);
  ctx.restore();
}

function drawFarmStandFront(x, groundY, s) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(s, s);
  box(-236, -248, 472, 248, 6, '#96653d', 7);
  for (let i = -3; i <= 3; i++) {
    line([[i * 64, -242], [i * 64, -6]], 4, 'rgba(20,18,22,0.22)');
  }
  drawBadgeBox(-10, -134, [
    { text: 'WARM PIE $6', font: "800 22px 'Figtree', sans-serif", size: 22, color: '#ffe59c' },
    { text: 'HOT COFFEE', font: "800 20px 'Figtree', sans-serif", size: 20, color: '#f3ead8' }
  ], {
    bg: '#232824',
    stroke: '#a87c4f',
    lineWidth: 5,
    padX: 12,
    padY: 12,
    radius: 8,
    maxWidth: 162,
    gap: 5
  });
  box(-250, -270, 500, 34, 8, '#c7955e', 7);
  const nw = 540, n = 8, sw = nw / n;
  for (let i = 0; i < n; i++) {
    const sx = -nw / 2 + i * sw;
    const col = i % 2 === 0 ? '#c93c3c' : '#f7efe0';
    poly([[sx, -720], [sx + sw, -720], [sx + sw + (i - n / 2 + 1) * 4, -616], [sx + (i - n / 2) * 4, -616]], col, 5);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(sx + sw / 2 + (i - n / 2 + 0.5) * 4, -616, sw / 2 + 2, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ink(5); ctx.stroke();
  }
  box(-282, -736, 564, 24, 8, '#6e4a2d', 6);
  drawBadgeBox(0, -764, [
    { text: 'PIES & COFFEE', font: "800 38px 'Figtree', sans-serif", size: 38, color: '#fff8e8' }
  ], {
    bg: '#8f302c',
    stroke: '#f7e5c4',
    lineWidth: 6,
    padX: 28,
    padY: 12,
    radius: 14,
    maxWidth: 420
  });
  ctx.restore();
}

function drawCrateProduce(x, groundY, s, pumpkins = false) {
  at(x, groundY, s, () => {
    oval(0, 4, 72, 12, 'rgba(10,8,16,0.25)', 0);
    if (pumpkins) {
      oval(-26, -98, 28, 24, '#e67d30', 5);
      oval(24, -100, 30, 26, '#eb8a38', 5);
      line([[-26, -120], [-22, -132]], 5, '#4f6e34');
      line([[24, -122], [28, -134]], 5, '#4f6e34');
    } else {
      [[-32, -96], [0, -104], [32, -96], [-16, -112], [18, -112]].forEach(([ax, ay]) => {
        disc(ax, ay, 18, '#d43f3f', 4.5);
        disc(ax - 5, ay - 6, 4.5, 'rgba(255,255,255,0.45)', 0);
      });
    }
    box(-68, -86, 136, 86, 6, '#b07b46', 6);
    line([[-66, -58], [66, -58]], 4, '#6e4a2d');
    line([[-66, -28], [66, -28]], 4, '#6e4a2d');
  });
}

function drawPicnicLegs(x, y, s, side = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * side, s);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#141216';
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.moveTo(-22, 18); ctx.quadraticCurveTo(38, 6, 86, 42);
  ctx.moveTo(22, 20); ctx.quadraticCurveTo(68, 28, 108, 60);
  ctx.stroke();
  ctx.fillStyle = '#141216';
  oval(88, 44, 17, 12, '#141216', 0, 0.25);
  oval(110, 62, 17, 12, '#141216', 0, 0.35);
  ctx.restore();
}

function s08(t) {
  const slide = easeOut3(rango(t, 10.65, 10.98));
  const buzzWin = t >= BT.phone && t <= BT.buzzes + 0.58;
  const buzzEnv = buzzWin ? Math.sin(rango(t, BT.phone, BT.buzzes + 0.58) * Math.PI) : 0;
  const jx = buzzEnv * Math.sin(t * 78) * 14;
  const jrot = buzzEnv * Math.sin(t * 62) * 0.045;
  const alertPop = pop(t, BT.delayed - 0.14, 0.28);
  const strikeU = smooth(rango(t, BT.delayed, BT.delayed + 0.22));
  const pillPop = pop(t, BT.three - 0.04, 0.26);
  const notePop = pop(t, BT.hours, 0.28);
  const delayed = t >= BT.delayed;
  const sh1 = shakeAt(t, BT.buzzes, 0.32, 8);
  const sh2 = shakeAt(t, BT.delayed, 0.36, 14);
  const sh = { x: sh1.x + sh2.x, y: sh1.y + sh2.y };

  W(() => {
    cam(t, 10.65, 13.68, 1.0, 1.07, 1090, sh);
    drawBurst(t, delayed ? '#58345a' : '#354b76', delayed ? '#69406b' : '#435e8f', 540, 1140);
    drawClouds(t, 'rgba(255,235,245,0.16)', 80);
    W(() => {
      ctx.globalAlpha = 0.2;
      drawCow(120, 1610, 0.72, t, { spotIdx: 0 });
      drawCow(960, 1610, 0.72, t, { spotIdx: 2, lying: true });
    });

    if (buzzEnv > 0.08) {
      [-1, 1].forEach(d => {
        for (let i = 0; i < 3; i++) {
          ctx.strokeStyle = `rgba(255,228,138,${buzzEnv * (0.9 - i * 0.24)})`;
          ctx.lineWidth = 10;
          ctx.lineCap = 'round';
          ctx.beginPath();
          const rx = 315 + i * 36;
          ctx.arc(540 + d * 28, 1140, rx, d > 0 ? -0.45 : Math.PI - 0.45, d > 0 ? 0.45 : Math.PI + 0.45);
          ctx.stroke();
        }
      });
    }

    phone(540 + jx, lerp(1520, 1140, slide), 1.32, -0.02 + jrot, () => {
      const g = ctx.createLinearGradient(0, 0, 0, 828);
      g.addColorStop(0, '#222d52');
      g.addColorStop(0.55, '#463761');
      g.addColorStop(1, '#754663');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 388, 828);
      for (let i = 0; i < 16; i++) {
        disc(26 + ((i * 89) % 340), 46 + ((i * 53) % 190), 2 + (i % 2), 'rgba(255,250,225,0.7)', 0);
      }
      word('1:22', 194, 152, 92, '#ffffff');
      word('Saturday  •  1 bar', 194, 218, 26, '#d4daf5');

      if (alertPop > 0.01) {
        at(194, 412, alertPop, () => {
          box(-174, -124, 348, 248, 24, '#f7f1e6', 6);
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(-174, -124, 348, 56, [24, 24, 0, 0]);
          ctx.fillStyle = '#d73a49';
          ctx.fill();
          ctx.restore();
          word('✈  FLIGHT 402', 0, -96, 26, '#ffffff');
          word('2:00 PM', 0, -34, 34, '#7a7570');
          if (strikeU > 0.02) {
            line([[-82, -34], [lerp(-82, 82, strikeU), -34]], 7, '#d7283a');
          }
          word('5:00 PM', 0, 26, 54, '#141216');
          if (pillPop > 0.01) {
            drawBadgeBox(0, 86, [
              { text: 'DELAYED 3 HRS', font: "800 25px 'Figtree', sans-serif", size: 25, color: '#ffffff' }
            ], {
              bg: '#d73a49',
              stroke: '#141216',
              lineWidth: 4,
              padX: 18,
              padY: 8,
              radius: 18,
              maxWidth: 290,
              scale: pillPop
            });
          }
        });
      }

      if (notePop > 0.01) {
        at(194, 622, notePop, () => {
          box(-174, -52, 348, 104, 22, '#fffdf7', 5);
          disc(-126, 0, 26, '#4d9bc2', 4);
          word('✈', -126, 1, 26, '#ffffff');
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#141216';
          ctx.font = "800 24px 'Figtree', sans-serif";
          ctx.fillText('Sunny Air', -84, -18);
          ctx.fillStyle = '#5c5854';
          ctx.font = "700 26px 'Figtree', sans-serif";
          ctx.fillText('Enjoy the view :)', -84, 18);
        });
      }

      box(128, 796, 132, 10, 5, 'rgba(255,255,255,0.6)', 0);
    });
  });
}

function s09(t) {
  const isGenius = t >= BT.genius;
  const gU = easeOutBack(rango(t, BT.genius - 0.06, BT.genius + 0.34));
  const nodT = Math.max(0, t - BT.nods);
  const nod = (t >= BT.nods && nodT < 1.35) ? Math.sin(nodT * Math.PI * 3.0) * 16 : 0;
  const serene = t >= BT.nods;
  const sh = shakeAt(t, BT.genius, 0.28, 9);

  W(() => {
    cam(t, 13.38, 15.40, 1.0, isGenius ? 1.08 : 1.03, 1210, sh);
    fillSky(GOLD_DAY.sky);
    drawClouds(t, GOLD_DAY.cloud, 40);
    drawRidge(1160, 56, 0.005, 1.8, GOLD_DAY.hill);
    ctx.fillStyle = GOLD_DAY.ground;
    ctx.fillRect(-460, 1175, 2000, 720);
    drawFence(1310, -460, 1540, 175, '#8c623d');
    drawCow(860, 1440, 0.94, t, { spotIdx: 1, bell: true, daisy: true, blink: Math.sin(t * 2.2 + 0.5) > 0.92 ? 1 : 0 });
    poly([[690, 680], [875, 680], [720, 1510], [535, 1510]], 'rgba(255,255,255,0.16)', 0);

    drawInteriorFrame({ wx: 42, wy: 684, ww: 996, wh: 890 });
    box(462, 706, 156, 38, 12, '#22242e', 6);
    line([[540, 684], [540, 710]], 10, '#141216');
    drawPineFreshener(162, 684, 0.92, Math.sin(t * 1.4) * 0.04, 86);

    if (isGenius && gU > 0.01) {
      W(() => {
        ctx.translate(495, 1150);
        drawRadialGlow(0, 0, 390 * gU, 'rgba(255,232,128,0.68)', 'rgba(255,201,74,0)');
        ctx.rotate(t * 0.45);
        ctx.fillStyle = 'rgba(255,235,140,0.28)';
        for (let i = 0; i < 12; i++) {
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, 380 * gU, i * Math.PI / 6, i * Math.PI / 6 + Math.PI / 14);
          ctx.closePath();
          ctx.fill();
        }
      });
      at(215, 1150 + Math.sin(t * 4) * 10, gU * 0.95, () => {
        drawRadialGlow(0, -14, 72, 'rgba(255,230,115,0.55)', 'rgba(255,230,115,0)');
        box(-16, 14, 32, 22, 6, '#8b93a6', 5);
        disc(0, -12, 34, '#ffe570', 6);
        line([[-10, -24], [-16, -12]], 5, '#ffffff');
      });
      at(215, 980, gU, () => {
        ctx.font = "800 42px 'Figtree', sans-serif";
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 10; ctx.strokeStyle = '#141216'; ctx.lineJoin = 'round';
        ctx.strokeText('d = v×t', 0, 0);
        ctx.fillStyle = '#fff5c8'; ctx.fillText('d = v×t', 0, 0);
      }, -0.1);
      at(835, 980, gU, () => {
        ctx.font = "800 40px 'Figtree', sans-serif";
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 10; ctx.strokeStyle = '#141216'; ctx.lineJoin = 'round';
        ctx.strokeText('2+2=COW', 0, 0);
        ctx.fillStyle = '#ffc94a'; ctx.fillText('2+2=COW', 0, 0);
      }, 0.08);
      drawSparkle4(745, 1085, 28 * gU, '#fff6c4', t * 2);
      drawSparkle4(300, 1185, 22 * gU, '#ffc94a', -t * 1.5);
    }

    box(330, 1150, 330, 420, 68, '#3a404f', 9);
    oval(495, 1110, 118, 62, '#3a404f', 8);

    seat(495, 1515 + nod * 0.45, 1.66, {
      ...HIM,
      expr: 'happy',
      lookX: 1,
      bodyLean: serene ? 0.03 + nod * 0.002 : 0.01,
      backArm: armTo('back', 14, -124, -26),
      frontArm: armTo('front', -74, 8, 16),
      onHead: () => { if (serene) drawWarmClosedEyes(HIM.skinCol); },
      onBody: () => {
        line([[-52, -114], [54, 28]], 16, '#141216');
        line([[-52, -114], [54, 28]], 10, '#2e3342');
      }
    });

    at(345, 1675, 1, () => {
      ctx.strokeStyle = '#141216'; ctx.lineWidth = 30;
      ctx.beginPath(); ctx.arc(0, 0, 134, Math.PI, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#333642'; ctx.lineWidth = 18;
      ctx.beginPath(); ctx.arc(0, 0, 134, Math.PI, Math.PI * 2); ctx.stroke();
    });
    box(-460, 1625, 2000, 680, 0, '#1e222e', 9);
  });

  if (isGenius) {
    stamp(t, BT.genius, 'ALL PLANNED', '#ffc94a', -0.04);
  }
}

function s10(t) {
  const sh = shakeAt(t, BT.damn2, 0.24, 7);
  W(() => {
    cam(t, BT.damn2 - 0.11, 16.52, 1.0, 1.09, 1250, sh);
    fillSky([[0, '#a88450'], [0.55, '#d6ac6e'], [1, '#7a5d3e']]);
    for (const b of BOKEH) {
      W(() => {
        ctx.globalAlpha = b.a;
        disc(b.x, b.y, b.r, b.col, 0);
      });
    }
    poly([[680, 420], [920, 420], [560, 1650], [280, 1650]], 'rgba(255,238,175,0.16)', 0);
    box(280, 1210, 520, 1080, 96, '#3a404f', 10);
    box(330, 990, 420, 260, 104, '#303647', 9);
    seat(540, 1740, 2.25, {
      ...dead(HER),
      blink: 0,
      backArm: armTo('back', 112, -52, 22),
      holdBack: () => {
        at(6, -38, 0.9, () => {
          box(-34, -52, 68, 104, 12, '#23202a', 5);
          box(-28, -44, 56, 86, 8, '#38304c', 0);
          word('5:00', 0, -14, 20, '#ff7661');
          word('PM', 0, 10, 16, '#ffc94a');
        }, -0.14);
      },
      onBody: () => {
        line([[-54, -112], [58, 36]], 18, '#141216');
        line([[-54, -112], [58, 36]], 11, '#2d3240');
      }
    });
    line([[168, 560], [168, 590]], 8, '#141216');
    drawPineFreshener(168, 588, 1.48, 0, 118);
  });
}

function s11(t) {
  const arrU = easeOut3(rango(t, 16.22, BT.stops + 0.16));
  const carX = lerp(-340, 55, arrU);
  const hopped = t >= BT.stops + 0.24;
  const hopU = rango(t, BT.stops + 0.24, BT.stops + 0.56);
  const hopArc = hopped && hopU < 1 ? Math.sin(hopU * Math.PI) * 86 : 0;
  const himX = lerp(240, 505, easeOut3(hopU));
  const herX = lerp(170, 225, easeOut3(hopU));
  const payWin = t >= BT.buys - 0.05 && t < BT.pie;
  const gotPie = t >= BT.pie;
  const gotCoffee = t >= BT.coffee;
  const pieSlide = easeOut3(rango(t, BT.pie - 0.12, BT.pie + 0.20));
  const coffeeSlide = easeOut3(rango(t, BT.coffee - 0.14, BT.coffee + 0.18));
  const sh = shakeAt(t, BT.pie, 0.22, 6);

  W(() => {
    cam(t, 16.22, 19.22, 1.0, 1.05, 1310, sh);
    fillSky([[0, '#5a6ea0'], [0.34, '#c28182'], [0.56, '#f2b27b'], [1, '#ffe4b0']]);
    drawSun(t, 260, 820, 74, '#ffebb2', 'rgba(255,204,132,0.58)');
    drawClouds(t, 'rgba(255,222,196,0.52)');
    drawRidge(1180, 72, 0.0046, 0.8, '#8d7280');
    drawRidge(1248, 46, 0.0062, 2.0, '#726a52');
    for (const h of TREES) drawTree(h.x, 1272 + h.v * 14, 0.58 * h.s, '#4d663a');
    ctx.fillStyle = '#8b8e50'; ctx.fillRect(-460, 1264, 2000, 1080);
    drawFence(1386, -460, 620, 170, '#855c3a');
    drawGravelRoad(1408, 1850, 0);
    ctx.fillStyle = '#6c733d'; ctx.fillRect(-460, 1850, 2000, 500);

    drawHatchback(carX, 1475, 0.64, t, {
      speed: arrU < 1 ? (1 - arrU) * 1.4 : 0,
      pitch: arrU > 0.72 && arrU < 1 ? 0.04 * (1 - arrU) * 3 : 0,
      missingRearHub: true,
      passenger: !hopped ? { ...HER, expr: 'grumpy', lookX: 1 } : undefined,
      driver: !hopped ? { ...HIM, expr: 'happy', lookX: 1 } : undefined
    });
    if (arrU > 0.75) drawDust(carX + 190, 1480, rango(t, BT.stops - 0.02, BT.stops + 0.6), 0.75, '220,198,162');

    drawFarmStand(815, 1665, 1.0, t);
    seat(820, 1435, 1.04, {
      ...FARMER,
      facing: -1,
      expr: 'happy',
      lookX: 1,
      backArm: gotCoffee ? armTo('back', 102, -40, -18) : (gotPie ? armTo('back', 92, -32, -16) : armTo('back', 70, -18, 12)),
      holdBack: gotCoffee ? () => drawCoffeeCup(0.9) : undefined,
      frontArm: armTo('front', -68, -16, 12)
    });
    drawFarmStandFront(815, 1665, 1.0);

    if (gotPie) {
      const px = lerp(755, 650, pieSlide);
      at(px, 1404, 0.72, () => drawPiePlate(1));
      drawSteam(t, px, 1380, 0.75, 3);
    }
    if (gotCoffee) {
      const cx1 = lerp(795, 738, coffeeSlide);
      at(cx1, 1400, 0.92, () => drawCoffeeCup(1));
      drawSteam(t, cx1, 1344, 0.52, 2);
    }

    drawByDepth([
      [1678, () => drawCrateProduce(975, 1678, 0.9, true)],
      [1682, () => drawCrateProduce(632, 1682, 0.86, false)],
      hopped && [1690, () => who(herX, 1690 - hopArc, 1.06, {
        ...HER,
        facing: 1,
        expr: gotPie ? 'happy' : 'grumpy',
        lookX: 1,
        moving: hopU < 1,
        walkPhase: t * 14,
        backArm: gotPie ? armTo('back', 104, -142, 26) : armTo('back', 48, -28, 18),
        frontArm: gotPie ? armTo('front', -76, -24, 14) : armTo('front', -24, -22, -16)
      })],
      hopped && [1690, () => who(himX, 1690 - hopArc, 1.06, {
        ...HIM,
        facing: 1,
        expr: 'happy',
        lookX: 1,
        moving: hopU < 1,
        walkPhase: t * 14,
        backArm: payWin ? armTo('back', 118, -124, -18) : (gotPie ? armTo('back', 112, -126, -16) : armTo('back', 84, -36, 16)),
        holdBack: payWin ? () => {
          at(8, -6, 1, () => {
            box(-26, -14, 52, 28, 4, '#6eb86e', 4.5);
            disc(0, 0, 7, '#a7e0a0', 2);
          }, -0.18);
        } : undefined,
        frontArm: armTo('front', -74, -16, 14)
      })]
    ]);

    if (gotPie) {
      drawSparkle4(615, 1345, 22 * pop(t, BT.pie, 0.25), '#fff6c4', t * 2.5);
      drawSparkle4(145, 1205, 20 * pop(t, BT.pie + 0.08, 0.25), '#ffc94a', -t * 2);
    }

    drawNearGrass(t, '#2d2b1d');
    box(1018, 1735, 140, 210, 14, '#362115', 7);
    line([[1018, 1785], [1158, 1785]], 8, '#1a110b');
    line([[1018, 1865], [1158, 1865]], 8, '#1a110b');
  });
}

function s12(t) {
  const isWorth = t >= BT.worth;
  const lean = smooth(rango(t, BT.worth - 0.08, BT.worth + 0.34));
  const offering = t >= BT.share && t < BT.worth - 0.04;
  const sh = shakeAt(t, BT.worth, 0.24, 5);
  const himX = 400;
  const herX = 680 - 40 * lean;
  const sitY = 1650;

  W(() => {
    cam(t, 18.92, 21.93, 1.0, 1.07, 1320, sh);
    fillSky(SUNSET_DAY.sky);
    drawStars(t, 0.72);
    drawSun(t, 540, 1020, 88, SUNSET_DAY.sun, SUNSET_DAY.glow);
    drawClouds(t, SUNSET_DAY.cloud, -20);
    drawAirplane(lerp(180, 960, rango(t, 18.92, 21.93)), lerp(635, 608, rango(t, 18.92, 21.93)), 0.44, -0.05, 320, '#fff4ea');
    drawRidge(1118, 72, 0.0044, 1.1, SUNSET_DAY.far);
    drawRidge(1176, 42, 0.0062, 2.3, SUNSET_DAY.hill);
    drawRedBarn(875, 1185, 0.44);
    for (const h of TREES) drawTree(h.x, 1196 + h.v * 10, 0.42 * h.s, SUNSET_DAY.tree);

    ctx.fillStyle = SUNSET_DAY.ground; ctx.fillRect(-460, 1182, 2000, 1140);
    poly([[-460, 1465], [1540, 1405], [1540, 2340], [-460, 2340]], SUNSET_DAY.ground2, 0);

    drawByDepth([
      [1236, () => drawCow(345, 1236, 0.52, t, { spotIdx: 1, bell: true, daisy: true, blink: Math.sin(t * 1.8) > 0.85 ? 1 : 0 })],
      [1238, () => drawCow(735, 1238, 0.52, t, { spotIdx: 2, lying: true })],
      [1244, () => drawCow(158, 1244, 0.54, t, { spotIdx: 0 })],
      [1244, () => drawCow(925, 1244, 0.54, t, { spotIdx: 3 })]
    ]);
    if (t >= BT.cows2) {
      heart(345 + Math.sin(t * 3) * 10, 1086 - posMod((t - BT.cows2) * 55, 65), 0.36, LOVE, 0.1, 3);
    }

    drawFence(1264, -460, 1540, 165, '#593e2e');
    drawHatchback(-52, 1405, 0.52, t, { speed: 0, missingRearHub: true });

    poly([[20, 1575], [1060, 1575], [1240, 2060], [-160, 2060]], '#f5e7d0', 8);
    W(() => {
      ctx.beginPath();
      poly([[20, 1575], [1060, 1575], [1240, 2060], [-160, 2060]], 'rgba(0,0,0,0)', 0);
      ctx.clip();
      ctx.fillStyle = 'rgba(208,74,82,0.72)';
      for (let i = -2; i < 14; i++) ctx.fillRect(i * 96, 1550, 48, 540);
      for (let j = 0; j < 7; j++) ctx.fillRect(-200, 1575 + j * 80, 1500, 40);
    });
    ink(8);
    poly([[20, 1575], [1060, 1575], [1240, 2060], [-160, 2060]], 'rgba(0,0,0,0)', 8);

    oval(himX, sitY + 34, 108, 22, 'rgba(10,8,16,0.24)', 0);
    oval(herX, sitY + 34, 108, 22, 'rgba(10,8,16,0.24)', 0);
    drawPicnicLegs(himX, sitY, 1.18, 1);
    drawPicnicLegs(herX, sitY, 1.18, -1);

    seat(himX, sitY, 1.18, {
      ...HIM,
      facing: 1,
      expr: 'happy',
      lookX: isWorth ? 1 : 0,
      lookY: isWorth ? 0 : -1,
      bodyLean: 0.08 * lean,
      frontArm: armTo('front', -94, -56, 22),
      holdFront: () => drawCoffeeCup(0.95),
      backArm: offering ? armTo('back', 102, -52, -16) : armTo('back', 118, -62, -16),
      holdBack: offering ? () => drawPieSlice(0.85) : undefined,
      onHead: () => { if (isWorth && t > BT.worth + 0.32) drawWarmClosedEyes(HIM.skinCol); }
    });

    seat(herX, sitY, 1.18, {
      ...HER,
      facing: -1,
      expr: 'happy',
      lookX: isWorth ? 1 : 0,
      lookY: isWorth ? 0 : -1,
      bodyLean: -0.22 * lean,
      frontArm: armTo('front', -94, -56, 22),
      holdFront: () => drawCoffeeCup(0.95),
      backArm: offering ? armTo('back', 84, -44, -14) : armTo('back', 58, -16, -12),
      onHead: () => { if (HER.onHead) HER.onHead(); if (isWorth) drawWarmClosedEyes(HER.skinCol); }
    });

    drawSteam(t, himX - 110, sitY - 128, 0.5, 2);
    drawSteam(t, herX + 110, sitY - 128, 0.5, 2);

    oval(540, 1796, 114, 18, 'rgba(10,8,16,0.28)', 0);
    box(436, 1692, 208, 104, 8, '#8a5d38', 7);
    line([[438, 1726], [642, 1726]], 4, '#54361f');
    line([[438, 1762], [642, 1762]], 4, '#54361f');
    at(540, 1678, 0.96, () => drawPiePlate(1, true));
    drawSteam(t, 540, 1648, 0.72, 3);

    if (isWorth) {
      hearts(t, 520, 1210, 5, 0.95);
    }

    drawNearGrass(t, SUNSET_DAY.blade);
    for (const f of FLOWERS_MEADOW) {
      const fx = f.x, fy = lerp(1838, 1905, f.v);
      disc(fx, fy, 7 * f.s, f.col, 2.5);
    }
  });

  if (isWorth) {
    stamp(t, BT.worth, 'ETA: WHENEVER', '#ffe28a', -0.03);
  }
}

SCENES.push(
  { start: 10.65, end: 13.68, fade: 0.30, fn: s08 },
  { start: 13.38, end: 15.40, fade: 0.08, fn: s09, cover: true },
  { start: 15.10, end: 16.52, fade: 0.08, fn: s10 },
  { start: 16.22, end: 19.22, fade: 0.30, fn: s11 },
  { start: 18.92, end: 21.93, fade: 0.30, fn: s12 }
);

FLASHES.push(
  [BT.delayed, 0.24, 0.24],
  [BT.genius, 0.26, 0.22],
  [BT.pie, 0.16, 0.12],
  [BT.worth, 0.30, 0.18]
);
