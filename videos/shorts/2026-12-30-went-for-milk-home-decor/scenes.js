/* REVIEW: t=0.90s-9.53s hand circle covers middle letters of "MILK" sticky note -> offset sticky note upward so fingers pinch bottom edge; t=2.80s,4.37s,8.74s hanging signs (CARTS, DAIRY • MILK, HOME DECOR) collide with subtitles -> lower signs below subtitle safe zone (and adjust dairy cooler/shelf heights); t=6.60s-7.86s "6:20 PM" badge overlaps phone top bezel and "Her ♥" header -> shift phone slightly lower and smaller so badge clears cleanly above bezel; t=12.03s giant monstera pot drawn over front wire mesh of cart and yellow impact lines cross both faces -> draw pot inside shoppingCart inside() behind front bars and move impact lines cleanly above leaves. */
const WORDS_DATA = WORDS_JSON_PLACEHOLDER;

const B = {
  shop: say('shopping'), gf: say('girlfriend'), just1: say('just'), milk1: say('milk'),
  she1: say('she'), grab: say('grabbed'), giant1: say('giant'), cart: say('cart'),
  blink: say('blinked'), once: say('once'), she2: say('she', 1), vanish: say('vanished'),
  twenty: say('twenty'), later: say('later'), texts: say('texts'), almost: say('almost'), done: say('done'),
  find: say('find'), home1: say('home'), decor: say('decor'),
  seven: say('seven'), vanilla: say('vanilla'), candles: say('candles'), one: say('one'), giant2: say('giant', 1), plant: say('plant'),
  two1: say('two'), match: say('matching'), frog1: say('frog'), mugs: say('mugs'),
  damn1: say('damn'),
  hit: say('hit'), checkout: say('checkout'), two2: say('two', 1), fourteen: say('fourteen'), dollars: say('dollars'),
  open: say('open'), fridge: say('fridge'), home2: say('home', 1), just2: say('just', 1), mustard: say('mustard'), no: say('no'), milk2: say('milk', 1),
  damn2: say('damn', 1),
  lights: say('lights'), every: say('every'), candle: say('candle'), hands: say('hands'), frog2: say('frog', 1), mug: say('mug'), worth: say('worth'), it: say('it'),
};

const STORE_DAY = { sky: [[0, '#3478bc'], [0.38, '#85c4e6'], [0.62, '#eef5e6'], [1, '#fff4cf']], sun: '#fff7d4', glow: 'rgba(255,238,165,0.58)', cloud: 'rgba(255,255,255,0.78)', far: '#8fb4a4', hill: '#7da865', tree: '#4e8446', ground: '#b6bcc4', ground2: '#9da5af', blade: '#2f4a26', blade2: '#7a828c' };

const CASHIER = {
  outfit: 'hoodie',
  bodyCol: '#4c7a5f',
  skinCol: '#e6b48a',
  hairCol: '#5c4033',
  hat: 'cap',
  onBody: () => {
    box(-48, -42, 96, 76, 8, '#2d4d3a', 5);
    line([[-38, -112], [-38, -42]], 10, '#2d4d3a');
    line([[38, -112], [38, -42]], 10, '#2d4d3a');
    box(-22, -26, 44, 28, 4, '#243d2e', 3.5);
  }
};

function stickyNote(s = 1, crumpled = 0) {
  at(0, -46 * s, s, () => {
    if (crumpled > 0.2) {
      poly([[-36, -54], [6, -60], [38, -48], [32, -8], [40, 22], [2, 16], [-34, 24], [-40, -14]], '#f7e686', 5.5);
      line([[-26, -34], [-4, -18], [20, -32]], 2.5, 'rgba(90,72,20,0.35)');
      line([[-18, 2], [8, -10], [26, 8]], 2.5, 'rgba(90,72,20,0.3)');
    } else {
      box(-36, -56, 72, 74, 5, '#fff29c', 5.5);
      ctx.fillStyle = 'rgba(200,170,60,0.35)';
      ctx.fillRect(-33, -53, 66, 14);
      poly([[22, 18], [36, 4], [36, 18]], '#edd96f', 3);
    }
    word('MILK', 0, -16, 22, '#22201b');
  }, crumpled > 0.2 ? -0.14 : 0.08);
}

function handBasket(s = 1) {
  at(0, 0, s, () => {
    ctx.strokeStyle = '#141216'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-40, 12); ctx.quadraticCurveTo(0, -10, 40, 12); ctx.stroke();
    poly([[-52, 16], [52, 16], [42, 74], [-42, 74]], '#d7283a', 6);
    box(-56, 10, 112, 14, 6, '#ef4555', 5.5);
    [-22, 0, 22].forEach(x => line([[x, 30], [x * 0.85, 62]], 5, '#8c1925'));
  });
}

function milkCarton(x, y, s, col = '#2a8fb0') {
  at(x, y, s, () => {
    box(-26, -72, 52, 72, 5, '#f7f8fa', 4);
    poly([[-26, -72], [-10, -96], [10, -96], [26, -72]], '#dfe9f2', 4);
    box(-24, -46, 48, 22, 0, col, 0);
    box(-9, -104, 18, 10, 3, col, 3);
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath(); ctx.arc(0, -35, 6, 0, Math.PI * 2); ctx.fill();
  });
}

function vanillaCandle(x, y, s, lit = false, t = 0, idx = 0) {
  at(x, y, s, () => {
    if (lit) {
      const f = Math.sin(t * 15 + idx * 1.9) * 3;
      drawRadialGlow(0, -138, 130 + f * 3, 'rgba(255,210,115,0.52)', 'rgba(255,170,60,0)');
    }
    box(-44, -108, 88, 108, 12, '#f5ecd8', 5.5);
    W(() => {
      ctx.beginPath(); ctx.roundRect(-42, -106, 84, 104, 10); ctx.clip();
      ctx.fillStyle = '#fff9eb'; ctx.fillRect(-42, -106, 84, 90);
      ctx.fillStyle = 'rgba(180,145,95,0.16)'; ctx.fillRect(14, -106, 30, 104);
    });
    box(-38, -74, 76, 42, 6, '#e9d3a3', 3.5);
    word('VANILLA', 0, -53, 14, '#5a3d20');
    box(-46, -110, 92, 14, 6, lit ? '#d9dde0' : '#d8b46a', 5);
    box(-34, -90, 9, 72, 4, 'rgba(255,255,255,0.55)', 0);
    if (lit) {
      const sw = Math.sin(t * 13 + idx * 2.3) * 4;
      line([[0, -110], [0, -124]], 4.5, '#141216');
      ctx.fillStyle = '#ff982b';
      ctx.beginPath();
      ctx.moveTo(0, -118);
      ctx.quadraticCurveTo(-17, -134, sw, -162);
      ctx.quadraticCurveTo(17, -134, 0, -118);
      ctx.fill(); ink(3.5); ctx.stroke();
      ctx.fillStyle = '#fff39c';
      ctx.beginPath();
      ctx.moveTo(0, -122);
      ctx.quadraticCurveTo(-8, -132, sw * 0.5, -148);
      ctx.quadraticCurveTo(8, -132, 0, -122);
      ctx.fill();
    }
  });
}

function monsteraLeaf(x, y, ang, sc, col) {
  at(x, y, sc, () => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, 18);
    ctx.bezierCurveTo(-92, 4, -118, -96, -54, -158);
    ctx.lineTo(-26, -132);
    ctx.lineTo(-42, -168);
    ctx.quadraticCurveTo(0, -214, 42, -168);
    ctx.lineTo(24, -128);
    ctx.lineTo(62, -150);
    ctx.bezierCurveTo(118, -92, 92, 6, 0, 18);
    ctx.closePath();
    ctx.fill(); ink(6); ctx.stroke();
    line([[0, 18], [0, -158]], 5, 'rgba(20,45,24,0.45)');
    [[-46, -52], [-40, -104], [46, -52], [40, -104]].forEach(([vx, vy]) => line([[0, vy + 24], [vx, vy]], 4, 'rgba(20,45,24,0.35)'));
  }, ang);
}

function monsteraLeaves(x, y, s, t = 0, sway = 0) {
  at(x, y, s, () => {
    const sw = Math.sin(t * 2.1) * 0.03 + sway;
    line([[0, 0], [-95, -160]], 16, '#2a5a32');
    line([[0, 0], [95, -165]], 16, '#2a5a32');
    line([[0, 0], [-14, -225]], 18, '#2f6b39');
    line([[0, 0], [-165, -75]], 14, '#2a5a32');
    line([[0, 0], [165, -70]], 14, '#2a5a32');
    line([[0, 0], [-56, -132]], 15, '#3b7e45');
    line([[0, 0], [64, -128]], 15, '#3b7e45');
    monsteraLeaf(-150, -68, -1.08 + sw, 0.92, '#2f6e3a');
    monsteraLeaf(155, -62, 1.12 - sw, 0.94, '#2f6e3a');
    monsteraLeaf(-96, -156, -0.58 + sw, 1.05, '#3b7a44');
    monsteraLeaf(96, -162, 0.56 - sw, 1.05, '#3b7a44');
    monsteraLeaf(-12, -222, -0.06 + sw * 0.6, 1.14, '#509e57');
    monsteraLeaf(-62, -112, -0.34 - sw * 0.5, 0.86, '#56a85d');
    monsteraLeaf(68, -108, 0.38 + sw * 0.5, 0.88, '#4a9852');
  });
}

function monsteraPot(x, y, s) {
  at(x, y, s, () => {
    poly([[-98, -172], [98, -172], [72, 0], [-72, 0]], '#c86f44', 7);
    W(() => {
      ctx.beginPath(); ctx.moveTo(-98, -172); ctx.lineTo(98, -172); ctx.lineTo(72, 0); ctx.lineTo(-72, 0); ctx.closePath(); ctx.clip();
      ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.fillRect(28, -172, 80, 180);
      ctx.fillStyle = 'rgba(255,220,180,0.22)'; ctx.fillRect(-74, -172, 22, 180);
    });
    box(-110, -206, 220, 40, 12, '#d97d50', 7);
    oval(0, -204, 96, 16, '#4d3224', 5);
  });
}

function monsteraPlant(x, y, s, t = 0, sway = 0) {
  monsteraLeaves(x, y - 196 * s, s, t, sway);
  monsteraPot(x, y, s);
}

function frogMug(x, y, s, tag = null, t = 0, steam = false) {
  at(x, y, s, () => {
    if (steam) {
      for (let i = 0; i < 3; i++) {
        const u = posMod(t * 0.7 + i / 3, 1);
        W(() => {
          ctx.globalAlpha = Math.sin(u * Math.PI) * 0.65;
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 10; ctx.lineCap = 'round';
          const sx = (i - 1) * 32 + Math.sin(u * 5 + i) * 14, sy = -82 - u * 115;
          ctx.beginPath(); ctx.moveTo(sx, sy + 24); ctx.quadraticCurveTo(sx + 14, sy + 10, sx - 6, sy - 10); ctx.stroke();
        });
      }
    }
    ctx.strokeStyle = '#141216'; ctx.lineWidth = 24; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(76, 6, 36, -Math.PI * 0.48, Math.PI * 0.48); ctx.stroke();
    ctx.strokeStyle = '#58a84a'; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.arc(76, 6, 36, -Math.PI * 0.48, Math.PI * 0.48); ctx.stroke();

    disc(-42, -70, 32, '#58a84a', 7);
    disc(42, -70, 32, '#58a84a', 7);

    box(-74, -68, 148, 142, 34, '#58a84a', 7);
    W(() => {
      ctx.beginPath(); ctx.roundRect(-72, -66, 144, 138, 32); ctx.clip();
      ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(32, -68, 50, 148);
      ctx.fillStyle = 'rgba(255,255,255,0.26)'; ctx.fillRect(-56, -54, 14, 96);
    });
    oval(0, 36, 52, 30, '#c0e69e', 0);
    oval(0, -64, 68, 12, '#3d7c34', 5);

    [-42, 42].forEach(ex => {
      disc(ex, -72, 16, '#ffffff', 4.5);
      disc(ex + 2, -72, 7.5, '#141216', 0);
      disc(ex, -76, 2.8, '#ffffff', 0);
    });
    oval(-42, -16, 15, 9, 'rgba(255,130,145,0.85)', 0);
    oval(42, -16, 15, 9, 'rgba(255,130,145,0.85)', 0);
    ctx.strokeStyle = '#141216'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, -14, 24, 0.2, Math.PI - 0.2); ctx.stroke();

    if (tag) {
      const ang = Math.sin(t * 3.5 + (tag === 'HIS' ? 0 : 2)) * 0.14;
      at(104, 28, 1, () => {
        line([[0, -18], [8, 22]], 3.5, '#141216');
        poly([[-22, 22], [38, 22], [44, 64], [-28, 64]], '#fff4de', 4.5);
        disc(8, 30, 4, '#141216', 0);
        word(tag, 8, 49, 17, tag === 'HIS' ? '#2a6f94' : '#c94c6a');
      }, ang);
    }
  });
}

