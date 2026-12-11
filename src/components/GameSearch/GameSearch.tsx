import { useState } from "react";
import searchGames from "../../api/cheapshark/client";
import Panel from "../Panel/Panel";
import SearchForm from "../Search/SearchForm/SearchForm";
import type { GameSearchResult } from "../../api/cheapshark/schemas";

function GameSearch() {
  type SearchGamesState =
    | {
        type: "idle";
      }
    | {
        type: "loading";
      }
    | {
        type: "success";
        results: GameSearchResult[];
      }
    | {
        type: "error";
        message: string;
      };

  const [searchGamesState, setSearchGamesState] = useState<SearchGamesState>({
    type: "idle",
  });

  const handleSearch = async (title: string) => {
    try {
      setSearchGamesState({
        type: "loading",
      });

      const foundGames = await searchGames(title);

      setSearchGamesState({
        type: "success",
        results: foundGames,
      });

      console.log("foundGames: ", foundGames);
    } catch (error) {
      console.error("Search games request failed: ", error);

      setSearchGamesState({
        type: "error",
        message: "Couldn't load games. Try again.",
      });
    }
  };

  return (
    <Panel title="Game Search">
      <SearchForm onSearch={handleSearch} />
    </Panel>
  );
}

export default GameSearch;
