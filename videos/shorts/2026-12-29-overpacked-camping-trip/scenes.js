/* REVIEW: t=10.07s glaring mistake -> S06 seated HIM hovered legless in the middle of the hallway doormat and the plug cord floated with a gap below his hand; zoom S06 to a true bottom-cropped ECU and pin the plug cord directly inside his fingers */
const WORDS_DATA = WORDS_JSON_PLACEHOLDER;

const B = {
  packed: say('packed'),
  trip: say('trip'),
  two: say('two'),
  days: say('days'),
  you1: say('you', 1),
  backpack: say('backpack'),
  she0: say('she'),
  two1: say('two', 1),
  suitcases: say('suitcases'),
  seven: say('seven'),
  outfits: say('outfits'),
  four: say('four'),
  shoes: say('shoes'),
  hair: say('hair'),
  dryer: say('dryer'),
  you2: say('you', 2),
  camping: say('camping'),
  damn1: say('damn'),
  she1: say('she', 1),
  sits: say('sits'),
  suitcase: say('suitcase'),
  split: 11.66,
};

const BACKPACK_COL = '#5f7848';
const SUITCASE_PINK = '#e85c87';
const SUITCASE_GOLD = '#e8b848';
const PILLOW_BLUE = '#a8d8f0';
const DRYER_PINK = '#ff6c96';

const DRIVE_PAL = {
  sky: [[0, '#3680c9'], [0.35, '#86c6ea'], [0.54, '#e6f5e6'], [1, '#fff3cf']],
  sun: '#fff5c4',
  glow: 'rgba(255,232,155,0.58)',
  cloud: 'rgba(255,255,255,0.82)',
  far: '#8eb8a8',
  hill: '#7dae63',
  tree: '#4b8244',
  ground: '#95be66',
  ground2: '#7aa24c',
  blade: '#284722',
  blade2: '#638b3e',
};

const CAMP_DAY = {
  sky: [[0, '#357bc0'], [0.34, '#7dc2e4'], [0.55, '#e2f3ea'], [1, '#fff3d4']],
  sun: '#fff6d0',
  glow: 'rgba(255,235,165,0.52)',
  cloud: 'rgba(255,255,255,0.78)',
  far: '#7398ad',
  hill: '#5b8a63',
  tree: '#356641',
  ground: '#7ea858',
  ground2: '#648d42',
  blade: '#1f3d21',
  blade2: '#4d7232',
};

const CAMP_NIGHT = {
  sky: [[0, '#0a102b'], [0.38, '#1a2c59'], [0.62, '#2f4978'], [1, '#4c678e']],
  sun: '#f4f0d8',
  glow: 'rgba(210,225,255,0.34)',
  cloud: 'rgba(110,135,180,0.22)',
  far: '#1b2b4e',
  hill: '#182847',
  tree: '#112038',
  ground: '#29414b',
  ground2: '#1f343d',
  blade: '#0c1622',
  blade2: '#192b34',
};

const PR = rng(442299);
const PEBBLES = Array.from({ length: 48 }, () => ({
  x: PR() * 1600 - 260,
  y: 1495 + PR() * 440,
  rx: 5 + PR() * 9,
  ry: 3 + PR() * 4,
  col: ['#808892', '#a8aeb6', '#69717c'][Math.floor(PR() * 3)],
}));
const CAMP_PINES = Array.from({ length: 16 }, (_, i) => ({
  x: i * 124 - 400 + (PR() - 0.5) * 44,
  s: 0.72 + PR() * 0.58,
  v: PR(),
}));
const EMBERS = Array.from({ length: 20 }, () => ({
  dx: (PR() - 0.5) * 90,
  sp: 0.5 + PR() * 0.9,
  ph: PR() * 6.28,
  r: 3 + PR() * 4,
}));
const SPARKS_ZIP = Array.from({ length: 14 }, (_, i) => ({
  ang: (i / 14) * Math.PI * 2 + (PR() - 0.5) * 0.25,
  len: 42 + PR() * 58,
  ph: PR() * 6.28,
}));

function drawSparkleStar(x, y, r, col = '#fff6b8', lw = 3.5) {
  if (r <= 1) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(r * 0.14, -r * 0.14, r, 0);
  ctx.quadraticCurveTo(r * 0.14, r * 0.14, 0, r);
  ctx.quadraticCurveTo(-r * 0.14, r * 0.14, -r, 0);
  ctx.quadraticCurveTo(-r * 0.14, -r * 0.14, 0, -r);
  ctx.closePath();
  ctx.fill();
  if (lw) {
    ink(lw);
    ctx.stroke();
  }
  ctx.restore();
}

function drawPine(x, y, s, col, trunk = '#4a311f', hiCol = null) {
  at(x, y, s, () => {
    box(-14, -46, 28, 52, 4, trunk, 5);
    [[-64, -38, 64, -38, 0, -138], [-54, -92, 54, -92, 0, -190], [-42, -142, 42, -142, 0, -234]].forEach(pts => {
      poly([[pts[0], pts[1]], [pts[2], pts[3]], [pts[4], pts[5]]], col, 6);
      if (hiCol) {
        ctx.fillStyle = hiCol;
        ctx.beginPath();
        ctx.moveTo(pts[4], pts[5] + 10);
        ctx.lineTo(pts[0] * 0.55, pts[1] - 6);
        ctx.lineTo(pts[4] - 2, pts[1] - 6);
        ctx.closePath();
        ctx.fill();
      }
    });
  });
}

function drawHatchbackRear(x, g, s, t) {
  at(x, g, s, () => {
    oval(0, 6, 215, 22, 'rgba(10,8,16,0.28)', 0);
    [-144, 144].forEach(wx => {
      box(wx - 34, -68, 68, 72, 16, '#26242d', 6);
      box(wx - 22, -56, 44, 24, 6, 'rgba(255,255,255,0.08)', 0);
    });
    const hatchLift = Math.sin(t * 2.1) * 0.02;
    ctx.save();
    ctx.translate(0, -252);
    ctx.rotate(hatchLift);
    poly([[-146, 0], [146, 0], [122, -130], [-122, -130]], '#2f7c8a', 7);
    poly([[-118, -14], [118, -14], [100, -110], [-100, -110]], '#4d9aa6', 5);
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(-92, -100, 184, 16);
    ctx.restore();
    box(-182, -250, 364, 198, 36, '#398f9e', 7);
    box(-152, -238, 304, 134, 18, '#233240', 6);
    box(-142, -142, 284, 30, 8, '#384b5c', 0);
    box(-126, -214, 252, 42, 12, '#3d5061', 0);
    [-142, 142].forEach(lx => {
      box(lx - 26, -158, 52, 34, 10, '#e33b42', 5);
      box(lx - 18, -150, 20, 16, 4, '#ff9aa0', 0);
    });
    box(-190, -102, 380, 44, 14, '#cfd6dc', 6);
    box(-62, -96, 124, 32, 6, '#f6f1de', 4);
    word('WKND', 0, -79, 22, '#1e3a68');
    [-152, 152].forEach(sx => {
      line([[sx, -242], [sx * 0.88, -326]], 8, '#141216');
    });
  });
}

function drawDrivewayWorld(t) {
  fillSky(DRIVE_PAL.sky);
  drawSun(t, 870, 710, 72, DRIVE_PAL.sun, DRIVE_PAL.glow);
  drawClouds(t, DRIVE_PAL.cloud, 40);
  drawRidge(1170, 80, 0.0045, 0.8, DRIVE_PAL.far);
  drawRidge(1245, 56, 0.006, 2.1, DRIVE_PAL.hill);
  for (const h of TREES) drawTree(h.x, 1265 + h.v * 20, 0.62 * h.s, DRIVE_PAL.tree);
  ctx.fillStyle = DRIVE_PAL.ground;
  ctx.fillRect(-440, 1268, 1960, 1080);
  for (let i = -3; i < 12; i++) {
    const fx = i * 165;
    box(fx, 1280, 16, 86, 3, '#c8b496', 4);
  }
  box(-440, 1296, 1960, 16, 3, '#e2d2b5', 4);
  box(-440, 1326, 1960, 16, 3, '#e2d2b5', 4);
  at(70, 1435, 1.0, () => {
    box(-300, -490, 520, 494, 4, '#eadac0', 7);
    ctx.strokeStyle = 'rgba(130,104,76,0.22)';
    ctx.lineWidth = 4;
    for (let y = -450; y < 0; y += 34) line([[-296, y], [216, y]], 4, 'rgba(130,104,76,0.22)');
    poly([[-340, -482], [272, -482], [238, -568], [-340, -568]], '#6e4e3d', 7);
    box(16, -370, 144, 150, 8, '#f6f1e4', 6);
    box(30, -356, 116, 122, 4, '#a2d9ee', 5);
    line([[88, -356], [88, -234]], 7, '#f6f1e4');
    line([[30, -295], [146, -295]], 7, '#f6f1e4');
    poly([[-40, -364], [14, -364], [14, -210], [-24, -210]], '#3f7c6b', 5);
    poly([[162, -364], [212, -364], [202, -210], [162, -210]], '#3f7c6b', 5);
    box(-190, -200, 420, 22, 6, '#f6f1e4', 6);
    box(188, -190, 22, 194, 4, '#f6f1e4', 5);
    disc(160, -16, 46, '#4f8a48', 6);
    disc(126, -6, 34, '#609e54', 5);
  });
  ctx.fillStyle = '#aeb5be';
  ctx.beginPath();
  ctx.moveTo(280, 1445);
  ctx.lineTo(800, 1445);
  ctx.lineTo(1380, 2340);
  ctx.lineTo(-300, 2340);
  ctx.closePath();
  ctx.fill();
  ink(7);
  ctx.stroke();
  for (const p of PEBBLES) {
    oval(p.x, p.y, p.rx, p.ry, p.col, 0);
  }
  drawHatchbackRear(540, 1502, 0.96, t);
  drawTufts(DRIVE_PAL.blade2, 1495, 1620);
}

function drawHallway(t, muted = false) {
  const wall = muted ? '#3f5a5f' : '#4c7e80';
  const panel = muted ? '#533b2e' : '#734a31';
  const rail = muted ? '#6e5241' : '#9c6b47';
  const floor = muted ? '#6e513b' : '#986944';
  drawRoom(t, {
    wall,
    panel,
    rail,
    floor,
    floorY: 1440,
    gx: 310,
    gy: 840,
    glow: muted ? 'rgba(180,205,220,0.16)' : 'rgba(255,232,168,0.34)',
  });
  box(58, 706, 260, 738, 12, '#e8dcc2', 8);
  box(78, 728, 220, 114, 6, muted ? '#7b98aa' : '#b2dfee', 6);
  line([[188, 728], [188, 842]], 7, '#e8dcc2');
  box(78, 858, 220, 584, 8, muted ? '#6b4736' : '#8f593c', 7);
  box(106, 898, 164, 210, 8, 'rgba(0,0,0,0.12)', 5);
  box(106, 1146, 164, 224, 8, 'rgba(0,0,0,0.12)', 5);
  box(148, 1300, 80, 22, 5, '#c9a14e', 4);
  disc(264, 1168, 16, '#e2be64', 5);
  if (!muted) {
    W(() => {
      ctx.fillStyle = 'rgba(255,244,200,0.11)';
      poly([[78, 728], [298, 728], [760, 1740], [320, 1740]], 'rgba(255,244,200,0.10)', 0);
    });
  }
  at(810, 910, 1.0, () => {
    box(-132, -104, 264, 208, 10, '#f3ead4', 8);
    box(-110, -82, 220, 164, 4, muted ? '#6c8796' : '#96cbe0', 5);
    poly([[-110, 44], [-38, -32], [28, 44]], muted ? '#4b6673' : '#588269', 0);
    poly([[-16, 44], [54, -46], [110, 44]], muted ? '#3f5764' : '#436954', 0);
    ctx.fillStyle = muted ? '#4b5c51' : '#5d8e52';
    ctx.fillRect(-110, 40, 220, 42);
    disc(74, -42, 18, muted ? '#c8d2dc' : '#ffeaa0', 0);
  });
  box(670, 1110, 280, 26, 8, '#734a31', 6);
  [716, 810, 904].forEach(hx => disc(hx, 1123, 8, '#e2be64', 4));
  at(716, 1130, 0.9, () => {
    poly([[-14, 0], [14, 0], [26, 128], [-2, 146], [-26, 124]], muted ? '#7b4852' : '#d75c6e', 5);
    line([[-14, 62], [16, 62]], 6, 'rgba(255,255,255,0.35)');
  }, Math.sin(t * 1.4) * 0.02);
  at(940, 1524, 1.0, () => {
    oval(0, 6, 64, 14, 'rgba(10,8,16,0.2)', 0);
    [[-34, -148, -0.55], [0, -172, 0], [34, -146, 0.55], [-20, -132, -0.25], [22, -134, 0.25]].forEach(([lx, ly, lr], i) => {
      oval(lx, ly, 22, 54, muted ? '#3c614c' : (i % 2 ? '#599658' : '#457c4b'), 5, lr);
    });
    poly([[-52, -92], [52, -92], [38, 0], [-38, 0]], muted ? '#7c4c3c' : '#c06a48', 6);
    box(-60, -108, 120, 24, 6, muted ? '#8f5946' : '#d47c56', 6);
  });
  oval(580, 1705, 220, 44, muted ? '#6e5846' : '#b28554', 7);
  oval(580, 1705, 186, 28, muted ? '#5c4839' : '#966c41', 4);
}

