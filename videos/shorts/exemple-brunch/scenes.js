const WORDS_DATA = WORDS_JSON_PLACEHOLDER;

// ===== BEATS: every time comes from the voice =====
const B = {
  plans: say('plans'), brunch: say('brunch'), eleven: say('eleven'), idea: say('idea'), shower: say('showered'), iron: say('ironed') - 0.12, even: say('even') - 0.1, brow: say('eyebrow'), hair: say('hair'),
  sleep: say('fell') - 0.2, asleep: say('asleep'), damn1: say('damn'), call: say('call') - 0.1, nothing: say('nothing'), seventeen: say('seventeen'), times: say('times'),
  silent: say('her', 3) - 0.1, silentW: say('silent'), isNot: say('not') - 0.3, text: say('at') - 0.1, texts: say('texts'), omw: say('on', 1), lying: say('lying') - 0.2, literally: say('literally'), bed: say('bed') - 0.12,
  go: say('so') - 0.1, angry: say('angry'), says: say('says') - 0.2, five: say('five'), nine: say('now') - 0.4, nineW: say('nine'), both: say('both') - 0.2, dinner: say('dinner'), damn2: say('damn', 1), best: say('best'), end: say('send') + 0.15,
};

// ===== CAST: he overdresses for brunch and stays that way =====
const DATE = { ...HIM, outfit: 'suit', bodyCol: '#f4f7fb', trimCol: '#d7283a' };
const SLEEPY = { ...HER_BED, expr: 'sleep' };
const PINK = { sky: [[0, '#5a86c8'], [0.36, '#a9cfe6'], [0.54, '#ffe3d2'], [1, '#ffe9c4']], sun: '#fff6cf', glow: 'rgba(255,236,190,0.6)', cloud: 'rgba(255,255,255,0.8)', far: '#a3b8c9', hill: '#88b078', tree: '#5c9455', ground: '#a4c873', ground2: '#90b861', blade: '#2f5a34', blade2: '#76a150' };

// ===== PROPS =====
const duck = (x, y, s) => at(x, y, s, () => { oval(0, 0, 58, 36, '#ffc94a', 6); disc(34, -40, 27, '#ffc94a', 6); poly([[58, -44], [84, -36], [58, -28]], '#ff8a3a', 5); disc(40, -46, 4.5, '#141216', 0); });
const mobile = (s = 1) => at(0, 0, s, () => { box(-24, -62, 48, 92, 10, '#23202a', 5); box(-18, -54, 36, 72, 5, '#8fe0ff', 0); });
function pigeon(x, g, s, t) { at(x, g, s, () => { const b = Math.max(0, Math.sin(t * 7)) * 8; line([[-10, -20], [-10, 0]], 6, '#d7604a'); line([[14, -20], [14, 0]], 6, '#d7604a'); poly([[-60, -70], [-120, -40], [-56, -36]], '#6f7686', 6); oval(0, -58, 66, 44, '#8f97a8', 7); oval(-10, -58, 40, 26, '#6f7686', 5); at(46 + b, -112 + b * 0.5, 1, () => { box(-22, 0, 36, 50, 14, '#5f9a8a', 0); disc(0, 0, 31, '#8f97a8', 7); poly([[26, -6], [54, 4], [26, 12]], '#ffb04a', 5); disc(8, -6, 9, '#ff8a3a', 4); disc(9, -6, 3.5, '#141216', 0); }); }); }
function cafe(t, late) { drawRoom(t, { wall: '#c98d6b', panel: '#7d4b3a', rail: '#a9684a', floor: '#8a5a44', glow: 'rgba(255,225,160,0.5)' }); drawWindow(540, 690, 560, 400, late ? '#8d9db3' : '#a9dcee', '#4f7a6a'); if (!late) disc(420, 790, 44, '#fff2b8', 0); else for (let i = 0; i < 16; i++) { const x = 330 + (i * 89) % 420, y = 700 + posMod(t * 900 + i * 131, 350); line([[x, y], [x - 6, y + 30]], 5, '#d5e2f0'); } [70, 1010].forEach(x => { drawLamp(x, 520, t, '#4f7a6a'); }); }
function shirt(s) { at(0, 0, s, () => { poly([[-60, -60], [-24, -76], [24, -76], [60, -60], [112, -8], [78, 24], [60, 8], [60, 84], [-60, 84], [-60, 8], [-78, 24], [-112, -8]], '#f4f7fb', 7); poly([[-24, -76], [0, -40], [24, -76]], '#dfe6ef', 5); line([[0, -40], [0, 80]], 4, '#141216'); }); }

