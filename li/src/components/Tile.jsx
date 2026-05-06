export default function Tile({ index, isOpened, isMine, openTile }) {
  return (
    <button
      className={`tile ${isOpened ? "opened" : ""} ${isOpened && isMine ? "mine" : ""}`}
      onClick={() => openTile(index)}
    >
      {isOpened ? (isMine ? "✕" : "◆") : ""}
    </button>
  );
}