function drawBackpack(x, g, s, o = {}) {
  at(x, g, s, () => {
    if (!o.noShadow) oval(0, 6, 98, 16, 'rgba(10,8,16,0.25)', 0);
    box(-86, -26, 172, 42, 20, '#8d969c', 6);
    line([[-48, -26], [-48, 16]], 10, '#3a2b1c');
    line([[48, -26], [48, 16]], 10, '#3a2b1c');
    box(-88, -196, 176, 178, 38, BACKPACK_COL, 7);
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    ctx.beginPath();
    ctx.roundRect(-88, -196, 46, 178, [38, 0, 0, 38]);
    ctx.fill();
    box(-60, -102, 120, 72, 18, '#4e653a', 6);
    line([[-42, -80], [42, -80]], 6, '#e0c078');
    disc(40, -80, 7, '#e0c078', 3);
    box(76, -124, 30, 82, 12, '#4a6036', 6);
    box(80, -142, 22, 28, 6, '#7cd2ee', 4);
    box(-92, -214, 184, 72, [44, 44, 24, 24], '#6f8b56', 7);
    [-40, 40].forEach(bx => {
      box(bx - 11, -172, 22, 86, 6, '#a87a46', 5);
      box(bx - 15, -138, 30, 22, 5, '#e8c468', 4);
    });
    box(-26, -238, 52, 26, 12, '#4e653a', 6);
    box(-22, -166, 44, 22, 6, '#ead8b8', 4);
    if (o.sparkle) {
      drawSparkleStar(54, -186, 28 * o.sparkle, '#fff4aa', 4);
      drawSparkleStar(-56, -122, 18 * o.sparkle, '#ffffff', 3);
    }
  }, o.rot || 0);
}

function drawSuitcase(x, g, s, o = {}) {
  const col = o.col || SUITCASE_PINK;
  const trim = o.trim || '#f5efe2';
  const sqX = o.squashX || 1;
  const sqY = o.squashY || 1;
  ctx.save();
  ctx.translate(x, g);
  ctx.rotate(o.tilt || 0);
  ctx.scale(s, s);
  if (!o.noShadow) {
    oval(0, 6, o.flat ? 265 : 148, o.flat ? 22 : 18, 'rgba(10,8,16,0.28)', 0);
  }
  ctx.scale(sqX, sqY);

  if (o.flat) {
    const bulge = o.bulge || 18;
    const jit = o.strain ? Math.sin((o.t || 0) * 65) * 4 * o.strain : 0;
    ctx.translate(0, jit * 0.4);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-215, -16);
    ctx.quadraticCurveTo(-240, -142 - bulge * 0.4, -172, -232 - bulge * 0.8);
    ctx.quadraticCurveTo(0, -264 - bulge * 2.1, 172, -232 - bulge * 0.8);
    ctx.quadraticCurveTo(240, -142 - bulge * 0.4, 215, -16);
    ctx.closePath();
    ctx.fill();
    ink(8);
    ctx.stroke();

    [[-158, -128, -28, '#ffe26a'], [-54, -122, 16, '#7ce0d8'], [46, -124, -10, '#f7f1de'], [138, -130, 22, '#ff98b6']].forEach(([px, py, rot, c]) => {
      oval(px, py - bulge * 0.45, 34, 18, c, 4.5, rot * 0.02);
    });
    if (o.peekHeel) {
      at(168, -126 - bulge * 0.45, 0.72, () => {
        poly([[-18, -12], [28, -2], [38, 18], [14, 16], [-18, -12]], '#e3386d', 4.5);
        line([[-14, -8], [-16, 26]], 7, '#141216');
      }, -0.3);
    }

    const seamY = -126 - bulge * 0.55;
    const zCol = o.strain ? (o.strain > 0.55 ? '#ff4626' : '#ff9830') : '#ffc94a';
    if (o.strain > 0.1) {
      drawRadialGlow(0, seamY, 210 * o.strain, 'rgba(255,95,40,0.52)', 'rgba(255,95,40,0)');
    }
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.moveTo(-218, seamY + 14);
    ctx.quadraticCurveTo(0, seamY - 12, 218, seamY + 14);
    ctx.stroke();
    ctx.strokeStyle = zCol;
    ctx.lineWidth = 10;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(-210, seamY + 13);
    ctx.quadraticCurveTo(0, seamY - 12 + jit, 210, seamY + 13);
    ctx.stroke();
    ctx.setLineDash([]);
    box(-16, seamY - 22 + jit, 32, 24, 6, '#e8c468', 5);
    box(-218, -28, 42, 30, 8, trim, 6);
    box(176, -28, 42, 30, 8, trim, 6);
    box(-214, -220 - bulge * 0.6, 46, 32, 10, trim, 6);
    box(168, -220 - bulge * 0.6, 46, 32, 10, trim, 6);
    box(-52, -182 - bulge * 0.7, 104, 18, 8, '#3b242c', 5);
    if (o.strain > 0.15) {
      for (let i = 0; i < SPARKS_ZIP.length; i++) {
        const sp = SPARKS_ZIP[i];
        const sx = (i % 2 ? 1 : -1) * (40 + (i * 27) % 150);
        const u = posMod((o.t || 0) * 4.5 + sp.ph, 1);
        line([
          [sx, seamY - 8 + Math.sin(sp.ang) * (16 + u * 26)],
          [sx + Math.cos(sp.ang) * sp.len * u * 0.6, seamY - 8 + Math.sin(sp.ang) * (28 + u * sp.len * 0.75)],
        ], 6, u > 0.5 ? '#ffe878' : '#ff5e2b');
      }
    }
    ctx.restore();
    return;
  }

  const hUp = o.handleUp !== undefined ? o.handleUp : 1;
  [-84, 84].forEach(wx => disc(wx, -16, 18, '#26242d', 6));
  const hTop = -318 - hUp * 86;
  line([[-34, -306], [-34, hTop]], 11, '#141216');
  line([[34, -306], [34, hTop]], 11, '#141216');
  line([[-34, -306], [-34, hTop]], 6, '#c3ccd4');
  line([[34, -306], [34, hTop]], 6, '#c3ccd4');
  box(-48, hTop - 18, 96, 22, 10, '#2a2830', 6);

  box(-122, -326, 244, 302, 42, col, 8);
  ctx.fillStyle = 'rgba(0,0,0,0.09)';
  ctx.beginPath();
  ctx.roundRect(-122, -326, 56, 302, [42, 0, 0, 42]);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.roundRect(62, -296, 22, 242, 11);
  ctx.fill();

  [-54, 0, 54].forEach(rx => {
    line([[rx, -290], [rx, -64]], 7, 'rgba(0,0,0,0.14)');
  });
  ctx.strokeStyle = '#ffc94a';
  ctx.lineWidth = 6;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.roundRect(-108, -312, 216, 274, 32);
  ctx.stroke();
  ctx.setLineDash([]);

  [[-122, -326], [84, -326], [-122, -62], [84, -62]].forEach(([cx, cy]) => {
    box(cx, cy, 38, 38, 12, trim, 6);
  });
  if (o.tag) {
    at(-68, -288, 0.9, () => {
      line([[0, -18], [0, 20]], 5, '#141216');
      box(-38, 18, 76, 46, 8, '#f8f2e0', 5);
      word(o.tag, 0, 42, 22, '#141216');
    }, -0.18);
  }
  if (o.sticker) {
    at(42, -226, 0.95, () => {
      disc(0, 0, 30, '#3f8fb5', 5);
      poly([[-14, 14], [0, -16], [14, 14]], '#f6f1de', 0);
      disc(0, -18, 5, '#ffc94a', 0);
    }, 0.22);
    at(-48, -118, 0.85, () => {
      oval(0, 0, 34, 24, '#e33b5b', 5);
      word('VIP', 0, 1, 20, '#fff');
    }, -0.15);
  }
  ctx.restore();
}

function drawOpenSuitcaseBase(x, g, s, col = SUITCASE_PINK) {
  at(x, g, s, () => {
    oval(0, 8, 232, 20, 'rgba(10,8,16,0.25)', 0);
    box(-196, -270, 392, 168, 28, '#c23f67', 8);
    box(-174, -248, 348, 130, 18, '#f4d4df', 6);
    line([[-160, -210], [160, -210]], 5, 'rgba(180,80,115,0.22)');
    box(-214, -124, 428, 124, 26, col, 8);
    box(-194, -108, 388, 22, 8, '#ffc94a', 5);
    [-198, 156].forEach(cx => box(cx, -38, 42, 34, 8, '#f5efe2', 6));
  });
}

function drawFoldedOutfit(x, y, s, col, pat, rot = 0) {
  at(x, y, s, () => {
    box(-112, -30, 224, 60, 18, col, 6);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-112, -30, 224, 60, 18);
    ctx.clip();
    if (pat === 'stripe') {
      ctx.fillStyle = 'rgba(255,255,255,0.34)';
      for (let i = -3; i <= 3; i++) ctx.fillRect(i * 36 - 8, -32, 14, 64);
    } else if (pat === 'dots') {
      ctx.fillStyle = 'rgba(255,255,255,0.48)';
      for (let i = -3; i <= 3; i++) disc(i * 30, i % 2 ? -8 : 10, 7, 'rgba(255,255,255,0.52)', 0);
    } else if (pat === 'plaid') {
      ctx.fillStyle = 'rgba(20,18,22,0.22)';
      for (let i = -2; i <= 2; i++) ctx.fillRect(i * 44, -32, 12, 64);
      ctx.fillRect(-114, -4, 228, 10);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    ctx.fillRect(-114, 12, 228, 22);
    ctx.restore();
    box(-112, -30, 224, 60, 18, 'rgba(0,0,0,0)', 6);
    box(-44, -26, 88, 16, 6, 'rgba(255,255,255,0.32)', 4);
  }, rot);
}

function drawShoe(x, g, s, type, facing = 1) {
  ctx.save();
  ctx.translate(x, g);
  ctx.scale(s * facing, s);
  oval(0, 6, 84, 15, 'rgba(10,8,16,0.24)', 0);
  const drawOne = (ox, oy) => {
    at(ox, oy, 1, () => {
      if (type === 'heel') {
        line([[-42, -52], [-42, -2]], 10, '#141216');
        poly([[-48, -68], [-22, -46], [26, -16], [56, -8], [46, 0], [-20, -2], [-48, -56]], '#e84880', 6);
        disc(42, -11, 5, 'rgba(255,255,255,0.4)', 0);
      } else if (type === 'bunny') {
        box(-46, -42, 96, 42, 20, '#f8f5ef', 6);
        oval(16, -54, 12, 26, '#f8f5ef', 5, 0.3);
        oval(16, -54, 5, 16, '#ffa8bc', 0, 0.3);
        oval(30, -50, 12, 24, '#f8f5ef', 5, 0.65);
        oval(30, -50, 5, 14, '#ffa8bc', 0, 0.65);
        disc(40, -24, 6, '#ff809a', 0);
        disc(26, -28, 3.5, '#141216', 0);
      } else if (type === 'boot') {
        box(-38, -118, 56, 98, 14, '#f0c438', 6);
        box(-38, -42, 94, 42, 18, '#f0c438', 6);
        box(-42, -124, 64, 16, 6, '#2e3440', 5);
        box(-38, -14, 94, 14, 4, '#444a56', 5);
        box(-26, -100, 12, 52, 6, 'rgba(255,255,255,0.35)', 0);
      } else {
        box(-48, -44, 102, 42, 16, '#f7f7fb', 6);
        box(-50, -14, 106, 16, 6, '#dce2e8', 5);
        poly([[-14, -42], [18, -14], [4, -14], [-28, -42]], '#d7283a', 0);
        line([[-8, -44], [6, -30]], 4, '#2a8fb0');
        line([[6, -44], [18, -32]], 4, '#2a8fb0');
      }
    });
  };
  drawOne(24, -12);
  drawOne(-18, 0);
  ctx.restore();
}