// ===== SCENES =====
// 1. The pinky promise in the park
function s01(t) {
  const hi = t > B.plans, u = easeOut3(rango(t, 0, 0.42)), h = hi ? hop(t, 9, 34) : 0;
  W(() => { cam(t, 0, 1.9, 1.3, 1.08, 1330, shakeAt(t, 0.4, 0.35, 14)); drawLand(t, PINK, { sunX: 540, sunY: 700 }); if (t < 0.5) drawStreaks(t, 0.8 * (1 - u), 1);
    drawByDepth([[1690, () => who(lerp(130, 330, u), 1690 - h, 1.45, { ...HIM, expr: 'happy', lookX: 1, moving: u < 1, walkPhase: t * 20, backArm: armTo('back', 128, hi ? -200 : -120), frontArm: armTo('front', hi ? -120 : -90, hi ? -190 : -30) })],
      [1691, () => who(lerp(950, 750, u), 1690 - (hi ? hop(t, 9, 34, 0.6) : 0), 1.45, { ...HER, facing: -1, expr: 'happy', lookX: 1, moving: u < 1, walkPhase: t * 20, backArm: armTo('back', 128, hi ? -200 : -120), frontArm: armTo('front', hi ? -120 : -90, hi ? -190 : -30) })]]);
    drawDust(330, 1700, rango(t, 0.3, 1.0), 1, '210,225,170'); drawDust(750, 1700, rango(t, 0.3, 1.0), 1, '210,225,170'); if (hi) { hearts(t, 540, 1180, 5, 0.9); drawConfetti(t, B.plans); } drawNearGrass(t, PINK.blade); });
}
// 2. She is VERY excited, in writing
function s02(t) {
  const r = 0.03 * Math.sin(t * 3), k = shakeAt(t, B.idea, 0.35, 12);
  W(() => { cam(t, B.brunch - 0.2, B.shower, 1.0, 1.07, 990, k); drawBurst(t, '#e2708a', '#ea859b', 540, 1150); [[110, 800], [980, 960], [120, 1500], [960, 1560]].forEach(([x, y], i) => heart(x, y + Math.sin(t * 3 + i) * 24, 1.2, i % 2 ? '#ffd0da' : '#fff', r * 4));
    phone(540, 1150 + 700 * (1 - easeOut3(rango(t, B.brunch - 0.25, B.brunch + 0.1))), 1.32, r, () => { chatTop('Her ♥'); let y = 186; y += chatMsg(y, ['BRUNCH!!!'], false, pop(t, B.brunch, 0.25)) + 18; y += chatMsg(y, ['11 a.m. SHARP'], false, pop(t, B.eleven, 0.25)) + 18; y += chatMsg(y, ['do NOT be late'], false, pop(t, B.eleven + 0.45, 0.25)) + 18; y += chatMsg(y, ['my best idea', 'EVER'], false, pop(t, B.idea, 0.25)) + 18; chatMsg(y, ['yes ma\'am'], true, pop(t, B.idea + 0.28, 0.2)); }); });
}
// 3. Shower, then the shirt
function s03(t) {
  if (t < B.iron) return W(() => { cam(t, B.shower - 0.4, B.iron, 1.12, 1.2, 1220);
    ctx.fillStyle = '#7fc4c9'; ctx.fillRect(-440, -400, 1960, 2800); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 6; ctx.beginPath(); for (let i = -4; i < 16; i++) { ctx.moveTo(i * 120, -400); ctx.lineTo(i * 120, 2300); ctx.moveTo(-440, i * 120 + 300); ctx.lineTo(1520, i * 120 + 300); } ctx.stroke();
    line([[800, 640], [800, 720], [640, 720]], 22, '#141216'); line([[800, 640], [800, 720], [640, 720]], 12, '#c3ccd4'); poly([[570, 780], [710, 780], [680, 722], [600, 722]], '#c3ccd4', 7);
    seat(540, 1480, 1.5, { ...HIM, outfit: 'none', bodyCol: '#f8d4ad', expr: Math.sin(t * 16) > 0 ? 'shock' : 'happy', bodyLean: Math.sin(t * 8) * 0.08, frontArm: armTo('front', -78, -240 + Math.sin(t * 22) * 14, 40), backArm: armTo('back', 90, -170), holdBack: () => { box(-20, -96, 40, 90, 14, '#ff8fa0', 6); disc(0, -100, 25, '#5a6270', 6); } });
    [[-70, -330], [-20, -368], [40, -352], [84, -318]].forEach(([x, y], i) => disc(540 + x * 1.5, 1480 + y * 1.5 + Math.sin(t * 9 + i) * 6, 44, '#fff', 5)); ctx.strokeStyle = 'rgba(230,250,255,0.9)'; ctx.lineWidth = 7; for (let i = 0; i < 20; i++) { const u = posMod(t * 2.4 + i * 0.37, 1), x = 580 + ((i * 53) % 130); ctx.beginPath(); ctx.moveTo(x - u * 60, 790 + u * 640); ctx.lineTo(x - 5 - u * 60, 832 + u * 640); ctx.stroke(); }
    box(-200, 1400, 1480, 1100, 60, '#fff', 10); for (let i = 0; i < 9; i++) disc(60 + i * 125, 1400 - Math.abs(Math.sin(i * 2.1)) * 26, 52, '#f3fbff', 5); duck(250 + Math.sin(t * 4) * 14, 1326, 1.2); [0, 1].forEach(i => W(() => { ctx.globalAlpha = 0.9; word(i ? '♪' : '♫', 250 + i * 580, 980 - posMod(t * 160 + i * 60, 160), 110, '#fff'); })); });
  const k = Math.sin(t * 13), x = 640 + k * 90;
  W(() => { cam(t, B.iron, B.even, 1.08, 1.18, 1260); drawRoom(t, { wall: '#5f8f9a', panel: '#4b6f7a', rail: '#7fb0ba', floor: '#a87c5c' }); drawWindow(900, 740, 200, 260, '#a9dcee', '#e8d9b8');
    who(360, 1640, 1.42, { ...HIM, outfit: 'none', bodyCol: '#f8d4ad', expr: 'grumpy', lookX: 1, lookY: 1, bodyLean: 0.08 + k * 0.03, backArm: reachTo(360, 1640, 1.42, 1, 'back', x, 1350, -20), frontArm: armTo('front', -84, -20), onBody: () => poly([[-66, 0], [66, 0], [70, 86], [-70, 86]], '#ffffff', 7) });
    line([[470, 1760], [800, 1450]], 20, '#141216'); line([[810, 1760], [480, 1450]], 20, '#141216'); box(330, 1420, 640, 40, 20, '#c3ccd4', 8); at(700, 1404, 1, () => { ctx.scale(1.5, 0.34); shirt(1); }); at(x, 1378, 1.15, () => { poly([[-70, 0], [-60, -46], [20, -58], [84, 0]], '#d7283a', 7); line([[-44, -56], [-34, -92], [30, -92], [36, -58]], 13, '#141216'); }); [0, 1, 2, 3].forEach(i => { const u = posMod(t * 1.2 + i / 4, 1); ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - u)})`; ctx.beginPath(); ctx.arc(x + 30 + (i - 1.5) * 40, 1340 - u * 260, 26 + u * 50, 0, 7); ctx.fill(); }); });
}
// 4. Extreme close-up: the one weird eyebrow hair
function s04(t) {
  const pull = smooth(rango(t, B.even + 0.35, B.hair)), out = t > B.hair, tx = lerp(760, 905, pull), ty = lerp(1165, 1172, pull);
  W(() => { cam(t, B.even, B.hair, 1.0, 1.14, 1100, shakeAt(t, B.hair, 0.4, 20)); drawRoom(t, { wall: '#7fc4c9', panel: '#5fa3a8', floor: '#e6eef0' }); box(60, 620, 960, 1060, 80, '#e8d9b8', 10); box(100, 660, 880, 980, 60, '#cfeef2', 8); poly([[180, 1500], [520, 700], [620, 700], [280, 1500]], 'rgba(255,255,255,0.35)', 0);
    at(520, 1190, 3.35, () => { ctx.rotate(out ? 0.06 : pull * 0.05 + Math.sin(t * 40) * 0.006 * pull); drawCuteHead({ ...HIM, expr: out ? 'shock' : 'grumpy', lookX: 1, lookY: -1, sweat: out ? 0 : 1, walkPhase: t }); });
    if (out) { const u = rango(t, B.hair, B.hair + 0.4); disc(700, 1260 + u * 90, 22, '#72dcff', 6); for (let i = 0; i < 8; i++) line([[655 + Math.cos(i * 0.8) * (60 + u * 60), 1130 + Math.sin(i * 0.8) * (60 + u * 60)], [655 + Math.cos(i * 0.8) * (100 + u * 110), 1130 + Math.sin(i * 0.8) * (100 + u * 110)]], 11, '#ffc94a'); }
    const hx = out ? 800 : 655, hy = out ? 900 : 1146; ctx.strokeStyle = '#141216'; ctx.lineWidth = 10; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const v = i / 40, w = (1 - pull) * 34 + 8; const px = lerp(hx, out ? 850 : tx, v) + Math.sin(v * 15) * w * v, py = lerp(hy, out ? 800 : ty, v) + Math.cos(v * 15) * w * v; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    at(out ? 850 : tx, out ? 800 : ty, 1, () => { line([[0, 0], [90, -70], [260, -150]], 26, '#141216'); line([[0, 0], [90, -70], [260, -150]], 14, '#c3ccd4'); line([[4, 10], [130, -20], [270, -110]], 26, '#141216'); line([[4, 10], [130, -20], [270, -110]], 14, '#dfe6ea'); disc(240, -126, 62, '#f8d4ad', 13); }); });
  if (out) stamp(t, B.hair, 'WORTH IT', '#7bea8a');
}
// 5. Meanwhile
function s05(t) {
  W(() => { cam(t, B.sleep, B.damn1, 1.0, 1.05, 1290, shakeAt(t, B.asleep, 0.4, 13)); bedroom(t); box(36, 1430, 190, 250, 10, '#8a5a38', 8); W(() => { const r = Math.sin(t * 60) * 5; ctx.translate(r, -Math.abs(r)); alarmClock(130, 1430, 0.62, '11:00', 'AM'); }); [-1, 1].forEach(d => { const a = posMod(t * 3, 1); ctx.strokeStyle = `rgba(255,201,74,${1 - a})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(130, 1384, 105 + a * 60, d > 0 ? -0.9 : Math.PI + 0.3, d > 0 ? -0.3 : Math.PI + 0.9); ctx.stroke(); });
    bedSide(655, 1700, 0.94, t, [{ ...SLEEPY }], { cover: '#e2708a', over: () => { oval(-150, -234, 12, 17 + Math.sin(t * 3) * 5, '#8fe0ff', 5); } }); zzz(t, 540, 1280, 1.25); });
}
// 6. Damn. Nothing moves except one petal.
function s06(t) {
  const f = rango(t, B.damn1 + 0.05, B.call + 0.1);
  W(() => { cam(t, B.damn1 - 0.45, B.call, 1.0, 1.12, 1120); cafe(t); drawTable(540, 1900, 1100, 330, '#f5efe2');
    seat(540, 1560, 2.05, { ...dead(DATE), blink: 0, backArm: armTo('back', 96, -70), holdBack: () => flowers(0.8, 0.35), frontArm: armTo('front', -84, 0) }); oval(780 + Math.sin(f * 9) * 40, 1290 + f * 270, 20, 12, LOVE, 5, f * 6); box(-200, 1610, 1500, 700, 0, '#f5efe2', 9); });
}
// 7. Seventeen calls. The pigeon arrives first.
function s07(t) {
  const many = t > B.seventeen - 0.25, n = many ? Math.min(17, 2 + Math.floor(rango(t, B.seventeen - 0.25, B.times + 0.25) * 15.99)) : 1, late = rango(t, B.seventeen, B.times + 0.3);
  W(() => { cam(t, B.call, B.silent, 1.0, 1.08, 1230, many ? { x: Math.sin(t * 50) * 2, y: 0 } : null); cafe(t, late > 0.5);
    box(916, 1270, 36, 560, 8, '#6c472c', 7); box(720, 1500, 230, 32, 8, '#8a5a38', 7); line([[742, 1530], [742, 1826]], 22, '#141216'); line([[742, 1530], [742, 1826]], 12, '#8a5a38');
    if (many) pigeon(830, lerp(1000, 1500, easeOut3(rango(t, B.seventeen - 0.1, B.seventeen + 0.3))), 1.35, t);
    seat(290, 1560, 1.55, { ...(t > B.nothing ? dead(DATE) : { ...DATE, expr: 'happy' }), lookX: 1, sweat: many ? 1 : 0, walkPhase: t, backArm: armTo('back', 98, -196, 40), holdBack: () => mobile(0.9), frontArm: armTo('front', -84, 0) });
    poly([[-90, 1640], [730, 1640], [770, 1960], [-130, 1960]], '#e6dccb', 8); [60, 230, 400, 570].forEach(x => line([[x, 1690], [x - 10, 1960]], 6, 'rgba(20,18,22,0.12)')); oval(320, 1640, 410, 52, '#f5efe2', 8);
    at(560, 1632, 1.15, () => { box(-26, -80, 52, 80, 10, '#8fe0ff', 6); W(() => { ctx.translate(0, -70); flowers(0.75, late); }); }); at(290, 1644, 1.1, () => { oval(0, 0, 92, 18, '#fff', 6); [0, 1, 2].forEach(i => oval(0, -14 - i * 20, 68, 13, '#e0a458', 5)); box(-16, -76, 32, 18, 5, '#ffe28a', 5); }); });
  if (t > B.nothing && !many) badge(t, B.nothing, 'VOICEMAIL', '#ffffff', 76); else if (many) drawBadgeBox(540, 540, [{ text: `CALL ${n}`, font: "800 92px 'Figtree', sans-serif", size: 92, color: n > 16 ? '#ff6a5a' : '#ffc94a' }], { shadow: true, minW: 420, scale: 1 + 0.12 * (1 - posMod(rango(t, B.seventeen - 0.25, B.times + 0.25) * 15.99, 1)) * (n < 17 ? 1 : 0) });
}
// 8. The phone is quiet. She is a tractor.
function s08(t) {
  const loud = t > B.isNot, q = loud ? Math.sin(t * 13) : 0, sh = loud ? { x: Math.sin(t * 70) * 6, y: Math.cos(t * 83) * 6 } : null;
  W(() => { cam(t, loud ? B.isNot : B.silent, loud ? B.text : B.isNot, 1.0, loud ? 1.12 : 1.05, loud ? 1180 : 1010, sh); 
    if (!loud) { ctx.fillStyle = '#e2708a'; ctx.fillRect(-440, -400, 1960, 2800); ctx.fillStyle = 'rgba(255,255,255,0.14)'; for (let i = 0; i < 40; i++) heart(-200 + (i % 8) * 200 + (Math.floor(i / 8) % 2) * 100, 560 + Math.floor(i / 8) * 280, 0.6, 'rgba(255,255,255,0.25)', 0, 0);
      phone(540, 1160, 1.28, -0.08, () => { ctx.fillStyle = '#2c3560'; ctx.fillRect(0, 0, 388, 828); word('11:47', 194, 170, 104, '#fff'); word('Saturday', 194, 250, 36, '#c9d2f5'); box(22, 330, 344, 150, 28, '#f5efe2', 5); word('17 missed calls', 194, 382, 42, '#d7283a'); word('Him ♥', 194, 436, 38, '#141216'); W(() => { ctx.translate(194, 640); oval(0, 0, 76, 76, 'rgba(255,255,255,0.14)', 0); poly([[-34, 24], [-26, -12], [-14, -36], [14, -36], [26, -12], [34, 24]], '#fff', 0); disc(0, 34, 9, '#fff', 0); line([[-52, -52], [52, 52]], 11, '#ff6a5a'); }); }); }
    else { bedroom(t); for (let i = 0; i < 4; i++) { const a = posMod(t * 1.6 + i / 4, 1); ctx.strokeStyle = `rgba(255,255,255,${0.7 * (1 - a)})`; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(500, 1290, 190 + a * 640, 0, 7); ctx.stroke(); }
      box(-440, 1440, 1960, 900, 0, '#f5efe2', 9); oval(470, 1420, 480, 190, '#ffffff', 10, -0.04); at(470, 1210, 2.2, () => { ctx.rotate(-0.12 + q * 0.02); W(() => { ctx.translate(0, 214); bedBody(SLEEPY); }); drawCuteHead(SLEEPY); SLEEPY.onHead(); ctx.fillStyle = '#731b26'; ctx.beginPath(); ctx.ellipse(0, 40, 21 + q * 4, 25 + q * 9, 0, 0, 7); ctx.fill(); ink(5); ctx.stroke(); oval(0, 54 + q * 7, 12, 8, '#ff7b8a', 0); }); ctx.fillStyle = '#e2708a'; ctx.beginPath(); ctx.moveTo(-440, 1700); ctx.quadraticCurveTo(500, 1560 - q * 20, 1520, 1640); ctx.lineTo(1520, 2400); ctx.lineTo(-440, 2400); ctx.closePath(); ctx.fill(); ink(10); ctx.stroke(); at(500, 1681, 2.2, () => { drawCuteStickArm(-50, -88, -112, -20, -40, 14 - q * 4, '#f8d4ad'); drawCuteStickArm(56, -88, 112, -24, 40, 6 - q * 4, '#f8d4ad'); }); } });
  if (loud) at(545 + q * 4, 545, pop(t, B.isNot, 0.25) * (1 + q * 0.05), () => { ctx.font = "800 118px 'Figtree', sans-serif"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = '#141216'; ctx.strokeText('GRRRRZZZK', 0, 0); ctx.fillStyle = '#ffc94a'; ctx.fillText('GRRRRZZZK', 0, 0); }, -0.04);
}
// 9. Two p.m.
function s09(t) {
  W(() => { cam(t, B.text, B.lying, 1.0, 1.06, 1000, shakeAt(t, B.omw, 0.4, 14)); drawBurst(t, '#3f6f8f', '#4a7d9e', 540, 1150);
    phone(540, 1160, 1.32, -0.02, () => { chatTop('Her ♥'); word('2:00 PM', 194, 184, 30, '#8a8078'); let y = 212; ['i\'m here :)', 'hello?', 'there is a pigeon', 'it ate my food'].forEach((m, i) => { y += chatMsg(y, [m], true) + 12; }); if (t < B.omw) { box(22, y + 6, 130, 72, 32, '#fff', 5); [0, 1, 2].forEach(i => disc(56 + i * 31, y + 42 - Math.max(0, Math.sin(t * 9 - i)) * 9, 8, '#8a8078', 0)); } else chatMsg(y + 6, ['omw!!! 5 min'], false, pop(t, B.omw, 0.25)); }); });
}
// 10. She's lying. Literally. In bed. (three steps back)
function s10(t) {
  const st = t < B.literally ? 0 : t < B.bed ? 1 : 2, z = [2.2, 1.55, 1.0][st], t0 = [B.lying, B.literally, B.bed][st];
  W(() => { applyCam(ctx, z * lerp(1.05, 1, easeOut3(rango(t, t0, t0 + 0.2))), [520, 530, 540][st], [1300, 1310, 1180][st], shakeAt(t, t0, 0.3, 9)); bedroom(t);
    bedSide(655, 1660, 0.94, t, [{ ...HER_BED, expr: 'happy', lookX: 1, arm: [40, -220, -6, -350, () => W(() => { ctx.translate(10, -16); ctx.rotate(0.2); mobile(1); })] }], { cover: '#e2708a' }); if (st === 2) { box(36, 1410, 190, 250, 10, '#8a5a38', 8); alarmClock(130, 1410, 0.62, '2:00', 'PM'); } });
  if (st === 2) stamp(t, B.bed, 'ON HER WAY', '#ff6a5a');
}
// 11. Angry walk
function s11(t) {
  const st = Math.max(0, Math.sin(t * 13)), sc = (t - B.go) * 760;
  W(() => { cam(t, B.go, B.says, 1.02, 1.14, 1290, { x: 0, y: st * 9 }); fillSky(DUSK.sky); drawSun(t, 800, 800, 70, DUSK.sun, DUSK.glow); drawClouds(t, DUSK.cloud);
    for (let i = 0; i < 9; i++) { const x = posMod(i * 330 - sc * 0.5, 2970) - 700, h = 420 + (i * 97) % 260; box(x, 1400 - h, 300, h + 20, 6, ['#a8604f', '#c98d6b', '#7d6a8f', '#5f7f8a'][i % 4], 8); for (let k = 0; k < 6; k++) box(x + 40 + (k % 2) * 130, 1440 - h + Math.floor(k / 2) * 130, 84, 84, 6, (i + k) % 3 ? '#ffe28a' : '#4b4560', 6); }
    ctx.fillStyle = '#8d8794'; ctx.fillRect(-440, 1410, 1960, 1000); line([[-440, 1410], [1520, 1410]], 8, '#141216'); ctx.strokeStyle = 'rgba(20,18,22,0.25)'; ctx.lineWidth = 7; ctx.beginPath(); for (let i = 0; i < 9; i++) { const x = posMod(i * 260 - sc, 2340) - 500; ctx.moveTo(x, 1410); ctx.lineTo(x - 190, 2330); } ctx.stroke();
    who(510, 1700, 1.62, { ...DATE, expr: 'angry', lookX: 1, moving: true, walkPhase: t * 13, bodyLean: 0.14, backArm: armTo('back', 120, -70 + st * 24), holdBack: () => W(() => { ctx.rotate(0.5); flowers(0.95, 1); }), frontArm: armTo('front', -104, -30 - st * 20) });
    [-1, 1].forEach(d => { for (let i = 0; i < 3; i++) { const u = posMod(t * 2 + i / 3 + (d > 0 ? 0.15 : 0), 1); ctx.fillStyle = `rgba(255,255,255,${0.8 * (1 - u)})`; ctx.beginPath(); ctx.arc(590 + d * (165 + u * 130), 1090 - u * 70, 16 + u * 34, 0, 7); ctx.fill(); } }); drawDust(420, 1706, posMod(t * 2.07, 1), 0.7, '190,180,190'); });
}
// 12. Five minutes
function s12(t) {
  const soft = t > B.five + 0.25, lift = easeOutBack(rango(t, B.five - 0.15, B.five + 0.2));
  W(() => { cam(t, B.says, B.nine, 1.0, 1.06, 1260); bedroom(t, false, '#ffb27a');
    who(875, 1560, 1.28, { ...DATE, facing: -1, expr: soft ? 'shock' : 'angry', lookX: 1, lookY: 1, backArm: armTo('back', soft ? 70 : 104, soft ? -10 : -70), holdBack: () => W(() => { ctx.rotate(soft ? 1.6 : 0.4); flowers(0.8, 1); }), frontArm: armTo('front', soft ? -78 : -100, soft ? 0 : -30, soft ? 22 : 60) });
    bedSide(470, 1740, 1.08, t, [{ ...HER_BED, expr: 'happy', lookX: 1, lookY: -1, blink: Math.sin(t * 5) > 0.7 ? 1 : 0, arm: [10, -210, lerp(20, 150, lift), lerp(-250, -368, lift)] }], { cover: '#e2708a', under: () => { W(() => { ctx.fillStyle = '#c9566f'; ctx.beginPath(); ctx.moveTo(-60, -200); ctx.quadraticCurveTo(90, -260 - lift * 150, 300, -250 - lift * 130); ctx.quadraticCurveTo(330, -160, 380, -100); ctx.lineTo(-40, -100); ctx.closePath(); if (lift > 0.02) { ctx.fill(); ink(8); ctx.stroke(); } }); } }); });
  bubble(400, 850, pop(t, B.five, 0.25), '5 minutes', 250, 1060, { size: 84 });
}
// 13-15. Nine p.m., damn, best brunch ever: same bed, only the faces change
function s13(t) {
  const dm = t > B.damn2 - 0.08, bst = t > B.best - 0.05, lean = smooth(rango(t, B.best, B.best + 0.35)), gr = t > B.dinner - 0.1 && !dm;
  const him = bst ? { ...DATE, expr: 'happy', lookX: 1, blink: t > B.best + 0.45 ? 1 : 0, rot: 0.1, dx: 30 * lean } : dm ? { ...dead(DATE) } : { ...DATE, expr: 'sleep', rot: -0.1 };
  W(() => { const z = dm && !bst ? 1.5 : 1.02 + 0.06 * rango(t, bst ? B.best : B.nine, bst ? B.end : B.damn2); applyCam(ctx, z, dm && !bst ? 400 : 540, dm && !bst ? 1040 : 1000, shakeAt(t, gr ? B.dinner - 0.1 : -9, 0.45, 13)); fillSky([[0, '#1b2347'], [1, '#2a3058']]); drawRadialGlow(860, 620, 700, 'rgba(160,180,255,0.28)', 'rgba(160,180,255,0)');
    bedTop(t, [him, { ...SLEEPY, rot: bst ? lerp(0.12, -0.32, lean) : 0.12, dx: -120 * lean, dy: 14 * lean }], { cover: '#c9566f', y: 1010, over: () => { W(() => { ctx.translate(560, 1830); ctx.rotate(1.2); flowers(1.1, 1); }); if (gr) bubble(600, 1560, pop(t, B.dinner - 0.1, 0.2) * (1 + Math.sin(t * 40) * 0.03), 'GRRROWL', 400, 1390, { size: 78, col: '#ffe28a' }); } });
    if (!dm) zzz(t, 380, 850, 1.1, -1); if (!bst) zzz(t + 0.3, dm ? 830 : 800, 850, 1.1); if (bst) hearts(t, 540, 900, 5, 1.1); ctx.fillStyle = `rgba(12,18,52,${bst ? 0.12 : 0.3})`; ctx.fillRect(-500, -500, 2100, 3000); });
  if (!dm) at(540, 560, pop(t, B.nineW - 0.05, 0.3), () => alarmClock(0, 60, 1.05, '9:00', 'PM'));
}
const CUTS = [[0, s01], [B.brunch - 0.2, s02], [B.shower - 0.3, s03], [B.even - 0.12, s04], [B.sleep, s05], [B.damn1 - 0.4, s06], [B.call - 0.05, s07], [B.silent, s08], [B.text, s09], [B.lying, s10], [B.go, s11], [B.says - 0.05, s12], [B.nine - 0.05, s13]];
// Comedy cuts: hard and fast (0.08 s), slow fade only for the time jump to nine p.m.
const SCENES = CUTS.map(([start, fn], i) => ({ start, end: CUTS[i + 1] ? CUTS[i + 1][0] + 0.32 : B.end, fade: i === 0 ? 0 : fn === s13 ? 0.3 : 0.08, fn, cover: fn === s06 }));
const FLASHES = [[B.hair, 0.25, 0.3], [B.asleep, 0.25, 0.2], [B.bed, 0.25, 0.2]];