function mustardBottle(x, y, s) {
  at(x, y, s, () => {
    poly([[-10, -238], [10, -238], [22, -186], [-22, -186]], '#f2c52b', 6);
    box(-28, -190, 56, 20, 6, '#d9a416', 6);
    ctx.fillStyle = '#f2c52b';
    ctx.beginPath();
    ctx.moveTo(-24, -172); ctx.lineTo(24, -172);
    ctx.quadraticCurveTo(56, -158, 56, -112);
    ctx.lineTo(56, -18); ctx.quadraticCurveTo(56, 0, 36, 0);
    ctx.lineTo(-36, 0); ctx.quadraticCurveTo(-56, 0, -56, -18);
    ctx.lineTo(-56, -112); ctx.quadraticCurveTo(-56, -158, -24, -172);
    ctx.closePath(); ctx.fill(); ink(7); ctx.stroke();
    box(-42, -116, 84, 72, 10, '#fffaf0', 5);
    word('MUSTARD', 0, -80, 16, '#8f251b');
    box(-44, -148, 10, 118, 5, 'rgba(255,255,255,0.4)', 0);
  });
}

function shoppingCart(x, g, s, o = {}) {
  const f = o.facing || 1, spin = o.spin || 0, sq = o.squash || 0;
  ctx.save(); ctx.translate(x, g); ctx.scale(s * f, s);
  oval(16, 6, 250, 22, 'rgba(10,8,16,0.28)', 0);
  ctx.scale(1 + sq * 0.08, 1 - sq * 0.14);

  [-142, 178].forEach(wx => {
    disc(wx, -34, 34, '#24222b', 6);
    disc(wx, -34, 15, '#9aa2ad', 4);
  });
  line([[-175, -138], [-145, -62], [178, -62], [202, -138]], 16, '#141216');
  line([[-175, -138], [-145, -62], [178, -62], [202, -138]], 7, '#a8b2be');
  line([[-145, -104], [190, -104]], 10, '#8d97a4');

  // Back wall and handlebar strut behind contents
  line([[-210, -490], [-255, -356], [-192, -310]], 18, '#141216');
  line([[-210, -490], [-255, -356], [-192, -310]], 8, '#c8d2dc');

  poly([[-204, -490], [238, -556], [214, -148], [-178, -148]], 'rgba(205,220,235,0.20)', 0);
  if (o.inside) o.inside();

  // Heavy outer wire basket contour
  ctx.beginPath();
  ctx.moveTo(-210, -490); ctx.lineTo(240, -560); ctx.lineTo(212, -146); ctx.lineTo(-180, -146); ctx.closePath();
  ink(11); ctx.stroke();
  ctx.strokeStyle = '#d3dce4'; ctx.lineWidth = 4.5; ctx.stroke();

  // Wire mesh grid
  ctx.strokeStyle = 'rgba(20,18,22,0.48)'; ctx.lineWidth = 5;
  for (let i = 1; i < 6; i++) {
    const u = i / 6;
    line([[lerp(-180, -210, u), lerp(-146, -490, u)], [lerp(212, 240, u), lerp(-146, -560, u)]], 4.5, 'rgba(30,36,46,0.5)');
  }
  for (let j = 1; j < 7; j++) {
    const u = j / 7;
    line([[lerp(-210, 240, u), lerp(-490, -560, u)], [lerp(-180, 212, u), -146]], 4.5, 'rgba(30,36,46,0.45)');
  }

  // Thick top steel rail + red bumper
  line([[-214, -490], [244, -560]], 20, '#141216');
  line([[-214, -490], [244, -560]], 10, '#e3eaef');
  // Red handlebar grip on left
  box(-282, -374, 54, 28, 13, '#d7283a', 6);
  // Metal front plate reading XL
  at(142, -370, 1, () => {
    box(-52, -38, 104, 72, 10, '#ffc94a', 6);
    ctx.save(); ctx.scale(f, 1); word('XL', 0, 2, 46, '#141216'); ctx.restore();
  }, -0.06);

  [-142, 178].forEach(wx => {
    disc(wx, -34, 34, '#24222b', 6.5);
    disc(wx, -34, 17, '#cfd5dc', 5);
    at(wx, -34, 1, () => {
      line([[-12, 0], [12, 0]], 4, '#141216');
      line([[0, -12], [0, 12]], 4, '#141216');
    }, spin);
  });
  ctx.restore();
}

function drawStoreFront(t, doorOpen) {
  fillSky(STORE_DAY.sky);
  drawSun(t, 880, 680, 74, STORE_DAY.sun, STORE_DAY.glow);
  drawClouds(t, STORE_DAY.cloud, 100);
  drawRidge(1190, 68, 0.004, 0.6, '#8fb8a6');
  TREES.slice(0, 6).forEach(h => drawTree(h.x + 260, 1295, 0.68 * h.s, '#528749'));
  TREES.slice(12).forEach(h => drawTree(h.x - 160, 1295, 0.68 * h.s, '#528749'));

  // Main building facade
  box(-60, 750, 1200, 780, 8, '#f0e4cd', 9);
  box(-60, 750, 1200, 175, 0, '#2a6f75', 8);
  box(-60, 910, 1200, 26, 0, '#ffc94a', 6);
  word('FRESH MART', 540, 834, 82, '#fffaf0');

  // Side display windows
  [120, 960].forEach((wx, idx) => {
    box(wx - 110, 1110, 220, 250, 8, '#8ccbe0', 7);
    line([[wx - 80, 1150], [wx - 30, 1320]], 16, 'rgba(255,255,255,0.28)');
    box(wx - 70, 1160, 140, 112, 8, idx ? '#ffefc4' : '#ffe2e8', 5);
    word(idx ? 'OPEN' : 'FRESH', wx, 1218, 34, idx ? '#2a6f75' : '#d7283a');
  });

  // Interior warm doorway behind sliding doors
  box(340, 1090, 400, 390, 4, '#ffe5a8', 7);
  W(() => {
    ctx.beginPath(); ctx.rect(340, 1090, 400, 390); ctx.clip();
    drawRadialGlow(540, 1220, 320, 'rgba(255,245,200,0.9)', 'rgba(255,210,120,0)');
    for (let i = 0; i < 4; i++) {
      box(370 + i * 90, 1190, 68, 220, 4, ['#a8c9b8', '#e8c4b0', '#b8cde0', '#f0d8a8'][i], 4);
      line([[370 + i * 90, 1245], [438 + i * 90, 1245]], 4, '#5a4a3a');
      line([[370 + i * 90, 1310], [438 + i * 90, 1310]], 4, '#5a4a3a');
    }
    const shift = doorOpen * 165;
    box(340 - shift, 1090, 200, 390, 2, 'rgba(135,205,230,0.68)', 7);
    line([[465 - shift, 1110], [400 - shift, 1450]], 18, 'rgba(255,255,255,0.38)');
    box(540 + shift, 1090, 200, 390, 2, 'rgba(135,205,230,0.68)', 7);
    line([[665 + shift, 1110], [600 + shift, 1450]], 18, 'rgba(255,255,255,0.38)');
  });
  ctx.strokeStyle = '#141216'; ctx.lineWidth = 8; ctx.strokeRect(340, 1090, 400, 390);

  // Striped teal-cream awning
  for (let i = 0; i < 12; i++) {
    const ax = -60 + i * 100;
    ctx.fillStyle = i % 2 ? '#f7f1e0' : '#d73b46';
    ctx.beginPath();
    ctx.moveTo(ax, 938); ctx.lineTo(ax + 100, 938);
    ctx.lineTo(ax + 104, 1052); ctx.quadraticCurveTo(ax + 50, 1084, ax - 4, 1052);
    ctx.closePath(); ctx.fill(); ink(5); ctx.stroke();
  }

  // Sidewalk + parking lot asphalt
  ctx.fillStyle = '#ddd7ca'; ctx.fillRect(-440, 1466, 1960, 110);
  line([[-440, 1466], [1520, 1466]], 7, '#141216');
  ctx.fillStyle = '#6f7785'; ctx.fillRect(-440, 1560, 1960, 820);
  line([[-440, 1560], [1520, 1560]], 8, '#141216');
  // Parking stripes
  ctx.strokeStyle = 'rgba(255,235,145,0.65)'; ctx.lineWidth = 10;
  [-120, 140, 940, 1200].forEach(x => line([[x, 1620], [x + (x < 540 ? -150 : 150), 2260]], 10, 'rgba(255,235,145,0.55)'));
  // Welcome mat
  box(380, 1480, 320, 56, 8, '#3f505a', 6);
}

function drawLobby(t) {
  ctx.fillStyle = '#b9dcdf'; ctx.fillRect(-440, -400, 1960, 2800);
  drawRadialGlow(540, 740, 760, 'rgba(255,250,220,0.48)', 'rgba(255,245,200,0)');
  box(-440, 1010, 1960, 84, 0, '#2a6f75', 6);
  box(-440, 1094, 1960, 24, 0, '#ffc94a', 5);
  box(-440, 1118, 1960, 300, 0, '#e3eff0', 6);

  // Hanging CARTS sign lowered clear below subtitles
  line([[410, -200], [410, 817]], 8, '#141216');
  line([[670, -200], [670, 817]], 8, '#141216');
  box(340, 815, 400, 118, 22, '#ffc94a', 8);
  word('CARTS →', 540, 875, 60, '#141216');

  // Background nested standard carts silhouette
  for (let i = 0; i < 4; i++) {
    const cx = 690 + i * 76;
    line([[cx, 1280], [cx + 90, 1272], [cx + 76, 1396], [cx + 12, 1396]], 8, 'rgba(35,60,70,0.35)');
    disc(cx + 22, 1410, 12, 'rgba(35,60,70,0.38)', 0);
  }
  // Small red basket stack stand left
  box(62, 1340, 120, 110, 8, '#c2c8cf', 6);
  for (let i = 0; i < 5; i++) box(54, 1298 - i * 18, 136, 20, 5, '#d7283a', 5);

  // Checkered mint-cream floor
  ctx.fillStyle = '#eff4f2'; ctx.fillRect(-440, 1416, 1960, 960);
  for (let row = 0; row < 5; row++) {
    const y0 = 1416 + row * 115, h = 115 + row * 18;
    for (let col = -4; col < 12; col++) {
      if ((row + col) % 2 === 0) {
        ctx.fillStyle = 'rgba(130,185,188,0.28)';
        ctx.fillRect(col * 170 - row * 28, y0, 170, h);
      }
    }
  }
  line([[-440, 1416], [1520, 1416]], 8, '#141216');
}

