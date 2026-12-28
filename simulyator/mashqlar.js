// Darslar uchun kichik mashq maydonlari: har biri bitta ko'nikmani tekshiradi.
// Topshiriq turi 'mission' (tekshiruvi app.js da):
//   points/radius  — tartib bilan o'tiladigan nuqtalar
//   stop           — oxirida 1 s turish sharti: zone (by: 'robot' | 'sensor'), dist [min, max] sm, heading gradus
//   noTouch, straight, maxPower, bounds, bump, arc (nuqtalar tugaguncha joyida burilmaydi) — yo'l davomidagi shartlar
//   screen         — ekrandagi oxirgi son to'g'ri bo'lishi kerak
//   survive        — to'siqqa tegmay yurish: secs soniya, kamida path metr; boxIn — yuk (i) kerakli zonada
//   rounds         — dastur ketma-ket shuncha xil variantda o'tishi kerak (tasodifan to'g'ri kelmasin)
//   needs          — dasturda ishlatilishi shart bo'lgan bloklar (NEEDS, app.js)
// variants — har ishga tushirishda o'zgaradigan qism: vaqtni yodlab o'tib bo'lmaydi, sensor kerak.
import { PX, LINE_W, OVAL, roundedRectTrack, blackLine, followLine, zone, startMark, num, blk, chain, print, program, forever, steer, moveFor, turn, stop, untilDistance } from './fields.js';

const val = (type, port) => ({ block: blk(type, port ? { fields: { PORT: port } } : {}) });
const wait = s => blk('robot_wait', { inputs: { SECS: num(s) } });
const until = cond => blk('robot_wait_until', { inputs: { COND: { block: cond } } });
const untilColor = c => until(blk('sensor_color_is', { fields: { COLOR: c, PORT: '3' } }));
const repeat = (n, ...body) => blk('controls_repeat_ext', { inputs: { TIMES: num(n), DO: { block: chain(body) } } });
const times = (a, n) => ({ block: blk('math_arithmetic', { fields: { OP: 'MULTIPLY' }, inputs: { A: a, B: num(n) } }) });

const GREEN = '#2da44e', RED = '#d1242f', BLUE = '#1f6feb', BLACK = '#111111', GREY = '#57606a';
const box = (x, z, w, h = w) => ({ x0: x - w / 2, x1: x + w / 2, z0: z - h / 2, z1: z + h / 2 });
const post = (x, z) => ({ x, z, hx: 0.03, hz: 0.03 });

function dashed(g, X, Z, pts, close) {
  g.strokeStyle = '#c4cbd3'; g.lineWidth = 6; g.setLineDash([24, 16]);
  g.beginPath(); pts.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z))));
  if (close) g.closePath();
  g.stroke(); g.setLineDash([]);
}
function label(g, X, Z, x, z, text, size = 26, color = GREY) {
  g.fillStyle = color; g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, X(x), Z(z));
}

// ---------- 2-modul uchun shakllar ----------
const TRI = [[0.3, 0], [0.1, -0.346], [-0.1, 0]];
const HEX = [[0.15, 0], [0.275, 0.2165], [0.15, 0.433], [-0.1, 0.433], [-0.225, 0.2165], [-0.1, 0]];
const xz = ([x, z]) => ({ x, z });

// ---------- Har safar o'zgaradigan maydonlar ----------
const wallAt = x => ({ walls: [{ x, z: 0, hx: 0.01, hz: 0.3 }] });
const LINE = 0.05;
const lineAt = (x, task) => ({
  draw(g, X, Z) {
    zone(g, X, Z, { x0: x - LINE / 2, x1: x + LINE / 2, z0: -0.35, z1: 0.35 }, BLACK);
    startMark(g, X, Z, -0.7, 0.1);
  },
  task: { ...task, stop: { zone: { x0: x - LINE / 2, x1: x + LINE / 2, z0: -0.35, z1: 0.35 }, by: 'sensor', name: 'qora chiziq' } },
});
const LINE_TASK = {
  type: 'mission', limit: 40, needs: ['rang'],
  title: 'Qora chiziqda to\'xtash',
  text: 'Oldinga yuring va rang sensori qora chiziqni ko\'rganda to\'xtang. Chiziq har ishga tushirishda boshqa joyda bo\'ladi (40 soniya).',
};
const TIMER_TASK = {
  type: 'mission', limit: 40, needs: ['taymer', 'rang'], screen: { tol: 4 },
  title: 'Noma\'lum masofani o\'lchash',
  text: 'Qora chiziqqacha 40% quvvatda yurib to\'xtang va bosib o\'tilgan masofani (sm) taymer yordamida hisoblab, ekranga chiqaring. Xato 4 sm dan oshmasin. Chiziq har safar boshqa joyda.',
};
const COLOR_TASK = {
  type: 'mission', limit: 60, radius: 0.1, needs: ['rang'],
  title: 'Rang — buyruq',
  text: 'Qizilda o\'ngga, yashilda chapga buriling, ko\'kda to\'xtang. Ranglar tartibi o\'zgarmaydi, lekin oralaridagi masofa har safar boshqacha (60 soniya).',
};
function colorRoute(xr, zg, xb) {
  const red = { x0: xr, x1: xr + 0.12, z0: -0.55, z1: -0.35 };
  const green = { x0: xr - 0.15, x1: xr + 0.05, z0: zg, z1: zg + 0.12 };
  const blue = { x0: xb, x1: xb + 0.12, z0: zg - 0.15, z1: zg + 0.05 };
  return {
    draw(g, X, Z) {
      zone(g, X, Z, red, RED); zone(g, X, Z, green, GREEN); zone(g, X, Z, blue, BLUE);
      startMark(g, X, Z, -0.8, -0.35);
    },
    task: { ...COLOR_TASK, points: [{ x: xr - 0.05, z: -0.45 }, { x: xr - 0.05, z: zg - 0.05 }], stop: { zone: blue, by: 'sensor', name: 'ko\'k zona' } },
  };
}

