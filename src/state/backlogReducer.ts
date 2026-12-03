import type { Game, GameStatus } from "../types/models";

type Action =
  | {
      type: "add";
      payload: Game;
    }
  | {
      type: "updateStatus";
      payload: GameStatus;
    }
  | {
      type: "delete";
      payload: string;
    };

function backlogReducer(state: Game[], action: Action): Game[] {
  switch (action.type) {
    case "add":
      return [...state, action.payload];
    case "delete":
      return state.filter((game) => game.id !== action.payload);
    case "updateStatus": {
      return state.map((game) => {
        if (game.id === action.payload.id) {
          return {
            ...game,
            status: action.payload.status,
          };
        }

        return game;
      });
    }
    default: {
      const _exhaustive: never = action;
      return _exhaustive;
    }
  }
}

export default backlogReducer;
