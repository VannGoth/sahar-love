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
  const sameMove = (a, b) => a.to === b.to && (a.from ?? null) === (b.from ?? null) && (a.promo || null) === (b.promo || null);

  const api = { GAMES, other, rvCount, sameMove };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SaharBoards = api;
})(typeof self !== 'undefined' ? self : this);
