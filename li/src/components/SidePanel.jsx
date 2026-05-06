export default function SidePanel({
  bet,
  setBet,
  minesCount,
  setMinesCount,
  profit,
  gameStarted,
  startGame,
  cashout,
  message,
}) {
  return (
    <aside className="side-panel">
      <div className="field">
        <span>Profit</span>
        <div className="value">${profit}</div>
      </div>

      <div className="field">
        <span>Mines</span>
        <input
          type="number"
          min="1"
          max="20"
          value={minesCount}
          disabled={gameStarted}
          onChange={(e) => setMinesCount(Number(e.target.value))}
        />
      </div>

      <div className="field">
        <span>Bet</span>
        <input
          type="number"
          min="1"
          value={bet}
          disabled={gameStarted}
          onChange={(e) => setBet(Number(e.target.value))}
        />
      </div>

      <button
        className="btn primary"
        onClick={startGame}
        disabled={gameStarted}
      >
        Start
      </button>

      <button
        className="btn cashout"
        onClick={cashout}
        disabled={!gameStarted || profit <= 0}
      >
        Cashout
      </button>

      <p className="message">{message}</p>
    </aside>
  );
}