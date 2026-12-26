// Sahar — dibujo de los juegos de mesa, la lista «Hoy juntos» y el botón grande.
// Se carga antes del código de index.html: aquí solo hay funciones y datos; todo
// lo que usa $, t, state… se lee cuando ya existe.
/* eslint-disable no-undef */

/* =================== Fichas de mahjong (dibujadas en SVG) =================== */
const MJ = (() => {
  const R = '#c1272d', G = '#15803d', B = '#1e3a8a', K = '#1f2937';
  const CJK = '"Songti SC","STSong","Noto Serif CJK SC","Noto Serif SC","SimSun","PMingLiU",serif';
  const txt = (s, x, y, size, color) => `<text x="${x}" y="${y}" font-size="${size}" font-family='${CJK}' font-weight="700" text-anchor="middle" fill="${color}">${s}</text>`;
  const idx = (s, color) => `<text x="1" y="12" font-size="13" font-family="Georgia,serif" font-weight="700" fill="${color}">${s}</text>`;
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * 0.76}" fill="#fffdf4"/><circle cx="${x}" cy="${y}" r="${r * 0.6}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * 0.28}" fill="#fffdf4"/>`
    + [0, 1, 2, 3, 4, 5].map((k) => { const a = k * Math.PI / 3; return `<circle cx="${(x + Math.cos(a) * r * 0.43).toFixed(1)}" cy="${(y + Math.sin(a) * r * 0.43).toFixed(1)}" r="${(r * 0.09).toFixed(1)}" fill="#fffdf4"/>`; }).join('');
  const stick = (x, y, c, h = 30) => `<g transform="translate(${x} ${y})"><rect x="-4" y="${-h / 2}" width="8" height="${h}" rx="4" fill="${c}"/><path d="M-5 ${-h / 2 + 1}h10M-5 0h10M-5 ${h / 2 - 1}h10" stroke="${c}" stroke-width="3" stroke-linecap="round"/><path d="M-1 ${-h / 2 + 4}V${-4}M-1 4V${h / 2 - 4}" stroke="#fff" stroke-opacity=".65" stroke-width="1.6" stroke-linecap="round"/></g>`;
  const DOTS = {
    1: [[30, 40, 23, R]], 2: [[30, 20, 14, G], [30, 60, 14, B]], 3: [[14, 16, 11, B], [30, 40, 11, R], [46, 64, 11, G]],
    4: [[16, 20, 12, B], [44, 20, 12, G], [16, 60, 12, G], [44, 60, 12, B]], 5: [[14, 16, 11, B], [46, 16, 11, G], [30, 40, 11, R], [14, 64, 11, G], [46, 64, 11, B]],
    6: [[17, 14, 11, G], [43, 14, 11, G], [17, 42, 11, R], [43, 42, 11, R], [17, 67, 11, R], [43, 67, 11, R]],
    7: [[12, 10, 9, G], [30, 18, 9, G], [48, 26, 9, G], [18, 48, 10, R], [42, 48, 10, R], [18, 70, 10, R], [42, 70, 10, R]],
    8: [10, 30, 50, 70].flatMap((y) => [[19, y, 9.5, B], [41, y, 9.5, B]]), 9: [[14, G], [40, R], [66, B]].flatMap(([y, c]) => [[11, y, 9.5, c], [30, y, 9.5, c], [49, y, 9.5, c]]),
  };
  const BAM = {
    2: [[30, 21, G], [30, 59, B]], 3: [[30, 21, B], [17, 59, G], [43, 59, G]], 4: [[17, 21, B], [43, 21, G], [17, 59, G], [43, 59, B]],
    5: [[13, 21, G], [47, 21, B], [30, 40, R], [13, 59, B], [47, 59, G]], 6: [[12, 21, G], [30, 21, G], [48, 21, G], [12, 59, B], [30, 59, B], [48, 59, B]],
  };
  const bird = `<path d="M30 14c9 0 13 7 12 14 7 8 8 22 1 31-4 5-12 6-17 2-8-6-9-20-3-30-2-9 0-17 7-17z" fill="${G}"/><path d="M41 34c7 10 6 22-1 28-5-8-5-20 1-28z" fill="${B}"/><path d="M27 60l-6 16m12-15l-1 17m8-18l5 14" stroke="${R}" stroke-width="3.2" stroke-linecap="round"/><circle cx="30" cy="20" r="8" fill="${R}"/><circle cx="28" cy="18" r="2.6" fill="#fff"/><circle cx="28" cy="18" r="1.3" fill="${K}"/><path d="M22 20l-9 3 9 3z" fill="#d97706"/><path d="M31 12l1-8m3 9l5-6" stroke="${G}" stroke-width="2.6" stroke-linecap="round"/><path d="M26 34q6 4 12 0M25 42q7 4 14 0M25 50q7 4 14 0" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none"/>`;
  const NUM = '一二三四五六七八九';
  const petal = (c) => `<g transform="translate(30 56)">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-10" rx="7" ry="10" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="5" fill="#fbbf24"/></g>`;
  function face(x) {
    if (x < 9) return txt(NUM[x], 30, 35, 33, B) + txt('萬', 30, 73, 35, R) + idx(x + 1, K);
    if (x < 18) return DOTS[x - 8].map((d) => dot(...d)).join('');
    if (x < 27) {
      const n = x - 17;
      if (n === 1) return bird;
      if (BAM[n]) return BAM[n].map(([a, b, c]) => stick(a, b, c, 32)).join('');
      if (n === 7) return stick(30, 13, R, 22) + [12, 30, 48].map((a) => stick(a, 41, G, 22) + stick(a, 68, a === 30 ? B : G, 22)).join('');
      if (n === 8) return [9, 23, 37, 51].map((a) => stick(a, 21, G, 32) + stick(a, 59, B, 32)).join('');
      return [12, 30, 48].map((a) => stick(a, 13, R, 22) + stick(a, 40, B, 22) + stick(a, 67, G, 22)).join('');
    }
    if (x < 31) return txt('東南西北'[x - 27], 30, 60, 54, K) + idx('ESWN'[x - 27], K);
    if (x === 31) return txt('中', 30, 60, 56, R);
    if (x === 32) return txt('發', 30, 60, 54, G);
    if (x === 33) return `<rect x="8" y="8" width="44" height="64" rx="3" fill="none" stroke="${B}" stroke-width="4"/><rect x="14" y="14" width="32" height="52" rx="2" fill="none" stroke="${B}" stroke-width="2"/>`;
    const k = x - 34; // flores y estaciones (solo en la torre)
    return txt('春夏秋冬梅蘭菊竹'[k], 30, 30, 28, k < 4 ? R : B) + petal(['#f472b6', '#22c55e', '#f97316', '#60a5fa', '#fb7185', '#a78bfa', '#facc15', '#4ade80'][k]);
  }
  const cache = {};
  const svg = (x) => cache[x] || (cache[x] = `<svg viewBox="0 0 60 80" aria-hidden="true">${face(x)}</svg>`);
  const NAMES = (x) => (x < 27 ? `${x % 9 + 1} ${['萬', '●', '竹'][Math.floor(x / 9)]}` : '東南西北中發白春夏秋冬梅蘭菊竹'[x - 27]);
  function tile(x, cls, tag) {
    const e = document.createElement(tag || 'span');
    e.className = 'mj' + (x == null ? ' back' : '') + (cls ? ' ' + cls : '');
    if (tag === 'button') e.type = 'button';
    if (x != null) { e.innerHTML = svg(x); e.setAttribute('aria-label', NAMES(x)); }
    return e;
  }
  return { tile };
})();