const withVariants = (base, variants) => ({ ...base, ...variants[0], variants });

// ---------- Shart, o'zgaruvchi va funksiya bloklari ----------
const cmp = (a, op, b) => blk('logic_compare', { fields: { OP: op }, inputs: { A: a, B: num(b) } });
const light = () => val('sensor_reflected', '3'), dist = () => val('sensor_distance', '4');
const isColor = c => blk('sensor_color_is', { fields: { COLOR: c, PORT: '3' } });
const iff = (cond, yes, no) => blk('controls_if', { ...(no ? { extraState: { hasElse: true } } : {}), inputs: {
  IF0: { block: cond }, DO0: { block: chain(yes) }, ...(no ? { ELSE: { block: chain(no) } } : {}) } });
const loopUntil = (cond, ...body) => blk('controls_whileUntil', { fields: { MODE: 'UNTIL' }, inputs: { BOOL: { block: cond }, DO: { block: chain(body) } } });
const COUNT = { id: 'sanoq', name: 'sanoq' };
const withVars = (prog, ...vars) => ({ ...prog, variables: vars });
const setVar = (v, n) => blk('variables_set', { fields: { VAR: { id: v.id } }, inputs: { VALUE: num(n) } });
const addVar = (v, n) => blk('math_change', { fields: { VAR: { id: v.id } }, inputs: { DELTA: num(n) } });
const getVar = v => ({ block: blk('variables_get', { fields: { VAR: { id: v.id } } }) });
const call = name => blk('procedures_callnoreturn', { extraState: { name } });
function withOwn(prog, name, ...body) {
  prog.blocks.blocks.push({ ...blk('procedures_defnoreturn', { fields: { NAME: name }, inputs: { STACK: { block: chain(body) } } }), x: 30, y: 460 + 150 * (prog.blocks.blocks.length - 1) });
  return prog;
}
// Chiziqni k koeffitsient bilan kuzatish: rul = (50 − yorug'lik) × k
const followK = (k, power) => blk('robot_move_steering', { inputs: { STEER: { block: blk('math_arithmetic', { fields: { OP: 'MULTIPLY' }, inputs: {
  A: { block: blk('math_arithmetic', { fields: { OP: 'MINUS' }, inputs: { A: num(50), B: light() } }) }, B: num(k) } }) }, POWER: num(power) } });

// ---------- Sinov variantlari ----------
const YELLOW = '#f2c200';
const forkAt = (x, color) => {
  const A = box(x - 0.05, 0.5, 0.26, 0.2), B = box(x - 0.05, -0.5, 0.26, 0.2), red = color === 'red';
  return {
    draw(g, X, Z) {
      zone(g, X, Z, { x0: x, x1: x + 0.14, z0: -0.1, z1: 0.1 }, red ? RED : GREEN);
      for (const [z, t] of [[A, 'A'], [B, 'B']]) { zone(g, X, Z, z, '#d0d7de'); label(g, X, Z, (z.x0 + z.x1) / 2, (z.z0 + z.z1) / 2, t, 90, '#1f2937'); }
      startMark(g, X, Z, -0.8, 0.1);
    },
    task: {
      type: 'mission', limit: 40, rounds: 2, needs: ['shart', 'rang'], stop: { zone: red ? A : B, name: red ? 'A' : 'B' },
      title: 'Rangga qarab yo\'l tanlash',
      text: 'Belgi qizil bo\'lsa, o\'ngga burilib A zonasida, yashil bo\'lsa, chapga burilib B zonasida to\'xtang. Rang har safar o\'zgaradi, dastur 2 marta ketma-ket sinaladi.',
    },
  };
};
const boardsAt = (...b) => ({ walls: b.map(([x, z, hx, hz]) => ({ x, z, hx, hz })) });
const LW = 0.035;
const linesAt = (...xs) => ({
  draw(g, X, Z) {
    for (const x of xs) zone(g, X, Z, { x0: x - LW / 2, x1: x + LW / 2, z0: -0.3, z1: 0.3 }, BLACK);
    xs.forEach((x, i) => label(g, X, Z, x, 0.37, String(i + 1), 60));
    startMark(g, X, Z, -0.8, 0.1);
  },
  task: {
    type: 'mission', limit: 40, rounds: 2, needs: ['ozgaruvchi', 'rang', 'takror'],
    stop: { zone: { x0: xs[2] - LW / 2, x1: xs[2] + 0.1, z0: -0.3, z1: 0.3 }, by: 'sensor', name: '3-chiziq' },
    title: 'Uchinchi chiziqda to\'xtash',
    text: 'Chiziqlarni sanab boring va uchinchisida to\'xtang (undan 10 sm dan ko\'p o\'tib ketmang). Oraliqlar har safar boshqacha, dastur 2 marta ketma-ket sinaladi.',
  },
});
const STATIONS = [-0.45, 0.05, 0.65];
const intruderAt = (x, z) => ({
  walls: [{ x, z, hx: 0.04, hz: 0.04 }],
  task: {
    type: 'mission', limit: 60, rounds: 2, noTouch: true, needs: ['masofa', 'shart', 'takror'], stop: { near: { x, z, max: 32, name: 'buyumga' }, dist: [5, 20] },
    title: 'Qorovul robot',
    text: 'Atrofni aylanib kuzating, buyumni toping, unga yaqinlashib 5–20 sm narida to\'xtang. Buyumga tegmang. Uning joyi har safar o\'zgaradi, dastur 2 marta ketma-ket sinaladi.',
  },
});

