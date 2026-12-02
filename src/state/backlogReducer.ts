import type { Game } from "../types/models";

type Action =
  | {
      type: "add";
      payload: Game;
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
    default: {
      const _exhaustive: never = action;
      return _exhaustive;
    }
  }
}

export default backlogReducer;