/* =================== Cartas =================== */
const SUITS = ['♣', '♦', '♥', '♠'];
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const PIPS = {
  1: [[50, 70]], 2: [[50, 34], [50, 106]], 3: [[50, 34], [50, 70], [50, 106]], 4: [[32, 34], [68, 34], [32, 106], [68, 106]], 5: [[32, 34], [68, 34], [50, 70], [32, 106], [68, 106]],
  6: [[32, 34], [68, 34], [32, 70], [68, 70], [32, 106], [68, 106]], 7: [[32, 34], [68, 34], [50, 52], [32, 70], [68, 70], [32, 106], [68, 106]],
  8: [[32, 34], [68, 34], [50, 52], [32, 70], [68, 70], [50, 88], [32, 106], [68, 106]], 9: [[32, 30], [68, 30], [32, 57], [68, 57], [50, 70], [32, 84], [68, 84], [32, 111], [68, 111]],
  10: [[32, 30], [68, 30], [50, 43], [32, 57], [68, 57], [32, 84], [68, 84], [50, 97], [32, 111], [68, 111]],
};
function cardEl(c, cls, tag) {
  const e = document.createElement(tag || 'span');
  e.className = 'card-p' + (cls ? ' ' + cls : '');
  if (tag === 'button') e.type = 'button';
  if (c == null) { e.classList.add('bk'); return e; }
  const r = c % 13, s = Math.floor(c / 13), col = s === 1 || s === 2 ? '#c1121f' : '#16181d', S = SUITS[s] + '︎';
  const corner = `<text x="14" y="24" font-size="23" font-weight="700" text-anchor="middle" font-family="Georgia,serif" fill="${col}">${RANKS[r]}</text><text x="14" y="43" font-size="19" text-anchor="middle" fill="${col}">${S}</text>`;
  let mid;
  if (r < 10) mid = PIPS[r + 1].map(([x, y]) => `<text x="${x}" y="${y + (r === 0 ? 19 : 8)}" font-size="${r === 0 ? 56 : 23}" text-anchor="middle" fill="${col}">${S}</text>`).join('');
  else {
    const robe = ['#1d4e89', '#9d174d', '#92400e'][r - 10];
    const hat = r === 12 ? '<path d="M34 44l4-18 8 10 4-14 4 14 8-10 4 18z" fill="#eab308" stroke="#7c5a06" stroke-width="1.5"/>' : r === 11 ? '<path d="M35 45q15-24 30 0l-4 1q-11-12-22 0z" fill="#eab308" stroke="#7c5a06" stroke-width="1.5"/><circle cx="50" cy="31" r="3.5" fill="#dc2626"/>' : '<path d="M33 45q4-18 24-16 10 4 10 14z" fill="#b91c1c" stroke="#5f0f14" stroke-width="1.5"/><path d="M62 32q10-8 8-14-9 2-10 12z" fill="#eab308"/>';
    const hair = r === 11 ? '<path d="M36 46q-8 22 0 34l28 0q8-12 0-34z" fill="#3b1d0d"/>' : '';
    mid = `<rect x="26" y="16" width="48" height="108" rx="4" fill="#fdf6e3" stroke="${col}" stroke-opacity=".45"/>${hair}<path d="M28 122q2-36 22-38 20 2 22 38z" fill="${robe}"/><path d="M50 84l-9 38h18z" fill="#eab308"/><path d="M41 122l9-38 9 38" fill="none" stroke="#7c5a06" stroke-width="1.5"/><ellipse cx="50" cy="61" rx="14" ry="18" fill="#f2cfa5" stroke="#8a5a2b" stroke-width="1"/>${hat}<circle cx="45" cy="59" r="1.8" fill="#222"/><circle cx="55" cy="59" r="1.8" fill="#222"/><path d="M42 55q3-2 6 0M52 55q3-2 6 0" stroke="#3b1d0d" stroke-width="1.5" fill="none"/>${r === 12 ? '<path d="M38 68q12 22 24 0-3 18-12 18t-12-18z" fill="#4b2a14"/>' : r === 10 ? '<path d="M43 69q7 4 14 0" stroke="#4b2a14" stroke-width="2.5" fill="none"/>' : ''}<path d="M46 72q4 3 8 0" stroke="#b4232f" stroke-width="2" fill="none"/>`;
  }
  e.innerHTML = `<svg viewBox="0 0 100 140" aria-hidden="true">${corner}<g transform="rotate(180 50 70)">${corner}</g>${mid}</svg>`;
  e.setAttribute('aria-label', RANKS[r] + SUITS[s]);
  return e;
}

/* =================== Partidas =================== */
const MESA_KINDS = ['vuelta', 'parques', 'mjs', 'pasur', 'memo'];
const mz = Object.fromEntries(MESA_KINDS.map((k) => [k, { sig: '', sel: null, busy: false, resign: false, seen: null }]));
function mesaRedraw(kind) { mz[kind].sig = ''; if (state && state.play && state.play.mesa) renderMesa(kind, state.play.mesa[kind]); }
async function mesaPost(kind, body) {
  const b = mz[kind];
  if (b.busy) return;
  b.busy = true; b.sel = null; haptic(8);
  try { state = await api('/api/mesa', 'POST', { game: kind, ...body }); }
  catch (e) { toast(errText(e)); if (e.code === 'not_your_turn') refresh(); }
  b.busy = false; b.sig = '';
  renderScience(); renderScore();
}
const mesaMove = (kind, g, k) => mesaPost(kind, { act: 'move', id: g.id, n: g.n, k });
function renderMesa(kind, data) {
  const body = $(kind + 'Body'); if (!body || !data) return;
  const b = mz[kind], g = data.game;
  const sig = [lang, JSON.stringify(data), pName(), JSON.stringify(b.sel), b.resign, b.busy].join('|');
  if (sig === b.sig) return; b.sig = sig;
  const key = g ? g.id + ':' + g.n : '';
  const fresh = !!g && b.seen !== null && b.seen !== key;
  const howOpen = !!body.querySelector('details[open]');
  body.innerHTML = '';
  const live = !!g && g.status === 'live', my = live && g.turn === 'me' && !b.busy;
  const st = el('div', 'mz-status' + (my ? ' mine' : '')), sub = el('div', 'mz-sub');
  if (g) {
    st.textContent = live ? (g.turn === 'me' ? t('boardMyTurn') : t('boardTheir', { p: pName() })) : g.winner === 'me' ? t('boardWon') : g.winner === 'p' ? t('boardLost', { p: pName() }) : g.reason === 'bot' ? t('pqBotWon') : t('boardDraw');
    if (!live && g.reason) sub.textContent = t('rsn.' + g.reason);
  }
  body.append(st, sub);
  if (g) {
    const area = el('div', 'mz');
    ({ vuelta: drawVuelta, parques: drawParques, mjs: drawTower, pasur: drawPasur, memo: drawMemo })[kind](area, g, b, { my, live, fresh, sub, st });
    body.append(area);
  }
  if (fresh && (!live || (g.v.last && g.v.last.by === 'p'))) dropSound();
  if (fresh && !live && g.winner === 'me') setTimeout(() => { FX.fireworks(4); FX.shower(2200, { colors: ['#ff4f8b', '#fde68a'], emoji: '🏆' }); haptic([60, 40, 80, 40, 120]); }, 400);
  b.seen = key;
  const acts = el('div', 'bd-acts');
  if (live) {
    const rb = el('button', 'btn ghost', b.resign ? t('boardResignSure') : t('boardResign'));
    rb.onclick = () => {
      if (b.resign) { b.resign = false; mesaPost(kind, { act: 'resign' }); return; }
      b.resign = true; mesaRedraw(kind);
      setTimeout(() => { if (b.resign) { b.resign = false; mesaRedraw(kind); } }, 3500);
    };
    acts.append(rb);
  } else {
    // El parqués se juega solo los dos o con dos bots
    const opts = kind === 'parques' ? [[t('pqBots'), { bots: true }], [t('pqSolo'), {}]] : [[g ? t('c4Revenge') : t('boardNew'), {}]];
    if (opts.length > 1) { acts.classList.add('len'); acts.append(el('p', 'mz-status', t('pqWho'))); }
    opts.forEach(([label, extra], i) => {
      const nb = el('button', 'btn ' + (i ? 'ghost' : 'gold'), label);
      nb.onclick = () => { acts.querySelectorAll('.btn').forEach((x) => { x.disabled = true; }); mesaPost(kind, { act: 'new', ...extra }); };
      acts.append(nb);
    });
  }
  body.append(acts);
  const sc = el('div', 'c4-score');
  for (const [c, n, v] of [['#ff4f8b', t('wmlMe'), data.wins.me], ['#f5c84b', pName(), data.wins.p]]) { const s = el('span'), i = el('i'); i.style.background = c; s.append(i, `${n} ${num(v)}`); sc.append(s); }
  body.append(sc, howTo(kind, howOpen));
}
function howTo(kind, open) {
  const d = el('details', 'mz-how'); d.open = !!open;
  d.append(el('summary', null, '📖 ' + t('howTo')));
  t(kind + 'How').split('\n').forEach((x) => d.append(el('p', null, x)));
  return d;
}