function drawHairDryer(x, y, s, rot, on, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s, s);
  const vib = on ? Math.sin(t * 72) * 3.5 : 0;
  ctx.translate(0, vib);

  ctx.strokeStyle = '#141216';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(46, 152);
  ctx.bezierCurveTo(64, 240, 180, 210, 156, 330);
  ctx.bezierCurveTo(136, 420, 250, 440, 320, 520);
  ctx.stroke();

  if (on) {
    for (let i = 0; i < 6; i++) {
      const u = posMod(t * 5.2 + i * 0.21, 1);
      const bx = -138 - u * 440;
      const by = (i - 2.5) * 26 + Math.sin(u * 14 + i) * 14;
      ctx.globalAlpha = 0.85 * (1 - u);
      line([[bx + 90, by], [bx, by + Math.sin(t * 16 + i) * 8]], 11 - u * 5, i % 2 ? '#ffe58f' : '#ffffff');
    }
    ctx.globalAlpha = 1;
    drawRadialGlow(-136, 0, 110, 'rgba(255,190,110,0.62)', 'rgba(255,190,110,0)');
  }

  poly([[6, 20], [82, 20], [96, 156], [28, 156]], '#e64d7d', 8);
  box(26, 70, 22, 34, 6, on ? '#ff3a2d' : '#c02835', 5);
  ctx.fillStyle = DRYER_PINK;
  ctx.beginPath();
  ctx.moveTo(-98, -32);
  ctx.lineTo(14, -46);
  ctx.arc(46, -4, 62, -Math.PI * 0.65, Math.PI * 0.65);
  ctx.lineTo(-98, 32);
  ctx.closePath();
  ctx.fill();
  ink(8);
  ctx.stroke();
  poly([[-144, -44], [-96, -32], [-96, 32], [-144, 44]], '#2d2936', 8);
  disc(54, -4, 34, '#3a3240', 6);
  for (let i = -2; i <= 2; i++) line([[30, i * 10 - 4], [78, i * 10 - 4]], 4, '#6e6678');
  box(-72, -26, 78, 14, 7, 'rgba(255,255,255,0.42)', 0);
  ctx.restore();
}

function drawPlug(x, y, s, rot = 0, cordLen = 0) {
  at(x, y, s, () => {
    if (cordLen > 0) {
      ctx.strokeStyle = '#141216';
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -cordLen);
      ctx.quadraticCurveTo(18, -cordLen * 0.5, 0, -24);
      ctx.stroke();
    }
    line([[-12, 14], [-12, 46]], 8, '#cfd6dc');
    line([[12, 14], [12, 46]], 8, '#cfd6dc');
    line([[-12, 14], [-12, 46]], 3, '#141216');
    box(-26, -26, 52, 46, 12, '#24222b', 6);
    box(-10, -34, 20, 12, 4, '#24222b', 4);
  }, rot);
}

function drawSock(x, y, s, rot, col, pat = 'stripe') {
  at(x, y, s, () => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-22, -60);
    ctx.lineTo(22, -60);
    ctx.lineTo(22, 6);
    ctx.quadraticCurveTo(22, 34, 48, 36);
    ctx.quadraticCurveTo(72, 38, 70, 56);
    ctx.quadraticCurveTo(66, 74, 34, 70);
    ctx.lineTo(-10, 62);
    ctx.quadraticCurveTo(-24, 58, -22, 34);
    ctx.closePath();
    ctx.fill();
    ink(6);
    ctx.stroke();
    if (pat === 'dots') {
      [[-4, -28], [8, 2], [12, 34], [-4, 44]].forEach(([dx, dy]) => disc(dx, dy, 6.5, '#fff', 0));
    } else {
      line([[-18, -42], [18, -42]], 8, '#fff');
      line([[-18, -22], [18, -22]], 8, 'rgba(255,255,255,0.75)');
    }
    disc(52, 54, 15, 'rgba(255,255,255,0.45)', 0);
  }, rot);
}

function drawLantern(s = 1) {
  at(0, 0, s, () => {
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 12, 22, Math.PI, 0);
    ctx.stroke();
    box(-26, 20, 52, 16, 6, '#394250', 5);
    box(-22, 36, 44, 52, 8, '#ffe89c', 5);
    box(-28, 86, 56, 18, 6, '#394250', 5);
    line([[0, 36], [0, 86]], 5, '#394250');
  });
}

function drawMapRoll(s = 1) {
  at(0, 0, s, () => {
    box(-14, -64, 28, 92, 10, '#f5ebd0', 5);
    oval(0, -64, 14, 7, '#d8cba8', 4);
    box(-16, -24, 32, 14, 4, '#d7283a', 4);
  }, 0.25);
}

function drawShades(s = 1) {
  at(0, 0, s, () => {
    oval(-24, -18, 22, 16, '#ff6c96', 5);
    oval(24, -18, 22, 16, '#ff6c96', 5);
    line([[-6, -20], [6, -20]], 5, '#141216');
    line([[-32, -22], [-22, -28]], 4, '#fff');
    line([[16, -22], [26, -28]], 4, '#fff');
  }, -0.2);
}

function drawHangerOutfit(s = 1) {
  at(0, 0, s, () => {
    ctx.strokeStyle = '#141216';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, -80, 14, Math.PI, 0.4);
    ctx.lineTo(0, -56);
    ctx.stroke();
    poly([[0, -56], [-62, -22], [62, -22]], '#c9925a', 5);
    poly([[-52, -28], [-22, -40], [22, -40], [52, -28], [76, 12], [52, 24], [42, 4], [42, 82], [-42, 82], [-42, 4], [-52, 24], [-76, 12]], '#ffc94a', 6);
    [[-18, 0], [16, 18], [-12, 44], [20, 56]].forEach(([dx, dy]) => disc(dx, dy, 8, '#ff7392', 0));
  });
}

function drawOutletSign(x, g, s, rot = 0) {
  at(x, g, s, () => {
    oval(0, 4, 28, 8, '#2d4e25', 0);
    box(-10, -242, 20, 246, 4, '#7d5232', 6);
    box(-86, -346, 172, 122, 14, '#f5efe2', 7);
    box(-40, -328, 80, 88, 12, '#fff', 5);
    box(-18, -310, 9, 26, 3, '#141216', 0);
    box(9, -310, 9, 26, 3, '#141216', 0);
    disc(0, -264, 9, '#141216', 0);
    ctx.strokeStyle = '#d7283a';
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.arc(0, -285, 48, 0, Math.PI * 2);
    ctx.stroke();
    line([[-34, -319], [34, -251]], 11, '#d7283a');
  }, rot);
}

function drawCampStump(x, g, s) {
  at(x, g, s, () => {
    oval(0, 6, 72, 16, 'rgba(10,8,16,0.28)', 0);
    poly([[-54, 0], [-44, -92], [44, -92], [54, 0]], '#6b4528', 7);
    oval(0, -92, 44, 15, '#c8a274', 6);
    oval(0, -92, 26, 8, 'rgba(107,69,40,0.35)', 3);
    disc(-44, -12, 12, '#d7424a', 4);
    disc(46, -10, 9, '#e8be6a', 4);
  });
}

function drawSquirrel(x, g, s, t, blink = false) {
  at(x, g, s, () => {
    const sw = Math.sin(t * 3.1) * 0.1;
    at(16, -24, 1, () => {
      ctx.fillStyle = '#a85c32';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(68, 4, 92, -62, 56, -110);
      ctx.bezierCurveTo(34, -138, 0, -106, 20, -68);
      ctx.bezierCurveTo(36, -38, 6, -32, 0, 0);
      ctx.closePath();
      ctx.fill();
      ink(6);
      ctx.stroke();
    }, sw);
    oval(0, -34, 28, 36, '#a85c32', 6);
    oval(-6, -32, 14, 24, '#f0d7b8', 0);
    disc(-4, -76, 25, '#a85c32', 6);
    poly([[-16, -96], [-10, -118], [0, -98]], '#a85c32', 5);
    poly([[4, -96], [12, -116], [20, -94]], '#a85c32', 5);
    if (blink) {
      line([[-18, -78], [-8, -78]], 4, '#141216');
    } else {
      disc(-14, -78, 4.5, '#141216', 0);
      disc(-15, -80, 1.5, '#fff', 0);
    }
    disc(-28, -74, 4, '#141216', 0);
    oval(-22, -38, 12, 14, '#7d4d2a', 4);
    poly([[-34, -46], [-10, -46], [-22, -56]], '#4a2e19', 4);
  });
}

function drawCampWorld(t, night = false) {
  const P = night ? CAMP_NIGHT : CAMP_DAY;
  fillSky(P.sky);
  if (night) {
    drawStars(t, 1);
    at(820, 710, 1, () => {
      drawRadialGlow(0, 0, 180, 'rgba(220,235,255,0.28)', 'rgba(220,235,255,0)');
      disc(0, 0, 56, '#f4f0d8', 0);
      disc(20, -12, 48, '#192a54', 0);
    });
  } else {
    drawSun(t, 820, 720, 68, P.sun, P.glow);
    drawClouds(t, P.cloud, 30);
  }
  drawRidge(1150, 130, 0.0052, 1.1, P.far);
  drawRidge(1235, 68, 0.0068, 2.6, P.hill);
  for (const p of CAMP_PINES) {
    drawPine(p.x, 1285 + p.v * 28, p.s, P.tree, night ? '#231814' : '#4f3522', night ? 'rgba(130,175,230,0.12)' : 'rgba(190,235,160,0.15)');
  }
  ctx.fillStyle = P.ground;
  ctx.fillRect(-440, 1280, 1960, 1080);
  ctx.fillStyle = P.ground2;
  ctx.beginPath();
  ctx.moveTo(-440, 2340);
  for (let x = -440; x <= 1520; x += 60) ctx.lineTo(x, 1590 + Math.sin(x * 0.006) * 28);
  ctx.lineTo(1520, 2340);
  ctx.closePath();
  ctx.fill();
  drawTufts(P.blade2, 1660, 1810);

  at(night ? 560 : 735, 1485, night ? 1.02 : 0.96, () => {
    oval(0, 6, 195, 22, 'rgba(10,8,16,0.28)', 0);
    ctx.fillStyle = night ? '#cf6234' : '#eb7a3c';
    ctx.beginPath();
    ctx.moveTo(-176, 0);
    ctx.quadraticCurveTo(-162, -238, 0, -252);
    ctx.quadraticCurveTo(162, -238, 176, 0);
    ctx.closePath();
    ctx.fill();
    ink(7);
    ctx.stroke();
    poly([[-64, 0], [0, -172], [64, 0]], night ? '#ffe08a' : '#2f2938', 6);
    if (night) {
      drawRadialGlow(0, -64, 240, 'rgba(255,200,90,0.34)', 'rgba(255,160,60,0)');
    }
    line([[-84, -184], [84, -184]], 5, 'rgba(255,255,255,0.25)');
    line([[0, -252], [-66, 0]], 6, '#141216');
    line([[0, -252], [66, 0]], 6, '#141216');
    line([[0, -172], [0, 0]], 5, night ? '#b56e28' : '#141216');
  });

  at(night ? 560 : 565, night ? 1668 : 1612, 0.95, () => {
    if (night) drawRadialGlow(0, -34, 340, 'rgba(255,170,68,0.44)', 'rgba(255,120,30,0)');
    oval(0, 6, 108, 26, 'rgba(10,8,16,0.32)', 0);
    oval(0, 0, 92, 22, '#3d393f', 5);
    line([[-44, -6], [42, -16]], 14, '#5a3a22');
    line([[42, -6], [-44, -16]], 14, '#4a2e1a');
    if (night) {
      const f = Math.sin(t * 14) * 8;
      poly([[-36, -6], [-18, -68 + f], [0, -40], [10, -92 - f], [34, -8]], '#ff7e24', 6);
      poly([[-18, -6], [0, -56 - f * 0.6], [18, -6]], '#ffe66d', 0);
      for (const e of EMBERS) {
        const u = posMod(t * e.sp + e.ph, 1);
        ctx.fillStyle = `rgba(255,214,96,${1 - u})`;
        ctx.beginPath();
        ctx.arc(e.dx * (0.4 + u) + Math.sin(t * 5 + e.ph) * 14, -40 - u * 230, Math.max(1, e.r * (1 - u * 0.5)), 0, 7);
        ctx.fill();
      }
    }
    [-76, -42, 0, 42, 76].forEach((rx, i) => {
      oval(rx, i % 2 ? 12 : 4, 24, 15, i % 2 ? '#8f949e' : '#737984', 5);
    });
  });
}

