// Sahar — reglas de Pasur, Memorama, Vuelta a Colombia y Parqués.
// Solo las usa el servidor: así nadie puede ver la mano del otro o la
// baraja. A cada jugador se le manda únicamente su «vista» y sus jugadas legales.
// Asientos: 0 y 1. Cada jugada tiene una clave de texto «k» (lo único que manda la app).
const crypto = require('crypto');
const BOARDS = require('./public/boards.js');
const defaultRng = (n) => crypto.randomInt(n);
const clone = (x) => JSON.parse(JSON.stringify(x));
const opp = (s) => 1 - s;
function shuffle(a, rng) { for (let i = a.length - 1; i > 0; i--) { const j = rng(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const take = (arr, x, n = 1) => { for (let k = 0; k < n; k++) arr.splice(arr.indexOf(x), 1); };

// ===========================================================================
// PASUR (چهار برگ): sumar 11. Carta = palo*13 + valor
// (valor 0=As … 12=K; palos: 0 tréboles, 1 diamantes, 2 corazones, 3 picas)
// ===========================================================================
const rank = (c) => c % 13, suit = (c) => Math.floor(c / 13);
const pasur = {
  points: 4,
  init(rng = defaultRng) {
    let deck;
    do deck = shuffle(Array.from({ length: 52 }, (_, i) => i), rng); while (deck.slice(0, 4).some((c) => rank(c) === 10)); // sin jotas en la mesa
    const table = deck.splice(0, 4);
    return { deck, table, hands: [deck.splice(0, 4), deck.splice(0, 4)], won: [[], []], sur: [0, 0], turn: 0, lastCap: null, done: false, last: null };
  },
  takes(st, card) {
    const r = rank(card);
    if (r === 10) { const all = st.table.filter((c) => rank(c) < 11); return all.length ? [all] : []; }
    if (r > 10) return st.table.filter((c) => rank(c) === r).map((c) => [c]);
    const nums = st.table.filter((c) => rank(c) < 10), out = [];
    const go = (i, left, acc) => {
      if (left === 0) { out.push(acc); return; }
      for (let j = i; j < nums.length; j++) { const v = rank(nums[j]) + 1; if (v <= left) go(j + 1, left - v, [...acc, nums[j]]); }
    };
    go(0, 11 - (r + 1), []);
    return out;
  },
  moves(st) {
    if (st.done) return [];
    return st.hands[st.turn].flatMap((card) => {
      const t = this.takes(st, card);
      return t.length ? t.map((cap) => ({ k: card + ':' + cap.slice().sort((a, b) => a - b).join('.'), card, cap })) : [{ k: String(card), card, cap: [] }];
    });
  },
  apply(s0, m) {
    const st = clone(s0), me = st.turn;
    take(st.hands[me], m.card);
    let sur = false;
    if (m.cap.length) {
      st.table = st.table.filter((c) => !m.cap.includes(c));
      st.won[me].push(m.card, ...m.cap); st.lastCap = me;
      // «Sur»: limpiar la mesa (no vale con jota ni en el último reparto)
      if (!st.table.length && rank(m.card) !== 10 && st.deck.length) { st.sur[me]++; sur = true; }
    } else st.table.push(m.card);
    st.last = { by: me, card: m.card, cap: m.cap, sur };
    st.turn = opp(me);
    if (!st.hands[0].length && !st.hands[1].length) {
      if (st.deck.length) st.hands = [st.deck.splice(0, 4), st.deck.splice(0, 4)];
      else {
        if (st.lastCap != null) st.won[st.lastCap].push(...st.table);
        st.table = []; st.done = true;
      }
    }
    return st;
  },
  score(st, s) {
    const w = st.won[s], nClubs = w.filter((c) => suit(c) === 0).length;
    const p = {
      clubs: nClubs >= 7 ? 7 : 0, aces: w.filter((c) => rank(c) === 0).length, jacks: w.filter((c) => rank(c) === 10).length,
      two: w.includes(1) ? 2 : 0, ten: w.includes(13 + 9) ? 3 : 0, sur: st.sur[s] * 5,
    };
    return { ...p, total: Object.values(p).reduce((a, b) => a + b, 0) };
  },
  result(st) {
    if (!st.done) return null;
    const a = this.score(st, 0).total, b = this.score(st, 1).total;
    return { winner: a === b ? 'draw' : a > b ? 0 : 1, reason: 'count' };
  },
  view(st, seat) {
    const o = opp(seat);
    return {
      table: st.table, hand: st.hands[seat], oppN: st.hands[o].length, deck: st.deck.length, won: [st.won[seat].length, st.won[o].length], sur: [st.sur[seat], st.sur[o]],
      score: st.done ? [this.score(st, seat), this.score(st, o)] : null, last: st.last && { ...st.last, by: st.last.by === seat ? 'me' : 'p' },
    };
  },
};

// ===========================================================================
// MEMORAMA a dos con sus fotos: mismo tablero, por turnos. Quien acierta, sigue.
// ===========================================================================
const memo = {
  points: 2,
  init(rng = defaultRng, ctx = {}) {
    return { cards: shuffle(Array.from({ length: 16 }, (_, i) => i >> 1), rng), photos: shuffle((ctx.photos || []).slice(), rng).slice(0, 8), found: Array(16).fill(null), open: null, got: [0, 0], turn: 0, last: null };
  },
  moves: (st) => [...st.cards.keys()].filter((i) => st.found[i] == null && i !== st.open).map((i) => ({ k: 'f' + i, i })),
  apply(s0, m) {
    const st = clone(s0), me = st.turn;
    if (st.open == null) { st.open = m.i; st.last = { by: me, a: m.i, b: null, ok: null }; return st; }
    const ok = st.cards[st.open] === st.cards[m.i];
    st.last = { by: me, a: st.open, b: m.i, ok };
    if (ok) { st.found[st.open] = st.found[m.i] = me; st.got[me]++; } else st.turn = opp(me);
    st.open = null;
    return st;
  },
  result(st) {
    if (st.found.some((x) => x == null)) return null;
    const [a, b] = st.got;
    return { winner: a === b ? 'draw' : a > b ? 0 : 1, reason: 'count' };
  },
  view(st, seat) {
    const up = (i) => st.found[i] != null || (st.last && (st.last.a === i || st.last.b === i));
    return {
      cards: st.cards.map((f, i) => (up(i) ? { f, photo: st.photos[f] || null, who: st.found[i] == null ? null : st.found[i] === seat ? 'me' : 'p' } : null)),
      open: st.open, got: [st.got[seat], st.got[opp(seat)]], last: st.last && { ...st.last, by: st.last.by === seat ? 'me' : 'p' },
    };
  },
};

// ===========================================================================
// VUELTA A COLOMBIA: comprar ciudades y cobrar alquiler, para dos. El tablero
// (24 casillas) y los alquileres están en public/boards.js. 20 turnos por persona:
// gana quien tenga más (dinero + ciudades + casas), o quien no quiebre.
// ===========================================================================
const VT = BOARDS.VUELTA, VT_N = VT.sq.length;
const vtWorth = (st, s) => st.cash[s] + Object.entries(st.own).reduce((n, [i, o]) => (o.s === s ? n + VT.sq[i].p + o.l * BOARDS.vtCost(+i) : n), 0);
function vtEv(st, e, x) { st.log[st.log.length - 1].ev.push({ e, ...x }); }
// Pagar: si no alcanza, el banco compra a mitad de precio lo más barato primero
function vtPay(st, s, n, to) {
  let sold = 0;
  while (st.cash[s] < n) {
    const mine = Object.keys(st.own).filter((i) => st.own[i].s === s).sort((a, b) => VT.sq[a].p - VT.sq[b].p);
    if (!mine.length) break;
    const i = mine.find((x) => st.own[x].l > 0) || mine[0];
    const got = st.own[i].l > 0 ? BOARDS.vtCost(+i) / 2 : VT.sq[i].p / 2;
    if (st.own[i].l > 0) st.own[i].l--; else delete st.own[i];
    st.cash[s] += got; sold += got;
  }
  if (sold) vtEv(st, 'sold', { n: sold });
  const paid = Math.min(n, st.cash[s]);
  st.cash[s] -= paid;
  if (to != null) st.cash[to] += paid;
  if (paid < n) st.broke = s;
}
function vtEnd(st) {
  if (st.broke != null) return;
  st.phase = 'roll';
  if (st.again) { st.again = false; return; }
  st.left[st.turn]--; st.dbl = 0; st.turn = opp(st.turn);
}
function vtJail(st) { st.pos[st.turn] = VT.jail; st.jail[st.turn] = 2; st.again = false; vtEv(st, 'jail'); vtEnd(st); }
function vtGo(st, n, rng) {
  const me = st.turn, to = st.pos[me] + n;
  if (to >= VT_N) { st.cash[me] += VT.salary; vtEv(st, 'start', { n: VT.salary }); }
  st.pos[me] = to % VT_N;
  const i = st.pos[me], q = VT.sq[i], o = st.own[i];
  if (q.p) {
    if (!o) { if (st.cash[me] >= q.p) { st.phase = 'buy'; return; } }
    else if (o.s !== me) { const r = BOARDS.vtRent(st.own, i); vtEv(st, 'rent', { n: r, i }); vtPay(st, me, r, o.s); }
    else if (q.t === 'city' && o.l < 2 && st.cash[me] >= BOARDS.vtCost(i)) { st.phase = 'build'; return; }
  } else if (q.t === 'tax') { vtEv(st, 'tax', { n: VT.tax }); vtPay(st, me, VT.tax); }
  else if (q.t === 'fest') { st.cash[me] += VT.fest; vtEv(st, 'fest', { n: VT.fest }); }
  else if (q.t === 'gojail') return vtJail(st);
  else if (q.t === 'card') {
    const c = rng(8); vtEv(st, 'card', { c });
    if (c === 0) st.cash[me] += 100;
    else if (c === 1) vtPay(st, me, 60);
    else if (c === 2) vtPay(st, opp(me), 40, me);
    else if (c === 3) vtPay(st, me, 50, opp(me));
    else if (c === 4) return vtGo(st, VT_N - i, rng);
    else if (c === 5) return vtJail(st);
    else if (c === 6) st.cash[me] += 30 * Object.values(st.own).filter((x) => x.s === me).length;
    else return vtGo(st, 3, rng);
  }
  vtEnd(st);
}
const vuelta = {
  points: 5,
  init: () => ({ turn: 0, phase: 'roll', pos: [0, 0], cash: [VT.cash, VT.cash], own: {}, jail: [0, 0], left: [VT.turns, VT.turns], dbl: 0, again: false, broke: null, log: [] }),
  moves(st) {
    if (st.phase !== 'roll') return [{ k: st.phase }, { k: 'skip' }];
    if (st.jail[st.turn]) return [{ k: 'roll' }, ...(st.cash[st.turn] >= VT.bail ? [{ k: 'pay' }] : [])];
    return [{ k: 'roll' }];
  },
  apply(s0, m, rng = defaultRng) {
    const st = clone(s0), me = st.turn, i = st.pos[me];
    if (m.k === 'buy') { st.cash[me] -= VT.sq[i].p; st.own[i] = { s: me, l: 0 }; vtEv(st, 'buy', { i }); vtEnd(st); return st; }
    if (m.k === 'build') { st.cash[me] -= BOARDS.vtCost(i); st.own[i].l++; vtEv(st, 'build', { i }); vtEnd(st); return st; }
    if (m.k === 'skip') { vtEnd(st); return st; }
    const d = [rng(6) + 1, rng(6) + 1], dbl = d[0] === d[1];
    st.log = [...st.log, { by: me, d, ev: [] }].slice(-5);
    if (st.jail[me]) {
      if (m.k === 'pay') { st.cash[me] -= VT.bail; st.jail[me] = 0; vtEv(st, 'out'); }
      else if (dbl) { st.jail[me] = 0; vtEv(st, 'out'); }
      else { st.jail[me]--; vtEv(st, 'stay'); vtEnd(st); return st; }
    } else if (dbl) { if (++st.dbl === 3) { vtJail(st); return st; } st.again = true; }
    vtGo(st, d[0] + d[1], rng);
    return st;
  },
  result(st) {
    if (st.broke != null) return { winner: opp(st.broke), reason: 'broke' };
    if (st.left[0] > 0 || st.left[1] > 0) return null;
    const a = vtWorth(st, 0), b = vtWorth(st, 1);
    return { winner: a === b ? 'draw' : a > b ? 0 : 1, reason: 'rich' };
  },
  view(st, seat) {
    const o = opp(seat), two = (a) => [a[seat], a[o]];
    return {
      phase: st.phase, pos: two(st.pos), cash: two(st.cash), jail: two(st.jail), left: two(st.left), worth: [vtWorth(st, seat), vtWorth(st, o)],
      own: Object.fromEntries(Object.entries(st.own).map(([i, x]) => [i, { s: x.s === seat ? 0 : 1, l: x.l }])),
      log: st.log.map((x) => ({ ...x, by: x.by === seat ? 'me' : 'p' })), last: st.log.length ? { by: st.log[st.log.length - 1].by === seat ? 'me' : 'p' } : null,
    };
  },
};

// ===========================================================================
// PARQUÉS para dos, con reglas colombianas: se sale de la cárcel con pares, tres
// pares seguidos coronan una ficha y se llega con el número exacto.
// Avance de cada ficha: -1 cárcel, 0-50 vuelta, 51-55 recta final, 56 el cielo.
// ===========================================================================
const PQ_SAFE = [0, 8, 13, 21, 26, 34, 39, 47], PQ_START = [0, 26], PQ_HOME = 56;
const pqAbs = (s, p) => (PQ_START[s] + p) % 52;
function pqCapture(st, s, p) {
  let n = 0;
  st.pc[opp(s)] = st.pc[opp(s)].map((x) => { if (x >= 0 && x <= 50 && pqAbs(opp(s), x) === pqAbs(s, p)) { n++; return -1; } return x; });
  if (n) st.last.ev.push('cap');
}
const pqLegal = (st) => st.pc[st.turn].flatMap((p, i) => (p < 0 ? [] : [...new Set(st.dice)].filter((d) => p + d <= PQ_HOME).map((d) => ({ k: `m${i}-${d}`, i, d, from: p, to: p + d }))));
function pqNext(st) { // la misma persona repite si sacó pares; si no, pasa el turno
  st.phase = 'roll'; st.dice = [];
  if (st.pairs) return;
  st.turn = opp(st.turn); st.tries = 3;
}
const parques = {
  points: 5,
  init: () => ({ turn: 0, phase: 'roll', pc: [[-1, -1, -1, -1], [-1, -1, -1, -1]], roll: null, dice: [], pairs: 0, tries: 3, last: null }),
  moves: (st) => (st.phase === 'roll' ? [{ k: 'roll' }] : pqLegal(st)),
  apply(s0, m, rng = defaultRng) {
    const st = clone(s0), me = st.turn, pc = st.pc[me];
    if (m.k === 'roll') {
      const a = rng(6) + 1, b = rng(6) + 1, on = pc.some((p) => p >= 0 && p < PQ_HOME);
      st.roll = [a, b]; st.last = { by: me, t: 'roll', ev: [] };
      st.pairs = a === b ? st.pairs + 1 : 0;
      if (st.pairs === 3) {
        const best = Math.max(...pc.filter((p) => p < PQ_HOME));
        pc[pc.indexOf(best)] = PQ_HOME; st.last.ev.push('crown');
        st.pairs = 0; pqNext(st); return st;
      }
      if (st.pairs && pc.includes(-1)) {
        let n = a === 1 || a === 6 ? 4 : 2;
        for (let i = 0; i < 4; i++) if (pc[i] < 0 && n-- > 0) pc[i] = 0;
        st.last.ev.push('out'); pqCapture(st, me, 0); st.phase = 'roll'; return st;
      }
      if (!on) { if (--st.tries < 1) pqNext(st); return st; }
      st.dice = [a, b]; st.phase = 'move';
      if (!pqLegal(st).length) { st.last.ev.push('none'); pqNext(st); }
      return st;
    }
    st.last = { by: me, t: 'move', to: m.to, i: m.i, ev: [] };
    pc[m.i] = m.to; st.dice.splice(st.dice.indexOf(m.d), 1);
    if (m.to <= 50 && !PQ_SAFE.includes(pqAbs(me, m.to))) pqCapture(st, me, m.to);
    if (m.to === PQ_HOME) st.last.ev.push('home');
    if (!pqLegal(st).length) pqNext(st);
    return st;
  },
  result(st) { const s = st.pc.findIndex((a) => a.every((p) => p === PQ_HOME)); return s < 0 ? null : { winner: s, reason: 'home' }; },
  view: (st, seat) => ({ phase: st.phase, pc: [st.pc[seat], st.pc[opp(seat)]], roll: st.roll, dice: st.dice, tries: st.tries, pairs: st.pairs, last: st.last && { ...st.last, by: st.last.by === seat ? 'me' : 'p' } }),
};

module.exports = { GAMES: { vuelta, parques, pasur, memo }, opp, _: { vtWorth, PQ_SAFE, PQ_HOME } };