/* ----- Dados con puntos ----- */
function dieEl(n, cls) {
  const d = el('div', 'die ' + (cls || '')), on = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }[n];
  for (let i = 0; i < 9; i++) d.append(el('i', on.includes(i) ? 'on' : ''));
  return d;
}
const mzBtn = (cls, txt, fn) => { const x = el('button', 'mj-claim ' + cls, txt); x.type = 'button'; x.onclick = fn; return x; };

/* ----- Vuelta a Colombia ----- */
const VT = SaharBoards.VUELTA;
const VT_COL = ['#a16207', '#38bdf8', '#e879f9', '#fb923c', '#ef4444', '#facc15', '#22c55e', '#6366f1'];
// Las 40 casillas rodean un tablero alto de 7×15, hecho para el móvil: lo que
// pasa (dinero, dados, botones y jugadas) va en el centro. Salida: abajo a la derecha
const vtCell = (i) => (i <= 6 ? [15, 7 - i] : i <= 20 ? [21 - i, 1] : i <= 26 ? [1, i - 19] : [i - 25, 7]);
const vtHouses = (l) => (l === VT.top ? '🏨' : l ? '🏠' + (l > 1 ? num(l) : '') : '');
function vtEvent(x) {
  if (x.e === 'card') return t('vtC.' + x.c);
  return t('vtE.' + x.e, { n: num(x.n || 0), g: x.i != null ? VT.sq[x.i].name : '' });
}
function drawVuelta(area, g, b, { my, live, fresh, sub }) {
  const v = g.v, grid = el('div', 'vt'), racer = [state.dice ? state.dice.racer : '🏎️', state.dice ? state.dice.partnerRacer : '🚗'];
  if (racer[0] === racer[1]) racer[1] = racer[0] === '🚗' ? '🛵' : '🚗';
  const lastE = v.log[v.log.length - 1], lastD = v.log.slice().reverse().find((x) => x.d), by = v.last && v.last.by === 'p' ? 1 : 0;
  const build = new Set(my ? g.moves.filter((m) => m.t === 'h').map((m) => m.i) : []), SB = SaharBoards;
  if (v.auc) b.sel = null;
  VT.sq.forEach((q, i) => {
    const o = v.own[i], [r, c] = vtCell(i);
    const e = el('button', 'vt-sq vt-' + q.t + (o ? ' own' + o.s : '') + (o && o.m ? ' mort' : '') + (b.sel === i ? ' sel' : '') + (build.has(i) ? ' can' : '')); e.type = 'button';
    e.style.gridArea = `${r}/${c}`;
    if (q.t === 'city') e.style.setProperty('--g', VT_COL[q.g]);
    e.append(el('span', 'em', q.em));
    if (q.p) e.append(el('span', 'cd', q.code || num(q.p)));
    if (o && o.l) e.append(el('span', 'ho', vtHouses(o.l)));
    const tk = el('span', 'tks');
    [0, 1].forEach((s) => { if (v.pos[s] === i) tk.append(el('i', 't' + s + (fresh && by === s && lastE && lastE.d ? ' mv' : ''), racer[s])); });
    if (tk.childNodes.length) e.append(tk);
    e.setAttribute('aria-label', (q.name || q.t) + (q.p ? ` ${q.p}` : ''));
    e.onclick = () => { if (!q.p) return; b.sel = b.sel === i ? null : i; haptic(5); mesaRedraw('vuelta'); };
    grid.append(e);
  });
  const mid = el('div', 'vt-mid'), money = el('div', 'vt-cash');
  [0, 1].forEach((s) => { const x = el('div', 'c' + s); x.append(el('b', null, `${racer[s]} ${num(v.cash[s])} 🪙`), el('small', null, `${v.jail[s] ? '🔒 ' : ''}${v.free[s] ? '🎟️ ' : ''}${t('vtWorth')}: ${num(v.worth[s])}`)); if (v.loan[s]) x.append(el('small', 'debt', t('vtDebt', { n: num(v.loan[s]) }))); money.append(x); });
  mid.append(money);
  if (lastD) { const d = el('div', 'vt-dice'); lastD.d.forEach((n) => d.append(dieEl(n, fresh && lastD === lastE && v.phase === 'roll' ? 'roll' : ''))); mid.append(d); }
  // La casilla elegida (o donde se cayó): precio, dueño y lo que cobra en cada nivel
  const show = v.auc ? v.auc.i : b.sel != null ? b.sel : v.phase === 'buy' || v.phase === 'build' ? v.pos[g.turn === 'me' ? 0 : 1] : null;
  if (show != null && VT.sq[show].p) {
    const q = VT.sq[show], o = v.own[show], i = el('div', 'vt-info'), due = (own) => Math.round(SB.vtRent(own, show) * (100 + v.rise) / 100);
    if (q.t === 'city') i.style.setProperty('--g', VT_COL[q.g]);
    i.append(el('b', null, `${q.em} ${q.name} · ${num(q.p)} 🪙`), el('small', null, `${o ? (o.s ? pName() : t('you')) + ' ' + vtHouses(o.l) : t('vtFree')} · ${o && o.m ? t('vtMorted') : t('vtRent', { n: num(due(v.own)) })}`));
    if (q.t === 'city') {
      const lv = el('div', 'lv');
      for (let l = 1; l <= VT.top; l++) { const x = el('span', o && o.l === l ? 'on' : ''); x.append(el('i', null, vtHouses(l)), num(due({ ...v.own, [show]: { s: o ? o.s : 0, l } }))); lv.append(x); }
      i.append(lv);
    }
    mid.append(i);
  }
  if (v.auc && live) mid.append(el('div', 'vt-deal', `🔨 ${t('vtAucInfo', { g: VT.sq[v.auc.i].name })}: ${num(v.auc.bid)} 🪙${v.auc.by ? ` · ${v.auc.by === 'me' ? t('you') : pName()}` : ''}`));
  if (v.offer && live) {
    // Siempre visto desde quien mira: lo que da y lo que recibe
    const mine = v.offer.from === 'me', side = (ids, cash) => [...ids.map((x) => `${VT.sq[x].em} ${VT.sq[x].name}`), cash ? `${num(cash)} 🪙` : ''].filter(Boolean).join(' · ') || '—';
    const d = el('div', 'vt-deal'), G2 = side(v.offer.give, v.offer.gc), W2 = side(v.offer.want, v.offer.wc);
    d.append(el('b', null, `🤝 ${t('vtTradeQ', { p: pName() })}`), el('p', null, `${t('vtGive')}: ${mine ? G2 : W2}`), el('p', null, `${t('vtGet')}: ${mine ? W2 : G2}`)); mid.append(d);
  }
  if (my) {
    const acts = el('div', 'mj-claims'), at = VT.sq[v.pos[0]], can = (k) => g.moves.some((m) => m.k === k), go = (k) => () => mesaMove('vuelta', g, k);
    const small = el('div', 'vt-two');
    if (v.phase === 'offer') { if (can('yes')) acts.append(mzBtn('hu', `🤝 ${t('vtYes')}`, go('yes'))); acts.append(mzBtn('', t('vtNo'), go('no'))); }
    else if (v.phase === 'auction') {
      const bids = el('div', 'vt-two'); g.moves.filter((m) => m.bid).forEach((m) => bids.append(mzBtn('hu', t('vtBid', { n: num(m.bid) }), go(m.k)))); acts.append(bids, mzBtn('', t('vtPass'), go('pass')));
    } else {
      // Administrar la ciudad tocada
      if (b.sel != null) {
        const s = b.sel, has = (k) => can(k + s);
        if (has('h')) acts.append(mzBtn('hu', `🏠 ${t('vtBuild', { g: VT.sq[s].name, n: num(SB.vtCost(s)) })}`, go('h' + s)));
        if (has('s')) small.append(mzBtn('', t('vtSellH', { n: num(SB.vtCost(s) / 2) }), go('s' + s)));
        if (has('m')) small.append(mzBtn('', `🏦 ${t('vtMort', { n: num(SB.vtMort(s)) })}`, go('m' + s)));
        if (has('u')) small.append(mzBtn('', `🏦 ${t('vtUnm', { n: num(SB.vtUnmort(s)) })}`, go('u' + s)));
      }
      if (can('loan')) small.append(mzBtn('', `💰 ${t('vtLoan', { n: num(VT.loan) })}`, go('loan')));
      if (can('repay')) small.append(mzBtn('', `💸 ${t('vtRepay', { n: num(VT.loan) })}`, go('repay')));
      if (v.phase === 'roll') {
        acts.append(mzBtn('act', `🎲 ${v.jail[0] ? t('vtTry') : t('cgRoll')}`, go('roll')));
        if (can('free')) acts.append(mzBtn('hu', `🎟️ ${t('vtUseFree')}`, go('free')));
        if (can('pay')) acts.append(mzBtn('hu', `🔓 ${t('vtPay', { n: num(VT.bail) })}`, go('pay')));
        if (v.offers > 0 && Object.keys(v.own).length) small.append(mzBtn('', `🤝 ${t('vtTrade')}`, () => vtTradeSheet(g)));
      } else {
        if (can('build')) acts.append(mzBtn('hu', `🏠 ${t('vtBuild', { g: at.name, n: num(SB.vtCost(v.pos[0])) })}`, go('build')));
        if (can('buy')) acts.append(mzBtn('hu', `🛒 ${t('vtBuy', { g: at.name, n: num(at.p) })}`, go('buy')));
        acts.append(mzBtn('', v.phase === 'buy' ? `🔨 ${t('vtAuction')}` : t('vtSkip'), go('skip')));
      }
    }
    if (small.childNodes.length) acts.append(small);
    mid.append(acts);
  }
  const log = el('div', 'vt-log');
  if (build.size && b.sel == null) log.append(el('p', 'tip', '🏗️ ' + t('vtCan')));
  v.log.slice().reverse().forEach((x) => log.append(el('p', x.by === 'me' ? 'me' : 'p', `${x.by === 'me' ? t('you') : pName()}:${x.d ? ` 🎲 ${num(x.d[0] + x.d[1])}` : ''}${x.ev.length ? (x.d ? ' · ' : ' ') + x.ev.map(vtEvent).join(' · ') : ''}`)));
  mid.append(log); grid.append(mid); area.append(grid);
  if (live) sub.textContent = t('vtRound', { n: num(v.round), a: num(v.rise) });
  if (fresh && lastE && lastE.ev.some((x) => x.e === 'jail')) setTimeout(() => { const [x, y] = centerOf(grid); FX.burst(x, y, 24, { emoji: '🚓' }); }, 300);
}

