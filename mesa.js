// Sahar — reglas de Mahjong, Takhte Nard, Pasur y Dooz.
// Solo las usa el servidor: así nadie puede ver la mano del otro, el muro o la
// baraja. A cada jugador se le manda únicamente su «vista» y sus jugadas legales.
// Asientos: 0 y 1. Cada jugada tiene una clave de texto «k» (lo único que manda la app).
const crypto = require('crypto');
const defaultRng = (n) => crypto.randomInt(n);
const clone = (x) => JSON.parse(JSON.stringify(x));
const opp = (s) => 1 - s;
function shuffle(a, rng) { for (let i = a.length - 1; i > 0; i--) { const j = rng(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const take = (arr, x, n = 1) => { for (let k = 0; k < n; k++) arr.splice(arr.indexOf(x), 1); };

// ===========================================================================
// MAHJONG para dos (136 fichas, sin flores)
// Tipos: 0-8 caracteres, 9-17 círculos, 18-26 bambúes, 27-30 vientos E S O N,
// 31 dragón rojo, 32 verde, 33 blanco.
// ===========================================================================
const counts = (arr) => { const c = Array(34).fill(0); for (const x of arr) c[x]++; return c; };
// Todas las formas de partir «c» en tríos y escaleras (más una pareja)
function splits(c, needPair) {
  const i = c.findIndex((n) => n > 0);
  if (i < 0) return needPair ? [] : [[]];
  const out = [];
  if (needPair && c[i] >= 2) { c[i] -= 2; for (const r of splits(c, false)) out.push([{ t: 'pair', a: i }, ...r]); c[i] += 2; }
  if (c[i] >= 3) { c[i] -= 3; for (const r of splits(c, needPair)) out.push([{ t: 'pong', a: i }, ...r]); c[i] += 3; }
  if (i < 27 && i % 9 <= 6 && c[i + 1] && c[i + 2]) {
    c[i]--; c[i + 1]--; c[i + 2]--;
    for (const r of splits(c, needPair)) out.push([{ t: 'chow', a: i }, ...r]);
    c[i]++; c[i + 1]++; c[i + 2]++;
  }
  return out;
}
function winForms(hand, melds) {
  if (hand.length + melds.length * 3 !== 14) return [];
  const c = counts(hand), forms = splits(c, true);
  if (!melds.length && c.every((n) => n === 0 || n === 2)) forms.push([{ t: 'seven' }]);
  return forms;
}
const isWin = (hand, melds) => winForms(hand, melds).length > 0;
// Puntos de la mano («fan»): se elige la lectura que más vale
function fans(hand, melds, seat, how) {
  let best = null;
  for (const f of winForms(hand, melds)) {
    const list = [];
    const add = (k, n) => list.push({ k, n });
    const sets = [...f, ...melds.map((m) => ({ t: m.t === 'kong' ? 'pong' : m.t, a: m.tiles[0] }))];
    if (how.self) add('self', 1);
    if (melds.every((m) => m.closed)) add('closed', 1);
    if (how.last) add('last', 1);
    if (f[0].t === 'seven') add('seven', 4);
    else if (sets.filter((s) => s.t === 'pong').length === 4) add('pongs', 3);
    else if (sets.filter((s) => s.t === 'chow').length === 4) add('chows', 1);
    for (const s of sets) if (s.t === 'pong') { if (s.a >= 31) add('dragon', 1); if (s.a === (seat === 0 ? 27 : 29)) add('wind', 1); }
    const kongs = melds.filter((m) => m.t === 'kong').length;
    if (kongs) add('kong', kongs);
    const all = [...hand, ...melds.flatMap((m) => m.tiles)];
    const suits = new Set(all.filter((x) => x < 27).map((x) => Math.floor(x / 9)));
    const hon = all.some((x) => x >= 27);
    if (suits.size === 1) add(hon ? 'half' : 'full', hon ? 3 : 6);
    else if (suits.size === 0) add('honors', 8);
    const total = 1 + list.reduce((s, x) => s + x.n, 0);
    if (!best || total > best.total) best = { list, total };
  }
  return best;
}
// Fichas que completarían la mano (para el aviso «¡Casi mahjong!»)
function waits(hand, melds) {
  if (hand.length + melds.length * 3 !== 13) return [];
  const c = counts(hand), out = [];
  for (let x = 0; x < 34; x++) if (c[x] < 4 && isWin([...hand, x], melds)) out.push(x);
  return out;
}
const mahjong = {
  points: 5,
  init(rng = defaultRng) {
    const wall = shuffle(Array.from({ length: 136 }, (_, i) => i >> 2), rng);
    const hands = [wall.splice(0, 13), wall.splice(0, 13)];
    const st = { wall, hands, melds: [[], []], disc: [[], []], turn: 0, phase: 'discard', drawn: null, open: null, end: null, last: null };
    this.draw(st, 0);
    return st;
  },
  draw(st, seat) { const x = st.wall.pop(); st.hands[seat].push(x); st.drawn = x; st.phase = 'discard'; },
  claims(st) {
    const h = st.hands[st.turn], x = st.open, c = counts(h), out = [];
    if (x == null) return out;
    if (isWin([...h, x], st.melds[st.turn])) out.push({ k: 'hu', t: 'hu' });
    if (c[x] >= 2) out.push({ k: 'pong', t: 'pong', tiles: [x, x, x] });
    if (c[x] >= 3 && st.wall.length) out.push({ k: 'kong', t: 'kong', tiles: [x, x, x, x] });
    if (x < 27) {
      for (const a of [x - 2, x - 1, x]) {
        if (a < 0 || Math.floor(a / 9) !== Math.floor(x / 9) || a % 9 > 6) continue;
        if ([a, a + 1, a + 2].every((y) => y === x || c[y])) out.push({ k: 'chow' + a, t: 'chow', tiles: [a, a + 1, a + 2] });
      }
    }
    return out;
  },
  moves(st) {
    if (st.end) return [];
    const h = st.hands[st.turn], ms = st.melds[st.turn], out = [];
    if (st.phase === 'claim') {
      out.push(...this.claims(st));
      out.push(st.wall.length ? { k: 'draw', t: 'draw' } : { k: 'pass', t: 'pass' });
      return out;
    }
    if (st.drawn != null) {
      if (isWin(h, ms)) out.push({ k: 'hu', t: 'hu' });
      const c = counts(h);
      if (st.wall.length) {
        for (let x = 0; x < 34; x++) {
          if (c[x] === 4) out.push({ k: 'ck' + x, t: 'kong', tiles: [x, x, x, x] });
          if (c[x] && ms.some((m) => m.t === 'pong' && m.tiles[0] === x)) out.push({ k: 'ak' + x, t: 'kong', tiles: [x, x, x, x] });
        }
      }
    }
    for (const x of new Set(h)) out.push({ k: 'd' + x, t: 'discard', tile: x });
    return out;
  },
  apply(s0, m) {
    const st = clone(s0), me = st.turn, h = st.hands[me], ms = st.melds[me];
    const claim = () => { const x = st.open; st.disc[opp(me)].pop(); st.open = null; return x; };
    if (m.k === 'hu') {
      const self = st.phase === 'discard', tile = self ? st.drawn : st.open;
      if (!self) h.push(claim());
      const f = fans(h, ms, me, { self, last: !st.wall.length });
      st.end = { winner: me, reason: self ? 'mjSelf' : 'mjRon', fans: f.list, total: f.total, tile };
    } else if (m.k === 'draw') { st.open = null; this.draw(st, me); }
    else if (m.k === 'pass') st.end = { winner: 'draw', reason: 'mjWall' };
    else if (m.k === 'pong' || m.k === 'kong' || m.t === 'chow') {
      const x = claim();
      if (m.k === 'pong') take(h, x, 2);
      else if (m.k === 'kong') take(h, x, 3);
      else for (const y of m.tiles) if (y !== x) take(h, y);
      ms.push({ t: m.t, tiles: m.tiles, from: x });
      st.phase = 'discard'; st.drawn = null;
      if (m.k === 'kong') this.draw(st, me);
    } else if (m.t === 'kong') {
      const x = m.tiles[0];
      if (m.k.startsWith('ck')) { take(h, x, 4); ms.push({ t: 'kong', tiles: m.tiles, closed: true }); }
      else { take(h, x); const p = ms.find((q) => q.t === 'pong' && q.tiles[0] === x); p.t = 'kong'; p.tiles = m.tiles; }
      this.draw(st, me);
    } else {
      take(h, m.tile); st.disc[me].push(m.tile); st.open = m.tile; st.drawn = null;
      st.turn = opp(me); st.phase = 'claim';
      if (!st.wall.length && !this.claims(st).length) st.end = { winner: 'draw', reason: 'mjWall' };
    }
    st.last = { by: me, t: m.t, tile: m.tile ?? null };
    return st;
  },
  result: (st) => st.end,
  view(st, seat) {
    const o = opp(seat), done = !!st.end;
    const mine = st.turn === seat && st.phase === 'discard';
    return {
      phase: st.phase, hand: st.hands[seat].slice().sort((a, b) => a - b), drawn: mine ? st.drawn : null,
      melds: st.melds[seat],
      oppMelds: done ? st.melds[o] : st.melds[o].map((m) => (m.closed ? { t: 'kong', closed: true, tiles: [null, null, null, null] } : m)),
      oppN: st.hands[o].length, oppHand: done ? st.hands[o].slice().sort((a, b) => a - b) : null,
      disc: st.disc[seat], oppDisc: st.disc[o], wall: st.wall.length, open: st.open, wind: seat === 0 ? 27 : 29,
      waits: done ? [] : waits(st.hands[seat], st.melds[seat]),
      end: st.end && { ...st.end, winner: undefined },
      last: st.last && { ...st.last, by: st.last.by === seat ? 'me' : 'p' },
    };
  },
};

// ===========================================================================
// TAKHTE NARD (backgammon persa). Asiento 0 va de la casilla 23 a la 0;
// el 1, de la 0 a la 23. Positivo = fichas del 0; negativo = del 1.
// Sacar todas sin que el otro saque ninguna es «mars» (vale doble).
// ===========================================================================
const takht = {
  points: 3,
  init(rng = defaultRng) {
    const pts = Array(24).fill(0);
    for (const [i, n] of [[23, 2], [12, 5], [7, 3], [5, 5]]) { pts[i] += n; pts[23 - i] -= n; }
    let a, b;
    do { a = rng(6) + 1; b = rng(6) + 1; } while (a === b); // quien saca más empieza, con esos dados
    return { pts, bar: [0, 0], off: [0, 0], turn: a > b ? 0 : 1, phase: 'move', roll: [a, b], dice: [a, b], undo: null, open: true, note: null, last: null };
  },
  steps(st, die) {
    const me = st.turn, sg = me === 0 ? 1 : -1, out = [];
    const free = (to) => st.pts[to] * sg >= -1;
    if (st.bar[me]) {
      const to = me === 0 ? 24 - die : die - 1;
      return free(to) ? [{ from: 'bar', to, die }] : [];
    }
    const dist = (i) => (me === 0 ? i + 1 : 24 - i);
    let far = 0; // la ficha más atrasada
    for (let i = 0; i < 24; i++) if (st.pts[i] * sg > 0) far = Math.max(far, dist(i));
    for (let i = 0; i < 24; i++) {
      if (st.pts[i] * sg <= 0) continue;
      const to = i - die * sg;
      if (to >= 0 && to < 24) { if (free(to)) out.push({ from: i, to, die }); }
      else if (far <= 6 && (dist(i) === die || dist(i) === far)) out.push({ from: i, to: 'off', die });
    }
    return out;
  },
  step(s0, m) {
    const st = { ...s0, pts: s0.pts.slice(), bar: s0.bar.slice(), off: s0.off.slice(), dice: s0.dice.slice() };
    const me = st.turn, sg = me === 0 ? 1 : -1;
    if (m.from === 'bar') st.bar[me]--; else st.pts[m.from] -= sg;
    if (m.to === 'off') st.off[me]++;
    else {
      if (st.pts[m.to] === -sg) { st.pts[m.to] = 0; st.bar[opp(me)]++; }
      st.pts[m.to] += sg;
    }
    st.dice.splice(st.dice.indexOf(m.die), 1);
    return st;
  },
  depth(st, memo) {
    if (!st.dice.length || st.off[st.turn] === 15) return 0;
    const key = st.pts.join() + '|' + st.bar + '|' + st.dice.slice().sort();
    if (memo.has(key)) return memo.get(key);
    let best = 0;
    for (const d of new Set(st.dice)) {
      for (const m of this.steps(st, d)) {
        best = Math.max(best, 1 + this.depth(this.step(st, m), memo));
        if (best === st.dice.length) break;
      }
    }
    memo.set(key, best);
    return best;
  },
  // Hay que usar los dos dados si se puede; si solo se puede uno, el mayor
  legal(st) {
    const memo = new Map(), max = this.depth(st, memo);
    if (!max) return [];
    let out = [];
    for (const d of new Set(st.dice)) {
      for (const m of this.steps(st, d)) {
        const after = this.step(st, m);
        if (after.off[st.turn] === 15 || 1 + this.depth(after, memo) === max) out.push({ ...m, k: `${m.from}-${m.to}-${m.die}` });
      }
    }
    if (max === 1 && st.dice.length === 2 && st.dice[0] !== st.dice[1]) {
      const hi = Math.max(...st.dice);
      if (out.some((m) => m.die === hi)) out = out.filter((m) => m.die === hi);
    }
    return out;
  },
  moves(st) {
    if (this.result(st)) return [];
    if (st.phase === 'roll') return [{ k: 'roll' }];
    const out = this.legal(st);
    if (st.undo) out.push({ k: 'undo' });
    return out;
  },
  apply(s0, m, rng = defaultRng) {
    const st = clone(s0), me = st.turn;
    const pass = () => { st.turn = opp(me); st.phase = 'roll'; st.dice = []; st.undo = null; };
    if (m.k === 'undo') { Object.assign(st, st.undo, { undo: null, last: null }); return st; }
    st.open = false; st.note = null;
    if (m.k === 'roll') {
      const a = rng(6) + 1, b = rng(6) + 1;
      st.roll = [a, b]; st.dice = a === b ? [a, a, a, a] : [a, b]; st.phase = 'move'; st.undo = null;
      st.last = { by: me, t: 'roll' };
      if (!this.legal(st).length) { st.note = { pass: me }; pass(); }
      return st;
    }
    const keep = st.undo || clone({ pts: st.pts, bar: st.bar, off: st.off, dice: st.dice });
    const hit = m.to !== 'off' && st.pts[m.to] * (me === 0 ? 1 : -1) === -1;
    Object.assign(st, this.step(st, m));
    st.last = { by: me, t: 'move', from: m.from, to: m.to, hit };
    if (this.result(st)) return st;
    if (st.dice.length && this.legal(st).length) st.undo = keep; else pass();
    return st;
  },
  result(st) {
    for (const s of [0, 1]) if (st.off[s] === 15) return { winner: s, reason: st.off[opp(s)] ? 'off' : 'mars', mult: st.off[opp(s)] ? 1 : 2 };
    return null;
  },
  view(st, seat) {
    // Cada uno ve su casa abajo: fichas mías en positivo y mi camino siempre de 23 a 0
    const pts = seat === 0 ? st.pts : st.pts.map((_, i) => -st.pts[23 - i] || 0);
    const pip = (s) => st.bar[s] * 25 + st.pts.reduce((n, v, i) => n + (s === 0 ? Math.max(0, v) * (i + 1) : Math.max(0, -v) * (24 - i)), 0);
    return {
      phase: st.phase, pts, bar: [st.bar[seat], st.bar[opp(seat)]], off: [st.off[seat], st.off[opp(seat)]], roll: st.roll, dice: st.dice,
      pip: [pip(seat), pip(opp(seat))], color: seat, open: !!st.open, note: st.note && { pass: st.note.pass === seat ? 'me' : 'p' },
      last: st.last && { ...this.viewMove(st.last, seat), by: st.last.by === seat ? 'me' : 'p' },
    };
  },
  viewMove(m, seat) { const f = (i) => (seat === 0 || typeof i !== 'number' ? i : 23 - i); return { ...m, from: f(m.from), to: f(m.to) }; },
};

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
// DOOZ (دوز): tres en línea persa de nueve fichas, en tres cuadrados
// ===========================================================================
// 0-7 cuadrado de fuera, 8-15 del medio, 16-23 de dentro; en cada uno, en el
// sentido del reloj desde la esquina de arriba a la izquierda (impares = centros).
const DZ_MILLS = [];
const DZ_ADJ = Array.from({ length: 24 }, () => []);
for (let q = 0; q < 3; q++) {
  for (let k = 0; k < 8; k++) {
    const i = q * 8 + k, j = q * 8 + (k + 1) % 8;
    DZ_ADJ[i].push(j); DZ_ADJ[j].push(i);
    if (k % 2 === 0) DZ_MILLS.push([i, j, q * 8 + (k + 2) % 8]);
    if (k % 2 === 1 && q < 2) { DZ_ADJ[i].push(i + 8); DZ_ADJ[i + 8].push(i); }
    if (k % 2 === 1 && q === 0) DZ_MILLS.push([k, k + 8, k + 16]);
  }
}
const inMill = (b, i) => DZ_MILLS.some((m) => m.includes(i) && m.every((x) => b[x] === b[i]));
const dooz = {
  points: 3,
  init: () => ({ b: Array(24).fill(null), hand: [9, 9], turn: 0, rem: false, quiet: 0, last: null }),
  pieces: (st, s) => st.b.filter((x) => x === s).length,
  moves(st) {
    const me = st.turn, o = opp(me), idx = [...st.b.keys()];
    if (st.rem) {
      const theirs = idx.filter((i) => st.b[i] === o), loose = theirs.filter((i) => !inMill(st.b, i));
      return (loose.length ? loose : theirs).map((i) => ({ k: 'x' + i, t: 'x', to: i }));
    }
    const empty = idx.filter((i) => st.b[i] == null);
    if (st.hand[me]) return empty.map((i) => ({ k: 'p' + i, t: 'p', to: i }));
    const fly = this.pieces(st, me) === 3;
    return idx.filter((i) => st.b[i] === me).flatMap((i) => (fly ? empty : DZ_ADJ[i].filter((j) => st.b[j] == null)).map((j) => ({ k: `s${i}-${j}`, t: 's', from: i, to: j })));
  },
  apply(s0, m) {
    const st = clone(s0), me = st.turn;
    if (m.t === 'x') { st.b[m.to] = null; st.rem = false; st.turn = opp(me); st.quiet = 0; }
    else {
      if (m.t === 'p') st.hand[me]--; else st.b[m.from] = null;
      st.b[m.to] = me;
      st.quiet = m.t === 's' ? st.quiet + 1 : 0;
      if (inMill(st.b, m.to)) st.rem = true; else st.turn = opp(me);
    }
    st.last = { by: me, t: m.t, from: m.from ?? null, to: m.to };
    return st;
  },
  result(st) {
    if (st.rem) return null;
    const me = st.turn;
    if (!st.hand[me] && this.pieces(st, me) < 3) return { winner: opp(me), reason: 'taken' };
    if (!this.moves(st).length) return { winner: opp(me), reason: 'blocked' };
    if (st.quiet >= 60) return { winner: 'draw', reason: 'dzQuiet' };
    return null;
  },
  view(st, seat) {
    const w = (x) => (x == null ? null : x === seat ? 'me' : 'p');
    return { b: st.b.map(w), hand: [st.hand[seat], st.hand[opp(seat)]], rem: st.rem, last: st.last && { ...st.last, by: w(st.last.by) } };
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

module.exports = { GAMES: { mahjong, mjs: tower, takht, pasur, dooz, memo }, opp, _: { TW_POS, twFree, isWin, winForms, fans, waits, DZ_ADJ, DZ_MILLS } };