function s01(t) {
  const entry = easeOut3(rango(t, 0, 0.44));
  const settled = t >= 0.44;
  const twoUp = t >= B.two;
  const z = t < 0.52 ? lerp(1.42, 1.08, easeOut3(rango(t, 0, 0.52))) : lerp(1.08, 1.04, smooth(rango(t, 0.52, 2.4)));
  const sh = shakeAt(t, 0.42, 0.34, 14);
  W(() => {
    applyCam(ctx, z, 540, 1265, sh);
    drawDrivewayWorld(t);
    if (t < 0.55) drawStreaks(t, 0.85 * (1 - entry), 1);

    const himX = lerp(-120, 310, entry);
    const herX = lerp(1200, 770, entry);
    const himH = settled ? hop(t, 9.2, twoUp ? 34 : 24) : 0;
    const herH = settled ? hop(t, 9.2, 26, 0.7) : 0;

    drawByDepth([
      [1705, () => who(himX, 1705 - himH, 1.28, {
        ...HIM,
        expr: 'happy',
        lookX: 1,
        moving: !settled,
        walkPhase: t * 22,
        bodyLean: !settled ? 0.14 : 0,
        backArm: armTo('back', 120, twoUp ? -214 : -178, 30),
        holdBack: twoUp ? () => {
          line([[-6, -6], [-12, -38]], 8, '#141216');
          line([[6, -6], [12, -38]], 8, '#141216');
          line([[-6, -6], [-12, -38]], 3.5, '#f8d4ad');
          line([[6, -6], [12, -38]], 3.5, '#f8d4ad');
        } : () => drawMapRoll(0.95),
        frontArm: armTo('front', -108, -165, -24),
      })],
      [1706, () => who(herX, 1705 - herH, 1.28, {
        ...HER,
        facing: -1,
        expr: 'happy',
        lookX: 1,
        moving: !settled,
        walkPhase: t * 22,
        bodyLean: !settled ? 0.14 : 0,
        backArm: armTo('back', 124, -182, 30),
        holdBack: () => drawShades(1.0),
        frontArm: armTo('front', -110, -158, -26),
      })],
    ]);

    drawDust(300, 1712, rango(t, 0.28, 0.98), 1.0, '212,216,220');
    drawDust(780, 1712, rango(t, 0.28, 0.98), 1.0, '212,216,220');
    if (settled) {
      hearts(t, 540, 1185, 5, 0.85);
      drawConfetti(t, 0.42);
    }
    drawNearGrass(t, DRIVE_PAL.blade);
  });
  badge(t, B.two, 'FRI – SUN', '#ffc94a', 68, -0.02);
}

function s02(t) {
  const walkU = easeOut3(rango(t, 2.38, 2.86));
  const patPhase = rango(t, B.backpack, B.backpack + 0.56);
  const pat = patPhase > 0 && patPhase < 1 ? Math.sin(patPhase * Math.PI * 4) * 18 : 0;
  const sparkU = patPhase > 0 && patPhase < 1 ? Math.sin(patPhase * Math.PI) : 0;
  const hx = lerp(270, 430, walkU);
  W(() => {
    cam(t, 2.38, 3.92, 1.02, 1.10, 1250, shakeAt(t, B.backpack, 0.25, 7));
    drawHallway(t, false);
    drawByDepth([
      [1690, () => who(hx, 1690, 1.34, {
        ...HIM,
        expr: 'happy',
        lookX: walkU < 1 ? 1 : (patPhase > 0 ? 1 : 0),
        lookY: patPhase > 0 ? 0.5 : 0,
        moving: walkU < 1,
        walkPhase: t * 14,
        frontArm: armTo('front', -82, -26, 20),
        backArm: walkU < 1 ? armTo('back', 84, -28, 20) : reachTo(hx, 1690, 1.34, 1, 'back', 685, 1468 + pat, -22),
      })],
      [1691, () => drawBackpack(695, 1690, 1.12 - Math.max(0, pat) * 0.002, { sparkle: sparkU })],
    ]);
  });
  badge(t, B.backpack, '4.2 LBS', '#7bea8a', 68, 0.02);
}

function s03(t) {
  const drop1 = easeOut3(rango(t, B.two1 - 0.16, B.two1 + 0.02));
  const drop2 = easeOut3(rango(t, B.suitcases - 0.16, B.suitcases + 0.02));
  const sp1 = Math.max(0, 1 - rango(t, B.two1 + 0.02, B.two1 + 0.36));
  const sp2 = Math.max(0, 1 - rango(t, B.suitcases + 0.02, B.suitcases + 0.36));
  const s1x = 1 + 0.16 * sp1 * Math.cos(rango(t, B.two1, B.two1 + 0.36) * 14);
  const s1y = 1 - 0.16 * sp1 * Math.cos(rango(t, B.two1, B.two1 + 0.36) * 14);
  const s2x = 1 + 0.2 * sp2 * Math.cos(rango(t, B.suitcases, B.suitcases + 0.36) * 14);
  const s2y = 1 - 0.2 * sp2 * Math.cos(rango(t, B.suitcases, B.suitcases + 0.36) * 14);

  const sh1 = shakeAt(t, B.two1, 0.28, 11);
  const sh2 = shakeAt(t, B.suitcases, 0.38, 17);
  const sh = { x: sh1.x + sh2.x, y: sh1.y + sh2.y };

  W(() => {
    cam(t, 3.92, 5.42, 1.0, 1.08, 1220, sh);
    drawBurst(t, '#e2708a', '#ea859b', 540, 1210);
    [[140, 820], [940, 880], [160, 1460], [940, 1520]].forEach(([x, y], i) => {
      drawSparkleStar(x, y + Math.sin(t * 4 + i) * 16, 28 + (i % 2) * 10, '#fff2f6', 0);
    });
    oval(540, 1720, 480, 56, 'rgba(120,30,60,0.22)', 0);

    drawByDepth([
      [1705, () => {
        if (t > B.two1 - 0.18) {
          drawSuitcase(242, lerp(280, 1712, drop1), 1.22, {
            col: SUITCASE_PINK,
            tag: 'HER',
            squashX: s1x,
            squashY: s1y,
            tilt: -0.04 * sp1,
            noShadow: drop1 < 0.85,
          });
        }
      }],
      [1706, () => {
        if (t > B.suitcases - 0.18) {
          drawSuitcase(838, lerp(280, 1712, drop2), 1.22, {
            col: SUITCASE_GOLD,
            sticker: true,
            squashX: s2x,
            squashY: s2y,
            tilt: 0.05 * sp2,
            noShadow: drop2 < 0.85,
          });
        }
      }],
      [1715, () => who(540, 1715 - (t > B.suitcases ? hop(t, 8, 14) : 0), 1.24, {
        ...HER,
        expr: 'happy',
        lookX: t > B.suitcases ? 0 : (t > B.two1 ? -1 : 0),
        backArm: armTo('back', 120, t > B.suitcases ? -168 : -84, 24),
        frontArm: armTo('front', -120, t > B.two1 ? -168 : -84, -24),
      })],
    ]);

    drawDust(242, 1712, rango(t, B.two1, B.two1 + 0.65), 1.05, '255,220,230');
    drawDust(838, 1712, rango(t, B.suitcases, B.suitcases + 0.7), 1.2, '255,236,195');
  });
  badge(t, B.suitcases, '52 LBS EACH', '#ffc94a', 64, -0.03);
}

const OUTFIT_STACK = [
  ['#ffca4d', 'dots'],
  ['#3fa4a8', 'stripe'],
  ['#d8484f', 'plaid'],
  ['#9b82cc', 'stripe'],
  ['#68c48d', 'dots'],
  ['#f47c8e', 'stripe'],
  ['#f5f0e2', 'plaid'],
];

function s04(t) {
  if (t < 6.30) {
    W(() => {
      cam(t, 5.42, 6.30, 1.0, 1.07, 1210, shakeAt(t, B.outfits, 0.24, 9));
      bedroom(t, false);
      drawOpenSuitcaseBase(655, 1715, 1.12, SUITCASE_PINK);
      OUTFIT_STACK.forEach(([col, pat], i) => {
        const ti = 5.44 + i * 0.085;
        const u = easeOutBack(rango(t, ti, ti + 0.22));
        if (u <= 0.01) return;
        const sway = Math.sin(t * 6.5 + i * 0.55) * (i * 2.2);
        const yTarget = 1565 - i * 64;
        const y = lerp(yTarget - 220, yTarget, u);
        drawFoldedOutfit(655 + sway + (i % 2 ? 12 : -10), y, 1.04, col, pat, (i % 2 ? 0.04 : -0.04) + sway * 0.002);
      });
      who(240, 1710, 1.24, {
        ...HER,
        expr: 'happy',
        lookX: 1,
        backArm: armTo('back', 120, -178 + Math.sin(t * 7) * 14, 24),
        holdBack: () => drawHangerOutfit(0.88),
        frontArm: armTo('front', -94, -44, -18),
      });
    });
    badge(t, B.seven + 0.06, 'JUST IN CASE', '#ffffff', 62, 0.02);
    return;
  }

  if (t < 7.18) {
    W(() => {
      cam(t, 6.30, 7.18, 1.03, 1.09, 1280, shakeAt(t, B.shoes, 0.25, 10));
      bedroom(t, false);
      who(540, 1565, 1.16, {
        ...HER,
        expr: 'happy',
        lookY: 1,
        frontArm: armTo('front', -118, -36, -24),
        backArm: armTo('back', 118, -36, 24),
      });
      const shoes = [
        [200, 'heel', 6.34],
        [430, 'bunny', 6.49],
        [660, 'boot', 6.66],
        [890, 'sneaker', 6.84],
      ];
      shoes.forEach(([sx, kind, ts], i) => {
        const u = easeOutBack(rango(t, ts - 0.08, ts + 0.16));
        if (u <= 0.01) return;
        drawShoe(sx, lerp(1490, 1720, u), 0.96, kind, i < 2 ? 1 : -1);
        drawDust(sx, 1722, rango(t, ts, ts + 0.45), 0.48, '230,210,200');
      });
    });
    return;
  }

  const on = t >= B.dryer;
  const entry = easeOut3(rango(t, 7.18, 7.42));
  const dx = lerp(1080, 595, entry);
  W(() => {
    cam(
      t,
      7.18,
      7.98,
      1.0,
      1.1,
      1180,
      on ? { x: Math.sin(t * 74) * 7, y: Math.cos(t * 89) * 5 } : shakeAt(t, B.hair, 0.2, 8)
    );
    drawBurst(t, '#2a8fb0', '#3fa3c4', 540, 1200);
    if (on) {
      for (let i = 0; i < 8; i++) {
        const y = 940 + i * 76 + Math.sin(t * 18 + i) * 14;
        line([[-360, y], [380, y + 6]], 8, 'rgba(255,250,220,0.45)');
      }
    }
    drawHairDryer(dx, 1225, 1.56, -0.05, on, t);
    at(dx + 124, 1400, 1.56, () => {
      const thumbDown = on ? 10 : 0;
      poly([[46, 30], [220, 110], [220, 210], [20, 96]], '#e2708a', 8);
      poly([[18, 30], [72, 18], [86, 108], [28, 108]], '#e2708a', 6);
      disc(-4, 24 + thumbDown, 26, '#f8d4ad', 7);
      oval(-26, 26, 18, 12, '#f8d4ad', 6, 0.2);
      oval(-24, 50, 18, 12, '#f8d4ad', 6, 0.12);
      oval(-18, 72, 17, 11, '#f8d4ad', 6, 0.08);
    }, -0.05);
  });
  badge(t, B.dryer, '1800 WATTS', '#ffc94a', 70, -0.04);
}