function drawDairyAisle(t) {
  fillSky([[0, '#224e6e'], [0.55, '#3b7aa1'], [1, '#6aa6c7']]);
  // Hanging DAIRY sign lowered clear below subtitles
  line([[340, -200], [340, 792]], 8, '#141216');
  line([[740, -200], [740, 792]], 8, '#141216');
  box(260, 790, 560, 116, 22, '#142a42', 8);
  word('DAIRY • MILK', 540, 848, 56, '#b8ebff');

  // Four refrigerated glass coolers packed with milk cartons
  for (let c = 0; c < 4; c++) {
    const cx = -30 + c * 285;
    box(cx, 925, 260, 535, 14, '#e6eef2', 8);
    box(cx + 18, 949, 224, 435, 8, '#cdebf7', 6);
    drawRadialGlow(cx + 130, 1150, 240, 'rgba(255,255,255,0.55)', 'rgba(160,230,255,0)');
    for (let row = 0; row < 3; row++) {
      const ry = 1090 + row * 134;
      line([[cx + 18, ry], [cx + 242, ry]], 9, '#93b2c2');
      for (let m = 0; m < 3; m++) {
        milkCarton(cx + 62 + m * 68, ry - 4, 0.86, (c + row + m) % 3 === 0 ? '#d7283a' : '#2a8fb0');
      }
    }
    // Glass sheen & door handle
    poly([[cx + 34, 965], [cx + 100, 965], [cx + 50, 1365], [cx + 20, 1365]], 'rgba(255,255,255,0.28)', 0);
    box(cx + 216, 1110, 16, 104, 6, '#6e7e8c', 4);
    box(cx + 16, 1400, 228, 42, 4, '#243c4f', 4);
  }

  // Pale icy-blue floor with cold glow reflection
  ctx.fillStyle = '#c8dde6'; ctx.fillRect(-440, 1456, 1960, 960);
  drawRadialGlow(540, 1540, 680, 'rgba(235,250,255,0.5)', 'rgba(200,235,250,0)');
  ctx.strokeStyle = 'rgba(40,85,115,0.18)'; ctx.lineWidth = 6;
  [1540, 1660, 1820, 2020].forEach(y => line([[-440, y], [1520, y]], 5, 'rgba(40,85,115,0.16)'));
  for (let i = -3; i < 10; i++) line([[i * 180, 1456], [i * 230 - 150, 2320]], 5, 'rgba(40,85,115,0.14)');
  line([[-440, 1456], [1520, 1456]], 8, '#141216');
}

function drawDecorAisle(t, sparkleU = 0) {
  fillSky([[0, '#6e402f'], [0.45, '#a86748'], [1, '#c9885d']]);
  // Wood slat accent wall
  for (let i = -8; i < 28; i++) {
    ctx.fillStyle = i % 2 ? 'rgba(65,28,16,0.2)' : 'rgba(255,215,170,0.06)';
    ctx.fillRect(i * 64, -400, 32, 1900);
  }
  // Diagonal warm sunbeam shafts
  W(() => {
    ctx.fillStyle = 'rgba(255,228,160,0.14)';
    poly([[80, -300], [320, -300], [820, 1750], [480, 1750]], 'rgba(255,228,160,0.11)', 0);
    poly([[640, -300], [820, -300], [1220, 1750], [920, 1750]], 'rgba(255,228,160,0.08)', 0);
  });

  // Fairy lights swag
  line([[-440, 740], [180, 810], [540, 760], [900, 810], [1520, 740]], 5, '#2b1d18');
  for (let i = 0; i < 14; i++) {
    const lx = -60 + i * 94, ly = 770 + Math.sin(i * 1.1) * 28;
    drawRadialGlow(lx, ly, 42 + sparkleU * 20, 'rgba(255,232,150,0.55)', 'rgba(255,200,90,0)');
    disc(lx, ly, 10, '#fff4be', 3.5);
  }

  // Pendant Edison lamps
  [210, 870].forEach(lx => drawLamp(lx, 560, t, '#4d3a2c'));

  // Hanging HOME DECOR wooden sign lowered clear below subtitles
  const sw = Math.sin(t * 2.5) * 0.015 + sparkleU * Math.sin(t * 20) * 0.03;
  at(540, 845, 1, () => {
    line([[-185, -480], [-185, -52]], 7, '#141216');
    line([[185, -480], [185, -52]], 7, '#141216');
    box(-250, -56, 500, 112, 20, '#f5ebd6', 8);
    box(-236, -42, 472, 84, 14, 'rgba(72,112,78,0.12)', 4);
    word('HOME DECOR', 0, 2, 54, '#2d4f38');
  }, sw);

  // Wooden display shelves packed with cozy items
  [990, 1185, 1365].forEach((sy, row) => {
    box(-200, sy, 1500, 28, 6, '#5c3622', 6);
    for (let k = 0; k < 6; k++) {
      const ix = 70 + k * 195 + (row % 2) * 40;
      if ((k + row) % 3 === 0) {
        oval(ix, sy - 44, 34, 44, '#e6d8be', 5);
        box(ix - 16, sy - 92, 32, 24, 6, '#d9bfa0', 5);
      } else if ((k + row) % 3 === 1) {
        box(ix - 42, sy - 58, 84, 58, 10, '#c89b6a', 5);
        line([[ix - 42, sy - 30], [ix + 42, sy - 30]], 4, '#8f673e');
      } else {
        vanillaCandle(ix, sy - 2, 0.56, false, t, k);
      }
    }
  });

  // Warm floorboards
  ctx.fillStyle = '#8b5c3d'; ctx.fillRect(-440, 1468, 1960, 960);
  ctx.strokeStyle = 'rgba(25,12,6,0.22)'; ctx.lineWidth = 6;
  [1540, 1650, 1790, 1980].forEach(y => line([[-440, y], [1520, y]], 5, 'rgba(25,12,6,0.22)'));
  line([[-440, 1468], [1520, 1468]], 8, '#141216');
}

function drawBokehWall(t, dim = 0) {
  fillSky(dim > 0.3 ? [[0, '#30232a'], [0.55, '#47302d'], [1, '#2d1d1c']] : [[0, '#e3be8d'], [0.5, '#f2d9b3'], [1, '#c99c6b']]);
  for (let i = 0; i < 16; i++) {
    const bx = posMod(i * 173 + Math.sin(t * 0.4 + i) * 28, 1400) - 160;
    const by = 420 + (i * 139) % 1280;
    const br = 48 + (i % 4) * 32;
    drawRadialGlow(bx, by, br, dim > 0.3 ? 'rgba(255,195,120,0.16)' : 'rgba(255,248,220,0.48)', 'rgba(255,230,170,0)');
  }
}

// SCENE 1: Store Exterior Hook (0.00 -> 2.25 s)
function s01(t) {
  const entryU = easeOut3(rango(t, 0, 0.44));
  const doorU = smooth(rango(t, 0.55, 1.05));
  const z = t < 0.44
    ? lerp(1.44, 1.04, entryU)
    : lerp(1.04, 1.15, smooth(rango(t, 0.44, 2.25)));
  const sh = shakeAt(t, 0.44, 0.36, 14);
  const sh2 = shakeAt(t, B.milk1, 0.24, 8);
  const shake = { x: sh.x + sh2.x, y: sh.y + sh2.y };
  const proud = t > B.just1;
  const glintU = pop(t, B.milk1, 0.28);

  W(() => {
    applyCam(ctx, z, 540, 1285, shake);
    drawStoreFront(t, doorU);
    if (t < 0.52) drawStreaks(t, 0.85 * (1 - entryU), 1);

    const himX = lerp(-240, 335, entryU);
    const herX = lerp(1320, 745, entryU);
    const hBob = t > 0.44 ? hop(t, 7.5, 12) : 0;

    drawByDepth([
      [1710, () => who(himX, 1710 - (proud ? hBob * 0.4 : 0), 1.38, {
        ...HIM,
        expr: 'happy',
        lookX: 1,
        moving: entryU < 0.99,
        walkPhase: t * 22,
        bodyLean: entryU < 0.99 ? 0.16 : 0,
        backArm: armTo('back', proud ? 116 : 92, proud ? -182 : -110, 32),
        holdBack: () => stickyNote(proud ? 1.05 + 0.15 * Math.max(0, Math.sin(rango(t, B.milk1, B.milk1 + 0.35) * Math.PI)) : 0.92, 0),
        frontArm: armTo('front', -92, proud ? -42 : -18)
      })],
      [1711, () => who(herX, 1710 - (t > B.gf ? hop(t, 8.5, 20, 0.8) : 0), 1.38, {
        ...HER,
        facing: -1,
        expr: 'happy',
        lookX: 1,
        moving: entryU < 0.99,
        walkPhase: t * 22,
        bodyLean: entryU < 0.99 ? 0.16 : 0,
        backArm: armTo('back', 100, t > B.gf ? -170 : -80, 30),
        frontArm: armTo('front', -92, t > B.gf ? -156 : -28, -28)
      })]
    ]);

    drawDust(335, 1712, rango(t, 0.38, 1.05), 0.95, '220,218,210');
    drawDust(745, 1712, rango(t, 0.38, 1.05), 0.95, '220,218,210');

    if (t > B.gf && !proud) hearts(t, 540, 1140, 4, 0.82);
    if (glintU > 0.01) {
      at(496, 1162, glintU * 1.1, () => {
        for (let i = 0; i < 8; i++) {
          const ang = i * Math.PI / 4;
          line([[Math.cos(ang) * 44, Math.sin(ang) * 44], [Math.cos(ang) * 74, Math.sin(ang) * 74]], 8, '#ffc94a');
        }
      }, t * 1.8);
    }

    // Foreground parking lot bollard silhouettes
    [-40, 1120].forEach(bx => {
      box(bx - 34, 1860, 68, 480, 26, '#1f232c', 0);
    });
  });
}

// SCENE 2: Giant Cart in Lobby (2.25 -> 3.50 s)
function s02(t) {
  const pushU = easeOut3(rango(t, 2.25, B.cart));
  const stop = t >= B.cart;
  const dx = lerp(460, 0, pushU);
  const sh = shakeAt(t, B.cart, 0.36, 15);
  const cartX = 815 + dx;
  const herX = 455 + dx;

  W(() => {
    cam(t, 2.25, 3.50, 1.0, 1.04, 1270, sh, lerp(500, 540, pushU));
    drawLobby(t);
    if (!stop) drawStreaks(t, 0.55 * (1 - pushU), -1);

    drawByDepth([
      [1710, () => who(herX, 1710, 1.12, {
        ...HER,
        facing: 1,
        expr: 'happy',
        lookX: 1,
        moving: !stop,
        walkPhase: t * 20,
        bodyLean: stop ? -0.05 : 0.14,
        backArm: reachTo(herX, 1710, 1.12, 1, 'back', cartX - 245 * 0.90, 1400, -16),
        frontArm: reachTo(herX, 1710, 1.12, 1, 'front', cartX - 230 * 0.90, 1408, -12)
      })],
      [1715, () => shoppingCart(cartX, 1715, 0.90, {
        facing: 1,
        spin: -t * 14 * (1 - pushU),
        squash: stop ? Math.sin(rango(t, B.cart, B.cart + 0.24) * Math.PI) * 0.7 : 0
      })],
      [1720, () => who(170, 1720 - (stop ? hop(t, 22, 14) * (1 - rango(t, B.cart, B.cart + 0.28)) : 0), 1.08, {
        ...HIM,
        facing: 1,
        expr: stop ? 'shock' : 'happy',
        lookX: 1,
        sweat: stop ? 1 : 0,
        walkPhase: t,
        bodyLean: stop ? -0.06 : 0,
        backArm: armTo('back', 120, stop ? -170 : -112, 26),
        holdBack: () => stickyNote(0.86, 0),
        frontArm: armTo('front', -68, -28, 22),
        holdFront: () => handBasket(0.82)
      })]
    ]);

    if (stop) {
      drawDust(690, 1716, rango(t, B.cart, B.cart + 0.45), 0.75, '210,220,225');
      drawDust(955, 1716, rango(t, B.cart, B.cart + 0.45), 0.75, '210,220,225');
      // Comic impact lines off cart front rim
      const lu = 1 - rango(t, B.cart, B.cart + 0.35);
      if (lu > 0.02) {
        [[1025, 1210, 40, -25], [1038, 1275, 48, 0], [1025, 1340, 40, 25]].forEach(([x, y, vx, vy]) => {
          line([[x, y], [x + vx * lu, y + vy * lu]], 8, '#ffc94a');
        });
      }
    }
  });
}