// Hoja para preparar un trato: se tocan las ciudades (sin casas) y se elige el dinero
function vtTradeSheet(g) {
  const old = $('vtTrade'); if (old) old.remove();
  const v = g.v, ov = el('div', 'ring-ov'), box = el('div', 'ring-box vt-trade'), pick = [new Set(), new Set()], cash = [0, 0]; ov.id = 'vtTrade';
  box.append(el('h2', null, `🤝 ${t('vtTradeQ', { p: pName() })}`));
  const send = el('button', 'btn gold', t('vtSend'));
  const upd = () => { send.disabled = !(pick[0].size + cash[0]) && !(pick[1].size + cash[1]); };
  [0, 1].forEach((s) => {
    const part = el('div', 'vt-part c' + s), chips = el('div', 'ring-chips');
    Object.entries(v.own).filter(([, o]) => o.s === s && !o.l).forEach(([i, o]) => {
      const q = VT.sq[i], c = el('button', 'pill', `${q.em} ${q.name}${o.m ? ' 🏦' : ''}`); c.type = 'button';
      if (q.t === 'city') c.style.borderInlineStart = `6px solid ${VT_COL[q.g]}`;
      c.onclick = () => { if (pick[s].has(i)) pick[s].delete(i); else pick[s].add(i); c.classList.toggle('on'); haptic(5); upd(); };
      chips.append(c);
    });
    const row = el('div', 'vt-money'), n = el('b', null, `${num(0)} 🪙`), step = (d) => { const x = el('button', 'chip-btn', (d > 0 ? '+' : '−') + num(Math.abs(d))); x.type = 'button'; x.onclick = () => { cash[s] = Math.max(0, Math.min(v.cash[s], cash[s] + d)); n.textContent = `${num(cash[s])} 🪙`; haptic(5); upd(); }; return x; };
    row.append(step(-50), step(-10), n, step(10), step(50));
    part.append(el('h4', null, t(s ? 'vtGet' : 'vtGive')), chips, el('small', null, t('vtMoney')), row); box.append(part);
  });
  const c = el('button', 'btn ghost', t('cancel')); c.onclick = () => ov.remove();
  send.onclick = () => { ov.remove(); mesaMove('vuelta', g, `t|${[...pick[0]].join(',')}|${[...pick[1]].join(',')}|${cash[0]}|${cash[1]}`); };
  upd(); box.append(send, c); ov.append(box); ov.onclick = (e) => { if (e.target === ov) ov.remove(); }; document.body.append(ov);
}