// Ochiq qora chiziq: burilishlari r radiusda yumaloqlangan
function path(g, X, Z, pts, r) {
  blackLine(g); g.lineCap = 'butt';
  g.beginPath(); g.moveTo(X(pts[0][0]), Z(pts[0][1]));
  for (let i = 1; i < pts.length - 1; i++) g.arcTo(X(pts[i][0]), Z(pts[i][1]), X(pts[i + 1][0]), Z(pts[i + 1][1]), r * PX);
  g.lineTo(X(pts.at(-1)[0]), Z(pts.at(-1)[1])); g.stroke();
}
const WAVE = [[-0.9, 0.35], [-0.35, 0.35], [0.05, -0.2], [0.35, -0.2], [0.8, 0.3], [0.8, 0.5]];
// Kesishma: yo'l yonidagi yashil belgi buriladigan joyni ko'rsatadi
const BRANCH = [-0.25, 0.15, 0.55];
const crossAt = n => {
  const x = BRANCH[n];
  return {
    draw(g, X, Z) {
      blackLine(g); g.lineCap = 'butt';
      g.beginPath(); g.moveTo(X(-0.9), Z(0.3)); g.lineTo(X(0.85), Z(0.3));
      for (const b of BRANCH) { g.moveTo(X(b), Z(0.3)); g.lineTo(X(b), Z(-0.45)); }
      g.stroke();
      zone(g, X, Z, { x0: x, x1: x + 0.05, z0: 0.3 + LINE_W / 2, z1: 0.38 }, GREEN);
      BRANCH.forEach((b, i) => { zone(g, X, Z, box(b, -0.52, 0.2, 0.14), i === n ? GREEN : '#d0d7de'); });
      startMark(g, X, Z, -0.8, 0.42);
    },
    task: {
      type: 'mission', limit: 60, rounds: 2, needs: ['rang', 'takror'], radius: 0.1, points: [{ x, z: -0.47 }],
      title: 'Kerakli kesishmada burilish',
      text: 'Chiziq bo\'ylab yuring. Yashil belgi turgan kesishmada chapga burilib, chiziq oxiridagi yashil zonaga yeting. Belgi har safar boshqa kesishmada, dastur 2 marta ketma-ket sinaladi.',
    },
  };
};
const LOOP = [[-0.85, -0.35], [0.7, -0.35], [0.7, 0.35], [-0.85, 0.35]];
const gapsAt = (...gaps) => ({
  draw(g, X, Z) {
    path(g, X, Z, LOOP, 0.2);
    g.fillStyle = '#ffffff';
    for (const [x, z, len] of gaps) g.fillRect(X(x - len / 2), Z(z - 0.03), len * PX, 0.06 * PX);
    startMark(g, X, Z, -0.75, -0.26); label(g, X, Z, -0.78, 0.45, 'MARRA', 50, GREEN);
  },
});

// Labirint: 5 × 3 katak, katak 40 sm. v — qatordagi tik devorlar, h — qatorlar orasidagi yotiq devorlar
function maze(v, h) {
  const walls = [{ x: 0, z: -0.61, hx: 1, hz: 0.01 }, { x: 0, z: 0.61, hx: 1, hz: 0.01 }];
  v.forEach((row, j) => [...row].forEach((c, i) => { if (c === '|') walls.push({ x: -0.6 + i * 0.4, z: -0.4 + j * 0.4, hx: 0.01, hz: 0.2 }); }));
  h.forEach((row, j) => [...row].forEach((c, i) => { if (c === '-') walls.push({ x: -0.8 + i * 0.4, z: -0.2 + j * 0.4, hx: 0.2, hz: 0.01 }); }));
  return { walls };
}

