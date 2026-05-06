    export default function History({ history }) {
  return (
    <section className="history">
      <h2>Istoric</h2>

      {history.length === 0 ? (
        <p className="empty-history">Nu exista jocuri in istoric.</p>
      ) : (
        <div className="history-list">
          {history.map((item) => (
            <div className="history-item" key={item.id}>
              <span className={item.result === "Win" ? "win" : "lose"}>
                {item.result}
              </span>

              <span>Bet: ${item.bet}</span>
              <span>Profit: ${item.profit}</span>
              <span>Mines: {item.mines}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}