import Tile from "./Tile";

const GRID_SIZE = 25;

export default function Board({ mines, opened, openTile }) {
  return (
    <section className="board">
      {Array.from({ length: GRID_SIZE }).map((_, index) => (
        <Tile
          key={index}
          index={index}
          isOpened={opened.includes(index)}
          isMine={mines.includes(index)}
          openTile={openTile}
        />
      ))}
    </section>
  );
}