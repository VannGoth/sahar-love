// Sahar — reglas de los juegos de tablero (las usan la app y el servidor)
// Tablero de 8×8 en un array de 64 casillas: índice = fila * 8 + columna.
// La fila 0 es la de arriba (lado de las negras); la 7, la de abajo (blancas).
(function (root) {
  const other = (c) => (c === 'w' ? 'b' : 'w');
  const on = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
  const RC = (i) => [i >> 3, i & 7];
  const clone = (st) => JSON.parse(JSON.stringify(st));

  const DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  const ORTH = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  // =====================================================================
  // REVERSI (Othello): rodea las fichas del otro para darles la vuelta
  // =====================================================================
  function reversiInit() {
    const board = Array(64).fill(null);
    board[27] = 'w'; board[36] = 'w'; board[28] = 'b'; board[35] = 'b';
    return { board, turn: 'b', passed: false };
  }
  function rvFlips(board, i, color) {
    if (board[i]) return [];
    const [r, c] = RC(i), flips = [];
    for (const [dr, dc] of [...DIAG, ...ORTH]) {
      const line = [];
      let rr = r + dr, cc = c + dc;
      while (on(rr, cc) && board[rr * 8 + cc] === other(color)) { line.push(rr * 8 + cc); rr += dr; cc += dc; }
      if (line.length && on(rr, cc) && board[rr * 8 + cc] === color) flips.push(...line);
    }
    return flips;
  }
  function reversiMoves(st) {
    const out = [];
    for (let i = 0; i < 64; i++) if (!st.board[i] && rvFlips(st.board, i, st.turn).length) out.push({ from: null, to: i });
    return out;
  }
  function reversiDo(st, m) {
    const s = clone(st), flips = rvFlips(s.board, m.to, s.turn);
    s.board[m.to] = s.turn;
    for (const f of flips) s.board[f] = s.turn;
    s.flipped = flips;
    s.turn = other(s.turn); s.passed = false;
    // Si el otro no puede jugar, pasa y vuelve a tocar al mismo
    if (!reversiMoves(s).length) { s.turn = other(s.turn); s.passed = true; }
    return s;
  }
  const rvCount = (board) => ({ w: board.filter((x) => x === 'w').length, b: board.filter((x) => x === 'b').length });
  function reversiResult(st) {
    if (reversiMoves(st).length) return null;
    const n = rvCount(st.board);
    return { winner: n.w === n.b ? 'draw' : n.w > n.b ? 'w' : 'b', reason: 'count' };
  }

  // =====================================================================
  const GAMES = {
    reversi: { init: reversiInit, moves: reversiMoves, apply: reversiDo, result: reversiResult, first: 'b', points: 3 },
  };
  // =====================================================================
  // VUELTA A COLOMBIA: casillas y precios (las reglas están en mesa.js)
  // =====================================================================
  const city = (name, code, em, p, g) => ({ t: 'city', name, code, em, p, g });
  const VUELTA = {
    cash: 1000, salary: 200, tax: 100, fest: 50, bail: 50, turns: 20, jail: 6,
    sq: [
      { t: 'start', em: '🏁' }, city('Leticia', 'LET', '🐬', 60, 0), { t: 'card', em: '❓' }, city('Pasto', 'PSO', '🎭', 60, 0), { t: 'tax', em: '🧾' }, { t: 'bus', name: 'Chiva', em: '🚌', p: 150 },
      { t: 'jail', em: '🔒' }, city('Popayán', 'PPN', '⛪', 80, 1), city('Ibagué', 'IBE', '🎵', 100, 1), { t: 'card', em: '❓' }, city('Villavicencio', 'VVC', '🐎', 120, 2), city('Bucaramanga', 'BGA', '🪂', 120, 2),
      { t: 'fest', em: '🎉' }, city('Pereira', 'PEI', '☕', 140, 3), city('Cali', 'CLO', '💃', 160, 3), { t: 'bus', name: 'Teleférico', em: '🚡', p: 150 }, city('Santa Marta', 'SMR', '🐚', 180, 4), city('Barranquilla', 'BAQ', '🥁', 200, 4),
      { t: 'gojail', em: '🚓' }, city('San Andrés', 'ADZ', '🌴', 220, 5), city('Cartagena', 'CTG', '🏰', 240, 5), { t: 'card', em: '❓' }, city('Medellín', 'MDE', '🌸', 280, 6), city('Bogotá', 'BOG', '🚲', 320, 6),
    ],
  };
  const vtCost = (i) => VUELTA.sq[i].p / 2; // cada casa cuesta la mitad de la ciudad
  // Alquiler: 20 % del precio (el doble con la pareja de ciudades), 60 % con casa, 120 % con hotel
  function vtRent(own, i) {
    const q = VUELTA.sq[i], o = own[i];
    const both = !!o && VUELTA.sq.every((x, j) => x.t !== q.t || x.g !== q.g || (own[j] && own[j].s === o.s));
    if (q.t === 'bus') return both ? 100 : 50;
    const l = o ? o.l : 0;
    return Math.round(q.p * (l === 2 ? 1.2 : l === 1 ? 0.6 : both ? 0.4 : 0.2));
  }

  const sameMove = (a, b) => a.to === b.to && (a.from ?? null) === (b.from ?? null) && (a.promo || null) === (b.promo || null);

  const api = { GAMES, other, rvCount, sameMove, VUELTA, vtCost, vtRent };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SaharBoards = api;
})(typeof self !== 'undefined' ? self : this);