/* ----- Parqués ----- */
// El camino de 52 casillas en una cuadrícula de 15×15 [fila, columna], visto
// desde quien juega: su salida es la 0 (abajo) y la del otro, la 26 (arriba).
const PQ_PATH = (() => {
  const p = [], run = (r, c, dr, dc, n) => { for (let i = 0; i < n; i++) p.push([r + dr * i, c + dc * i]); };
  run(13, 6, -1, 0, 5); run(8, 5, 0, -1, 6); p.push([7, 0]); run(6, 0, 0, 1, 6); run(5, 6, -1, 0, 6); p.push([0, 7]);
  run(0, 8, 1, 0, 6); run(6, 9, 0, 1, 6); p.push([7, 14]); run(8, 14, 0, -1, 6); run(9, 8, 1, 0, 6); p.push([14, 7], [14, 6]);
  return p;
})();
const PQ_SAFE = [0, 8, 13, 21, 26, 34, 39, 47];
// Cada jugador ocupa una esquina «q»: 0 yo (abajo), 1 izquierda, 2 mi pareja (arriba), 3 derecha
const PQ_YARD = [[9, 0], [0, 0], [0, 9], [9, 9]];
const PQ_BOT = { 2: { em: '🌺', c: '#2563eb' }, 3: { em: '🦜', c: '#16a34a' } };
const PQ_END = [[[6.75, 8.65], [7.5, 8.65], [8.25, 8.65], [7.5, 8]], [[6.35, 6.75], [6.35, 7.5], [6.35, 8.25], [7, 7.5]], [[6.75, 6.35], [7.5, 6.35], [8.25, 6.35], [7.5, 7]], [[8.65, 6.75], [8.65, 7.5], [8.65, 8.25], [8, 7.5]]];
const pqLane = (q, k) => [[14 - k, 7], [7, k], [k, 7], [7, 14 - k]][q]; // recta final, k = 1…5
function pqXY(q, p, i) { // centro de la ficha, en unidades de casilla
  if (p < 0) { const [r, c] = PQ_YARD[q]; return [c + (i % 2 ? 3.9 : 2.1), r + (i > 1 ? 3.9 : 2.1)]; }
  if (p === 56) return PQ_END[q][i];
  const [r, c] = p > 50 ? pqLane(q, p - 50) : PQ_PATH[(p + q * 13) % 52];
  return [c + .5, r + .5];
}
function drawParques(area, g, b, { my, fresh, sub }) {
  const v = g.v, bots = v.bots || [], who = [null, null, null, null];
  who[0] = { pc: v.pc[0], c: '#ff4f8b' }; who[2] = { pc: v.pc[1], c: '#f5c84b' }; bots.forEach((x) => { who[x.q] = { pc: x.pc, ...PQ_BOT[x.id], id: x.id }; });
  const COL = [who[0].c, who[1] ? who[1].c : '#1d4ed8', who[2].c, who[3] ? who[3].c : '#15803d'], legal = my && v.phase === 'move' ? g.moves : [];
  const sq = (r, c, cls, st) => `<rect x="${c + .04}" y="${r + .04}" width=".92" height=".92" rx=".18" class="${cls}"${st ? ` style="${st}"` : ''}/>`;
  let h = '<rect width="15" height="15" rx=".6" class="pq-bg"/>';
  // Esquinas: las cárceles de quienes juegan (y adornos de Colombia si no hay bots)
  PQ_YARD.forEach(([y, x], q) => { h += `<rect x="${x + .2}" y="${y + .2}" width="5.6" height="5.6" rx=".9" fill="${COL[q]}" opacity=".9"/><rect x="${x + 1}" y="${y + 1}" width="4" height="4" rx="2" class="pq-yard"/>`; if (q % 2) h += `<text x="${x + 3}" y="${y + 3.05}" class="pq-em${who[q] ? ' sm' : ''}">${who[q] ? who[q].em : q === 1 ? '🌺' : '🦜'}</text>`; });
  PQ_PATH.forEach(([r, c], i) => {
    const q = i % 13 ? -1 : i / 13;
    h += sq(r, c, 'pq-c', q >= 0 && who[q] ? `fill:${COL[q]}` : '');
    if (PQ_SAFE.includes(i)) h += `<text x="${c + .5}" y="${r + .54}" class="pq-st">★</text>`;
  });
  for (let q = 0; q < 4; q++) for (let k = 1; k <= 5; k++) h += sq(...pqLane(q, k), 'pq-c', `fill:${COL[q]};opacity:${who[q] ? .75 : .5}`);
  h += `<path d="M6 6h3L7.5 7.5z" fill="${COL[2]}"/><path d="M6 9h3L7.5 7.5z" fill="${COL[0]}"/><path d="M6 6v3L7.5 7.5z" fill="${COL[1]}"/><path d="M9 6v3L7.5 7.5z" fill="${COL[3]}"/>`;
  // Fichas: varias iguales en una casilla se dibujan una vez, con su número
  const spots = new Map();
  [1, 3, 2, 0].forEach((s) => who[s] && who[s].pc.forEach((p, i) => { const k = p < 0 || p === 56 ? `${s}:${p}:${i}` : `${s}:${p}`; const x = spots.get(k); if (x) x.n++; else spots.set(k, { s, p, i, n: 1, xy: pqXY(s, p, i) }); }));
  const all = [...spots.values()], SHIFT = [[-.22, .22], [-.22, -.22], [.22, -.22], [.22, .22]];
  all.forEach((a) => {
    let [x, y] = a.xy;
    if (all.some((o) => o !== a && o.s !== a.s && o.xy[0] === x && o.xy[1] === y)) { x += SHIFT[a.s][0]; y += SHIFT[a.s][1]; }
    const can = a.s === 0 && legal.some((m) => m.from === a.p);
    const mv = fresh && (a.s % 2 ? (v.blog || []).some((l) => l.id === who[a.s].id && l.to.includes(a.p)) : v.last && v.last.t === 'move' && (v.last.by === 'me') === (a.s === 0) && v.last.to === a.p);
    h += `<g class="pq-p${can ? ' can' : ''}${b.sel === a.p && a.s === 0 ? ' sel' : ''}${mv ? ' mv' : ''}" ${can ? `data-p="${a.p}"` : ''}><circle cx="${x}" cy="${y}" r="${a.p === 56 ? .3 : .4}" fill="${COL[a.s]}"/><circle cx="${x}" cy="${y}" r="${a.p === 56 ? .12 : .18}" fill="#fff" opacity=".55"/>${a.n > 1 ? `<text x="${x}" y="${y + .03}" class="pq-n">${a.n}</text>` : ''}${can ? `<circle cx="${x}" cy="${y}" r=".95" fill="transparent"/>` : ''}</g>`;
  });
  const uniq = (from) => [...new Map(legal.filter((m) => m.from === from).map((m) => [m.d, m])).values()];
  const targets = b.sel != null ? uniq(b.sel) : [];
  targets.forEach((m) => { const [x, y] = pqXY(0, m.to, m.i); h += `<circle cx="${x}" cy="${y}" r=".5" class="pq-to" data-k="${m.k}"/>`; });
  const wrap = el('div', 'pq'); wrap.innerHTML = `<svg viewBox="0 0 15 15" role="img">${h}</svg>`;
  wrap.firstChild.setAttribute('aria-label', t('parquesTitle'));
  wrap.querySelectorAll('[data-p]').forEach((e) => { e.onclick = () => {
    const p = Number(e.dataset.p), ms = uniq(p);
    if (ms.length === 1) return mesaMove('parques', g, ms[0].k);
    b.sel = b.sel === p ? null : p; haptic(5); mesaRedraw('parques');
  }; });
  wrap.querySelectorAll('[data-k]').forEach((e) => { e.onclick = () => mesaMove('parques', g, e.dataset.k); });
  area.append(wrap);
  // Dados: se apaga el que ya se usó
  if (v.roll) {
    const row = el('div', 'pq-dice'), left = v.dice.slice(), rolled = v.last && v.last.t === 'roll';
    v.roll.forEach((n) => { const k = left.indexOf(n), used = v.phase === 'move' && k < 0; if (k >= 0) left.splice(k, 1); row.append(dieEl(n, (used ? 'used' : '') + (fresh && rolled ? ' roll' : ''))); });
    area.append(row);
  }
  const bits = v.last ? v.last.ev.map((x) => t('pqE.' + x)) : [];
  if (my && v.phase === 'roll' && v.pc[0].every((p) => p < 0 || p === 56)) bits.push(t('pqTries', { n: num(v.tries) }));
  if (my && v.phase === 'move') bits.push(t('pqPick'));
  if (bits.length) sub.textContent = bits.join(' · ');
  const acts = el('div', 'mj-claims');
  if (my && v.phase === 'roll') acts.append(mzBtn('act', `🎲 ${t('cgRoll')}`, () => mesaMove('parques', g, 'roll')));
  targets.forEach((m) => { const x = mzBtn('', '', () => mesaMove('parques', g, m.k)); x.append(dieEl(m.d)); x.setAttribute('aria-label', num(m.d)); acts.append(x); });
  if (acts.childNodes.length) area.append(acts);
  // Lo que hizo el bot que jugó en medio
  const nameOf = (x) => (x === 'me' ? t('you') : x === 'p' ? pName() : PQ_BOT[x].em);
  if (v.blog && v.blog.length) { const log = el('div', 'pq-log'); v.blog.forEach((l) => log.append(el('p', null, `${PQ_BOT[l.id].em} 🎲 ${num(l.roll[0])} + ${num(l.roll[1])}${l.ev.map((x) => ' · ' + (x === 'cap' ? '😈 → ' + [...new Set(l.hit)].map(nameOf).join(', ') : t('pqE.' + x))).join('')}`))); area.append(log); }
  if (fresh && v.last && v.last.ev.some((x) => x === 'home' || x === 'crown')) setTimeout(() => { const [x, y] = centerOf(wrap); FX.burst(x, y, 30, { emoji: '👑' }); }, 250);
}