// SCENE 3: Blink and Vanish in Dairy Aisle (3.50 -> 5.56 s)
function s03(t) {
  const blinked = t >= B.blink + 0.14;
  const shutU = t < B.blink ? 0 : t < B.blink + 0.11 ? smooth(rango(t, B.blink, B.blink + 0.11)) : t < B.blink + 0.22 ? 1 : Math.max(0, 1 - smooth(rango(t, B.blink + 0.22, B.blink + 0.35)));
  const sh = shakeAt(t, B.vanish, 0.36, 12);

  W(() => {
    cam(t, 3.50, 5.56, 1.02, 1.10, 1265, sh);
    drawDairyAisle(t);

    if (blinked) {
      // Curved tire skid marks disappearing right
      ctx.strokeStyle = 'rgba(25,28,36,0.68)'; ctx.lineWidth = 14; ctx.lineCap = 'round';
      [1688, 1726].forEach(sy => {
        ctx.beginPath(); ctx.moveTo(740, sy); ctx.quadraticCurveTo(960, sy - 10, 1280, sy - 58); ctx.stroke();
      });
    }

    drawByDepth([
      blinked ? null : [1710, () => who(755, 1710, 1.24, {
        ...HER,
        facing: 1,
        expr: 'happy',
        lookX: 1,
        backArm: reachTo(755, 1710, 1.24, 1, 'back', 895, 1410, -14),
        frontArm: armTo('front', -74, -40)
      })],
      blinked ? null : [1715, () => shoppingCart(1120, 1715, 0.88, { facing: 1 })],
      [1715, () => who(300, 1715 - (t > B.vanish ? hop(t, 20, 10) * (1 - rango(t, B.vanish, B.vanish + 0.28)) : 0), 1.24, {
        ...HIM,
        facing: 1,
        expr: blinked ? 'shock' : 'happy',
        lookX: 1,
        blink: shutU > 0.25 ? 1 : 0,
        sweat: t > B.vanish ? 1 : 0,
        walkPhase: t,
        bodyLean: t > B.vanish ? -0.07 : 0,
        backArm: armTo('back', blinked ? 102 : 126, blinked ? -120 : -180, 26),
        frontArm: armTo('front', -92, blinked ? -48 : -118, 28),
        holdFront: () => stickyNote(0.88, 0)
      })]
    ]);

    if (blinked) {
      const du = rango(t, B.blink + 0.16, B.vanish + 0.85);
      drawDust(815, 1520, du, 1.25, '235,244,248');
      drawDust(980, 1600, rango(t, B.blink + 0.20, B.vanish + 0.6), 0.9, '230,242,248');
      // Fluttering lone tiny receipt scrap
      const fu = posMod(t - (B.blink + 0.15), 2.5);
      at(780 + Math.sin(t * 5) * 42, 1340 + fu * 220, 0.85, () => {
        box(-14, -22, 28, 44, 3, '#fff9ee', 3.5);
        line([[-8, -10], [8, -10]], 3, '#8a8275');
        line([[-8, 2], [6, 2]], 3, '#8a8275');
      }, Math.sin(t * 4) * 0.55);
      // Shock lines around HIM head
      if (t > B.vanish) {
        const su = 1 - rango(t, B.vanish, B.vanish + 0.45);
        if (su > 0.02) [[-140, -100], [-160, -20], [140, -100]].forEach(([ox, oy]) => {
          line([[300 + ox * 0.9, 1278 + oy * 0.9], [300 + ox * (1.1 + 0.2 * su), 1278 + oy * (1.1 + 0.2 * su)]], 9, '#ffc94a');
        });
      }
    }

    // Foreground left dark cooler corner edge
    box(-440, 420, 430, 1960, 0, '#142636', 0);
    line([[-10, 420], [-10, 2380]], 10, '#141216');

    // Full-screen comic blink eyelids
    if (shutU > 0.01) {
      const h = 1140 * shutU;
      ctx.fillStyle = '#0f0d14';
      ctx.beginPath();
      ctx.moveTo(-460, -420); ctx.lineTo(1540, -420);
      ctx.lineTo(1540, -420 + h);
      ctx.quadraticCurveTo(540, -420 + h + 150 * Math.sin(shutU * Math.PI), -460, -420 + h);
      ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-460, 2360); ctx.lineTo(1540, 2360);
      ctx.lineTo(1540, 2360 - h);
      ctx.quadraticCurveTo(540, 2360 - h - 150 * Math.sin(shutU * Math.PI), -460, 2360 - h);
      ctx.closePath(); ctx.fill();
    }
  });
}

// SCENE 4: Text Message on Coral Sunburst (5.56 -> 8.05 s)
function s04(t) {
  const slideU = easeOut3(rango(t, 5.56, 5.92));
  const buzz1 = t > B.texts && t < B.texts + 0.42;
  const buzz2 = t > B.done && t < B.done + 0.32;
  const rot = (buzz1 || buzz2) ? Math.sin(t * 62) * 0.042 : Math.sin(t * 2.4) * 0.018;
  const sh1 = shakeAt(t, B.texts, 0.34, 12);
  const sh2 = shakeAt(t, B.done, 0.28, 10);
  const sh = { x: sh1.x + sh2.x, y: sh1.y + sh2.y };

  W(() => {
    cam(t, 5.56, 8.05, 1.0, 1.06, 1180, sh);
    drawBurst(t, '#dc784c', '#ec9568', 540, 1180);

    // Subtle floating mini-clock icons around background
    [[110, 820], [970, 960], [120, 1520], [960, 1580]].forEach(([cx, cy], i) => {
      at(cx, cy + Math.sin(t * 2.2 + i) * 20, 0.85, () => {
        disc(0, 0, 52, 'rgba(255,244,218,0.28)', 5);
        line([[0, 0], [0, -28]], 6, 'rgba(255,244,218,0.6)');
        line([[0, 0], [22, 8]], 6, 'rgba(255,244,218,0.6)');
      }, i * 0.3);
    });

    if (buzz1 || buzz2) {
      [-1, 1].forEach(d => [0, 1].forEach(k => {
        const a = posMod(t * 6 + k * 0.5, 1);
        ctx.strokeStyle = `rgba(255,250,225,${0.9 * (1 - a)})`; ctx.lineWidth = 10; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(540 + d * 240, 1040, 48 + a * 55, d > 0 ? -0.9 : Math.PI + 0.1, d > 0 ? -0.1 : Math.PI + 0.9);
        ctx.stroke();
      }));
    }

    phone(540, 1335 + 660 * (1 - slideU), 1.08, rot, () => {
      chatTop('Her ♥');
      word('6:00 PM', 194, 178, 28, '#8a8078');
      let y = 204;
      y += chatMsg(y, ['milk is aisle 2'], true) + 12;
      y += chatMsg(y, ['hello??'], true) + 12;
      y += chatMsg(y, ["i'm by the cheese"], true) + 16;
      if (t >= B.texts - 0.1 && t < B.almost) {
        box(22, y + 4, 130, 68, 30, '#ffffff', 5);
        [0, 1, 2].forEach(i => disc(56 + i * 31, y + 38 - Math.max(0, Math.sin(t * 10 - i)) * 9, 8.5, '#7f7870', 0));
      } else if (t >= B.almost) {
        y += chatMsg(y, ['almost done!!'], false, pop(t, B.almost, 0.24)) + 14;
        if (t >= B.done + 0.04) {
          chatMsg(y, ["don't be mad :)"], false, pop(t, B.done + 0.04, 0.22));
        }
      }
      box(126, 798, 136, 12, 6, 'rgba(20,18,22,0.28)', 0);
    });
  });

  // Time badge jumping 6:00 PM -> 6:20 PM
  const isLate = t >= B.later;
  const bu = pop(t, isLate ? B.later : B.twenty, 0.28);
  if (bu > 0.01) {
    drawBadgeBox(540, 540, [
      { text: isLate ? '6:20 PM' : '6:00 PM', font: "800 66px 'Figtree', sans-serif", size: 66, color: isLate ? '#ffc94a' : '#ffffff' }
    ], { bg: '#1e2736', stroke: isLate ? '#ffc94a' : '#ffffff', lineWidth: 7, scale: bu, shadow: true });
  }
}

// SCENE 5: Home Decor Reveal (8.05 -> 9.65 s)
function s05(t) {
  const spU = rango(t, B.decor, B.decor + 0.65);
  const sh = shakeAt(t, B.decor, 0.26, 9);
  const px = lerp(465, 560, smooth(rango(t, 8.05, 9.65)));

  W(() => {
    cam(t, 8.05, 9.65, 1.07, 1.02, 1265, sh, px);
    drawDecorAisle(t, spU > 0 && spU < 1 ? 1 - spU : 0);

    drawByDepth([
      [1688, () => shoppingCart(565, 1688, 0.68, { facing: 1 })],
      [1695, () => who(815, 1695, 1.22, {
        ...HER,
        facing: -1,
        expr: 'happy',
        blink: Math.sin(t * 4) > 0.65 ? 1 : 0,
        lookX: 1,
        lookY: -1,
        bodyLean: 0.04,
        backArm: armTo('back', 58, -56, -24),
        frontArm: armTo('front', -46, -54, 24)
      })],
      [1700, () => who(225, 1700, 1.22, {
        ...HIM,
        facing: 1,
        expr: 'grumpy',
        lookX: 1,
        backArm: armTo('back', 112, -135, 22),
        holdBack: () => stickyNote(0.86, 0.6),
        frontArm: reachTo(225, 1700, 1.22, 1, 'front', 86, 1465, -24)
      })]
    ]);

    // Foreground left dark wooden aisle endcap framing HIM cleanly
    box(-380, 440, 462, 1940, 12, '#3a2216', 8);
    box(-380, 440, 434, 1940, 0, '#2a1810', 0);

    // Floating warm golden motes & decor sparkle pop
    for (let i = 0; i < 14; i++) {
      const mx = posMod(i * 119 + t * 24, 1180) - 50;
      const my = 720 + posMod(i * 167 - t * 18, 920);
      disc(mx, my, 4 + (i % 3) * 2.5, 'rgba(255,235,165,0.65)', 0);
    }
    if (spU > 0.01 && spU < 0.99) {
      [[700, 1080], [920, 1110], [820, 990]].forEach(([sx, sy], i) => {
        at(sx, sy, Math.sin(spU * Math.PI) * (0.9 + i * 0.15), () => {
          poly([[0, -34], [9, -9], [34, 0], [9, 9], [0, 34], [-9, 9], [-34, 0], [-9, -9]], '#fff4b8', 3.5);
        }, t * 2 + i);
      });
    }
  });
}

