// Sahar — reglas de Torre de mahjong, Pasur, Memorama, Vuelta a Colombia y Parqués.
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
// TORRE DE MAHJONG a dos: un mismo tablero de 82 fichas, por turnos. En cada
// turno se quitan 3 parejas libres. Flores y estaciones valen 3; vientos y
// dragones, 2; las demás, 1. Gana quien sume más.
// ===========================================================================
const TW_POS = [];
for (const [z, x0, y0, w, h] of [[0, 0, 0, 8, 6], [1, 1, 1, 6, 4], [2, 2, 2, 4, 2], [3, 3, 2.5, 2, 1]]) {
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) TW_POS.push({ x: x0 + x, y: y0 + y, z });
}
function twFree(i, alive) {
  const a = TW_POS[i];
  let l = false, r = false;
  for (let j = 0; j < TW_POS.length; j++) {
    if (j === i || !alive[j]) continue;
    const b = TW_POS[j], dx = b.x - a.x, dy = Math.abs(b.y - a.y);
    if (b.z === a.z + 1 && Math.abs(dx) < 1 && dy < 1) return false;
    if (b.z === a.z && dy < 1) { if (dx === -1) l = true; if (dx === 1) r = true; }
  }
  return !(l && r);
}
const twFreeList = (alive) => [...alive.keys()].filter((i) => alive[i] && twFree(i, alive));
// Se coloca «al revés», pareja a pareja, para que siempre tenga solución
function twDeal(alive0, pairs, rng) {
  for (let tries = 0; tries < 200; tries++) {
    const alive = alive0.slice(), faces = Array(TW_POS.length).fill(null);
    const ok = shuffle(pairs.slice(), rng).every((f) => {
      const free = twFreeList(alive);
      if (free.length < 2) return false;
      const a = free.splice(rng(free.length), 1)[0], b = free[rng(free.length)];
      faces[a] = faces[b] = f; alive[a] = alive[b] = 0;
      return true;
    });
    if (ok) return faces;
  }
  return null;
}
const TW_TURN = 3;
const tower = {
  points: 3,
  init(rng = defaultRng) {
    const types = shuffle(Array.from({ length: 42 }, (_, i) => i), rng);
    const alive = Array(TW_POS.length).fill(1);
    const pairs = [...types.slice(0, 20), ...types.slice(0, 20), types[20]];
    return { alive, faces: twDeal(alive, pairs, rng), turn: 0, left: TW_TURN, got: [0, 0], mixed: false, last: null };
  },
  moves(st) {
    const free = twFreeList(st.alive), out = [];
    for (let a = 0; a < free.length; a++) for (let b = a + 1; b < free.length; b++) if (st.faces[free[a]] === st.faces[free[b]]) out.push({ k: free[a] + '-' + free[b], a: free[a], b: free[b] });
    return out;
  },
  apply(s0, m, rng = defaultRng) {
    const st = clone(s0), me = st.turn;
    st.alive[m.a] = st.alive[m.b] = 0;
    st.got[me] += st.faces[m.a] >= 34 ? 3 : st.faces[m.a] >= 27 ? 2 : 1; st.mixed = false;
    st.last = { by: me, a: m.a, b: m.b, face: st.faces[m.a] };
    if (--st.left === 0) { st.turn = opp(me); st.left = TW_TURN; }
    const rest = [...st.alive.keys()].filter((i) => st.alive[i]);
    if (rest.length && !this.moves(st).length) {
      // Sin parejas libres: se mezcla lo que queda (y, si está muy apilado, baja a la mesa)
      const n = {};
      rest.forEach((i) => { n[st.faces[i]] = (n[st.faces[i]] || 0) + 1; });
      const pairs = Object.entries(n).flatMap(([f, c]) => Array(c / 2).fill(Number(f)));
      let faces = twDeal(st.alive, pairs, rng);
      if (!faces) {
        st.alive = st.alive.map((_, i) => (i < rest.length ? 1 : 0));
        faces = twDeal(st.alive, pairs, rng);
      }
      st.faces = faces; st.mixed = true;
    }
    return st;
  },
  result(st) {
    if (st.alive.some(Boolean)) return null;
    const [a, b] = st.got;
    return { winner: a === b ? 'draw' : a > b ? 0 : 1, reason: 'count' };
  },
  view(st, seat) {
    return { alive: st.alive, faces: st.faces, left: st.left, got: [st.got[seat], st.got[opp(seat)]], mixed: st.mixed, last: st.last && { ...st.last, by: st.last.by === seat ? 'me' : 'p' } };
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
// (40 casillas) y los alquileres están en public/boards.js. No hay límite de
// turnos: se juega hasta que alguien se queda sin dinero. Gana el otro.
// ===========================================================================
const VT = BOARDS.VUELTA, VT_N = VT.sq.length;
const vtWorth = (st, s) => st.cash[s] - ((st.loan || [])[s] || 0) + Object.entries(st.own).reduce((n, [i, o]) => (o.s === s ? n + (o.m ? VT.sq[i].p - BOARDS.vtUnmort(+i) : VT.sq[i].p) + o.l * BOARDS.vtCost(+i) : n), 0);
// Partidas empezadas con versiones anteriores: v1 = tablero de 24 casillas, v2 = con
// límite de turnos. Siguen con todo lo suyo y las reglas de ahora.
const VT_OLD = [0, 1, 2, 9, 4, 5, 6, 10, 13, 8, 14, 19, 20, 24, 31, 25, 28, 29, 26, 33, 34, 36, 37, 39];
function vtNow(st) {
  if (st.v === 3 && st.loan) return st;
  const n = clone(st);
  n.loan = [0, 0];
  if (st.v === 3) return n;
  if (st.v !== 2) {
    n.len = 20; n.free = [0, 0]; n.offers = 0; n.pos = n.pos.map((p) => VT_OLD[p]);
    n.own = Object.fromEntries(Object.entries(n.own).map(([i, o]) => [VT_OLD[i], { s: o.s, l: o.l === 2 ? VT.top : o.l }]));
    n.log = n.log.map((x) => ({ ...x, ev: x.ev.map((e) => (e.i != null ? { ...e, i: VT_OLD[e.i] } : e)) }));
  }
  n.v = 3; n.n = n.left.map((x) => Math.max(0, n.len - x)); delete n.left; delete n.len;
  return n;
}
const vtRound = (st) => Math.min(...st.n);
const vtDue = (st, i) => Math.round(BOARDS.vtRent(st.own, i) * (100 + BOARDS.vtRise(vtRound(st))) / 100);
function vtEv(st, e, x) { st.log[st.log.length - 1].ev.push({ e, ...x }); }
// Algo que hace «s» sin tirar los dados (construir, pujar, negociar…)
function vtNote(st, s, e, x) {
  const l = st.log[st.log.length - 1];
  if (!l || l.by !== s || (l.d && st.phase === 'roll')) st.log = [...st.log, { by: s, d: null, ev: [] }].slice(-8);
  vtEv(st, e, x);
}
// Pagar: si no alcanza, el banco (1) compra casas a mitad de precio, (2) hipoteca,
// (3) presta y (4) embarga ciudades. Solo quiebra quien ya no tiene dinero ni nada.
function vtPay(st, s, n, to) {
  let sold = 0;
  while (st.cash[s] < n) {
    const mine = Object.keys(st.own).filter((i) => st.own[i].s === s && !st.own[i].m).sort((a, b) => VT.sq[a].p - VT.sq[b].p);
    if (!mine.length) break;
    const i = mine.find((x) => st.own[x].l > 0) || mine[0], house = st.own[i].l > 0;
    const got = house ? BOARDS.vtCost(+i) / 2 : BOARDS.vtMort(+i);
    if (house) st.own[i].l--; else st.own[i].m = 1;
    st.cash[s] += got; sold += got;
  }
  if (sold) vtEv(st, 'sold', { n: sold });
  let lent = 0;
  while (st.cash[s] < n && st.loan[s] < VT.loanMax) { st.loan[s] += VT.loan; st.cash[s] += VT.loan; lent += VT.loan; }
  if (lent) vtEv(st, 'loan', { n: lent });
  while (st.cash[s] < n) {
    const i = Object.keys(st.own).filter((x) => st.own[x].s === s).sort((a, b) => VT.sq[a].p - VT.sq[b].p)[0];
    if (i == null) break;
    delete st.own[i]; st.cash[s] += BOARDS.vtSeize(+i); vtEv(st, 'seize', { i: +i });
  }
  const paid = Math.min(n, st.cash[s]);
  st.cash[s] -= paid;
  if (to != null) st.cash[to] += paid;
  if (paid < n) st.broke = s;
}
function vtEnd(st) {
  if (st.broke != null) return;
  st.phase = 'roll'; st.offers = 0;
  if (st.again) { st.again = false; return; }
  st.n[st.turn]++; st.dbl = 0; st.turn = opp(st.turn);
}
function vtJail(st) { st.pos[st.turn] = VT.jail; st.jail[st.turn] = 2; st.again = false; vtEv(st, 'jail'); vtEnd(st); }
function vtGo(st, n, rng) {
  const me = st.turn, to = st.pos[me] + n;
  if (to >= VT_N) {
    st.cash[me] += VT.salary; vtEv(st, 'start', { n: VT.salary });
    if (st.loan[me]) { st.cash[me] -= st.loan[me] / 10; vtEv(st, 'interest', { n: st.loan[me] / 10 }); } // 10 % por vuelta (siempre menos que el sueldo)
  }
  st.pos[me] = (to + VT_N) % VT_N;
  const i = st.pos[me], q = VT.sq[i], o = st.own[i];
  if (q.p) {
    if (!o) { st.phase = 'buy'; return; }
    if (o.s !== me && o.m) { /* hipotecada: no se paga */ } else if (o.s !== me) { const r = vtDue(st, i); vtEv(st, 'rent', { n: r, i }); vtPay(st, me, r, o.s); }
    else if (q.t === 'city' && !o.m && o.l < VT.top && st.cash[me] >= BOARDS.vtCost(i)) { st.phase = 'build'; return; }
  } else if (q.t === 'tax') { vtEv(st, 'tax', { n: VT.tax }); vtPay(st, me, VT.tax); }
  else if (q.t === 'fest') { st.cash[me] += VT.fest; vtEv(st, 'fest', { n: VT.fest }); }
  else if (q.t === 'gojail') return vtJail(st);
  else if (q.t === 'card') {
    const c = rng(17); vtEv(st, 'card', { c });
    if (c === 0) st.cash[me] += 100;
    else if (c === 1) vtPay(st, me, 60);
    else if (c === 2) vtPay(st, opp(me), 40, me);
    else if (c === 3) vtPay(st, me, 50, opp(me));
    else if (c === 4) return vtGo(st, VT_N - i, rng);
    else if (c === 5) return vtJail(st);
    else if (c === 6) st.cash[me] += 30 * Object.values(st.own).filter((x) => x.s === me).length;
    else if (c === 7) return vtGo(st, 3, rng);
    else if (c === 8) st.cash[me] += 120;
    else if (c === 9) vtPay(st, me, 25 * Object.values(st.own).reduce((n, x) => (x.s === me ? n + x.l : n), 0));
    else if (c === 10) { let n = 1; while (VT.sq[(i + n) % VT_N].t !== 'bus') n++; return vtGo(st, n, rng); }
    else if (c === 11) st.cash[me] += 150;
    else if (c === 12) vtPay(st, me, 80);
    else if (c === 13) return vtGo(st, -3, rng); // hacia atrás no se cobra la salida
    else if (c === 14) vtPay(st, me, 30, opp(me));
    else if (c === 16) st.free[me]++;
    else { const b = Object.keys(st.own).filter((x) => st.own[x].s === me && VT.sq[x].t === 'city' && !st.own[x].m && st.own[x].l < VT.top).sort((x, y) => VT.sq[x].p - VT.sq[y].p)[0]; if (b) { st.own[b].l++; vtEv(st, 'build', { i: +b }); } }
  }
  vtEnd(st);
}
// Subasta: pujan por turnos hasta que alguien se retira
function vtAucEnd(st, winner) {
  const a = st.auc;
  if (winner != null) { st.cash[winner] -= a.bid; st.own[a.i] = { s: winner, l: 0 }; vtNote(st, winner, 'won', { i: a.i, n: a.bid }); } else vtNote(st, st.turn, 'nobid', { i: a.i });
  st.auc = null; st.turn = st.mover; vtEnd(st);
}
// ¿Se puede poner esta propiedad en un trato? Solo sin casas
const vtTradable = (st, i, s) => !!st.own[i] && st.own[i].s === s && !st.own[i].l;
const vtDealOk = (st, o) => o.give.every((i) => vtTradable(st, i, o.from)) && o.want.every((i) => vtTradable(st, i, opp(o.from))) && st.cash[o.from] >= o.gc && st.cash[opp(o.from)] >= o.wc;
const VT_BIDS = [10, 50, 100], VT_OFFERS = 2;
const vuelta = {
  points: 5,
  init() {
    return { v: 3, turn: 0, phase: 'roll', pos: [0, 0], cash: [VT.cash, VT.cash], own: {}, jail: [0, 0], free: [0, 0], loan: [0, 0], n: [0, 0], dbl: 0, again: false, broke: null, mover: 0, auc: null, offer: null, offers: 0, log: [] };
  },
  moves(st0) {
    const st = vtNow(st0), me = st.turn, at = st.pos[me], cash = st.cash[me], out = [];
    if (st.phase === 'offer') return [...(vtDealOk(st, st.offer) ? [{ k: 'yes' }] : []), { k: 'no' }];
    if (st.phase === 'auction') return [...VT_BIDS.filter((n) => st.auc.bid + n <= cash).map((n) => ({ k: 'a' + n, bid: st.auc.bid + n })), { k: 'pass' }];
    if (st.phase === 'build') return [...(cash >= BOARDS.vtCost(at) ? [{ k: 'build' }] : []), { k: 'skip' }];
    if (st.phase === 'buy') { if (cash >= VT.sq[at].p) out.push({ k: 'buy' }); out.push({ k: 'skip' }); }
    else {
      out.push({ k: 'roll' });
      if (st.jail[me]) { if (cash >= VT.bail) out.push({ k: 'pay' }); if (st.free[me]) out.push({ k: 'free' }); }
    }
    if (st.loan[me] < VT.loanMax) out.push({ k: 'loan', t: 'loan' });
    if (st.phase === 'roll' && st.loan[me] && cash >= VT.loan) out.push({ k: 'repay', t: 'repay' });
    // Administrar lo suyo antes de tirar (o para reunir dinero y comprar)
    for (const [k, o] of Object.entries(st.own)) {
      const i = +k;
      if (o.s !== me) continue;
      if (st.phase === 'roll' && VT.sq[i].t === 'city' && !o.m && o.l < VT.top && cash >= BOARDS.vtCost(i) && BOARDS.vtGroup(st.own, i)) out.push({ k: 'h' + i, t: 'h', i });
      if (o.l) out.push({ k: 's' + i, t: 's', i }); else if (!o.m) out.push({ k: 'm' + i, t: 'm', i });
      if (st.phase === 'roll' && o.m && cash >= BOARDS.vtUnmort(i)) out.push({ k: 'u' + i, t: 'u', i });
    }
    return out;
  },
  // Propuesta de trato: «t|doy|pido|dinero que doy|dinero que pido» (se valida todo aquí)
  custom(st0, k) {
    const st = vtNow(st0), m = /^t\|([\d,]*)\|([\d,]*)\|(\d{1,6})\|(\d{1,6})$/.exec(String(k));
    if (!m || st.phase !== 'roll' || st.offers >= VT_OFFERS) return null;
    const list = (x) => [...new Set(x.split(',').filter(Boolean).map(Number))];
    const o = { from: st.turn, give: list(m[1]), want: list(m[2]), gc: Number(m[3]), wc: Number(m[4]) };
    if (!(o.give.length || o.gc) && !(o.want.length || o.wc)) return null;
    return vtDealOk(st, o) ? { k: 'trade', offer: o } : null;
  },
  apply(s0, m, rng = defaultRng) {
    const st = clone(vtNow(s0)), me = st.turn, i = st.pos[me];
    if (m.k === 'trade') { st.offer = m.offer; st.offers++; st.mover = me; vtNote(st, me, 'offer'); st.phase = 'offer'; st.turn = opp(me); return st; }
    if (st.phase === 'offer') {
      const o = st.offer, to = opp(o.from);
      st.phase = 'roll'; vtNote(st, to, m.k);
      if (m.k === 'yes') { o.give.forEach((x) => { st.own[x].s = to; }); o.want.forEach((x) => { st.own[x].s = o.from; }); st.cash[o.from] += o.wc - o.gc; st.cash[to] += o.gc - o.wc; }
      st.offer = null; st.turn = st.mover; return st;
    }
    if (st.phase === 'auction') {
      if (m.bid) { st.auc.bid = m.bid; st.auc.by = me; vtNote(st, me, 'bid', { n: m.bid }); st.turn = opp(me); return st; }
      if (st.auc.by != null) vtAucEnd(st, st.auc.by); else if (st.auc.out) vtAucEnd(st, null); else { st.auc.out = true; st.turn = opp(me); }
      return st;
    }
    if (m.t === 'loan' || m.t === 'repay') {
      const x = m.t === 'loan' ? VT.loan : -VT.loan;
      st.loan[me] += x; st.cash[me] += x; vtNote(st, me, m.t, { n: VT.loan }); return st;
    }
    if (m.t) { // administrar una propiedad
      const o = st.own[m.i];
      if (m.t === 'h') { st.cash[me] -= BOARDS.vtCost(m.i); o.l++; } else if (m.t === 's') { st.cash[me] += BOARDS.vtCost(m.i) / 2; o.l--; }
      else if (m.t === 'm') { st.cash[me] += BOARDS.vtMort(m.i); o.m = 1; } else { st.cash[me] -= BOARDS.vtUnmort(m.i); delete o.m; }
      vtNote(st, me, { h: 'build', s: 'sellh', m: 'mort', u: 'unm' }[m.t], { i: m.i }); return st;
    }
    if (m.k === 'buy') { st.cash[me] -= VT.sq[i].p; st.own[i] = { s: me, l: 0 }; vtEv(st, 'buy', { i }); vtEnd(st); return st; }
    if (m.k === 'build') { st.cash[me] -= BOARDS.vtCost(i); st.own[i].l++; vtEv(st, 'build', { i }); vtEnd(st); return st; }
    if (m.k === 'skip') {
      if (st.phase !== 'buy') { vtEnd(st); return st; }
      st.auc = { i, bid: 0, by: null, out: false }; st.mover = me; st.phase = 'auction'; st.turn = opp(me); return st;
    }
    const d = [rng(6) + 1, rng(6) + 1], dbl = d[0] === d[1];
    st.log = [...st.log, { by: me, d, ev: [] }].slice(-8);
    if (st.jail[me]) {
      if (m.k === 'pay') { st.cash[me] -= VT.bail; st.jail[me] = 0; vtEv(st, 'out'); }
      else if (m.k === 'free') { st.free[me]--; st.jail[me] = 0; vtEv(st, 'out'); }
      else if (dbl) { st.jail[me] = 0; vtEv(st, 'out'); }
      else { st.jail[me]--; vtEv(st, 'stay'); vtEnd(st); return st; }
    } else if (dbl) { if (++st.dbl === 3) { vtJail(st); return st; } st.again = true; }
    vtGo(st, d[0] + d[1], rng);
    return st;
  },
  result: (st) => (st.broke != null ? { winner: opp(st.broke), reason: 'broke' } : null),
  view(st0, seat) {
    const st = vtNow(st0), o = opp(seat), two = (a) => [a[seat], a[o]];
    return {
      phase: st.phase, round: vtRound(st) + 1, rise: BOARDS.vtRise(vtRound(st)), free: two(st.free), loan: two(st.loan), auc: st.auc && { i: st.auc.i, bid: st.auc.bid, by: st.auc.by == null ? null : st.auc.by === seat ? 'me' : 'p' }, offers: VT_OFFERS - st.offers,
      offer: st.offer && { ...st.offer, from: st.offer.from === seat ? 'me' : 'p' }, pos: two(st.pos), cash: two(st.cash), jail: two(st.jail), worth: [vtWorth(st, seat), vtWorth(st, o)],
      own: Object.fromEntries(Object.entries(st.own).map(([i, x]) => [i, { s: x.s === seat ? 0 : 1, l: x.l, ...(x.m && { m: 1 }) }])),
      log: st.log.map((x) => ({ ...x, by: x.by === seat ? 'me' : 'p' })), last: st.log.length ? { by: st.log[st.log.length - 1].by === seat ? 'me' : 'p' } : null,
    };
  },
};

// ===========================================================================
// PARQUÉS para dos, con reglas colombianas: se sale de la cárcel con pares, tres
// pares seguidos coronan una ficha y se llega con el número exacto.
// Avance de cada ficha: -1 cárcel, 0-50 vuelta, 51-55 recta final, 56 el cielo.
// ===========================================================================
// Pueden jugar también dos bots (asientos 2 y 3): mueven solos entre un turno y el
// otro, así que el turno guardado siempre es de una persona.
const PQ_SAFE = [0, 8, 13, 21, 26, 34, 39, 47], PQ_START = [0, 26, 13, 39], PQ_HOME = 56;
const PQ_AFTER = [2, 3, 1, 0]; // con bots, se juega en orden alrededor del tablero
const pqAbs = (s, p) => (PQ_START[s] + p) % 52;
function pqCapture(st, s, p) {
  const at = pqAbs(s, p), hit = [];
  st.pc = st.pc.map((a, o) => (o === s ? a : a.map((x) => { if (x >= 0 && x <= 50 && pqAbs(o, x) === at) { hit.push(o); return -1; } return x; })));
  if (hit.length) { st.last.ev.push('cap'); st.last.hit = hit; }
}
const pqLegal = (st) => st.pc[st.turn].flatMap((p, i) => (p < 0 ? [] : [...new Set(st.dice)].filter((d) => p + d <= PQ_HOME).map((d) => ({ k: `m${i}-${d}`, i, d, from: p, to: p + d }))));
function pqNext(st) { // la misma persona repite si sacó pares; si no, pasa el turno
  st.phase = 'roll'; st.dice = [];
  if (st.pairs) return;
  st.turn = st.pc.length > 2 ? PQ_AFTER[st.turn] : opp(st.turn); st.tries = 3;
}
const pqWon = (st) => st.pc.findIndex((a) => a.every((p) => p === PQ_HOME));
function pqStep(st, m, rng) {
  const me = st.turn, pc = st.pc[me];
  if (m.k === 'roll') {
    const a = rng(6) + 1, b = rng(6) + 1, on = pc.some((p) => p >= 0 && p < PQ_HOME);
    st.roll = [a, b]; st.last = { by: me, t: 'roll', ev: [] };
    st.pairs = a === b ? st.pairs + 1 : 0;
    if (st.pairs === 3) {
      const best = Math.max(...pc.filter((p) => p < PQ_HOME));
      pc[pc.indexOf(best)] = PQ_HOME; st.last.ev.push('crown');
      st.pairs = 0; pqNext(st); return;
    }
    if (st.pairs && pc.includes(-1)) {
      let n = a === 1 || a === 6 ? 4 : 2;
      for (let i = 0; i < 4; i++) if (pc[i] < 0 && n-- > 0) pc[i] = 0;
      st.last.ev.push('out'); pqCapture(st, me, 0); st.phase = 'roll'; return;
    }
    if (!on) { if (--st.tries < 1) pqNext(st); return; }
    st.dice = [a, b]; st.phase = 'move';
    if (!pqLegal(st).length) { st.last.ev.push('none'); pqNext(st); }
    return;
  }
  st.last = { by: me, t: 'move', to: m.to, i: m.i, ev: [] };
  pc[m.i] = m.to; st.dice.splice(st.dice.indexOf(m.d), 1);
  if (m.to <= 50 && !PQ_SAFE.includes(pqAbs(me, m.to))) pqCapture(st, me, m.to);
  if (m.to === PQ_HOME) st.last.ev.push('home');
  if (!pqLegal(st).length) pqNext(st);
}
// El bot prefiere comer, llegar, ponerse a salvo y no quedar justo delante de otro
function pqBot(st, rng) {
  const me = st.turn, ms = st.phase === 'roll' ? [{ k: 'roll' }] : pqLegal(st);
  const safe = (p) => p > 50 || PQ_SAFE.includes(pqAbs(me, p));
  const danger = (p) => (safe(p) ? 0 : st.pc.reduce((n, a, o) => n + (o === me ? 0 : a.filter((x) => { const d = x < 0 || x > 50 ? 0 : (pqAbs(me, p) - pqAbs(o, x) + 52) % 52; return d > 0 && d < 7; }).length), 0));
  const eats = (p) => !safe(p) && st.pc.some((a, o) => o !== me && a.some((x) => x >= 0 && x <= 50 && pqAbs(o, x) === pqAbs(me, p)));
  const score = (m) => (m.k === 'roll' ? 0 : (eats(m.to) ? 60 : 0) + (m.to === PQ_HOME ? 50 : 0) + (safe(m.to) ? 14 : 0) - (safe(m.from) ? 12 : 0) + 11 * (danger(m.from) - danger(m.to)) + m.from / 6 + rng(4));
  return ms.map((m) => [score(m), m]).sort((x, y) => y[0] - x[0])[0][1];
}
const parques = {
  points: 5,
  init: (rng, ctx = {}) => ({ turn: 0, phase: 'roll', pc: Array.from({ length: ctx.bots === true ? 4 : 2 }, () => [-1, -1, -1, -1]), roll: null, dice: [], pairs: 0, tries: 3, last: null, blog: [] }),
  moves: (st) => (st.phase === 'roll' ? [{ k: 'roll' }] : pqLegal(st)),
  apply(s0, m, rng = defaultRng) {
    const st = clone(s0);
    pqStep(st, m, rng); st.blog = [];
    const mine = st.last, roll = st.roll;
    while (st.turn > 1 && pqWon(st) < 0) {
      const id = st.turn, b = pqBot(st, rng);
      pqStep(st, b, rng);
      if (b.k === 'roll') st.blog.push({ id, roll: st.roll, ev: [], hit: [], to: [] });
      const l = st.blog[st.blog.length - 1]; l.ev.push(...st.last.ev); l.hit.push(...(st.last.hit || [])); if (b.k !== 'roll') l.to.push(b.to);
    }
    st.last = mine; st.roll = roll; // en pantalla queda la jugada de la persona; la del bot va aparte
    return st;
  },
  result(st) { const s = pqWon(st); return s < 0 ? null : s > 1 ? { winner: 'draw', reason: 'bot', bot: s } : { winner: s, reason: 'home' }; },
  view(st, seat) {
    const q = (s) => ((PQ_START[s] - PQ_START[seat] + 52) % 52) / 13; // esquina del tablero, vista desde quien mira
    return {
      phase: st.phase, pc: [st.pc[seat], st.pc[opp(seat)]], bots: st.pc.slice(2).map((pc, i) => ({ id: i + 2, q: q(i + 2), pc })),
      blog: (st.blog || []).map((x) => ({ ...x, hit: x.hit.map((h) => (h > 1 ? h : h === seat ? 'me' : 'p')) })),
      roll: st.roll, dice: st.dice, tries: st.tries, pairs: st.pairs, last: st.last && { ...st.last, by: st.last.by === seat ? 'me' : 'p' },
    };
  },
};

module.exports = { GAMES: { vuelta, parques, mjs: tower, pasur, memo }, opp, _: { vtWorth, PQ_SAFE, PQ_HOME } };