/* ----- Pasur ----- */
function drawPasur(area, g, b, { my, fresh, sub }) {
  const v = g.v, table = el('div', 'ps-table');
  const opp = el('div', 'ps-row'); for (let i = 0; i < v.oppN; i++) opp.append(cardEl(null));
  const opts = my && b.sel != null ? g.moves.filter((m) => m.card === b.sel) : [];
  const capAll = new Set(opts.flatMap((m) => m.cap));
  const pool = el('div', 'ps-row pool');
  v.table.forEach((c) => {
    const e = cardEl(c, (capAll.has(c) ? 'cap' : '') + (fresh && v.last && v.last.card === c ? ' fresh' : ''), 'button');
    e.onclick = () => { const m = opts.filter((x) => x.cap.includes(c)); if (m.length === 1) mesaMove('pasur', g, m[0].k); };
    pool.append(e);
  });
  const hand = el('div', 'ps-row hand');
  v.hand.forEach((c) => {
    const e = cardEl(c, b.sel === c ? 'sel' : '', 'button');
    e.onclick = () => {
      if (!my) { haptic([10, 30, 10]); return; }
      const ms = g.moves.filter((m) => m.card === c);
      if (b.sel === c) { if (ms.length === 1) mesaMove('pasur', g, ms[0].k); return; }
      b.sel = c; haptic(5); mesaRedraw('pasur');
    };
    hand.append(e);
  });
  table.append(opp, pool, hand); area.append(table);
  if (opts.length > 1) {
    sub.textContent = t('psTake');
    const o = el('div', 'ps-opts');
    opts.forEach((m) => { const x = el('button', 'ps-opt'); x.type = 'button'; m.cap.forEach((c) => x.append(cardEl(c))); x.onclick = () => mesaMove('pasur', g, m.k); o.append(x); });
    area.append(o);
  } else if (opts.length === 1) {
    const o = el('div', 'mj-claims'), x = el('button', 'mj-claim act', '✓'); x.type = 'button'; x.onclick = () => mesaMove('pasur', g, opts[0].k); o.append(x); area.append(o);
  }
  if (g.status === 'live' && opts.length < 2) {
    const l = v.last, bits = [t('psWon', { a: num(v.won[0]), b: num(v.won[1]), p: pName() }), t('psDeck', { n: num(v.deck) })];
    if (l && l.sur) bits.unshift('🌟 ' + t('psSur'));
    sub.textContent = bits.join(' · ');
    if (fresh && l && l.sur) { FX.shower(1600, { emoji: '🌟' }); }
  }
  if (v.score) {
    const tb = el('table', 'ps-score'), head = el('tr'); head.append(el('th'), el('th', null, t('wmlMe')), el('th', null, pName())); tb.append(head);
    ['clubs', 'aces', 'jacks', 'two', 'ten', 'sur', 'total'].forEach((k) => { const r = el('tr'); r.append(el('td', null, t('psL.' + k)), el('td', null, num(v.score[0][k])), el('td', null, num(v.score[1][k]))); tb.append(r); });
    area.append(tb);
  }
}

/* ----- Torre de mahjong a dos ----- */
const TW_POS = [];
for (const [z, x0, y0, w, h] of [[0, 0, 0, 8, 6], [1, 1, 1, 6, 4], [2, 2, 2, 4, 2], [3, 3, 2.5, 2, 1]]) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) TW_POS.push({ x: x0 + x, y: y0 + y, z });
function twFree(i, alive) {
  const a = TW_POS[i]; let l = false, r = false;
  for (let j = 0; j < TW_POS.length; j++) {
    if (j === i || !alive[j]) continue;
    const b = TW_POS[j], dx = b.x - a.x, dy = Math.abs(b.y - a.y);
    if (b.z === a.z + 1 && Math.abs(dx) < 1 && dy < 1) return false;
    if (b.z === a.z && dy < 1) { if (dx === -1) l = true; if (dx === 1) r = true; }
  }
  return !(l && r);
}
function drawTower(area, g, b, { my, live, fresh, sub }) {
  const v = g.v, box = el('div', 'tw'), nodes = [];
  // Medidas en % del ancho, para que sirva en cualquier pantalla
  const W = 11.9, H = W * 4 / 3 * 0.97;
  TW_POS.forEach((p, i) => {
    const ghost = fresh && v.last && (v.last.a === i || v.last.b === i) && !v.alive[i] && !v.mixed;
    if (!v.alive[i] && !ghost) return;
    const e = MJ.tile(v.faces[i], ghost ? 'gone' : twFree(i, v.alive) ? '' : 'blocked', 'button');
    nodes[i] = e;
    e.style.cssText = `width:${W - 0.3}%;left:${2.6 + p.x * W - p.z * 1.2}%;top:calc(var(--w) * ${(2.6 + p.y * H - p.z * 1.7) / 100});z-index:${p.z * 100 + Math.round(p.y * 8) + p.x}`;
    if (b.sel === i) e.classList.add('sel');
    e.onclick = () => {
      if (!my) { if (live) haptic([10, 30, 10]); return; }
      const m = g.moves.find((x) => (x.a === b.sel && x.b === i) || (x.b === b.sel && x.a === i));
      if (m) return mesaMove('mjs', g, m.k);
      if (!twFree(i, v.alive)) { haptic([10, 30, 10]); return; }
      b.sel = b.sel === i ? null : i; haptic(5); mesaRedraw('mjs');
    };
    box.append(e);
  });
  area.append(box);
  const bits = [];
  if (live && v.mixed) bits.push(t('mjsMixed'));
  if (my) bits.push(t('mjsTurn', { n: num(v.left) }));
  bits.push(t('mjsPts', { a: num(v.got[0]), b: num(v.got[1]), p: pName() }));
  if (live) bits.push(t('mjsLeft', { n: num(v.alive.filter(Boolean).length) }));
  sub.textContent = bits.join(' · ');
  if (my && g.moves.length) {
    const r = el('div', 'mj-claims'), h = el('button', 'mj-claim', `💡 ${t('mjsHint')}`); h.type = 'button';
    h.onclick = () => { const m = g.moves[0]; [m.a, m.b].forEach((i) => nodes[i].classList.add('mjhint')); haptic(12); };
    r.append(h); area.append(r);
  }
}

/* ----- Memorama a dos ----- */
function drawMemo(area, g, b, { my, live, fresh, sub }) {
  const v = g.v, grid = el('div', 'memo-grid');
  v.cards.forEach((c, i) => {
    const e = el('button', 'mc' + (c ? ' up' : '') + (c && c.who ? ' ok ' + c.who : '')); e.type = 'button';
    const inn = el('div', 'in'), back = el('div', 'b', 'S'), front = el('div', 'f');
    if (c) {
      const plain = () => { front.textContent = MEMO_EMOJI[c.f]; };
      if (c.photo) { const im = el('img'); im.alt = '📷'; fetchMedia(c.photo).then((u) => { im.src = u; }).catch(plain); front.append(im); } else plain();
    }
    inn.append(back, front); e.append(inn);
    e.onclick = () => {
      const m = my && g.moves.find((x) => x.i === i);
      if (m) mesaMove('memo', g, m.k); else if (live) haptic([10, 30, 10]);
    };
    grid.append(e);
  });
  area.append(grid);
  sub.textContent = t('pairsGot', { a: num(v.got[0]), b: num(v.got[1]), p: pName() });
  if (fresh && v.last && v.last.ok && v.last.by === 'me') { haptic([20, 30, 40]); setTimeout(() => { const [x, y] = centerOf(grid); FX.burst(x, y, 24, { emoji: '💗' }); }, 200); }
}