// SCENE 6: Seven Vanilla Candles + Giant Plant Slam (9.65 -> 12.38 s)
function s06(t) {
  const isPlant = t >= B.one;
  if (!isPlant) {
    const dropTimes = [9.69, 9.86, 10.03, 10.20, 10.37, 10.54, 10.71];
    const slots = [
      [405, 1495], [495, 1495], [585, 1495], [675, 1495],
      [495, 1378], [585, 1378],
      [540, 1261]
    ];
    let count = 0;
    let lastPop = { x: 0, y: 0 };
    dropTimes.forEach((dt, i) => {
      if (t >= dt) count = i + 1;
      const sh = shakeAt(t, dt + 0.13, 0.14, i === 6 ? 11 : 5);
      lastPop.x += sh.x; lastPop.y += sh.y;
    });

    W(() => {
      cam(t, 9.65, B.one, 1.0, 1.06, 1260, lastPop);
      drawBokehWall(t, 0);

      // HER and HIM peeking behind cart rim
      drawByDepth([
        [1660, () => who(200, 1660, 1.04, {
          ...HER,
          facing: 1,
          expr: 'happy',
          lookX: 1,
          backArm: armTo('back', 126, count >= 7 ? -206 : -140, 26),
          frontArm: armTo('front', -76, -34)
        })],
        [1660, () => who(885, 1660, 1.04, {
          ...HIM,
          facing: -1,
          expr: count >= 5 ? 'shock' : 'grumpy',
          lookX: 1,
          sweat: count >= 5 ? 1 : 0,
          walkPhase: t,
          backArm: armTo('back', 100, -108, 22),
          frontArm: armTo('front', -80, -34)
        })]
      ]);

      // Close-up cart rim backing behind candles
      box(-40, 1485, 1160, 880, 12, 'rgba(205,220,235,0.22)', 0);
      line([[-40, 1485], [1120, 1485]], 18, '#141216');
      line([[-40, 1485], [1120, 1485]], 9, '#d8e0e6');

      // 7 dropping vanilla candles
      dropTimes.forEach((dt, i) => {
        if (t < dt) return;
        const [tx, ty] = slots[i];
        const fallU = easeOut3(rango(t, dt, dt + 0.14));
        const squash = t > dt + 0.14 ? Math.sin(rango(t, dt + 0.14, dt + 0.28) * Math.PI) * 0.16 : 0;
        const py = lerp(ty - 280, ty, fallU);
        W(() => {
          ctx.translate(tx, py);
          ctx.scale(1 + squash, 1 - squash);
          vanillaCandle(0, 0, 0.90, false, t, i);
        });
      });

      // Front wire mesh grid below rim (so labels sit completely clear above!)
      ctx.strokeStyle = 'rgba(20,18,22,0.42)'; ctx.lineWidth = 7;
      for (let y = 1565; y < 2200; y += 90) line([[-40, y], [1120, y]], 7, 'rgba(20,18,22,0.38)');
      for (let x = 20; x < 1120; x += 98) line([[x, 1495], [x, 2240]], 7, 'rgba(20,18,22,0.38)');

      // Crown sparkle burst on 7th candle
      if (t >= 10.84) {
        const gu = pop(t, 10.84, 0.24);
        at(540, 1140, gu, () => {
          for (let i = 0; i < 8; i++) {
            const ang = i * Math.PI / 4;
            line([[Math.cos(ang) * 44, Math.sin(ang) * 44], [Math.cos(ang) * 80, Math.sin(ang) * 80]], 9, '#ffc94a');
          }
        }, t * 1.4);
      }
    });

    if (count > 0) {
      drawBadgeBox(540, 540, [
        { text: `${count} / 7`, font: "800 76px 'Figtree', sans-serif", size: 76, color: count >= 7 ? '#ff8f6a' : '#ffc94a' }
      ], { bg: '#201918', stroke: count >= 7 ? '#ff8f6a' : '#ffc94a', lineWidth: 8, shadow: true, minW: 280 });
    }
    return;
  }

  // Sub-shot 6B: Giant Plant Slam (11.08 -> 12.38 s)
  const hit = t >= B.plant;
  const fallU = clamp((t - (B.one + 0.16)) / (B.plant - (B.one + 0.16)), 0, 1);
  const plantY = hit ? 1496 : lerp(-340, 1496, fallU * fallU);
  const cartSq = hit ? Math.sin(rango(t, B.plant, B.plant + 0.34) * Math.PI) * 0.85 : 0;
  const sh = shakeAt(t, B.plant, 0.46, 22);
  const zoomOut = lerp(1.16, 0.98, easeOut3(rango(t, B.one, B.one + 0.24)));
  const recoil = hit ? 30 * easeOut3(rango(t, B.plant, B.plant + 0.18)) : 0;
  const potLocalY = (plantY - 1710) / 0.86;
  const leafWorldX = 540 + 76 * 0.86 * (1 + cartSq * 0.08);
  const leafWorldY = 1710 + (potLocalY - 218.8) * 0.86 * (1 - cartSq * 0.14);

  W(() => {
    applyCam(ctx, zoomOut, 540, 1270, sh);
    drawBokehWall(t, 0);

    // Shadow anticipation under incoming plant
    if (!hit) {
      oval(585, 1695, lerp(40, 220, fallU), 20, `rgba(20,16,12,${0.35 * fallU})`, 0);
    }

    drawByDepth([
      [1706, () => who(175, 1706 - (hit ? hop(t, 12, 18) : 0), 1.06, {
        ...HER,
        facing: 1,
        expr: 'happy',
        lookX: 1,
        backArm: armTo('back', 110, hit ? -210 : -150, 26),
        frontArm: armTo('front', -94, hit ? -206 : -140, -24)
      })],
      [1706, () => who(905 + recoil, 1706 - (hit ? hop(t, 20, 16) * (1 - rango(t, B.plant, B.plant + 0.32)) : 0), 1.06, {
        ...HIM,
        facing: -1,
        expr: 'shock',
        lookX: 1,
        sweat: 1,
        walkPhase: t,
        bodyLean: hit ? -0.10 : 0,
        backArm: armTo('back', 110, hit ? -204 : -130, 22),
        frontArm: armTo('front', -100, hit ? -194 : -122, -22)
      })],
      [1710, () => shoppingCart(540, 1710, 0.86, {
        facing: 1,
        squash: cartSq,
        inside: () => {
          const bounceY = hit ? Math.sin(rango(t, B.plant, B.plant + 0.32) * Math.PI) * -32 : 0;
          [[38, -238], [94, -238], [150, -238]].forEach((p, idx) => vanillaCandle(p[0] - 180, p[1] + bounceY, 0.56, false, t, idx));
          [[66, -310], [122, -310]].forEach((p, idx) => vanillaCandle(p[0] - 180, p[1] + bounceY * 1.3, 0.56, false, t, idx + 3));
          vanillaCandle(-86, -382 + bounceY * 1.6, 0.56, false, t, 6);
          vanillaCandle(-166, -310 + bounceY * 1.2, 0.56, false, t, 5);
          monsteraPot(76, potLocalY, 0.96 / 0.86);
        }
      })]
    ]);

    // Giant monstera leaves fanning cleanly above top rail
    const leafSway = hit ? Math.sin((t - B.plant) * 20) * 0.14 * (1 - rango(t, B.plant, 12.38)) : -0.12 * fallU;
    monsteraLeaves(leafWorldX, leafWorldY, 0.96, t, leafSway);

    // Heavy dust & comic shockwave lines on plant slam (clear above leaves and faces)
    if (hit) {
      drawDust(440, 1714, rango(t, B.plant, B.plant + 0.58), 1.1, '225,210,185');
      drawDust(690, 1714, rango(t, B.plant, B.plant + 0.58), 1.1, '225,210,185');
      const su = 1 - rango(t, B.plant, B.plant + 0.36);
      if (su > 0.02) {
        [[-160, -230], [160, -230], [-70, -295], [70, -295]].forEach(([ox, oy]) => {
          line([[605 + ox * 1.05, 1180 + oy * 0.95], [605 + ox * (1.3 + 0.25 * (1 - su)), 1180 + oy * (1.18 + 0.22 * (1 - su))]], 12, '#ffc94a');
        });
      }
    }
  });
}

const SCENES = [
  { start: 0, end: 2.57, fade: 0, fn: s01 },
  { start: 2.25, end: 3.82, fade: 0.08, fn: s02 },
  { start: 3.50, end: 5.88, fade: 0.08, fn: s03 },
  { start: 5.56, end: 8.37, fade: 0.08, fn: s04 },
  { start: 8.05, end: 9.97, fade: 0.08, fn: s05 },
  { start: 9.65, end: 12.38, fade: 0.08, fn: s06 },
];

const FLASHES = [
  [0.44, 0.22, 0.18],
  [B.cart, 0.22, 0.22],
  [B.blink + 0.14, 0.16, 0.16],
  [B.plant, 0.28, 0.28],
];

// ===== PART 2 =====
function creditCard(s = 1) {
  at(0, -30 * s, s, () => {
    box(-46, -30, 92, 60, 8, '#2b6fa8', 5.5);
    box(-34, -10, 20, 16, 4, '#ffc94a', 3);
    line([[-44, -20], [44, -20]], 5, 'rgba(255,255,255,0.4)');
    line([[-34, 16], [10, 16]], 4.5, 'rgba(255,255,255,0.75)');
    line([[18, 16], [34, 16]], 4.5, 'rgba(255,255,255,0.75)');
  }, -0.18);
}

function barcodeScanner(s = 1) {
  at(0, 0, s, () => {
    box(-10, -14, 24, 52, 6, '#2a2d36', 5);
    poly([[-14, -10], [44, -22], [54, -4], [-10, 8]], '#3f4552', 5.5);
    box(44, -23, 14, 22, 4, '#d7283a', 4);
  }, -0.15);
}

function sparkStar(x, y, s, col = '#fff6be', rot = 0) {
  at(x, y, s, () => {
    poly([[0, -36], [10, -10], [36, 0], [10, 10], [0, 36], [-10, 10], [-36, 0], [-10, -10]], col, 4);
  }, rot);
}