// Yakuniy missiya: kod rangi yukni qaysi tomonga olib borishni aytadi
const missionAt = (x, color) => {
  const red = color === 'red', z = red ? 1 : -1;
  const target = { x0: x - 0.2, x1: x + 0.1, z0: red ? 0.42 : -0.66, z1: red ? 0.66 : -0.42 };
  const other = { ...target, z0: -target.z1, z1: -target.z0 };
  const home = { x0: -0.88, x1: -0.72, z0: -0.12, z1: 0.12 };
  return {
    boxes: [{ x: x - 0.05, z: 0.27 * z }, { x: x - 0.05, z: -0.27 * z }],
    draw(g, X, Z) {
      blackLine(g); g.lineCap = 'butt'; g.beginPath(); g.moveTo(X(-0.9), Z(0)); g.lineTo(X(x), Z(0)); g.stroke();
      zone(g, X, Z, { x0: x, x1: x + 0.12, z0: -0.08, z1: 0.08 }, red ? RED : BLUE);
      zone(g, X, Z, red ? target : other, RED); zone(g, X, Z, red ? other : target, BLUE);
      g.strokeStyle = GREEN; g.lineWidth = 6; g.strokeRect(X(home.x0), Z(home.z0), 0.16 * PX, 0.24 * PX);
      startMark(g, X, Z, -0.8, 0.15);
    },
    task: {
      type: 'mission', limit: 90, rounds: 2, needs: ['shart', 'rang', 'funksiya'], boxIn: { i: 0, zone: target, name: red ? 'qizil' : 'ko\'k' }, stop: { zone: home, name: 'START' },
      title: 'Ombor roboti',
      text: 'Kodgacha yuring. Kod qizil bo\'lsa, o\'ngdagi yukni qizil zonaga, ko\'k bo\'lsa, chapdagi yukni ko\'k zonaga itaring, keyin STARTga qaytib to\'xtang. Kod joyi va rangi har safar o\'zgaradi, dastur 2 marta ketma-ket sinaladi.',
    },
  };
};