/* =================== Hoy juntos: todo lo que hay que completar =================== */
function activities() {
  const s = state, p = s.play || {}, sc = s.science || {}, out = [];
  const add = (group, id, em, key, tab2, card, me, pa) => out.push({ group, id, em, name: t(key), tab: tab2, card, me: !!me, p: !!pa, wait: !me && pa ? 'me' : me && !pa ? 'p' : null });
  add('daily', 'touch', '💗', 'actTouch', 'home', null, s.iSentToday, s.partnerSentToday);
  if (s.question) add('daily', 'q', '💭', 'qTitle', 'ask', 'qCard', s.question.mine, s.question.partnerAnswered);
  if (s.tot) add('daily', 'tot', '🎲', 'totTitle', 'ask', 'totCard', s.tot.mine, s.tot.partnerPlayed);
  if (p.wml) add('daily', 'wml', '🤔', 'wmlTitle', 'ask', 'wmlCard', p.wml.mine, p.wml.partnerDone);
  if (sc.lmap) add('daily', 'lmap', '🗺️', 'lmapTitle', 'ask', 'lmapCard', sc.lmap.mine, sc.lmap.partnerPlayed);
  if (sc.chal) add('daily', 'chal', '🔬', 'chalTitle', 'home', 'chalCard', sc.chal.me, sc.chal.partner);
  if (sc.checkin) add('weekly', 'ci', '📈', 'checkinTitle', 'us', 'ciCard', sc.checkin.mine, sc.checkin.partnerDone);
  if (s.miss) add('weekly', 'miss', '🌱', 'missTitle', 'us', 'missCard', s.miss.me.every(Boolean), s.miss.partner.every(Boolean));
  if (s.weekly) { const d = s.weekly.cookDone && s.weekly.outDone; add('weekly', 'week', '🗓️', 'weekTitle', 'us', 'weekCard', d, d); }
  const game = (id, em, key, card, live, mine) => { if (live) out.push({ group: 'games', id, em, name: t(key), tab: 'together', card, me: !mine, p: !!mine, wait: mine ? 'me' : 'p' }); };
  const gm = p.mesa || {};
  for (const [k, em] of [['vuelta', '🇨🇴'], ['parques', '🎲'], ['mjs', '🏯'], ['pasur', '🃏'], ['memo', '🧠']]) { const g = gm[k] && gm[k].game; game(k, em, k + 'Title', k + 'Card', g && g.status === 'live', g && g.turn === 'me'); }
  const rv = p.boards && p.boards.reversi && p.boards.reversi.game; game('reversi', '⚫', 'reversiTitle', 'reversiCard', rv && rv.status === 'live', rv && rv.turn === 'me');
  const c4 = p.c4 && p.c4.game; game('c4', '🔴', 'c4Title', 'c4Card', c4 && c4.status === 'live', c4 && c4.turn === 'me');
  game('dice', '🏎️', 'diceTitle', 'diceCard', s.dice && s.dice.status === 'live', s.dice && s.dice.myTurn);
  if (p.story && p.story.cur) add('weekly', 'story', '📖', 'storyTitle', 'us', 'storyCard', !p.story.myTurn, p.story.myTurn); // escribir no es un juego: va en Armonía
  return out;
}
// Ir a una actividad: abre su pestaña, despliega la tarjeta y baja hasta ella
function goCard(tab2, cardId) {
  const tb = document.querySelector(`.tab[data-tab=${tab2}]`);
  if (tb && tab !== tab2) tb.click();
  setTimeout(() => {
    const c = cardId ? $(cardId) : document.querySelector('.orb-wrap'); if (!c) return;
    openFold(c, true); c.classList.remove('rv');
    c.scrollIntoView({ behavior: 'smooth', block: cardId ? 'start' : 'center' });
    c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash');
  }, 160);
}
function openFold(c, on) { if (c.classList.contains('fold')) { c.classList.toggle('open', on); const h = c.querySelector(':scope > h3'); if (h) h.setAttribute('aria-expanded', String(c.classList.contains('open'))); } }
function makeFold(c) {
  const h = c.querySelector(':scope > h3'); if (!h) return;
  // El emoji del título pasa a su medallón
  const n = h.firstChild;
  if (n && n.nodeType === 3 && n.textContent.trim()) { const ic = document.createElement('span'); ic.className = 'ic'; ic.textContent = n.textContent.trim(); n.replaceWith(ic); }
  c.classList.add('fold'); h.tabIndex = 0; h.setAttribute('role', 'button'); h.setAttribute('aria-expanded', 'false');
  const tog = () => { openFold(c, !c.classList.contains('open')); haptic(5); };
  h.onclick = tog; h.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } };
}
const stText = (a) => (a.wait === 'me' ? ['me', t('stMe')] : a.wait === 'p' ? ['p', t('stP', { p: pName() })] : a.me && a.p ? ['done', '✓ ' + t('stDone')] : null);
/* =================== Barra fija de arriba: juegos y escribir =================== */
function renderQuick(list) {
  const mine = list.filter((a) => a.group === 'games' && a.wait === 'me'), g = $('qbGames'), w = $('qbWrite');
  g.classList.toggle('call', !!mine.length);
  g.textContent = '';
  if (mine.length) {
    const tx = el('span', 'tx'); tx.append(el('small', null, t('diceYourTurn')), el('b', null, mine[0].name));
    g.append(el('span', 'em', mine[0].em), tx);
    if (mine.length > 1) g.append(el('i', 'qb-n', '+' + num(mine.length - 1)));
  } else g.textContent = `🎮 ${t('qbGames')}`;
  g.onclick = () => { haptic(8); if (mine.length) return goCard(mine[0].tab, mine[0].card); document.querySelector('.tab[data-tab=together]').click(); scrollTo({ top: 0, behavior: 'smooth' }); };
  w.textContent = `✍️ ${t('qbWrite')}`;
  // El foco va en el mismo toque: si no, el iPhone no abre el teclado
  w.onclick = () => { haptic(8); if (tab !== 'home') document.querySelector('.tab[data-tab=home]').click(); const i = $('directInput'); i.focus({ preventScroll: true }); setTimeout(() => i.scrollIntoView({ behavior: 'smooth', block: 'center' }), 200); };
}
let hubSig = '', hubOpen = false, autoOpened = {};
function renderHub() {
  if (!state || !state.partnerName || !$('hubBody')) return;
  const list = activities();
  renderQuick(list);
  // Estado en cada tarjeta plegable
  list.forEach((a) => {
    const c = a.card && $(a.card); if (!c || !c.classList.contains('fold')) return;
    const h = c.querySelector(':scope > h3'), x = stText(a);
    let f = h.querySelector('.fst');
    if (!x) { if (f) f.remove(); } else { if (!f) { f = el('span'); h.append(f); } if (f.textContent !== x[1]) f.textContent = x[1]; f.className = 'fst ' + x[0]; }
    c.classList.toggle('wait', a.wait === 'me');
    if (a.wait === 'me' && !autoOpened[a.id]) openFold(c, true);
    autoOpened[a.id] = a.wait === 'me';
  });
  const liveCards = new Set(list.map((a) => a.card));
  document.querySelectorAll('#togetherView .card.fold').forEach((c) => { if (!liveCards.has(c.id)) { const f = c.querySelector('.fst'); if (f) f.remove(); c.classList.remove('wait'); } });
  const inTab = (x) => list.some((a) => a.tab === x && a.wait === 'me');
  if (inTab('together') && tab !== 'together') $('togBadge').classList.remove('hidden');
  $('askBadge').classList.toggle('hidden', !(inTab('ask') && tab !== 'ask'));

  const daily = list.filter((a) => a.group === 'daily'), weekly = list.filter((a) => a.group === 'weekly'), games = list.filter((a) => a.group === 'games');
  const mine = list.filter((a) => a.wait === 'me'), todo = daily.filter((a) => !a.me), theirs = list.filter((a) => a.wait === 'p');
  const out = state.ring && state.ring.out;
  const sig = [lang, pName(), hubOpen, JSON.stringify(list), JSON.stringify(out)].join('|');
  if (sig === hubSig) return; hubSig = sig;
  const body = $('hubBody'); body.innerHTML = '';
  const total = daily.length * 2, done = daily.reduce((n, a) => n + (a.me ? 1 : 0) + (a.p ? 1 : 0), 0);
  const top = el('div', 'hub-top'), ring = el('div', 'hub-ring', `${num(Math.round(done / total * 100))}%`); ring.style.setProperty('--a', done / total * 100 + '%');
  const tx = el('div'); tx.append(el('b', null, t('hubTitle')), el('small', null, `${t('you')} ${num(daily.filter((a) => a.me).length)}/${num(daily.length)} · ${pName()} ${num(daily.filter((a) => a.p).length)}/${num(daily.length)}`));
  top.append(ring, tx); body.append(top);
  // Botón grande: lo que espera de mí → lo siguiente → todo hecho
  const big = el('button', 'hub-big'); big.type = 'button';
  const fill = (em, b, s) => { const w = el('span'); w.append(el('b', null, b), el('span', 'sub', s)); big.append(el('span', 'em', em), w); };
  const next = mine[0] || todo[0];
  if (next) {
    if (next === mine[0]) { big.classList.add('call'); fill(next.em, t('hubWaiting', { p: pName() }), next.name + (mine.length > 1 ? ` +${num(mine.length - 1)}` : '')); }
    else fill(next.em, t('hubNext'), next.name);
    big.onclick = () => { haptic(12); goCard(next.tab, next.card); };
  } else if (theirs.length) { fill('⏳', t('stP', { p: pName() }), theirs[0].name + (theirs.length > 1 ? ` +${num(theirs.length - 1)}` : '')); big.onclick = () => ringSheet('wait', theirs[0].id); }
  else { big.classList.add('all'); fill('🎉', t('hubAll'), t('hubAllSub')); big.onclick = () => { FX.fireworks(5); FX.shower(2500, { emoji: '💞' }); }; }
  body.append(big);
  const bell = el('button', 'hub-bell', `🔔 ${t('hubBell', { p: pName() })}`); bell.type = 'button'; bell.onclick = () => ringSheet(); body.append(bell);
  if (out) body.append(el('p', 'hub-out', out.reply ? t(out.reply === 'go' ? 'ringGoPush' : 'ringLaterPush', { p: pName() }) : t('ringNoReply')));
  const more = el('button', 'hub-more', hubOpen ? '▲' : `${t('hubMore')} ▼`); more.type = 'button'; more.onclick = () => { hubOpen = !hubOpen; renderHub(); };
  body.append(more);
  if (hubOpen) {
    const box = el('div', 'hub-list');
    for (const [title, arr] of [[t('hubGames'), games], [t('hubDaily'), daily], [t('hubWeekly'), weekly]]) {
      if (!arr.length) continue;
      box.append(el('h4', null, title));
      arr.slice().sort((x, y) => (y.wait === 'me') - (x.wait === 'me') || x.me - y.me).forEach((a) => {
        const r = el('button', 'hub-row' + (a.me && a.p ? ' done' : '')); r.type = 'button';
        r.append(el('span', null, a.em), el('span', 'n', a.name));
        const x = stText(a); if (x) r.append(el('span', 'fst ' + x[0], x[1]));
        r.onclick = () => goCard(a.tab, a.card);
        box.append(r);
      });
    }
    body.append(box);
  }
  // Celebrar una vez al día cuando los dos lo completan todo
  if (done === total && daily.length && store.get('sahar_allday') !== todayKey()) { store.set('sahar_allday', todayKey()); celebrate('🎉', t('hubAll'), t('hubAllSub')); }
}