function drawMatchStick(dx, dy, lit, t) {
  const len = Math.hypot(dx, dy) || 1;
  const ang = Math.atan2(dy, dx);
  ctx.save();
  ctx.rotate(ang);
  box(-10, -5, len + 10, 10, 5, '#c48f5a', 4);
  disc(len, 0, 8.5, '#b82a2e', 3.5);
  if (lit) {
    drawRadialGlow(len, 0, 92, 'rgba(255,212,115,0.68)', 'rgba(255,150,40,0)');
    ctx.save();
    ctx.translate(len, 0);
    ctx.rotate(-ang);
    const sw = Math.sin(t * 22) * 4;
    ctx.fillStyle = '#ff982b';
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.quadraticCurveTo(-15, -14, sw, -38);
    ctx.quadraticCurveTo(15, -14, 0, 4);
    ctx.fill(); ink(3.5); ctx.stroke();
    ctx.fillStyle = '#fff5a6';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-7, -10, sw * 0.5, -24);
    ctx.quadraticCurveTo(7, -10, 0, 0);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawFrogShrineMug(x, y, s, side, tag, t) {
  at(x, y, s, () => {
    ctx.save();
    if (side < 0) ctx.scale(-1, 1);
    frogMug(0, 0, 1, null, t, false);
    ctx.restore();
    const ang = Math.sin(t * 3.5 + (side < 0 ? 0 : 2)) * 0.14;
    at(side * 104, 28, 1, () => {
      line([[0, -18], [side * 8, 22]], 3.5, '#141216');
      poly([[-26, 22], [38, 22], [44, 64], [-32, 64]], '#fff4de', 4.5);
      disc(side * 8, 30, 4, '#141216', 0);
      word(tag, 6, 49, 17, side < 0 ? '#2a6f94' : '#c94c6a');
    }, ang);
  });
}

function drawCheckoutLane(t) {
  fillSky([[0, '#2a4149'], [0.55, '#3b5760'], [1, '#24353d']]);
  drawRadialGlow(540, 760, 760, 'rgba(220,242,248,0.18)', 'rgba(180,220,235,0)');

  // Distant checkout lane arches & silhouettes
  [120, 420, 940].forEach((lx, i) => {
    box(lx - 80, 1140, 160, 460, 8, 'rgba(18,28,36,0.28)', 0);
    box(lx - 30, 1020 + i * 18, 60, 42, 8, 'rgba(255,212,130,0.28)', 0);
    line([[lx, 600], [lx, 1020 + i * 18]], 5, 'rgba(18,28,36,0.35)');
  });

  // Back ceiling lighting bars
  [210, 540, 870].forEach(lx => {
    box(lx - 90, 620, 180, 22, 8, 'rgba(240,250,255,0.24)', 0);
  });

  // Hanging amber LANE 4 lightbox lowered clear below subtitles
  line([[750, -200], [750, 760]], 8, '#141216');
  line([[920, -200], [920, 760]], 8, '#141216');
  drawRadialGlow(835, 818, 220, 'rgba(255,204,96,0.34)', 'rgba(255,190,60,0)');
  box(705, 760, 260, 112, 18, '#232830', 8);
  box(719, 774, 232, 84, 12, '#ffc94a', 5);
  word('LANE 4', 835, 818, 48, '#141216');

  // Tile floor
  ctx.fillStyle = '#53626a'; ctx.fillRect(-440, 1595, 1960, 840);
  for (let r = 0; r < 5; r++) {
    const y0 = 1595 + r * 112;
    line([[-440, y0], [1520, y0]], 5, 'rgba(20,28,34,0.22)');
  }
  for (let i = -3; i < 11; i++) {
    line([[i * 180, 1595], [i * 235 - 170, 2340]], 5, 'rgba(20,28,34,0.2)');
  }
  line([[-440, 1595], [1520, 1595]], 8, '#141216');
}

function drawKitchen(t, coldAmt = 0) {
  // Olive-cream subway tile wall
  fillSky([[0, '#6a806c'], [0.6, '#89a08a'], [1, '#b8c4b0']]);
  ctx.strokeStyle = 'rgba(255,255,242,0.18)'; ctx.lineWidth = 4;
  for (let row = 0; row < 16; row++) {
    const y = 520 + row * 68;
    line([[-440, y], [1520, y]], 3.5, 'rgba(255,255,242,0.18)');
    const off = (row % 2) * 62;
    for (let col = -4; col < 14; col++) {
      line([[col * 124 + off, y], [col * 124 + off, y + 68]], 3.5, 'rgba(255,255,242,0.16)');
    }
  }

  // Subtle upper walnut cabinets on left & right edges (clear of center subtitles)
  box(-280, 560, 310, 260, 8, '#5c3c29', 7);
  box(-40, 620, 48, 12, 5, '#c9a86a', 3);
  box(940, 560, 340, 260, 8, '#5c3c29', 7);
  box(970, 620, 48, 12, 5, '#c9a86a', 3);

  // Dusk twilight window left
  drawWindow(135, 865, 220, 290, '#2a3560', '#c88068');
  disc(185, 940, 28, '#f4eed4', 0);
  [[95, 930], [205, 1020], [115, 1060]].forEach(([sx, sy]) => disc(sx, sy, 3.5, '#fff', 0));

  // Small countertop ledge behind left corner
  box(-380, 1495, 720, 128, 6, '#5c3c29', 7);
  box(-380, 1475, 735, 28, 6, '#dfd4be', 6);
  // Hanging utensil strip under right shelf
  line([[920, 940], [1140, 940]], 7, '#141216');
  [960, 1025, 1090].forEach((ux, i) => {
    line([[ux, 940], [ux, 1015]], 7, '#5c3c29');
    if (i === 0) oval(ux, 1030, 16, 26, '#c49664', 4);
    else if (i === 1) box(ux - 14, 1010, 28, 42, 4, '#9ea8b2', 4);
    else disc(ux, 1028, 18, '#c49664', 4);
  });

  // Warm dusk pendant glow + checkered floor
  drawRadialGlow(540, 790, 700, `rgba(255,212,135,${0.32 * (1 - coldAmt * 0.45)})`, 'rgba(255,190,100,0)');
  ctx.fillStyle = '#ddd2be'; ctx.fillRect(-440, 1615, 1960, 820);
  for (let r = 0; r < 5; r++) {
    const y0 = 1615 + r * 114, h = 114 + r * 18;
    for (let c = -4; c < 12; c++) {
      if ((r + c) % 2 === 0) {
        ctx.fillStyle = 'rgba(130,112,92,0.34)';
        ctx.fillRect(c * 176 - r * 30, y0, 176, h);
      }
    }
  }
  line([[-440, 1615], [1520, 1615]], 8, '#141216');
}

function drawLivingRoom(t, warmth) {
  fillSky([
    [0, '#181b38'],
    [0.5, '#252142'],
    [1, '#31233e']
  ]);
  // Subtle striped wallpaper
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  for (let i = -4; i < 16; i++) ctx.fillRect(i * 116, -400, 58, 2200);

  // Warm candlelight wall wash rising cleanly with warmth
  if (warmth > 0.01) {
    drawRadialGlow(540, 1480, 1180, `rgba(255,172,72,${0.48 * warmth})`, 'rgba(255,130,40,0)');
    drawRadialGlow(540, 1280, 740, `rgba(255,212,126,${0.28 * warmth})`, 'rgba(255,180,80,0)');
  }

  // Moonlit curtained window dead center
  drawWindow(540, 690, 320, 340, '#131936', warmth > 0.3 ? '#8e4d50' : '#4a436e');
  disc(605, 775, 34, '#f5efd4', 0);
  [[455, 755], [475, 855], [625, 895], [515, 920]].forEach(([sx, sy], i) => {
    disc(sx, sy, 3.2 + Math.sin(t * 2.4 + i) * 1.1, '#fff', 0);
  });

  // Framed wall prints left & right (well clear of heads & subtitles)
  at(210, 860, 0.9, () => {
    box(-78, -96, 156, 192, 10, '#f0e6d2', 7);
    box(-62, -80, 124, 160, 4, '#d8e0cf', 0);
    monsteraLeaf(0, 42, 0, 0.38, '#4e8452');
  });
  at(870, 860, 0.9, () => {
    box(-78, -96, 156, 192, 10, '#f0e6d2', 7);
    box(-62, -80, 124, 160, 4, '#f2dfe3', 0);
    heart(0, 4, 0.68, LOVE, 0, 4);
  });

  // Cozy baseboards & warm herringbone floor
  box(-440, 1525, 1960, 42, 0, '#46322d', 6);
  ctx.fillStyle = warmth > 0.2 ? '#593b2e' : '#3a2d36';
  ctx.fillRect(-440, 1565, 1960, 860);
  for (let r = 0; r < 6; r++) {
    line([[-440, 1565 + r * 110], [1520, 1565 + r * 110]], 5, 'rgba(0,0,0,0.18)');
  }
  line([[-440, 1565], [1520, 1565]], 8, '#141216');

  // Woven rug under coffee table
  oval(540, 1815, 510, 125, warmth > 0.3 ? '#8c5347' : '#534357', 7);
  oval(540, 1815, 420, 95, warmth > 0.3 ? '#a66956' : '#655469', 4);
}

// SCENE 7: Two Matching Frog Mugs Shrine (12.08 -> 14.42 s)
function s07(t) {
  const riseU = easeOut3(rango(t, 12.08, 12.60));
  const clinkU = smooth(rango(t, B.mugs - 0.12, B.mugs + 0.06)) * (1 - smooth(rango(t, B.mugs + 0.14, B.mugs + 0.44)));
  const bounce = t > B.frog1 ? Math.sin(rango(t, B.frog1, B.frog1 + 0.30) * Math.PI) * 28 : 0;
  const sh1 = shakeAt(t, B.frog1, 0.30, 10);
  const sh2 = shakeAt(t, B.mugs, 0.26, 9);
  const sh = { x: sh1.x + sh2.x, y: sh1.y + sh2.y };

  const mugY = 1285 + 620 * (1 - riseU) - bounce;
  const leftX = 385 + clinkU * 48;
  const rightX = 695 - clinkU * 48;
  const tilt = clinkU * 0.16;

  W(() => {
    cam(t, 12.08, 14.42, 1.0, 1.07, 1235, sh);
    drawBurst(t, '#4a986c', '#63b485', 540, 1220);
    drawRadialGlow(540, 1210, 620, 'rgba(255,244,185,0.48)', 'rgba(255,230,140,0)');

    // Floating decorative sparkles around shrine
    [[165, 860], [925, 890], [185, 1520], [900, 1540]].forEach(([sx, sy], i) => {
      sparkStar(sx, sy + Math.sin(t * 2.8 + i) * 18, 0.72 + Math.sin(t * 4 + i) * 0.15, '#fff6be', t * 0.7 + i);
    });

    // HER rising pink-hoodie forearms gripping outer handles
    const drawArm = (side, mx, my) => {
      const startX = side < 0 ? 120 : 960;
      const startY = 2160;
      const handX = mx + side * 124 * 1.32;
      const handY = my + 12 * 1.32;
      line([[startX, startY], [lerp(startX, handX, 0.72), lerp(startY, handY, 0.72)]], 124, '#141216');
      line([[startX, startY], [lerp(startX, handX, 0.72), lerp(startY, handY, 0.72)]], 108, '#e2708a');
      line([[lerp(startX, handX, 0.68), lerp(startY, handY, 0.68)], [handX, handY]], 58, '#141216');
      line([[lerp(startX, handX, 0.68), lerp(startY, handY, 0.68)], [handX, handY]], 44, '#f8d4ad');
    };
    drawArm(-1, leftX, mugY);
    drawArm(1, rightX, mugY);

    // Symmetrical matching frog mugs with un-mirrored HIS / HERS tags
    at(leftX, mugY, 1.32, () => drawFrogShrineMug(0, 0, 1, -1, 'HIS', t), tilt);
    at(rightX, mugY, 1.32, () => drawFrogShrineMug(0, 0, 1, 1, 'HERS', t), -tilt);

    // Fingers closed over outer handles
    [-1, 1].forEach(side => {
      const mx = side < 0 ? leftX : rightX;
      disc(mx + side * 126 * 1.32, mugY + 14 * 1.32, 34, '#f8d4ad', 8);
    });

    // Rim glint sparkles on "frog"
    if (t >= B.frog1) {
      const gu = Math.sin(rango(t, B.frog1, B.frog1 + 0.55) * Math.PI);
      if (gu > 0.02) {
        sparkStar(leftX - 80, mugY - 125, gu * 1.15, '#ffffff', t * 2);
        sparkStar(rightX + 80, mugY - 125, gu * 1.15, '#ffffff', -t * 2);
      }
    }

    // Comic clink lines & floating heart on "mugs"
    if (t >= B.mugs - 0.02) {
      const cu = 1 - rango(t, B.mugs - 0.02, B.mugs + 0.34);
      if (cu > 0.02) {
        [[0, -70, 0, -40], [-40, -52, -32, -26], [40, -52, 32, -26]].forEach(([x, y, vx, vy]) => {
          line([[540 + x, mugY - 60 + y], [540 + x + vx * cu, mugY - 60 + y + vy * cu]], 10, '#fff7c4');
        });
      }
      const hu = rango(t, B.mugs, B.mugs + 0.85);
      if (hu > 0.01) {
        W(() => {
          ctx.globalAlpha = Math.min(1, hu * 3);
          heart(540, lerp(1090, 910, easeOut3(hu)), 1.05 * easeOutBack(Math.min(1, hu * 2.2)), LOVE, Math.sin(t * 4) * 0.1);
        });
      }
    }
  });
}

// SCENE 8: Damn. #1 Behind the Giant Plant (14.12 -> 15.40 s)
function s08(t) {
  const sh = shakeAt(t, B.damn1, 0.24, 6);
  const speckY = 760 + (t - 14.12) * 85;

  W(() => {
    cam(t, 14.12, 15.40, 1.0, 1.04, 1140, sh);
    drawBokehWall(t, 0.85);

    // Faint cart steel top bar behind his lower chest
    line([[-200, 1545], [1280, 1545]], 26, '#141216');
    line([[-200, 1545], [1280, 1545]], 12, '#8b96a3');

    // Stone-cold deadpan close-up with crumpled MILK sticky note
    drawCuteCharacter(540, 1560, 2.35, {
      ...dead(HIM),
      noLegs: true,
      noShadow: true,
      blink: 0,
      frontArm: armTo('front', -108, -14, 34),
      holdFront: () => stickyNote(0.68, 0.9),
      backArm: armTo('back', 92, 34, 14)
    });

    // Dark lower ledge covering torso bottom seamlessly
    box(-440, 1605, 1960, 820, 0, '#1e1615', 0);
    line([[-440, 1605], [1520, 1605]], 10, '#141216');

    // Large framing monstera fronds strictly at outer edges (zero face cover)
    monsteraLeaf(35, 860, 0.96, 1.55, '#2b6136');
    monsteraLeaf(-15, 1340, 1.24, 1.65, '#3b7a44');
    monsteraLeaf(1065, 890, -0.94, 1.58, '#2b6136');
    monsteraLeaf(1100, 1380, -1.28, 1.62, '#3b7a44');
    monsteraLeaf(130, 1730, 0.42, 1.38, '#224f2c');
    monsteraLeaf(960, 1755, -0.45, 1.38, '#224f2c');

    // Tiny $34 price tag dangling from top-right plant stem
    at(915, 760, 1, () => {
      line([[0, -45], [0, 12]], 4, '#141216');
      poly([[-36, 12], [36, 12], [42, 74], [-42, 74]], '#f7eed4', 5);
      disc(0, 22, 4.5, '#141216', 0);
      word('$34', 0, 50, 28, '#2b4f34');
    }, Math.sin(t * 1.4) * 0.04);

    // One tiny golden dust mote slowly drifting downward
    disc(425 + Math.sin(t * 1.3) * 14, speckY, 6, 'rgba(255,236,165,0.75)', 0);
  });
}

// SCENE 9: Checkout Lane + Endless Receipt + $214.00 Slam (15.10 -> 18.10 s)
function s09(t) {
  const scanTimes = [15.28, 15.52, 15.76, 16.02, 16.30, 16.60];
  const prices = ['$0.00', '$18.00', '$42.00', '$84.00', '$128.00', '$162.00', '$189.00'];
  let idx = 0;
  let scanning = false;
  scanTimes.forEach((st, i) => {
    if (t >= st) idx = i + 1;
    if (Math.abs(t - st) < 0.09) scanning = true;
  });
  const isFinal = t >= B.dollars;
  const displayPrice = isFinal ? '$214.00' : prices[Math.min(idx, prices.length - 1)];
  const sh = shakeAt(t, B.dollars, 0.44, 18);
  const shScan = scanning ? { x: Math.sin(t * 80) * 3, y: 0 } : { x: 0, y: 0 };
  const himTremble = t >= B.fourteen && t < 17.75 ? Math.sin(t * 62) * 5.5 : 0;
  const beltMove = posMod(t * 140, 64);

  W(() => {
    cam(t, 15.10, 18.10, 1.0, 1.06, 1270, { x: sh.x + shScan.x, y: sh.y + shScan.y });
    drawCheckoutLane(t);

    // Side impulse snack rack behind HIM right edge
    box(995, 1340, 150, 315, 8, '#46525c', 6);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        box(1008 + c * 42, 1368 + r * 86, 34, 48, 5, ['#d7283a', '#ffc94a', '#2a8fb0'][(r + c) % 3], 4);
      }
    }

    // Cashier behind counter left
    drawByDepth([
      [1580, () => who(205, 1650, 1.15, {
        ...dead(CASHIER),
        facing: 1,
        backArm: reachTo(205, 1650, 1.15, 1, 'back', 368, 1418, -14),
        holdBack: () => barcodeScanner(0.95),
        frontArm: armTo('front', -76, -24)
      })]
    ]);

    // Red flashing barcode laser beam
    if (scanning) {
      drawRadialGlow(520, 1465, 95, 'rgba(255,60,60,0.55)', 'rgba(255,0,0,0)');
      line([[416, 1412], [530, 1475]], 10, '#ff4545');
      line([[416, 1412], [530, 1475]], 4, '#fff0f0');
    }

    // Haul items riding smoothly on conveyor belt (clear between cashier & HIM)
    const slide = Math.sin(t * 2.2) * 14 * (isFinal ? 0 : 1);
    const beltY = 1505;
    monsteraPlant(645 + slide * 0.4, beltY - 2, 0.50, t, scanning ? 0.06 : 0);
    frogMug(540 + slide, beltY - 30, 0.44, null, t, false);
    frogMug(585 + slide, beltY - 30, 0.44, null, t, false);
    [0, 1, 2, 3].forEach(i => vanillaCandle(490 + i * 32 + slide * 0.7, beltY - 2, 0.34, false, t, i));

    // Checkout counter & rubber belt ending neatly at x=730 beside HIM
    box(-180, 1504, 910, 42, 6, '#23262e', 7);
    ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 6;
    for (let bx = 460 - beltMove; bx < 710; bx += 64) {
      line([[bx, 1516], [bx + 18, 1516]], 5, 'rgba(255,255,255,0.18)');
    }
    box(-180, 1546, 910, 290, 12, '#8b99a3', 8);
    box(-180, 1585, 895, 22, 0, '#2a6f75', 0);
    box(-180, 1825, 910, 38, 6, '#434d54', 7);
    // Counter rounded chrome end-cap
    box(718, 1504, 24, 360, 10, '#c8d2dc', 7);

    // Sleek cash register housing on left-center counter
    box(348, 1425, 138, 82, 10, '#cfd6dc', 7);
    box(366, 1365, 102, 66, 8, '#38404c', 6);
    box(380, 1378, 74, 40, 4, isFinal ? '#3b0e12' : '#162922', 3);
    word(isFinal ? '$214' : displayPrice.replace('.00', ''), 417, 1399, 22, isFinal ? '#ff5f5f' : '#7bea8a');
    box(382, 1456, 70, 14, 4, '#141216', 0);

    // Absurdly long cascading receipt shooting down onto floor at $214
    if (t >= B.dollars - 0.15) {
      const ru = easeOut3(rango(t, B.dollars - 0.15, B.dollars + 0.52));
      const rLen = lerp(42, 435, ru);
      W(() => {
        ctx.beginPath(); ctx.rect(340, 1466, 166, rLen); ctx.clip();
        box(352, 1464, 142, 460, 4, '#fffaf0', 6);
        const rows = [
          ['VANILLA x7', '#141216', 1506],
          ['PLANT x1', '#141216', 1548],
          ['FROGS x2', '#141216', 1590],
          ['----------', '#8a8275', 1624],
          ['MILK $0.00', '#d7283a', 1662],
          ['----------', '#8a8275', 1696],
          ['TOTAL', '#141216', 1738],
          ['$214.00', '#d7283a', 1784],
        ];
        rows.forEach(([txt, col, ry]) => word(txt, 423, ry, txt === '$214.00' ? 28 : 20, col));
      });
      if (ru > 0.72) {
        const pu = (ru - 0.72) / 0.28;
        poly([
          [352, 1882], [494, 1882],
          [536, 1906 + pu * 14], [386, 1916 + pu * 16],
          [332, 1898]
        ], '#fffaf0', 5);
        line([[366, 1896], [490, 1904]], 4, '#c4bcae');
      }
    }

    // HIM standing full-body right next to counter end-cap holding shaking card
    who(875 + himTremble, 1715, 1.16, {
      ...HIM,
      facing: -1,
      expr: t >= B.fourteen ? 'shock' : 'grumpy',
      lookX: 1,
      sweat: t >= B.two2 ? 1 : 0,
      walkPhase: t * (t >= B.fourteen ? 1.8 : 0.8),
      bodyLean: isFinal ? -0.08 : 0,
      backArm: armTo('back', 112 + (himTremble * 0.4), -138, 28),
      holdBack: () => creditCard(0.86),
      frontArm: armTo('front', -74, -22)
    });

    if (isFinal) {
      const su = 1 - rango(t, B.dollars, B.dollars + 0.42);
      if (su > 0.02) [[-140, -100], [140, -100], [0, -165]].forEach(([ox, oy]) => {
        line([[875 + ox * 0.9, 1275 + oy * 0.9], [875 + ox * (1.2 + 0.2 * su), 1275 + oy * (1.15 + 0.2 * su)]], 9, '#ff6a5a');
      });
    }
  });

  // Top LED register readout badge at y = 540
  const pulse = isFinal ? 1 + 0.14 * Math.sin(rango(t, B.dollars, B.dollars + 0.30) * Math.PI) : 1 + (scanning ? 0.08 : 0);
  drawBadgeBox(540, 540, [
    { text: displayPrice, font: "800 84px 'Figtree', sans-serif", size: 84, color: isFinal ? '#ff5c5c' : '#7bea8a' }
  ], { bg: isFinal ? '#2c0f14' : '#142420', stroke: isFinal ? '#ff5c5c' : '#7bea8a', lineWidth: 8, shadow: true, minW: 360, scale: pulse });
}