function s05(t) {
  const shocked = t >= B.camping;
  const dropU = easeOut3(rango(t, B.camping - 0.14, B.camping + 0.08));
  const signBounce = shocked ? Math.sin(rango(t, B.camping, B.camping + 0.35) * Math.PI) * 0.08 : 0;
  const blink = t > 9.02 && t < 9.16;
  W(() => {
    cam(t, 7.98, 9.65, 1.1, 1.0, 1255, shakeAt(t, B.camping, 0.26, 10));
    drawCampWorld(t, false);
    drawByDepth([
      [1585, () => drawOutletSign(902, 1585, 0.92, signBounce)],
      [1695, () => {
        drawCampStump(795, 1695, 1.05);
        drawSquirrel(795, 1598, 1.0, t, blink);
      }],
      [1715, () => who(275, 1715, 1.28, {
        ...HIM,
        expr: shocked ? 'shock' : 'grumpy',
        lookX: 1,
        sweat: shocked ? 1 : 0,
        walkPhase: t,
        frontArm: armTo('front', -94, -18, 18),
        holdFront: () => drawLantern(0.95),
        backArm: armTo('back', 124, shocked ? -112 : -76, -14),
      })],
      [1732, () => {
        oval(525, 1732, 38, 18, '#7a808a', 5);
        if (t > B.camping - 0.16) {
          drawPlug(525, lerp(1360, 1718, dropU), 1.02, lerp(-0.8, 0.72, dropU), 0);
        }
      }],
    ]);
    drawDust(525, 1730, rango(t, B.camping, B.camping + 0.45), 0.42, '200,210,180');
    drawNearGrass(t, CAMP_DAY.blade);
  });
  badge(t, B.camping, '0 OUTLETS', '#ff6a5a', 70, -0.02);
}

function s06(t) {
  W(() => {
    cam(t, 9.65, 10.58, 1.0, 1.03, 1210);
    drawHallway(t, true);
    seat(540, 1890, 2.55, {
      ...dead(HIM),
      blink: 0,
      onBody: () => {
        poly([[-58, -108], [-34, -118], [58, 18], [32, 32]], BACKPACK_COL, 6);
        box(-16, -54, 24, 22, 4, '#e8c468', 4);
      },
      frontArm: armTo('front', -68, -42, 22),
      backArm: armTo('back', 124, -126, 20),
      holdBack: () => W(() => {
        ctx.rotate(Math.sin(t * 1.9) * 0.04);
        drawPlug(0, 78, 0.62, 0, 126);
      }),
    });
  });
}

function s07(t) {
  const slamU = rango(t, B.sits - 0.18, B.sits);
  const slamAccel = slamU * slamU;
  const landed = t >= B.sits;
  const bounce1 = landed ? Math.max(0, Math.sin(rango(t, B.sits, B.sits + 0.34) * Math.PI)) : 0;
  const bounce2 = t > B.sits + 0.34 ? Math.max(0, Math.sin(rango(t, B.sits + 0.34, B.sits + 0.62) * Math.PI)) * 0.6 : 0;
  const bounce3 = t > B.sits + 0.62 ? Math.max(0, Math.sin(rango(t, B.sits + 0.62, B.sits + 0.92) * Math.PI)) * 0.45 : 0;
  const totalSquish = landed ? (0.24 * bounce1 + 0.15 * bounce2 + 0.12 * bounce3 + 0.08) : 0;
  const sqY = 1 - totalSquish;
  const sqX = 1 + totalSquish * 0.68;
  const strain = clamp(rango(t, B.sits, 11.75), 0, 1);
  const tremble = strain > 0.25 ? { x: Math.sin(t * 78) * 3.5 * strain, y: Math.cos(t * 91) * 2.5 * strain } : { x: 0, y: 0 };
  const shHit = shakeAt(t, B.sits, 0.36, 17);
  const sh = { x: shHit.x + tremble.x, y: shHit.y + tremble.y };

  const lidTopY = 1720 - 295 * sqY;
  const herHipY = landed ? lidTopY - 8 - bounce2 * 16 : lerp(1240, lidTopY - 8, slamAccel);

  W(() => {
    cam(t, 10.58, 11.81, 1.0, 1.11, 1260, sh);
    bedroom(t, false);

    drawByDepth([
      [1715, () => who(215, 1720, 1.12, {
        ...HIM,
        expr: 'shock',
        lookX: 1,
        sweat: 1,
        walkPhase: t * 1.4,
        bodyLean: landed ? -0.1 : -0.04,
        frontArm: armTo('front', -48, -56, 20),
        backArm: armTo('back', 84, -56, 20),
        onBody: () => {
          drawBackpack(20, 48, 0.72, { noShadow: true });
          disc(-48, -56, 13, '#f8d4ad', 6);
          disc(84, -56, 13, '#f8d4ad', 6);
        },
      })],
      [1720, () => {
        drawSuitcase(675, 1720, 1.18, {
          col: SUITCASE_PINK,
          flat: true,
          bulge: 24 + strain * 12,
          peekHeel: true,
          squashX: sqX,
          squashY: sqY,
          strain,
          t,
        });
        seat(675, herHipY, 1.2, {
          ...HER,
          expr: 'angry',
          lookY: landed ? 0.4 : 1,
          sweat: landed ? 1 : 0,
          walkPhase: t * 1.6,
          bodyLean: landed ? Math.sin(t * 16) * 0.03 : 0,
          frontArm: landed ? armTo('front', -86, -12, 24) : armTo('front', -116, -172, -24),
          backArm: landed ? armTo('back', 86, -12, -24) : armTo('back', 116, -172, 24),
          onBody: () => {
            ctx.strokeStyle = '#141216';
            ctx.lineWidth = 15;
            ctx.lineCap = 'round';
            [-28, 28].forEach(lx => {
              ctx.beginPath();
              ctx.moveTo(lx, 20);
              ctx.quadraticCurveTo(lx * 1.55, 62, lx * 1.35, 108);
              ctx.stroke();
              oval(lx * 1.35, 114, 15, 12, '#141216', 0, lx < 0 ? -0.2 : 0.2);
            });
          },
        });
      }],
    ]);

    drawDust(440, 1720, rango(t, B.sits, B.sits + 0.58), 0.95, '240,225,220');
    drawDust(910, 1720, rango(t, B.sits, B.sits + 0.58), 0.95, '240,225,220');
  });
}

const CUTS = [
  [0, s01],
  [2.38, s02],
  [3.92, s03],
  [5.42, s04],
  [7.98, s05],
  [9.65, s06],
  [10.58, s07],
];

const SCENES = CUTS.map(([start, fn], i) => ({
  start,
  end: CUTS[i + 1] ? CUTS[i + 1][0] + 0.32 : 11.81,
  fade: i === 0 ? 0 : 0.08,
  fn,
}));

const FLASHES = [
  [0.42, 0.22, 0.22],
  [B.suitcases, 0.22, 0.22],
  [B.dryer, 0.24, 0.28],
  [B.sits, 0.24, 0.28],
];

// ===== PART 2 =====
/* REVIEW: t=12.72s flying hair dryer and outfits covered HIM and HER's faces -> arc explosion items cleanly above and between their heads; t=13.38s left outer ceiling border stayed beige instead of purple -> widen left purple wall strip to x=84; t=14.61s/15.14s legless HIM torso floated above bottom edge and right arm hid behind torso -> crop waist-up cleanly past bottom edge and draw symmetric visible arms; t=16.51s/17.80s HIM's straight legs sliced over the log and thought bubble hid behind subtitle -> seat HIM cleanly on the left log and shift thought bubble down to y=1085; t=19.92s popping toothbrushes got chopped off behind the open suitcase lid -> draw toothbrushes in front of open lid and keep pop height cleanly inside cavity; t=21.05s/21.92s lantern overlapped subtitles, detached hand dot floated on pillow, and HER's arm stretched across the tent floor -> lower lantern clear of subtitles, attach HIM's hand on pillow edge, and retract HER's arm smoothly after sliding the pillow */
const B2 = {
  zipper: say('zipper'),
  explodes: say('explodes'),
  socks: say('socks'),
  ceiling: say('ceiling'),
  damn2: say('damn', 1),
  campsite: say('campsite'),
  freeze: say('freeze'),
  forgot: say('forgot'),
  toothbrush: say('toothbrush'),
  opens: say('opens'),
  bag: say('bag'),
  packed2: say('packed', 1),
  two2: say('two', 2),
  pillow: say('pillow'),
  marry: say('marry'),
  her: say('her', 1),
};

const ER = rng(908172);
const EXPLODE_ITEMS = [
  { kind: 'outfit', col: '#ffca4d', pat: 'dots', vx: -220, vy: -980, rot: -6.2, s: 0.72 },
  { kind: 'outfit', col: '#3fa4a8', pat: 'stripe', vx: 155, vy: -1100, rot: 5.5, s: 0.68 },
  { kind: 'outfit', col: '#d8484f', pat: 'plaid', vx: -120, vy: -960, rot: -4.4, s: 0.66 },
  { kind: 'sock', col: '#ff7096', pat: 'dots', vx: -470, vy: -520, rot: 8.4, s: 0.96 },
  { kind: 'sock', col: '#3db8a8', pat: 'stripe', vx: 450, vy: -610, rot: -9.1, s: 0.98 },
  { kind: 'sock', col: '#ffc94a', pat: 'stripe', vx: 110, vy: -1020, rot: 7.2, s: 1.05 },
  { kind: 'sock', col: '#9e72d0', pat: 'dots', vx: -250, vy: -650, rot: -7.5, s: 0.92 },
  { kind: 'sock', col: '#f26a4b', pat: 'stripe', vx: 370, vy: -460, rot: 6.8, s: 0.9 },
  { kind: 'dryer', vx: 85, vy: -1010, rot: 4.8, s: 0.56 },
  { kind: 'shoe', type: 'heel', vx: -260, vy: -1040, rot: -6.8, s: 0.64 },
  { kind: 'shoe', type: 'bunny', vx: 260, vy: -1060, rot: 5.2, s: 0.62 },
  { kind: 'outfit', col: '#9b82cc', pat: 'stripe', vx: -60, vy: -820, rot: 3.9, s: 0.6 },
];

const ZIP_TEETH = Array.from({ length: 18 }, (_, i) => ({
  ang: (i / 18) * Math.PI * 2 + (ER() - 0.5) * 0.25,
  sp: 340 + ER() * 440,
  rot: (ER() - 0.5) * 14,
}));

const CEIL_SOCKS = [
  { x: 215, y: 790, s: 1.15, rot: -0.58, col: '#ff7096', pat: 'dots', t0: 12.82 },
  { x: 830, y: 745, s: 1.08, rot: 2.35, col: '#3db8a8', pat: 'stripe', t0: 12.90 },
  { x: 385, y: 925, s: 1.04, rot: 1.42, col: '#ffc94a', pat: 'stripe', t0: 12.97 },
  { x: 755, y: 980, s: 1.12, rot: -1.12, col: '#9e72d0', pat: 'dots', t0: 13.04 },
  { x: 185, y: 1245, s: 1.18, rot: 0.44, col: '#f26a4b', pat: 'stripe', t0: 13.11 },
  { x: 875, y: 1275, s: 1.14, rot: -2.42, col: '#68c48d', pat: 'stripe', t0: 13.17 },
  { x: 330, y: 1410, s: 1.1, rot: 2.86, col: '#e85c87', pat: 'dots', t0: 13.23 },
  { x: 695, y: 1445, s: 1.06, rot: 0.26, col: '#4f82c4', pat: 'dots', t0: 13.29 },
  { x: 540, y: 715, s: 1.05, rot: -0.22, col: '#ff9b54', pat: 'stripe', t0: 13.34 },
];

const GOLD_RAYS = Array.from({ length: 12 }, (_, i) => i * (Math.PI * 2 / 12));
const TENT_SPARKS = Array.from({ length: 24 }, () => ({
  x: 110 + ER() * 860,
  y: 780 + ER() * 760,
  r: 3 + ER() * 6,
  sp: 0.4 + ER() * 0.7,
  ph: ER() * 6.28,
}));

function drawMoth(x, y, s, t) {
  at(x, y, s, () => {
    const fl = Math.sin(t * 28) * 0.55;
    at(-10, -4, 1, () => {
      oval(-16, 0, 20, 12, '#e8e2d0', 4, -0.35);
      disc(-20, -2, 4, '#c4b898', 0);
    }, fl);
    at(10, -4, 1, () => {
      oval(16, 0, 20, 12, '#e8e2d0', 4, 0.35);
      disc(20, -2, 4, '#c4b898', 0);
    }, -fl);
    oval(0, 0, 8, 18, '#8a7e68', 4);
    line([[-3, -16], [-10, -28]], 3, '#141216');
    line([[3, -16], [10, -28]], 3, '#141216');
  });
}

