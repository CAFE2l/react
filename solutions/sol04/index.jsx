const { useState } = React;

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

function calculateWinner(squares) {
  for (const [a, b, c] of LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);

  function handleClick(i) {
    // Ignore clicks once someone has won or if the square is already taken
    if (winner || squares[i]) return;

    const next = squares.slice();
    next[i] = xIsNext ? "X" : "O";
    setSquares(next);
    setXIsNext(!xIsNext);
  }

  function reset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 60px)",
          gridTemplateRows: "repeat(3, 60px)",
          gap: "4px",
        }}
      >
        {squares.map((value, i) => (
          <button
            key={i}
            className="square"
            onClick={() => handleClick(i)}
          >
            {value}
          </button>
        ))}
      </div>

      <button id="reset" onClick={reset}>
        Reset
      </button>

      {winner && <h2>Winner: {winner}</h2>}
    </div>
  );
}