// SCENE 10: Kitchen Fridge Open — Just Mustard, No Milk (17.80 -> 20.88 s)
function s10(t) {
  const doorU = easeOut3(rango(t, B.open + 0.08, B.fridge + 0.14));
  const showMilk = t >= B.milk2;
  const gleamU = pop(t, B.mustard, 0.26);
  const sh = shakeAt(t, B.fridge, 0.28, 11);
  const slumped = t >= B.no;

  W(() => {
    cam(t, 17.80, 20.88, 1.0, 1.06, 1265, sh);
    drawKitchen(t, doorU);

    // Lone brown shopping bag on left floor edge with curling receipt callback
    at(95, 1790, 0.92, () => {
      poly([[-54, -126], [54, -126], [62, 0], [-62, 0]], '#c99c6b', 6);
      poly([[-54, -126], [-32, -142], [-12, -126]], '#a67b4d', 4);
      poly([[12, -126], [34, -142], [54, -126]], '#a67b4d', 4);
      // Curling receipt ribbon peeking out
      ctx.strokeStyle = '#141216'; ctx.lineWidth = 22; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(16, -122); ctx.bezierCurveTo(32, -172, 68, -145, 58, -96); ctx.stroke();
      ctx.strokeStyle = '#fffaf0'; ctx.lineWidth = 12; ctx.stroke();
    });

    // Cold icy spill light flooding across floor once door opens
    if (doorU > 0.05) {
      W(() => {
        ctx.globalAlpha = doorU * 0.52;
        poly([[375, 835], [785, 835], [220, 1980], [-140, 1980]], 'rgba(195,240,255,0.45)', 0);
        drawRadialGlow(580, 1250, 560, 'rgba(220,248,255,0.55)', 'rgba(180,235,255,0)');
      });
    }

    // Retro cream refrigerator shell
    [-120, 120].forEach(dx => box(580 + dx - 28, 1690, 56, 22, 6, '#363a42', 5));
    box(348, 795, 464, 902, 46, '#ebe3d0', 9);

    // Stark empty glowing fridge cavity
    box(378, 825, 404, 832, 30, '#e3f4fa', 7);
    // Tiny top interior bulb
    drawRadialGlow(580, 868, 220, 'rgba(255,255,240,0.85)', 'rgba(220,245,255,0)');
    oval(580, 845, 44, 18, '#fffde8', 4);

    // Three bare empty glass shelves
    [1060, 1295, 1510].forEach(sy => {
      box(384, sy, 392, 16, 4, 'rgba(165,220,238,0.55)', 4);
      line([[392, sy + 4], [768, sy + 4]], 4, 'rgba(255,255,255,0.85)');
    });

    // Lone sad yellow mustard bottle dead center on middle shelf
    mustardBottle(580, 1295, 0.72);
    if (gleamU > 0.01 && t < B.milk2 + 0.3) {
      sparkStar(626, 1170, Math.sin(rango(t, B.mustard, B.mustard + 0.55) * Math.PI) * 1.15, '#fff4a8', t * 2.5);
    }

    // Dashed missing-milk carton outline + "?" popping on empty top shelf
    if (showMilk) {
      const mu = pop(t, B.milk2, 0.25);
      at(580, 1054, mu, () => {
        ctx.save();
        ctx.setLineDash([12, 10]);
        ctx.strokeStyle = '#3f8fb5'; ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-40, 0); ctx.lineTo(-40, -108); ctx.lineTo(-16, -142); ctx.lineTo(16, -142); ctx.lineTo(40, -108); ctx.lineTo(40, 0); ctx.closePath();
        ctx.stroke();
        ctx.restore();
        word('?', 0, -56, 68, '#d7283a');
      });
    }

    // Hinged fridge door swinging wide open to the RIGHT (hinge at x=812)
    W(() => {
      ctx.translate(812, 800);
      const ang = doorU * Math.PI * 0.74;
      const sx = Math.cos(ang);
      if (Math.abs(sx) > 0.08) {
        ctx.scale(sx, 1);
        box(-462, -5, 464, 902, 46, sx > 0 ? '#f4ede0' : '#d8ecf2', 9);
        if (sx > 0) {
          // Outer cream door + handle + cute heart magnet
          box(-432, 340, 26, 178, 12, '#c8d2dc', 6);
          heart(-250, 290, 0.78, LOVE, -0.14, 5);
        } else {
          // Empty inner plastic door shelf pockets
          [220, 440, 660].forEach(ry => {
            box(-420, ry, 380, 42, 8, '#c2dce6', 5);
          });
        }
      } else {
        box(-26, -5, 52, 902, 14, '#e0d6c2', 8);
      }
    });

    // HIM standing left of fridge opening, pulling handle then slumping shocked
    const himX = lerp(230, 196, doorU);
    who(himX, 1715, 1.22, {
      ...HIM,
      facing: 1,
      expr: showMilk ? 'shock' : (t >= B.mustard ? 'grumpy' : 'happy'),
      lookX: 1,
      lookY: t >= B.mustard && !showMilk ? 1 : 0,
      sweat: showMilk ? 1 : 0,
      walkPhase: t,
      bodyLean: slumped ? -0.06 : 0.04 * (1 - doorU),
      backArm: doorU < 0.25
        ? reachTo(himX, 1715, 1.22, 1, 'back', 385, 1225, -18)
        : armTo('back', slumped ? 76 : 106, slumped ? -12 : -55, 22),
      frontArm: armTo('front', -76, -18)
    });
  });
}

