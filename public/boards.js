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
  const bus = (name, em) => ({ t: 'bus', name, em, p: 200 }), CARD = { t: 'card', em: '❓' }, TAX = { t: 'tax', em: '🧾' };
  const VUELTA = {
    cash: 1500, salary: 200, tax: 100, fest: 50, bail: 50, loan: 200, loanMax: 600, jail: 6, top: 5,
    sq: [
      { t: 'start', em: '🏁' }, city('Leticia', 'LET', '🐬', 70, 0), CARD, city('Mitú', 'MVP', '🌿', 80, 0), TAX, bus('Chiva', '🚌'),
      { t: 'jail', em: '🔒' }, city('Quibdó', 'UIB', '🐋', 110, 1), CARD, city('Pasto', 'PSO', '🎭', 120, 1), city('Popayán', 'PPN', '⛪', 130, 1), city('Neiva', 'NVA', '🌵', 150, 2), CARD,
      city('Ibagué', 'IBE', '🎵', 160, 2), city('Villavicencio', 'VVC', '🐎', 170, 2), bus('Tren de la Sabana', '🚂'), city('Tunja', 'TUN', '🥔', 190, 3), CARD, city('Cúcuta', 'CUC', '⚽', 200, 3), city('Bucaramanga', 'BGA', '🪂', 220, 3),
      { t: 'fest', em: '🎉' }, city('Armenia', 'AXM', '🌄', 240, 4), city('Manizales', 'MZL', '🌋', 250, 4), CARD, city('Pereira', 'PEI', '☕', 260, 4), bus('Teleférico', '🚡'),
      { t: 'gojail', em: '🚓' }, city('Riohacha', 'RCH', '🦩', 280, 5), city('Santa Marta', 'SMR', '🐚', 290, 5), city('Barranquilla', 'BAQ', '🥁', 300, 5), CARD, city('Cali', 'CLO', '💃', 320, 6), TAX,
      city('San Andrés', 'ADZ', '🌴', 330, 6), city('Cartagena', 'CTG', '🏰', 350, 6), bus('Metro', '🚇'), CARD, city('Medellín', 'MDE', '🌸', 380, 7), CARD, city('Bogotá', 'BOG', '🚲', 420, 7),
    ],
  };
  const vtCost = (i) => Math.round(VUELTA.sq[i].p / 20) * 10; // cada casa cuesta la mitad de la ciudad
  // Se juega hasta que alguien quiebra: cada 10 rondas los alquileres suben 10 %, para que no sea eterno
  const vtRise = (round) => 10 * Math.floor(round / 10);
  const vtMort = (i) => VUELTA.sq[i].p / 2, vtUnmort = (i) => Math.ceil(VUELTA.sq[i].p * 0.055) * 10; // hipoteca, y quitarla con 10 %
  const vtSeize = (i) => 10 * Math.round(VUELTA.sq[i].p / 40); // embargo: el banco se queda la ciudad y da un último cuarto
  // ¿Tiene todas las ciudades de ese color?
  const vtGroup = (own, i) => !!own[i] && VUELTA.sq.every((x, j) => x.t !== 'city' || x.g !== VUELTA.sq[i].g || (own[j] && own[j].s === own[i].s));
  // Alquiler: 10 % del precio (el doble con el color completo); con 1-4 casas y hotel sube mucho
  function vtRent(own, i) {
    const q = VUELTA.sq[i], o = own[i];
    if (o && o.m) return 0; // hipotecada: no cobra
    if (q.t === 'bus') { const n = o ? VUELTA.sq.filter((x, j) => x.t === 'bus' && own[j] && own[j].s === o.s).length : 1; return 25 * 2 ** (n - 1); }
    const l = o ? o.l : 0;
    return Math.round(q.p * (l ? [0, 0.3, 0.65, 1, 1.35, 1.7][l] : vtGroup(own, i) ? 0.2 : 0.1));
  }

  const sameMove = (a, b) => a.to === b.to && (a.from ?? null) === (b.from ?? null) && (a.promo || null) === (b.promo || null);

  const api = { GAMES, other, rvCount, sameMove, VUELTA, vtCost, vtRent, vtGroup, vtMort, vtUnmort, vtRise, vtSeize };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SaharBoards = api;
})(typeof self !== 'undefined' ? self : this);