function drawToothbrush(x, y, s, rot, col, tag = null, tagFlip = 1) {
  at(x, y, s, () => {
    if (tag) {
      at(16, 48, 1, () => {
        ctx.scale(tagFlip, 1);
        line([[-14 * tagFlip, -10], [8, 4]], 4, '#e2708a');
        box(0, -14, 72, 34, 8, '#f8f2e0', 5);
        word(tag, 36, 4, 21, '#141216');
      }, 0.14);
    }
    box(-10, -96, 20, 196, 10, '#f7f7fb', 6);
    box(-8, -8, 16, 86, 8, col, 0);
    box(-10, -96, 20, 196, 10, 'rgba(0,0,0,0)', 6);
    box(-14, -108, 28, 38, 10, '#ffffff', 6);
    box(-42, -104, 30, 32, 6, col, 5);
    for (let i = 0; i < 4; i++) {
      line([[-38 + i * 7, -102], [-38 + i * 7, -74]], 3, 'rgba(255,255,255,0.65)');
    }
    box(-4, -84, 5, 160, 3, 'rgba(255,255,255,0.5)', 0);
  }, rot);
}

function drawPillow(x, y, s, rot = 0, sqX = 1, sqY = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s * sqX, s * sqY);
  ctx.fillStyle = PILLOW_BLUE;
  ctx.beginPath();
  ctx.moveTo(-124, -74);
  ctx.quadraticCurveTo(0, -94, 124, -74);
  ctx.quadraticCurveTo(148, 0, 124, 74);
  ctx.quadraticCurveTo(0, 94, -124, 74);
  ctx.quadraticCurveTo(-148, 0, -124, -74);
  ctx.closePath();
  ctx.fill();
  ink(8);
  ctx.stroke();

  ctx.strokeStyle = '#f5efe2';
  ctx.lineWidth = 6;
  ctx.setLineDash([12, 8]);
  ctx.beginPath();
  ctx.roundRect(-108, -58, 216, 116, 36);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath();
  ctx.ellipse(-28, -28, 72, 24, -0.06, 0, Math.PI * 2);
  ctx.fill();
  line([[-72, 20], [-20, 30]], 5, 'rgba(60,115,155,0.25)');
  line([[22, 26], [70, 18]], 5, 'rgba(60,115,155,0.25)');

  at(74, -22, 0.72, () => {
    disc(0, 0, 20, '#f7f1de', 0);
    disc(8, -4, 17, PILLOW_BLUE, 0);
  });
  ctx.restore();
}

function drawRingBox(x, y, s, openU, t) {
  at(x, y, s, () => {
    const lidAng = -openU * 1.18;
    ctx.save();
    ctx.translate(0, -14);
    ctx.scale(1, Math.max(0.24, Math.cos(lidAng * 0.45)));
    box(-44, -66 * openU - 14, 88, 18 + 56 * openU, 12, '#1c2d58', 6);
    if (openU > 0.2) {
      box(-34, -56 * openU - 6, 68, 42 * openU, 8, '#f7f1de', 4);
    }
    ctx.restore();

    box(-46, -16, 92, 52, 12, '#1c2d58', 6);
    box(-38, -10, 76, 20, 6, '#f7f1de', 4);
    line([[-46, 0], [46, 0]], 4, '#ffc94a');
    box(-10, -5, 20, 12, 3, '#ffc94a', 3);

    if (openU > 0.15) {
      const rise = smooth(rango(openU, 0.15, 0.9));
      ctx.strokeStyle = '#ffc94a';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(0, -14 - rise * 14, 16, Math.PI, 0);
      ctx.stroke();
      poly([[0, -48 - rise * 16], [13, -34 - rise * 16], [0, -24 - rise * 16], [-13, -34 - rise * 16]], '#c6f3ff', 5);
      const gl = 0.65 + 0.35 * Math.sin(t * 10);
      drawRadialGlow(0, -36 - rise * 16, 68 * rise, 'rgba(255,244,185,0.68)', 'rgba(255,244,185,0)');
      drawSparkleStar(0, -38 - rise * 16, 28 * rise * gl, '#fffef0', 3);
      drawSparkleStar(24, -54 - rise * 16, 15 * rise, '#ffe985', 2);
    }
  });
}

function drawCampLog(x, g, s) {
  at(x, g, s, () => {
    oval(0, 6, 98, 18, 'rgba(10,8,16,0.34)', 0);
    box(-88, -74, 176, 76, 26, '#5c3820', 7);
    for (let i = -2; i <= 2; i++) {
      line([[-58, -36 + i * 11], [34, -36 + i * 11]], 4, 'rgba(30,18,10,0.35)');
    }
    oval(70, -36, 24, 37, '#c49b6c', 6);
    oval(70, -36, 12, 20, 'rgba(92,56,32,0.38)', 3);
    box(-74, -68, 118, 14, 7, 'rgba(255,190,115,0.18)', 0);
  });
}