export const MASHQLAR = [
  // ---------- 1-modul ----------
  {
    id: 'marra', name: 'Marrada to\'xtash',
    start: { x: -0.7, z: 0, yaw: 0 },
    draw(g, X, Z) { zone(g, X, Z, box(0.33, 0, 0.26, 0.3), GREEN, 'MARRA'); startMark(g, X, Z, -0.7, 0.1); },
    task: {
      type: 'mission', limit: 40, stop: { zone: box(0.33, 0, 0.26, 0.3), name: 'MARRA' },
      title: 'Marrada to\'xtash',
      text: 'Robot yashil MARRA zonasiga borib to\'xtashi va 1 soniya turishi kerak (40 soniya).',
    },
    example: program(steer(0, 50), wait(5.1), stop()),
  },
  {
    id: 'xato', name: 'Dasturdagi xatoni topish',
    start: { x: -0.7, z: -0.3, yaw: 0 },
    draw(g, X, Z) {
      dashed(g, X, Z, [[-0.7, -0.3], [0.1, -0.3], [0.1, 0.17]]);
      zone(g, X, Z, box(0.1, 0.3, 0.26), GREEN, 'MARRA'); startMark(g, X, Z, -0.7, -0.2);
    },
    task: {
      type: 'mission', limit: 40, stop: { zone: box(0.1, 0.3, 0.26), name: 'MARRA' },
      title: 'Ikki xatoni toping',
      text: 'Tayyor dasturda 2 ta xato bor. Ularni topib tuzating: robot chizilgan yo\'l bo\'ylab MARRAga borib to\'xtasin (40 soniya).',
    },
    starter: program(moveFor(0, 40, 5), turn(-90), moveFor(0, 40, 1)),
    example: program(moveFor(0, 40, 5), turn(90), moveFor(0, 40, 3.75)),
  },
  // ---------- 2-modul ----------
  {
    id: 'tezlik', name: 'Tezlikni o\'lchash',
    start: { x: -0.72, z: 0, yaw: 0 },
    draw(g, X, Z) {
      zone(g, X, Z, box(0.18, 0, 0.06, 0.3), '#8fd3a4');
      g.fillStyle = GREY;
      for (let cm = 0; cm <= 150; cm += 10) {
        g.fillRect(X(-0.72 + cm / 100) - 2, Z(0.17), 6, cm % 20 ? 25 : 45);
        if (cm && cm % 20 === 0) label(g, X, Z, -0.72 + cm / 100, 0.26, String(cm), 60, '#1f2937');
      }
      label(g, X, Z, 0.18, -0.2, '90 sm', 64, GREEN); startMark(g, X, Z, -0.72, 0.32);
    },
    task: {
      type: 'mission', limit: 60, maxPower: 30, stop: { zone: box(0.18, 0, 0.06, 0.3), name: '90 sm belgisi' },
      title: 'Hisoblab 90 sm da to\'xtash',
      text: 'Quvvatni 30% dan oshirmasdan yuring va startdan roppa-rosa 90 sm da (±3 sm) to\'xtang. Masofa robotning g\'ildiraklaridan hisoblanadi.',
    },
    example: program(moveFor(0, 30, 7.5)),
  },
  {
    id: 'orqaga', name: 'Borib-qaytish',
    start: { x: -0.5, z: 0, yaw: 0 },
    draw(g, X, Z) {
      zone(g, X, Z, box(0.1, 0, 0.02, 0.34), RED); label(g, X, Z, 0.1, 0.23, '60 sm', 60, RED);
      dashed(g, X, Z, [[-0.5, 0], [0.1, 0]]); startMark(g, X, Z, -0.5, 0.1);
    },
    task: {
      type: 'mission', limit: 40, radius: 0.04, straight: 25, points: [{ x: 0.1, z: 0 }],
      bounds: { x0: -1, x1: 0.16, z0: -1, z1: 1, name: 'qizil chiziqdan juda uzoqqa' },
      stop: { zone: box(-0.5, 0, 0.1, 0.3), name: 'START' },
      title: '60 sm oldinga va orqaga',
      text: '60 sm oldinga yuring, keyin burilmasdan orqaga qaytib STARTda to\'xtang (40 soniya).',
    },
    example: program(moveFor(0, 40, 3.75), moveFor(0, -40, 3.75)),
  },
  {
    id: 'ikki-burilish', name: 'Burilishning ikki usuli',
    start: { x: -0.6, z: 0.18, yaw: 0 },
    walls: [post(0.2, 0)],
    draw(g, X, Z) {
      g.strokeStyle = '#c4cbd3'; g.lineWidth = 6; g.setLineDash([24, 16]);
      g.beginPath(); g.moveTo(X(-0.6), Z(0.18)); g.lineTo(X(0.2), Z(0.18));
      g.arc(X(0.2), Z(0), 0.18 * PX, Math.PI / 2, -Math.PI / 2, true); g.lineTo(X(-0.48), Z(-0.18)); g.stroke(); g.setLineDash([]);
      zone(g, X, Z, box(-0.6, -0.18, 0.24, 0.16), GREEN, 'MARRA'); startMark(g, X, Z, -0.6, 0.28);
    },
    task: {
      type: 'mission', limit: 60, noTouch: true, arc: true, radius: 0.06,
      points: [{ x: 0.38, z: 0 }, { x: -0.1, z: -0.18 }],
      stop: { zone: box(-0.6, -0.18, 0.24, 0.16), heading: 0, tol: 12, name: 'MARRA' },
      title: 'Yoy va joyida burilish',
      text: 'Ustunni yoy bo\'ylab aylanib o\'ting, MARRAga boring va joyingizda 180° burilib, yana o\'ng tomonga qarab to\'xtang (60 soniya).',
    },
    example: program(moveFor(0, 40, 5), moveFor(-25, 40, 4.71), moveFor(0, 40, 5), turn(180)),
  },
  {
    id: 'kopburchak', name: 'Uchburchak va oltiburchak',
    start: { x: -0.1, z: 0, yaw: 0 },
    draw(g, X, Z) {
      dashed(g, X, Z, TRI, true); dashed(g, X, Z, HEX, true);
      label(g, X, Z, 0.1, -0.1, '40 sm', 50); label(g, X, Z, 0.025, 0.2165, '25 sm', 60); startMark(g, X, Z, -0.24, -0.02);
    },
    task: {
      type: 'mission', limit: 90, radius: 0.05, needs: ['takror'], points: [...TRI, ...HEX].map(xz),
      title: 'Uchburchak, keyin oltiburchak',
      text: 'Avval tomoni 40 sm uchburchakni (chapga burilib), keyin tomoni 25 sm oltiburchakni (o\'ngga burilib) aylanib chiqing. Takrorlash blokidan foydalaning (90 soniya).',
    },
    example: program(repeat(3, moveFor(0, 40, 2.5), turn(-120)), repeat(6, moveFor(0, 40, 1.5625), turn(60))),
  },
  {
    id: 'ilon', name: 'Ilon izi',
    start: { x: -0.8, z: 0, yaw: 0 },
    walls: [post(-0.35, 0), post(0.1, 0), post(0.55, 0)],
    draw(g, X, Z) {
      dashed(g, X, Z, [[-0.8, 0], [-0.35, 0.22], [0.1, -0.22], [0.55, 0.22], [0.82, 0]]);
      startMark(g, X, Z, -0.8, 0.1); label(g, X, Z, 0.82, -0.14, 'MARRA', 50, GREEN);
    },
    task: {
      type: 'mission', limit: 60, noTouch: true, radius: 0.08,
      points: [{ x: -0.35, z: 0.22 }, { x: 0.1, z: -0.22 }, { x: 0.55, z: 0.22 }, { x: 0.82, z: 0 }],
      title: 'Ustunlar orasidan',
      text: 'Uchta ustunni navbat bilan o\'ng, chap va yana o\'ng tomondan aylanib, MARRAga yeting. Ustunga tegib ketsangiz, urinish tugaydi (60 soniya).',
    },
    example: program(turn(26), moveFor(0, 40, 3.13), turn(-70), moveFor(0, 40, 3.93), turn(89), moveFor(0, 40, 3.93), turn(-84), moveFor(0, 40, 2.18)),
  },
  {
    id: 'parkovka', name: 'Avtoparkovka',
    start: { x: -0.7, z: 0, yaw: 0 },
    walls: [{ x: 0.11, z: 0.42, hx: 0.06, hz: 0.1 }, { x: 0.49, z: 0.42, hx: 0.06, hz: 0.1 }],
    draw(g, X, Z) {
      g.strokeStyle = BLUE; g.lineWidth = 8; g.strokeRect(X(0.2), Z(0.28), 0.2 * PX, 0.28 * PX);
      label(g, X, Z, 0.3, 0.42, 'P', 90, BLUE); startMark(g, X, Z, -0.7, 0.1);
    },
    task: {
      type: 'mission', limit: 60, noTouch: true, stop: { zone: box(0.3, 0.42, 0.1, 0.12), heading: -90, tol: 8, name: 'parkovka joyi' },
      title: 'Orqa bilan parkovka',
      text: 'Ikki mashina orasidagi P joyiga orqa bilan kiring: robotning oldi yo\'lga qarab tursin. Mashinalarga tegmang (60 soniya).',
    },
    example: program(moveFor(0, 40, 6.25), turn(-90), moveFor(0, -40, 2.6)),
  },
  // ---------- 3-modul ----------
  withVariants({
    id: 'devor', name: 'Devordan 15 sm da to\'xtash',
    start: { x: -0.7, z: 0, yaw: 0 },
    draw(g, X, Z) { startMark(g, X, Z, -0.7, 0.1); },
    task: {
      type: 'mission', limit: 40, noTouch: true, needs: ['masofa'], stop: { dist: [12, 18] },
      title: 'Devorgacha 15 sm',
      text: 'Devorga yaqinlashib, undan 15 sm (±3 sm) narida to\'xtang. Devor har ishga tushirishda boshqa joyda bo\'ladi (40 soniya).',
    },
    example: program(steer(0, 40), untilDistance(16), stop()),
  }, [wallAt(0.35), wallAt(0.75), wallAt(0.55), wallAt(0.15)]),
  withVariants({
    id: 'tegish', name: 'Tegib qaytish',
    start: { x: -0.7, z: 0, yaw: 0 },
    draw(g, X, Z) { startMark(g, X, Z, -0.7, 0.1); },
    task: {
      type: 'mission', limit: 40, bump: true, needs: ['tegish'], stop: { dist: [15, 25] },
      title: 'Devorga tegib, orqaga qaytish',
      text: 'Devorga tekkuncha yuring, keyin taxminan 20 sm orqaga chekinib to\'xtang. Devor har safar boshqa joyda (40 soniya).',
    },
    example: program(steer(0, 40), until(blk('sensor_touch', { fields: { PORT: '1' } })), stop(), moveFor(0, -40, 1.25)),
  }, [wallAt(0.45), wallAt(0.2), wallAt(0.7), wallAt(0)]),
  withVariants({
    id: 'chiziqqacha', name: 'Qora chiziqda to\'xtash',
    start: { x: -0.7, z: 0, yaw: 0 },
    example: program(steer(0, 40), untilColor('qora'), stop()),
  }, [0.3, 0.6, 0, 0.45].map(x => lineAt(x, LINE_TASK))),
  withVariants({
    id: 'ranglar', name: 'Rang — buyruq',
    start: { x: -0.8, z: -0.45, yaw: 0 },
    example: program(steer(0, 40), untilColor('qizil'), stop(), turn(90),
      steer(0, 40), untilColor('yashil'), stop(), turn(-90),
      steer(0, 40), untilColor('ko\'k'), stop()),
  }, [colorRoute(-0.2, 0.1, 0.5), colorRoute(0, 0.3, 0.7), colorRoute(-0.4, 0.2, 0.3)]),
  {
    id: 'togri', name: 'Giroskop bilan to\'g\'ri yurish',
    start: { x: -0.8, z: 0, yaw: 0 },
    bias: { C: 0.94 },                    // o'ng motor sustroq: robot o'zi o'ngga og'adi
    walls: [{ x: 0.1, z: -0.2, hx: 0.75, hz: 0.01 }, { x: 0.1, z: 0.2, hx: 0.75, hz: 0.01 }],
    draw(g, X, Z) { zone(g, X, Z, box(0.78, 0, 0.14, 0.36), GREEN); startMark(g, X, Z, -0.8, 0.1); },
    task: {
      type: 'mission', limit: 40, noTouch: true, needs: ['giroskop', 'takror'], radius: 0.08, points: [{ x: 0.78, z: 0 }],
      title: 'Og\'ishni tuzatib yurish',
      text: 'Bu robotning o\'ng motori biroz sustroq, shuning uchun u o\'zi o\'ngga og\'adi. Giroskop yordamida to\'g\'rilab, devorlarga tegmasdan yashil zonaga yeting (40 soniya).',
    },
    example: program(forever(blk('robot_move_steering', { inputs: { STEER: times(val('sensor_gyro', '2'), -2), POWER: num(40) } }))),
  },
  withVariants({
    id: 'taymer', name: 'Taymer bilan masofani o\'lchash',
    start: { x: -0.7, z: 0, yaw: 0 },
    example: program(steer(0, 40), untilColor('qora'), stop(), blk('screen_print', { inputs: { TEXT: times(val('sensor_timer'), 16) } })),
  }, [0.35, 0.1, 0.6, 0.25].map(x => lineAt(x, TIMER_TASK))),
  // ---------- 4-modul: qaror qabul qilish ----------
  withVariants({
    id: 'yol-tanlash', name: 'Rangga qarab yo\'l tanlash',
    start: { x: -0.8, z: 0, yaw: 0 },
    example: program(steer(0, 40), until(cmp(light(), 'LT', 60)), stop(),
      iff(isColor('qizil'), [turn(90)], [turn(-90)]), moveFor(0, 40, 3.1)),
  }, [forkAt(0, 'red'), forkAt(0.3, 'green'), forkAt(0.4, 'red'), forkAt(0.1, 'green')]),
  withVariants({
    id: 'tosiq', name: 'To\'siqdan qochish',
    start: { x: -0.7, z: 0.4, yaw: 0 },
    draw(g, X, Z) { startMark(g, X, Z, -0.7, 0.5); },
    task: {
      type: 'mission', limit: 40, noTouch: true, needs: ['masofa', 'shart', 'takror'], survive: { secs: 30, path: 2.5 },
      title: 'To\'siqdan qochish',
      text: '30 soniya davomida hech narsaga tegmasdan yuring va kamida 250 sm yo\'l bosing. To\'siqlar har safar boshqa joyda bo\'ladi.',
    },
    example: program(forever(iff(cmp(dist(), 'LT', 20), [stop(), turn(-90)], [steer(0, 40)]))),
  }, [boardsAt([0.3, 0.35, 0.01, 0.3], [-0.45, -0.3, 0.2, 0.01]), boardsAt([-0.1, 0.35, 0.01, 0.3], [0.5, -0.2, 0.01, 0.3]), boardsAt([0.5, 0.3, 0.01, 0.3], [0.1, -0.15, 0.3, 0.01])]),
  withVariants({
    id: 'sanash', name: 'Chiziqlarni sanash',
    start: { x: -0.8, z: 0, yaw: 0 },
    example: withVars(program(setVar(COUNT, 0), steer(0, 40), loopUntil(cmp(getVar(COUNT), 'EQ', 3), untilColor('qora'), addVar(COUNT, 1), untilColor('oq')), stop(),
      blk('screen_print', { inputs: { TEXT: getVar(COUNT) } })), COUNT),
  }, [linesAt(-0.5, -0.1, 0.1, 0.5, 0.75), linesAt(-0.35, -0.15, 0.45, 0.65, 0.85), linesAt(-0.55, -0.35, -0.1, 0.3, 0.7), linesAt(-0.2, 0.2, 0.6, 0.8)]),
  {
    id: 'namuna-olish', name: 'O\'z bloki: uch joydan namuna olish',
    start: { x: -0.8, z: -0.2, yaw: 0 },
    draw(g, X, Z) {
      dashed(g, X, Z, [[-0.8, -0.2], [0.65, -0.2]]);
      STATIONS.forEach((x, i) => { dashed(g, X, Z, [[x, -0.2], [x, 0.1]]); label(g, X, Z, x, 0.2, String(i + 1), 70, GREEN); });
      startMark(g, X, Z, -0.8, -0.1);
    },
    task: {
      type: 'mission', limit: 90, radius: 0.06, needs: ['funksiya'],
      points: STATIONS.flatMap(x => [{ x, z: 0.05 }, { x, z: -0.2 }]),
      title: 'Uch joydan namuna olish',
      text: 'Yo\'l bo\'ylab yuring va har bekatda o\'ngga 25 sm kirib, yo\'lga qaytib chiqing. Takrorlanadigan ishni o\'z blokingizga yig\'ing (90 soniya).',
    },
    example: withOwn(program(moveFor(0, 40, 2.19), call('namuna'), moveFor(0, 40, 3.13), call('namuna'), moveFor(0, 40, 3.75), call('namuna')),
      'namuna', turn(90), moveFor(0, 40, 1.56), moveFor(0, -40, 1.56), turn(-90)),
  },
  withVariants({
    id: 'qorovul', name: 'Qorovul robot',
    start: { x: 0, z: 0, yaw: 0 },
    draw(g, X, Z) { g.strokeStyle = '#c4cbd3'; g.lineWidth = 6; g.setLineDash([24, 16]); g.beginPath(); g.arc(X(0), Z(0), 0.5 * PX, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); },
    example: program(loopUntil(cmp(dist(), 'LT', 15), iff(cmp(dist(), 'LT', 45), [steer(0, 25)], [steer(100, 10)])), stop()),
  }, [intruderAt(0.1, 0.42), intruderAt(-0.4, 0.1), intruderAt(0.25, -0.35), intruderAt(-0.25, -0.35)]),
  // ---------- 5-modul: chiziq ----------
  {
    id: 'ikki-holat', name: 'Chiziq: ikki holatli usul',
    start: { x: -0.8, z: 0.35 + LINE_W / 2, yaw: 0 },
    draw(g, X, Z) { path(g, X, Z, WAVE, 0.18); startMark(g, X, Z, -0.8, 0.45); },
    task: {
      type: 'mission', limit: 60, radius: 0.08, needs: ['rang', 'shart', 'takror'], points: [{ x: -0.15, z: 0.08 }, { x: 0.2, z: -0.2 }, { x: 0.8, z: 0.42 }],
      title: 'Qora yoki oq: ikki holat',
      text: '«Agar / aks holda» bloki bilan chiziq chetidan yurib, oxirigacha yeting (60 soniya).',
    },
    example: program(forever(iff(cmp(light(), 'LT', 50), [steer(30, 30)], [steer(-30, 30)]))),
  },
  {
    id: 'tezkor', name: 'Chiziq: koeffitsient tanlash',
    start: { x: -0.3, z: OVAL.z1 + LINE_W / 2, yaw: 0 },
    draw(g, X, Z) { blackLine(g); roundedRectTrack(g, X, Z, OVAL); startMark(g, X, Z, -0.3, OVAL.z1 + 0.09); label(g, X, Z, 0, 0, '15 soniya', 90, '#d0d7de'); },
    task: {
      type: 'mission', limit: 15, radius: 0.1, needs: ['rang', 'takror'],
      points: [{ x: OVAL.x1, z: 0 }, { x: 0, z: OVAL.z0 }, { x: OVAL.x0, z: 0 }, { x: -0.3, z: OVAL.z1 + LINE_W / 2 }],
      title: 'Aylanani 15 soniyada o\'tish',
      text: 'Chiziq bo\'ylab bir aylanani 15 soniyadan tez o\'ting. Quvvatni oshiring va unga mos koeffitsientni tajriba bilan toping.',
    },
    example: program(forever(followK(1, 80))),
  },
  withVariants({
    id: 'kesishma', name: 'Chiziq: kesishmada burilish',
    start: { x: -0.8, z: 0.3 + LINE_W / 2, yaw: 0 },
    example: program(loopUntil(isColor('yashil'), followLine(30)), stop(), moveFor(0, 40, 0.5), turn(-90), forever(followLine(30))),
  }, [crossAt(0), crossAt(2), crossAt(1)]),
  withVariants({
    id: 'uzilgan', name: 'Chiziq: uzilgan joylar',
    start: { x: -0.75, z: -0.35 + LINE_W / 2, yaw: 0 },
    task: {
      type: 'mission', limit: 60, radius: 0.1, needs: ['rang', 'shart', 'takror'], points: [{ x: 0.2, z: -0.35 }, { x: 0.7, z: 0 }, { x: 0, z: 0.35 }, { x: -0.75, z: 0.35 }],
      title: 'Uzilgan chiziq',
      text: 'Chiziqning uch joyi uzilgan. Uzilishlardan o\'tib, MARRAgacha yeting. Uzilish joylari har safar o\'zgaradi (60 soniya).',
    },
    example: program(forever(iff(cmp(light(), 'GT', 90), [steer(0, 30)], [followLine(30)]))),
  }, [gapsAt([-0.4, -0.35, 0.1], [0.1, -0.35, 0.08], [0, 0.35, 0.1]), gapsAt([-0.2, -0.35, 0.1], [0.25, 0.35, 0.1], [-0.4, 0.35, 0.08]), gapsAt([-0.45, -0.35, 0.08], [0.25, -0.35, 0.1], [-0.2, 0.35, 0.1])]),
  // ---------- 6-modul: labirint ----------
  withVariants({
    id: 'nomalum', name: 'Noma\'lum labirint',
    start: { x: -0.8, z: 0.4, yaw: 0 },
    draw(g, X, Z) { zone(g, X, Z, box(0.8, -0.4, 0.3), GREEN, 'MARRA'); startMark(g, X, Z, -0.8, 0.5); },
    task: {
      type: 'mission', limit: 120, rounds: 2, noTouch: true, needs: ['masofa', 'takror'], radius: 0.12, points: [{ x: 0.8, z: -0.4 }],
      title: 'Noma\'lum labirint',
      text: 'Labirint har safar boshqacha, katak o\'lchami esa doim 40 sm. O\'ng qo\'l qoidasi bilan MARRAga yeting. Dastur 2 marta ketma-ket sinaladi (har biriga 120 soniya).',
    },
    example: program(forever(turn(90), loopUntil(cmp(dist(), 'GT', 25), turn(-90)), moveFor(0, 50, 2))),
  }, [maze(['|...', '.|..', '..|.'], ['..--.', '--.-.']), maze(['....', '..||', '..|.'], ['.---.', '--...']), maze(['....', '...|', '|...'], ['----.', '.--..'])]),
  // ---------- 7-modul: musobaqa ----------
  withVariants({
    id: 'ombor', name: 'Yakuniy missiya: ombor roboti',
    start: { x: -0.8, z: LINE_W / 2, yaw: 0 },
    example: withOwn(withOwn(program(loopUntil(blk('logic_operation', { fields: { OP: 'OR' }, inputs: { A: { block: isColor('qizil') }, B: { block: isColor('ko\'k') } } }), followLine(30)), stop(),
      iff(isColor('qizil'), [turn(90), call('yukni itar'), turn(90)], [turn(-90), call('yukni itar'), turn(-90)]), call('uyga')),
      'yukni itar', moveFor(0, 40, 2.6), moveFor(0, -40, 2.6)), 'uyga', steer(0, 40), untilDistance(12), stop()),
  }, [missionAt(0, 'red'), missionAt(0.3, 'blue'), missionAt(0.4, 'red'), missionAt(0.15, 'blue')]),
];
