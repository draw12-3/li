export default function Header({ balance }) {
  return (
    <header className="header">
      <h1>Mines</h1>
      <div className="balance">${balance}</div>
    </header>
  );
}