// SCENE 11: Damn. #2 — Inside Fridge POV (COVER THUMBNAIL) (20.58 -> 21.95 s)
function s11(t) {
  const sh = shakeAt(t, B.damn2, 0.22, 4);

  W(() => {
    cam(t, 20.58, 21.95, 1.0, 1.05, 1180, sh);

    // Darkened dusk kitchen wall behind HIM
    fillSky([[0, '#36443d'], [0.55, '#46544b'], [1, '#2d3531']]);
    drawRadialGlow(540, 1180, 680, 'rgba(180,235,255,0.22)', 'rgba(160,220,255,0)');

    // Giant deadpan face staring silently into empty fridge (top hair ~931, far below y=700!)
    drawCuteCharacter(540, 1610, 2.22, {
      ...dead(HIM),
      noLegs: true,
      noShadow: true,
      blink: 0,
      backArm: armTo('back', 96, 40, 12),
      frontArm: armTo('front', -96, 40, 12)
    });

    // Subtle cool cyan fridge light tint wash across face/hoodie
    drawRadialGlow(540, 1150, 480, 'rgba(165,232,255,0.16)', 'rgba(150,220,255,0)');

    // Bare icy glass shelf across foreground bottom
    box(-60, 1715, 1200, 34, 6, 'rgba(195,235,248,0.84)', 7);
    line([[-60, 1723], [1140, 1723]], 6, '#ffffff');
    box(-60, 1749, 1200, 360, 0, '#cde8f2', 0);

    // Slow drifting icy frost mist curls along bottom shelf
    for (let i = 0; i < 6; i++) {
      const fx = posMod(i * 215 + t * 28, 1320) - 120;
      const fy = 1690 + Math.sin(t * 1.4 + i) * 16;
      drawRadialGlow(fx, fy, 110, 'rgba(235,250,255,0.40)', 'rgba(220,245,255,0)');
    }

    // Lone mocking yellow mustard bottle in lower-right foreground (clear of face!)
    mustardBottle(805, 1715, 1.38);

    // Rounded icy-blue inner refrigerator plastic framing border (leaves subtitle band clean)
    box(-80, -120, 164, 2320, 20, '#d8eef5', 8);
    box(996, -120, 164, 2320, 20, '#d8eef5', 8);
    [820, 1080, 1340, 1600].forEach(ry => {
      box(48, ry, 28, 16, 4, '#a6cbd8', 4);
      box(1004, ry, 28, 16, 4, '#a6cbd8', 4);
    });
    box(-80, -240, 1240, 440, 40, '#c8e4ee', 8);

    // Small glowing cool bulb top-left interior edge
    drawRadialGlow(185, 620, 210, 'rgba(240,252,255,0.72)', 'rgba(200,240,255,0)');
    oval(140, 620, 34, 48, '#f5feff', 5, 0.2);
  });
}

// SCENE 12: Candlelit Living Room — Lights Candles, Frog Mug, Worth It (21.65 -> 25.23 s)
function s12(t) {
  const litTimes = [21.86, 21.96, 22.06, 22.16, 22.26, 22.36, 22.46];
  const candleXs = [270, 360, 450, 540, 630, 720, 810];
  const tableY = 1665;
  const warmth = smooth(rango(t, 21.86, 22.58));

  const lighting = t >= 21.74 && t < 22.66;
  const offering = t >= B.hands - 0.1 && t < B.worth - 0.12;
  const worth = t >= B.worth - 0.12;
  const leanX = worth ? 28 * smooth(rango(t, B.worth - 0.12, B.worth + 0.28)) : 0;

  // Sweep match right-to-left over candle wicks (810 -> 270)
  const sweepU = smooth(rango(t, 21.86, 22.46));
  const tipX = lerp(810, 270, sweepU);
  const tipY = tableY - 122 * 0.72;

  const herX = 715 - leanX - (lighting ? 45 * Math.sin(rango(t, 21.74, 22.66) * Math.PI) : 0);
  const himX = 365 + leanX;
  const herHandX = lerp(675, 430, sweepU);
  const herHandY = 1490;
  const s = 1.22;

  const himBlink = (t > B.mug - 0.08 && t < B.mug + 0.12) || (t > B.it + 0.04) ? 1 : 0;
  const himExpr = worth ? 'happy' : (t >= B.mug - 0.06 ? 'happy' : 'grumpy');
  const himDead = !worth && t < B.mug - 0.06;

  W(() => {
    cam(t, 21.65, 25.23, 1.0, 1.11, 1265);
    drawLivingRoom(t, warmth);

    // Giant potted monstera standing majestically in far-left corner warmed by amber glow
    monsteraPlant(112, 1658, 0.78, t, 0);

    // Cozy dusty-rose/cream sofa backrest
    box(135, 1145, 810, 390, 56, warmth > 0.25 ? '#9c626e' : '#655066', 8);
    box(185, 1205, 710, 290, 36, warmth > 0.25 ? '#ab6f7a' : '#735c73', 4);
    line([[540, 1220], [540, 1480]], 6, 'rgba(20,16,24,0.22)');

    // Seated couple (HIM left, HER right)
    const himOpts = {
      ...(himDead ? dead(HIM) : { ...HIM, expr: himExpr }),
      facing: 1,
      blink: himBlink,
      lookX: worth ? 1 : (t >= B.hands ? 1 : 0),
      lookY: t >= B.hands && !worth ? 1 : 0,
      backArm: worth
        ? armTo('back', 62, -52, 22)
        : (offering ? armTo('back', 100, -48, 22) : armTo('back', 84, -10)),
      holdBack: worth ? () => frogMug(0, -10, 0.64, null, t, true) : undefined,
      frontArm: worth ? armTo('front', -46, -54, -22) : armTo('front', -82, -16)
    };
    const herOpts = {
      ...HER,
      facing: -1,
      expr: 'happy',
      blink: worth ? 1 : (Math.sin(t * 4) > 0.72 ? 1 : 0),
      lookX: 1,
      backArm: lighting
        ? armTo('back', (herX - herHandX) / s, (herHandY - 1445) / s, 18)
        : (offering
          ? armTo('back', (herX - 540) / s, (1410 - 1445) / s, 16)
          : armTo('back', 62, -52, 22)),
      holdBack: lighting
        ? () => drawMatchStick((herHandX - tipX) / s, (tipY - herHandY) / s, true, t)
        : (offering ? () => frogMug(0, -10, 0.64, null, t, true) : undefined),
      frontArm: (offering || worth) ? armTo('front', -48, -54, -22) : armTo('front', -82, -16),
      holdFront: (offering || worth) ? () => frogMug(0, -10, 0.62, null, t, true) : undefined
    };

    seat(himX, 1445, s, himOpts);
    seat(herX, 1445, s, herOpts);

    // Sofa armrests & front seat cushions
    box(112, 1380, 92, 290, 34, warmth > 0.25 ? '#87515e' : '#564459', 8);
    box(876, 1380, 92, 290, 34, warmth > 0.25 ? '#87515e' : '#564459', 8);
    box(185, 1475, 710, 185, 28, warmth > 0.25 ? '#b37582' : '#78607a', 8);
    box(148, 1630, 784, 58, 12, '#4a322e', 7);

    // Low walnut coffee table in foreground
    box(210, 1682, 34, 152, 6, '#462b1f', 6);
    box(836, 1682, 34, 152, 6, '#462b1f', 6);
    box(156, 1656, 768, 42, 12, '#7d4d32', 8);
    line([[176, 1666], [904, 1666]], 5, 'rgba(255,215,155,0.28)');

    // All 7 cream glass vanilla candles igniting smoothly right-to-left
    candleXs.forEach((cx, i) => {
      const litTime = litTimes[6 - i];
      const isLit = t >= litTime;
      vanillaCandle(cx, tableY - 2, 0.72, isLit, t, i);
      if (isLit && t < litTime + 0.28) {
        const pu = 1 - rango(t, litTime, litTime + 0.28);
        drawRadialGlow(cx, tableY - 108, 150 * pu, 'rgba(255,228,135,0.68)', 'rgba(255,170,60,0)');
      }
    });

    // Cozy warm night veil fading softly away as candles ignite
    if (warmth < 0.99) {
      ctx.fillStyle = `rgba(14,18,46,${0.48 * (1 - warmth)})`;
      ctx.fillRect(-500, -500, 2100, 3000);
    }

    // Tender golden candlelight bloom across couple
    if (warmth > 0.05) {
      drawRadialGlow(540, 1460, 760, `rgba(255,188,88,${0.18 * warmth})`, 'rgba(255,150,40,0)');
    }

    // Warm floating hearts rising smoothly on "Worth it."
    if (worth) {
      hearts(t, 540, 1085, 6, 0.95);
    }
  });
}

SCENES.push(
  { start: 12.08, end: 14.42, fade: 0.30, fn: s07 },
  { start: 14.12, end: 15.40, fade: 0.08, fn: s08 },
  { start: 15.10, end: 18.10, fade: 0.08, fn: s09 },
  { start: 17.80, end: 20.88, fade: 0.08, fn: s10 },
  { start: 20.58, end: 21.95, fade: 0.08, fn: s11, cover: true },
  { start: 21.65, end: 25.23, fade: 0.30, fn: s12 },
);

FLASHES.push(
  [B.frog1, 0.22, 0.18],
  [B.dollars, 0.30, 0.30],
  [B.fridge, 0.22, 0.20],
  [22.46, 0.28, 0.14],
);