function drawCampingMug(t) {
  box(-22, -24, 44, 46, 8, '#c9463e', 5);
  ctx.strokeStyle = '#141216';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(24, -2, 12, -1.4, 1.4);
  ctx.stroke();
  box(-24, -26, 48, 9, 4, '#f5efe2', 4);
  [-10, 6].forEach((sx, i) => {
    const u = posMod(t * 0.9 + i * 0.5, 1);
    ctx.strokeStyle = `rgba(255,250,240,${0.65 * (1 - u)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sx, -32 - u * 30);
    ctx.quadraticCurveTo(sx + Math.sin(t * 5 + i) * 10, -48 - u * 36, sx, -64 - u * 44);
    ctx.stroke();
  });
}

function drawExplodingSuitcase(x, g, s, boomU, t) {
  at(x, g, s, () => {
    oval(0, 8, 260, 24, 'rgba(10,8,16,0.3)', 0);
    ctx.save();
    ctx.translate(-210, -135);
    ctx.rotate(lerp(-0.18, -2.05, easeOutBack(clamp(boomU * 1.2, 0, 1))) + Math.sin(t * 28) * 0.05 * (1 - boomU));
    box(-20, -140, 420, 140, 32, '#c8426c', 8);
    box(8, -118, 364, 102, 22, '#f5d4df', 5);
    line([[42, -96], [338, -96]], 5, 'rgba(190,80,115,0.28)');
    box(-20, -142, 42, 34, 10, '#f5efe2', 6);
    box(360, -142, 42, 34, 10, '#f5efe2', 6);
    ctx.restore();

    box(-226, -138, 452, 138, 30, SUITCASE_PINK, 8);
    box(-210, -124, 420, 28, 10, '#8f2746', 5);
    [-226, 184].forEach(cx => box(cx, -42, 42, 40, 10, '#f5efe2', 6));
    ctx.strokeStyle = '#ffc94a';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(190, -124);
    ctx.quadraticCurveTo(255, -182 - Math.sin(t * 18) * 12, 285, -138);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-190, -124);
    ctx.quadraticCurveTo(-245, -162 + Math.cos(t * 18) * 10, -295, -126);
    ctx.stroke();
  });
}

function drawSleepingBag(x, g, w, col, trim) {
  at(x, g, 1, () => {
    oval(0, 14, w * 0.52, 26, 'rgba(0,0,0,0.32)', 0);
    box(-w / 2, -62, w, 98, 44, col, 8);
    for (let i = 1; i <= 3; i++) {
      line([[-w / 2 + i * (w / 4), -56], [-w / 2 + i * (w / 4), 28]], 5, 'rgba(20,18,22,0.18)');
    }
    box(-w / 2 - 4, -68, w + 8, 30, 14, trim, 7);
  });
}

function drawTentInterior(t) {
  fillSky([[0, '#5a1e18'], [0.32, '#9a3b22'], [0.7, '#cb6432'], [1, '#7e301d']]);
  drawRadialGlow(540, 880, 740, 'rgba(255,212,118,0.48)', 'rgba(255,150,55,0)');

  poly([[-440, 1690], [540, 480], [1520, 1690]], '#b8542a', 8);
  [[-360, 1690], [-140, 1690], [1280, 1690], [1460, 1690]].forEach(([bx, by]) => {
    line([[540, 480], [bx, by]], 10, 'rgba(60,20,10,0.32)');
  });
  line([[-340, 1140], [1420, 1140]], 7, 'rgba(255,215,155,0.18)');
  line([[-380, 1420], [1460, 1420]], 7, 'rgba(255,215,155,0.16)');

  W(() => {
    ctx.beginPath();
    ctx.moveTo(270, 1668);
    ctx.lineTo(540, 885);
    ctx.lineTo(810, 1668);
    ctx.closePath();
    ctx.clip();
    fillSky([[0, '#09112b'], [0.55, '#192a54'], [1, '#2f4570']]);
    drawStars(t, 0.95);
    disc(640, 1105, 36, '#f4f0d8', 0);
    disc(654, 1098, 30, '#18284e', 0);
    for (let i = 0; i < 6; i++) {
      drawPine(300 + i * 96, 1595 + (i % 2) * 18, 0.72, '#0f1d32', '#141216');
    }
    ctx.fillStyle = '#182832';
    ctx.fillRect(240, 1580, 620, 120);
  });
  poly([[270, 1668], [540, 885], [810, 1668]], 'rgba(0,0,0,0)', 10);
  poly([[212, 1668], [540, 885], [270, 1668]], '#d96e3c', 7);
  poly([[868, 1668], [540, 885], [810, 1668]], '#d96e3c', 7);
  line([[540, 885], [540, 1668]], 6, 'rgba(20,18,22,0.45)');

  ctx.fillStyle = '#3b4a46';
  ctx.fillRect(-440, 1665, 1960, 720);
  line([[-440, 1665], [1520, 1665]], 9, '#141216');
  ctx.fillStyle = 'rgba(255,204,120,0.12)';
  ctx.beginPath();
  ctx.ellipse(540, 1740, 560, 90, 0, 0, Math.PI * 2);
  ctx.fill();

  const sw = Math.sin(t * 1.45) * 0.045;
  at(540, 490, 1, () => {
    line([[0, 0], [0, 368]], 9, '#141216');
    drawRadialGlow(0, 424, 340, 'rgba(255,232,148,0.68)', 'rgba(255,190,80,0)');
    at(0, 348, 1.25, () => drawLantern(1));
  }, sw);

  for (const sp of TENT_SPARKS) {
    const u = posMod(t * sp.sp * 0.35 + sp.ph, 1);
    ctx.fillStyle = `rgba(255,238,165,${0.55 * Math.sin(u * Math.PI)})`;
    ctx.beginPath();
    ctx.arc(sp.x + Math.sin(t * 2 + sp.ph) * 18, sp.y - u * 110, Math.max(1, sp.r * 0.7), 0, 7);
    ctx.fill();
  }
}

function s08(t) {
  const pre = t < B2.explodes;
  const boomT = Math.max(0, t - B2.explodes);
  const boomU = clamp(boomT / 0.85, 0, 1);
  const shPre = pre ? { x: Math.sin(t * 85) * 5, y: Math.cos(t * 92) * 4 } : { x: 0, y: 0 };
  const shHit = shakeAt(t, B2.explodes, 0.48, 24);
  const sh = { x: shPre.x + shHit.x, y: shPre.y + shHit.y };
  const z = pre
    ? lerp(1.14, 1.24, smooth(rango(t, 11.51, B2.explodes)))
    : lerp(1.22, 1.04, easeOut3(rango(t, B2.explodes, B2.explodes + 0.46)));

  W(() => {
    applyCam(ctx, z, 540, 1245, sh);
    drawBurst(t, pre ? '#b52b34' : '#d74238', pre ? '#cf443c' : '#f07840', 560, 1340);

    if (!pre) {
      const ringR = lerp(80, 940, easeOut3(clamp(boomT / 0.45, 0, 1)));
      ctx.strokeStyle = `rgba(255,244,185,${Math.max(0, 1 - boomT / 0.45) * 0.9})`;
      ctx.lineWidth = 28 * Math.max(0.1, 1 - boomT / 0.45);
      ctx.beginPath();
      ctx.arc(580, 1460, Math.max(1, ringR), 0, Math.PI * 2);
      ctx.stroke();

      drawDust(580, 1520, clamp(boomT / 0.78, 0, 1), 1.9, '255,245,220');
    }

    ctx.fillStyle = '#5e3848';
    ctx.fillRect(-440, 1715, 1960, 620);
    line([[-440, 1715], [1520, 1715]], 9, '#141216');

    if (pre) {
      drawSuitcase(580, 1720, 1.18, {
        col: SUITCASE_PINK,
        flat: true,
        bulge: 38 + Math.sin(t * 70) * 6,
        peekHeel: true,
        squashX: 1.08,
        squashY: 0.92,
        strain: 1,
        t,
      });
    } else {
      drawExplodingSuitcase(580, 1720, 1.14, boomU, t);
    }

    drawByDepth([
      [1718, () => who(185, 1720, 1.12, {
        ...HIM,
        expr: 'shock',
        lookX: 1,
        sweat: 1,
        walkPhase: t * 2,
        bodyLean: pre ? -0.1 : -0.22,
        frontArm: armTo('front', -48, -56, 20),
        backArm: armTo('back', 84, -56, 20),
        onBody: () => {
          drawBackpack(20, 48, 0.72, { noShadow: true });
          disc(-48, -56, 13, '#f8d4ad', 6);
          disc(84, -56, 13, '#f8d4ad', 6);
        },
      })],
      [1720, () => {
        const jump = pre ? 0 : Math.sin(clamp(boomT / 0.56, 0, 1) * Math.PI) * 145;
        who(pre ? 610 : lerp(655, 815, easeOut3(clamp(boomT / 0.3, 0, 1))), 1720 - jump, 1.14, {
          ...HER,
          facing: -1,
          expr: pre ? 'angry' : 'shock',
          onHead: pre ? HER.onHead : messyHair('#8a4a24'),
          sweat: 1,
          walkPhase: t * 2,
          bodyLean: pre ? 0 : -0.16,
          backArm: armTo('back', 124, pre ? -120 : -184, 24),
          holdBack: pre ? null : () => at(0, 0, 1.15, () => {
            box(-10, -10, 20, 24, 5, '#e8c468', 4);
            oval(0, -24, 14, 20, '#ffd868', 5);
          }, -0.35),
          frontArm: armTo('front', -112, pre ? -20 : -148, -24),
        });
      }],
    ]);

    if (!pre) {
      for (const it of EXPLODE_ITEMS) {
        const x = 580 + it.vx * boomU * 1.18;
        const y = 1480 + it.vy * boomU + 640 * boomU * boomU;
        const r = it.rot * boomU;
        if (it.kind === 'outfit') {
          drawFoldedOutfit(x, y, it.s, it.col, it.pat, r);
        } else if (it.kind === 'sock') {
          drawSock(x, y, it.s, r, it.col, it.pat);
        } else if (it.kind === 'dryer') {
          drawHairDryer(x, y, it.s, r, false, t);
        } else if (it.kind === 'shoe') {
          at(x, y, it.s, () => drawShoe(0, 0, 1, it.type, 1), r);
        }
      }
      for (let i = 0; i < ZIP_TEETH.length; i++) {
        const zt = ZIP_TEETH[i];
        const tx = 580 + Math.cos(zt.ang) * zt.sp * boomU;
        const ty = 1480 + Math.sin(zt.ang) * zt.sp * boomU + 220 * boomU * boomU;
        at(tx, ty, 1, () => box(-9, -6, 18, 12, 3, '#ffd25a', 3), zt.rot * boomU);
      }
    }
  });
}

function s09(t) {
  const lampHit = t >= B2.ceiling;
  const lampT = Math.max(0, t - B2.ceiling);
  const lampSway = lampHit
    ? Math.sin(lampT * 14) * Math.exp(-lampT * 3.1) * 0.24
    : Math.sin(t * 2.2) * 0.015;

  W(() => {
    cam(t, 12.80, 14.12, 1.0, 1.06, 1110, shakeAt(t, B2.ceiling, 0.3, 12));
    ctx.fillStyle = '#f2ebdc';
    ctx.fillRect(-440, -400, 1960, 2800);
    drawRadialGlow(540, 1120, 760, 'rgba(255,226,154,0.52)', 'rgba(255,220,145,0)');

    ctx.strokeStyle = 'rgba(130,115,98,0.16)';
    ctx.lineWidth = 6;
    for (let x = 140; x < 1000; x += 260) {
      line([[x, -400], [x, 2320]], 4, 'rgba(130,115,98,0.08)');
    }
    box(-440, -340, 524, 2680, 0, '#9686ba', 0);
    box(960, -340, 560, 2680, 0, '#9686ba', 0);
    box(-440, -340, 1960, 915, 0, '#9686ba', 0);
    box(-440, 1740, 1960, 620, 0, '#9686ba', 0);

    box(80, 550, 920, 1210, 12, '#e2d7c4', 8);
    box(106, 578, 868, 1154, 8, '#f4eee0', 6);
    line([[80, 550], [106, 578]], 6, '#141216');
    line([[1000, 550], [974, 578]], 6, '#141216');
    line([[80, 1760], [106, 1732]], 6, '#141216');
    line([[1000, 1760], [974, 1732]], 6, '#141216');

    for (const sk of CEIL_SOCKS) {
      const u = easeOut3(rango(t, sk.t0 - 0.14, sk.t0));
      if (u <= 0.01) continue;
      const landed = t >= sk.t0;
      const bounce = landed ? Math.max(0, 1 - rango(t, sk.t0, sk.t0 + 0.18)) : 0;
      const y = lerp(1960, sk.y, u);
      if (!landed) {
        line([[sk.x, y + 60], [sk.x, y + 210]], 10, 'rgba(255,255,255,0.65)');
      }
      drawDust(sk.x, sk.y, rango(t, sk.t0, sk.t0 + 0.36), 0.38, '248,244,234');
      drawSock(sk.x, y, sk.s * (1 + bounce * 0.22), sk.rot + (landed ? 0 : (1 - u) * 1.4), sk.col, sk.pat);
    }

    const slipU = rango(t, 13.06, 13.92);
    if (slipU > 0 && slipU < 1) {
      const sy = slipU < 0.45
        ? lerp(1920, 690, easeOut3(slipU / 0.45))
        : lerp(690, 1980, Math.pow((slipU - 0.45) / 0.55, 2));
      at(260 + Math.sin(slipU * 5) * 40, sy, 0.72, () => drawShoe(0, 0, 1, 'bunny', 1), slipU * 7.2);
    }

    ctx.save();
    ctx.translate(540, 1110);
    ctx.rotate(lampSway);
    disc(0, 0, 148, '#f0e2c4', 8);
    disc(0, 0, 126, '#fff8de', 5);
    disc(0, 0, 56, '#c89b4b', 7);
    disc(0, 0, 34, '#fffef0', 5);
    for (let i = 0; i < 6; i++) {
      const a = i * (Math.PI / 3);
      line([[Math.cos(a) * 68, Math.sin(a) * 68], [Math.cos(a) * 116, Math.sin(a) * 116]], 4, 'rgba(180,150,90,0.28)');
    }
    if (t >= B2.ceiling - 0.14) {
      const lu = easeOut3(rango(t, B2.ceiling - 0.14, B2.ceiling));
      drawSock(12, lerp(620, 30, lu), 1.38 * (lampHit ? 1 + Math.max(0, 1 - lampT / 0.2) * 0.22 : 1), lerp(0.1, -0.82, lu), '#ff6c96', 'stripe');
    }
    ctx.restore();
    drawDust(540, 1110, rango(t, B2.ceiling, B2.ceiling + 0.44), 0.72, '255,250,235');
  });
}

function s10(t) {
  const dropU = easeOut3(rango(t, B2.damn2 - 0.15, B2.damn2));
  const landed = t >= B2.damn2;
  const sq = landed ? Math.max(0, 1 - rango(t, B2.damn2, B2.damn2 + 0.18)) : 0;
  const z = lerp(1.03, 1.0, smooth(rango(t, 14.12, 14.5)));

  W(() => {
    applyCam(ctx, z, 540, 1220, shakeAt(t, B2.damn2, 0.22, 8));
    bedroom(t, true, '#182246');
    ctx.fillStyle = 'rgba(20,24,48,0.38)';
    ctx.fillRect(-440, -400, 1960, 2800);
    drawRadialGlow(540, 1340, 580, 'rgba(165,180,225,0.22)', 'rgba(120,135,190,0)');

    drawSock(885 + Math.sin(t * 2.1) * 20, lerp(580, 1790, rango(t, 14.14, 15.32)), 0.88, 0.5 + (t - 14.14) * 0.55, '#ffc94a', 'stripe');

    seat(540, 2095, 2.95, {
      ...dead(HIM),
      blink: 0,
      frontArm: { sx: -52, sy: -84, ex: -96, ey: -48, wx: -78, wy: -4 },
      backArm: { sx: 52, sy: -84, ex: 96, ey: -48, wx: 78, wy: -4 },
    });

    const sockY = lerp(520, 1205, dropU);
    drawSock(552, sockY, 1.56, 0.34, '#ff7096', 'dots');
    if (landed && sq > 0) {
      drawDust(545, 1220, 1 - sq, 0.42, '255,245,240');
    }

    [[190, 920], [820, 1080], [260, 1420], [790, 1510]].forEach(([lx, ly], i) => {
      const yy = ly + posMod((t - 14.12) * 32 + i * 24, 140);
      disc(lx, yy, 5 + (i % 2) * 2, 'rgba(255,255,255,0.28)', 0);
    });
  });
}

function s11(t) {
  const froze = t >= B2.freeze;
  const search = t >= B2.forgot - 0.08;
  const z = t < 16.82
    ? lerp(1.0, 1.07, smooth(rango(t, 15.22, 16.82)))
    : lerp(1.07, 1.38, smooth(rango(t, 16.82, 17.55)));
  const px = t < 16.82 ? 540 : lerp(540, 395, smooth(rango(t, 16.82, 17.45)));
  const py = t < 16.82 ? 1255 : lerp(1255, 1285, smooth(rango(t, 16.82, 17.45)));
  const shv = froze && !search ? { x: Math.sin(t * 78) * 3.5, y: 0 } : { x: 0, y: 0 };
  const shHit = shakeAt(t, B2.freeze, 0.28, 10);
  const sh = { x: shv.x + shHit.x, y: shv.y + shHit.y };

  const packShakeX = search ? Math.sin(t * 36) * 14 : 0;
  const packShakeY = search ? Math.cos(t * 42) * 10 : 0;
  const packX = 390 + packShakeX;
  const packY = 1485 + packShakeY;

  W(() => {
    applyCam(ctx, z, px, py, sh);
    drawCampWorld(t, true);

    drawByDepth([
      [1525, () => drawSuitcase(862, 1525, 0.56, { col: SUITCASE_PINK, tag: 'HER' })],
      [1538, () => drawSuitcase(984, 1538, 0.52, { col: SUITCASE_GOLD, sticker: true })],
      [1680, () => drawCampLog(228, 1680, 0.94)],
      [1682, () => drawCampLog(835, 1682, 0.96)],
      [1690, () => seat(835, 1592, 1.18, {
        ...HER,
        facing: -1,
        expr: 'happy',
        lookX: 0.4,
        blink: t > 16.5 && t < 16.66 ? 1 : 0,
        backArm: armTo('back', 84, -42, 22),
        holdBack: () => drawCampingMug(t),
        frontArm: armTo('front', -68, -28, 18),
        onBody: () => {
          ctx.strokeStyle = '#141216';
          ctx.lineWidth = 15;
          ctx.lineCap = 'round';
          [-26, 26].forEach(lx => {
            ctx.beginPath();
            ctx.moveTo(lx, 20);
            ctx.quadraticCurveTo(lx * 1.45, 58, lx * 1.25, 92);
            ctx.stroke();
            oval(lx * 1.25, 98, 14, 11, '#141216', 0);
          });
        },
      })],
      [1695, () => {
        if (froze && !search) {
          drawRadialGlow(235, 1315, 260, 'rgba(130,210,255,0.42)', 'rgba(130,210,255,0)');
          [-1, 1].forEach(d => {
            line([[235 + d * 140, 1235], [235 + d * 165, 1215]], 6, '#9be4ff');
            line([[235 + d * 145, 1300], [235 + d * 172, 1300]], 6, '#9be4ff');
          });
        }
        seat(235, 1594, 1.22, {
          ...HIM,
          expr: froze ? 'shock' : 'happy',
          lookX: search ? 1 : 0,
          lookY: search ? 0.5 : 0,
          sweat: froze ? 1 : 0,
          walkPhase: t * 1.8,
          bodyLean: search ? 0.08 : 0,
          frontArm: search
            ? armTo('front', 82, -52, -14)
            : armTo('front', -94, froze ? -136 : -40, -18),
          backArm: search
            ? armTo('back', 164, -52, 14)
            : armTo('back', 102, froze ? -136 : -40, 18),
          onBody: () => {
            ctx.strokeStyle = '#141216';
            ctx.lineWidth = 15;
            ctx.lineCap = 'round';
            [-26, 26].forEach(lx => {
              ctx.beginPath();
              ctx.moveTo(lx, 20);
              ctx.quadraticCurveTo(lx * 1.45, 58, lx * 1.25, 92);
              ctx.stroke();
              oval(lx * 1.25, 98, 14, 11, '#141216', 0);
            });
          },
        });
        if (search) {
          at(packX, packY, 0.72, () => {
            ctx.scale(1, -1);
            drawBackpack(0, 0, 1, { noShadow: true });
          }, Math.sin(t * 28) * 0.14);
          const mu = clamp((t - B2.forgot) / 1.1, 0, 1);
          drawDust(packX, packY + 150, rango(t, B2.forgot, B2.forgot + 0.55), 0.45, '210,205,190');
          line([[packX - 18, packY + 150 + mu * 130], [packX - 2, packY + 172 + mu * 130]], 6, '#4f8246');
          drawMoth(packX + 26 + mu * 120 + Math.sin(t * 8) * 18, packY + 150 - mu * 165, 1.1, t);
        }
      }],
    ]);

    if (t >= B2.toothbrush - 0.12) {
      const bu = pop(t, B2.toothbrush - 0.12, 0.28);
      at(535, 1085, bu, () => {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(-42, 10, 68, 56, 0, 0, Math.PI * 2);
        ctx.ellipse(26, -12, 74, 62, 0, 0, Math.PI * 2);
        ctx.ellipse(66, 20, 56, 48, 0, 0, Math.PI * 2);
        ctx.ellipse(-18, 28, 86, 52, 0, 0, Math.PI * 2);
        ctx.fill();
        ink(7);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(-10, 8, 98, 56, 0, 0, Math.PI * 2);
        ctx.fill();
        disc(-100, 92, 22, '#ffffff', 6);
        disc(-134, 130, 14, '#ffffff', 5);
        drawToothbrush(6, 10, 0.85, 0.42, '#3f8fb5');
        const xu = pop(t, B2.toothbrush, 0.22);
        if (xu > 0.01) {
          at(4, 4, xu, () => {
            line([[-52, -52], [52, 52]], 18, '#d7283a');
            line([[52, -52], [-52, 52]], 18, '#d7283a');
          });
        }
      });
    }

    if (froze && t < B2.freeze + 0.25) {
      ctx.fillStyle = `rgba(140,220,255,${0.26 * (1 - rango(t, B2.freeze, B2.freeze + 0.25))})`;
      ctx.fillRect(-440, -400, 1960, 2800);
    }
    drawNearGrass(t, CAMP_NIGHT.blade);
  });
}

function s12(t) {
  const openU = easeOutBack(rango(t, B2.opens - 0.16, B2.opens + 0.34));
  const openCl = clamp(openU, 0, 1.08);
  const popTwo = pop(t, B2.two2, 0.32);
  const z = lerp(1.0, 1.11, smooth(rango(t, 18.0, 20.08)));

  W(() => {
    applyCam(ctx, z, 540, 1210, shakeAt(t, B2.two2, 0.25, 9));
    fillSky([[0, '#2c1226'], [0.48, '#542240'], [1, '#261020']]);

    if (openCl > 0.05) {
      ctx.save();
      ctx.translate(540, 1280);
      ctx.rotate(t * 0.16);
      ctx.globalAlpha = Math.min(1, openCl * 0.9);
      ctx.fillStyle = '#ffe594';
      for (const a of GOLD_RAYS) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 1400, a, a + 0.22);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      drawRadialGlow(540, 1260, 620 * openCl, 'rgba(255,238,162,0.72)', 'rgba(255,210,110,0)');
    }

    at(540, 1345, 1, () => {
      box(-438, -280, 876, 560, 62, SUITCASE_PINK, 10);
      box(-404, -246, 808, 492, 46, '#b83c63', 8);
      box(-384, -226, 768, 452, 36, '#f6d2df', 6);
      ctx.strokeStyle = '#ffc94a';
      ctx.lineWidth = 8;
      ctx.setLineDash([14, 10]);
      ctx.beginPath();
      ctx.roundRect(-416, -258, 832, 516, 50);
      ctx.stroke();
      ctx.setLineDash([]);

      drawFoldedOutfit(-246, 130, 0.95, '#ffca4d', 'dots', -0.08);
      drawFoldedOutfit(-266, 20, 0.9, '#9b82cc', 'stripe', 0.06);
      drawSock(266, 148, 1.05, 1.35, '#3db8a8', 'stripe');
      drawHairDryer(284, 34, 0.68, 0.42, false, t);

      const lidH = Math.max(24, (1 - clamp(openU, 0, 1)) * 520);
      if (openU >= 0.98) {
        box(-416, -342, 832, 88, 40, '#c8426c', 9);
      }

      if (openCl > 0.1) {
        const rise = popTwo * 24;
        const sc = 1.48 * (1 + popTwo * 0.10);
        drawRadialGlow(0, -10 - rise, 260, 'rgba(255,248,185,0.6)', 'rgba(255,248,185,0)');
        box(-184, -18, 368, 166, 24, '#f5efe2', 7);
        box(-184, 28, 368, 32, 6, '#ffc94a', 5);
        drawToothbrush(-92, -6 - rise + Math.sin(t * 5) * 5, sc, -0.08, '#ff6c96');
        drawToothbrush(92, -6 - rise + Math.cos(t * 5) * 5, sc, 0.08, '#3f8fb5', 'HIM', 1);
      }

      if (openU < 0.98) {
        box(-426, -268, 852, lidH, 54, '#d94d78', 10);
        line([[-390, -268 + lidH - 18], [390, -268 + lidH - 18]], 10, '#ffc94a');
      }

      const gripY = openU < 0.98 ? -268 + lidH - 22 : -304;
      [-430, 430].forEach(hx => {
        const side = hx < 0 ? -1 : 1;
        at(hx, gripY, 1.32, () => {
          box(side < 0 ? -74 : 4, -22, 70, 56, 20, '#e2708a', 7);
          disc(0, 6, 30, '#f8d4ad', 7);
          oval(side * -14, -8, 16, 11, '#f8d4ad', 5);
        });
      });
    });

    if (openCl > 0.2) {
      [[-260, -260], [280, -280], [-360, 40], [340, -10], [0, -340]].forEach(([sx, sy], i) => {
        const pulse = 0.65 + 0.35 * Math.sin(t * 8 + i * 1.4);
        drawSparkleStar(540 + sx, 1280 + sy, (26 + (i % 2) * 14) * pulse * openCl, '#fff8bf', 3.5);
      });
    }
  });
}

function s13(t) {
  const slideU = easeOutBack(rango(t, B2.pillow - 0.32, B2.pillow + 0.06));
  const pillowBounce = Math.max(0, 1 - rango(t, B2.pillow + 0.04, B2.pillow + 0.34));
  const warm = t >= B2.pillow + 0.22;
  const marry = t >= B2.marry;
  const leanU = smooth(rango(t, B2.marry - 0.06, B2.marry + 0.36));
  const ringU = easeOutBack(rango(t, B2.marry - 0.08, B2.marry + 0.24));
  const pilX = lerp(575, 336, clamp(slideU, 0, 1.06));
  const pilY = 1545 - Math.sin(clamp(slideU, 0, 1) * Math.PI) * 52;
  const retU = smooth(rango(t, B2.pillow + 0.02, B2.pillow + 0.36));
  const herSlideX = lerp(Math.max(545, pilX + 116), 656, retU);
  const herSlideY = lerp(pilY + 8, 1532, retU);
  const z = lerp(1.0, 1.09, smooth(rango(t, 20.08, 22.4)));

  W(() => {
    applyCam(ctx, z, 540, 1275, shakeAt(t, B2.pillow, 0.22, 6));
    drawTentInterior(t);
    drawBackpack(86, 1665, 0.66, { noShadow: false });
    drawSuitcase(1002, 1668, 0.62, { col: SUITCASE_PINK, tag: 'HER' });

    drawSleepingBag(305, 1712, 326, '#5f7848', '#89a56e');
    drawSleepingBag(775, 1712, 326, '#e2708a', '#f5a4b8');

    drawByDepth([
      [1688, () => {
        seat(305, 1568, 1.32, {
          ...HIM,
          expr: warm ? 'happy' : 'shock',
          lookX: 1,
          blink: marry && t > B2.her + 0.12 && t < B2.her + 0.26 ? 1 : 0,
          bodyLean: leanU * 0.12,
          onBody: () => {
            ctx.strokeStyle = '#141216';
            ctx.lineWidth = 15;
            ctx.lineCap = 'round';
            [-28, 28].forEach(lx => {
              ctx.beginPath();
              ctx.moveTo(lx, 20);
              ctx.quadraticCurveTo(lx * 1.45, 58, lx * 1.15, 92);
              ctx.stroke();
              oval(lx * 1.15, 96, 14, 11, '#141216', 0);
            });
          },
          frontArm: armTo('front', -42, -16, 20),
          backArm: marry
            ? reachTo(305, 1568, 1.32, 1, 'back', 525, 1455, 14)
            : armTo('back', 84, -22, 18),
          holdBack: marry ? () => at(0, -14, 0.72, () => drawRingBox(0, 0, 1, clamp(ringU, 0, 1), t)) : null,
        });
      }],
      [1692, () => {
        drawPillow(pilX, pilY, 0.9, -0.05 + leanU * 0.08, 1 + pillowBounce * 0.16, 1 - pillowBounce * 0.14);
        drawDust(336, 1565, rango(t, B2.pillow, B2.pillow + 0.42), 0.35, '255,250,242');
        if (slideU > 0.75) {
          const hx = pilX - 110 + leanU * 14;
          const hy = pilY + 4;
          ctx.strokeStyle = '#141216';
          ctx.lineWidth = 15;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(234 + leanU * 10, 1472);
          ctx.quadraticCurveTo(212 + leanU * 10, 1528, hx, hy);
          ctx.stroke();
          disc(hx, hy, 17, '#f8d4ad', 6);
        }
      }],
      [1694, () => {
        seat(775, 1568, 1.32, {
          ...HER,
          facing: -1,
          expr: 'happy',
          lookX: 1,
          blink: marry && t > B2.her + 0.2 && t < B2.her + 0.36 ? 1 : 0,
          bodyLean: leanU * 0.12,
          onBody: () => {
            ctx.strokeStyle = '#141216';
            ctx.lineWidth = 15;
            ctx.lineCap = 'round';
            [-28, 28].forEach(lx => {
              ctx.beginPath();
              ctx.moveTo(lx, 20);
              ctx.quadraticCurveTo(lx * 1.45, 58, lx * 1.15, 92);
              ctx.stroke();
              oval(lx * 1.15, 96, 14, 11, '#141216', 0);
            });
          },
          backArm: marry
            ? reachTo(775, 1568, 1.32, -1, 'back', 612, 1345 + Math.sin(t * 7) * 10, 22)
            : reachTo(775, 1568, 1.32, -1, 'back', herSlideX, herSlideY, 16),
          holdBack: marry ? () => drawToothbrush(0, -14, 0.56, -0.18, '#ff6c96') : null,
          frontArm: marry
            ? reachTo(775, 1568, 1.32, -1, 'front', 935, 1345 + Math.cos(t * 7) * 10, -22)
            : armTo('front', -84, -30, -18),
          holdFront: marry ? () => drawToothbrush(0, -14, 0.56, 0.18, '#3f8fb5', 'HIM', -1) : null,
        });
      }],
    ]);

    if (marry) {
      hearts(t, 540, 1165, 6, 0.96);
    } else if (warm) {
      hearts(t, 440, 1210, 3, 0.72);
    }
  });
}

const CUTS2 = [
  [11.51, s08, 0.30, false],
  [12.80, s09, 0.08, false],
  [14.12, s10, 0.08, true],
  [15.22, s11, 0.30, false],
  [18.00, s12, 0.08, false],
  [20.08, s13, 0.30, false],
];

SCENES.push(...CUTS2.map(([start, fn, fade, cover], i) => ({
  start,
  end: CUTS2[i + 1] ? CUTS2[i + 1][0] + 0.32 : 22.4,
  fade,
  fn,
  cover,
})));

FLASHES.push(
  [B2.explodes, 0.28, 0.38],
  [B2.opens, 0.24, 0.24],
  [B2.marry, 0.22, 0.18]
);
