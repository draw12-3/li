import { useReducer } from "react";
import Header from "./components/Header";
import SidePanel from "./components/SidePanel";
import Board from "./components/Board";
import History from "./components/History";
import "./App.css";

const GRID_SIZE = 25;

const initialState = {
  balance: 100,
  bet: 10,
  minesCount: 3,
  mines: [],
  opened: [],
  profit: 0,
  gameStarted: false,
  gameOver: false,
  message: "Seteaza bet-ul si apasa Start",
  history: [],
};

function generateMines(count) {
  const mines = [];

  while (mines.length < count) {
    const randomIndex = Math.floor(Math.random() * GRID_SIZE);

    if (!mines.includes(randomIndex)) {
      mines.push(randomIndex);
    }
  }

  return mines;
}

function reducer(state, action) {
  switch (action.type) {
    case "SET_BET":
      return {
        ...state,
        bet: action.payload,
      };

    case "SET_MINES_COUNT":
      return {
        ...state,
        minesCount: action.payload,
      };

    case "START_GAME": {
      if (state.bet <= 0 || state.bet > state.balance) {
        return {
          ...state,
          message: "Bet invalid",
        };
      }

      return {
        ...state,
        balance: state.balance - state.bet,
        mines: generateMines(state.minesCount),
        opened: [],
        profit: 0,
        gameStarted: true,
        gameOver: false,
        message: "Alege un patrat",
      };
    }

    case "OPEN_TILE": {
      const index = action.payload;

      if (!state.gameStarted || state.gameOver || state.opened.includes(index)) {
        return state;
      }

      if (state.mines.includes(index)) {
        const newHistoryItem = {
          id: Date.now(),
          result: "Lose",
          bet: state.bet,
          profit: 0,
          mines: state.minesCount,
        };

        return {
          ...state,
          opened: [...state.opened, index],
          profit: 0,
          gameStarted: false,
          gameOver: true,
          message: "Ai pierdut",
          history: [newHistoryItem, ...state.history],
        };
      }

      const newOpened = [...state.opened, index];
      const multiplier = 1 + newOpened.length * 0.25 + state.minesCount * 0.05;
      const newProfit = Number((state.bet * multiplier).toFixed(2));

      return {
        ...state,
        opened: newOpened,
        profit: newProfit,
        message: "Continua sau Cashout",
      };
    }

    case "CASHOUT": {
      if (!state.gameStarted || state.profit <= 0) {
        return state;
      }

      const newHistoryItem = {
        id: Date.now(),
        result: "Win",
        bet: state.bet,
        profit: state.profit,
        mines: state.minesCount,
      };

      return {
        ...state,
        balance: Number((state.balance + state.profit).toFixed(2)),
        gameStarted: false,
        gameOver: true,
        message: `Cashout: $${state.profit}`,
        history: [newHistoryItem, ...state.history],
      };
    }

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="app">
      <Header balance={state.balance} />

      <main className="main">
        <SidePanel
          bet={state.bet}
          minesCount={state.minesCount}
          profit={state.profit}
          gameStarted={state.gameStarted}
          message={state.message}
          setBet={(value) => dispatch({ type: "SET_BET", payload: value })}
          setMinesCount={(value) =>
            dispatch({ type: "SET_MINES_COUNT", payload: value })
          }
          startGame={() => dispatch({ type: "START_GAME" })}
          cashout={() => dispatch({ type: "CASHOUT" })}
        />

        <Board
          mines={state.mines}
          opened={state.opened}
          openTile={(index) => dispatch({ type: "OPEN_TILE", payload: index })}
        />
      </main>

      <History history={state.history} />
    </div>
  );
}