/* =================== Botón grande: avisar a la pareja =================== */
function ringSheet(kind, act) {
  const old = $('ringSheet'); if (old) old.remove();
  const list = activities(), waitP = list.filter((a) => a.wait === 'p');
  let sel2 = act || (waitP[0] ? waitP[0].id : 'any');
  const ov = el('div', 'ring-ov'); ov.id = 'ringSheet';
  const box = el('div', 'ring-box');
  box.append(el('h2', null, t('ringTitle', { p: pName() })));
  const chips = el('div', 'ring-chips');
  const opts = [{ id: 'any', em: '💗', name: t('ringAny') }, ...list.filter((a) => a.me || a.group === 'games').sort((x, y) => (y.wait === 'p') - (x.wait === 'p'))];
  const draw = () => { chips.innerHTML = ''; opts.forEach((a) => { const c = el('button', 'pill' + (a.id === sel2 ? ' on' : ''), `${a.em} ${a.name}`); c.type = 'button'; c.onclick = () => { sel2 = a.id; draw(); haptic(5); }; chips.append(c); }); };
  draw(); box.append(chips);
  const send = async (k, btn) => {
    box.querySelectorAll('.btn').forEach((x) => { x.disabled = true; });
    try {
      const r = await api('/api/ring', 'POST', { kind: k, act: sel2 });
      state = r; ov.remove(); haptic([20, 40, 60]); FX.shower(1200, { emoji: k === 'wait' ? '⏳' : '✅' });
      toast(r.delivered ? t('ringSent', { p: pName() }) : t('ringSentNoPush', { p: pName() })); renderHub();
    } catch (e) { toast(errText(e)); box.querySelectorAll('.btn').forEach((x) => { x.disabled = false; }); }
  };
  const w = el('button', 'btn gold', `⏳ ${t('ringBtnWait')}`), d = el('button', 'btn', `✅ ${t('ringBtnDone')}`), c = el('button', 'btn ghost', t('cancel'));
  w.onclick = () => send('wait'); d.onclick = () => send('done'); c.onclick = () => ov.remove();
  if (kind === 'done') box.append(d, w, c); else box.append(w, d, c);
  ov.append(box); ov.onclick = (e) => { if (e.target === ov) ov.remove(); };
  document.body.append(ov);
}
let ringBusy = false;
function ringCheck() {
  const r = state && state.ring && state.ring.in, cur = $('ringIn');
  if (!r || (cur && cur.dataset.id !== r.id)) { if (cur) cur.remove(); if (!r) return; }
  if ($('ringIn') || ringBusy || raceOpen) return;
  const a = activities().find((x) => x.id === r.act) || RING_WHERE(r.act);
  const ov = el('div', 'ring-ov'); ov.id = 'ringIn'; ov.dataset.id = r.id;
  const box = el('div', 'ring-box');
  const key = (r.kind === 'wait' ? 'ringWait' : 'ringDone') + (r.act === 'any' ? 'Any' : '');
  box.append(el('span', 'em', r.kind === 'wait' ? '⏳' : '✅'), el('h2', null, t(key, { p: pName(), g: a ? a.name : '' })));
  const reply = async (x) => {
    ringBusy = true; ov.remove();
    if (x === 'go' && a && a.tab) goCard(a.tab, a.card);
    try { state = await api('/api/ring/ack', 'POST', { id: r.id, reply: x }); } catch (e) { toast(errText(e)); }
    ringBusy = false; renderHub();
  };
  const go = el('button', 'btn gold', `🏃 ${t('ringGo')}`), later = el('button', 'btn ghost', `🕐 ${t('ringLater')}`);
  go.onclick = () => reply('go'); later.onclick = () => reply('later');
  box.append(go, later); ov.append(box); document.body.append(ov);
  haptic([60, 60, 60, 60, 120]);
}
// Actividades que no están en la lista en este momento (partida ya terminada, etc.)
function RING_WHERE(id) {
  const m = { vuelta: 'vuelta', parques: 'parques', mjs: 'mjs', pasur: 'pasur', memo: 'memo', reversi: 'reversi', c4: 'c4', dice: 'dice', story: 'story' }[id];
  return m ? { name: t(m + 'Title'), tab: m === 'story' ? 'us' : 'together', card: m + 'Card' } : null;
}
