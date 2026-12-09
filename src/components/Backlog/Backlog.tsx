import styles from "./Backlog.module.css";
import {
  isGameSortProperty,
  isSortDirection,
  type Game,
  type GameSortKey,
  type GameStatus,
} from "../../types/models";
import GameCard from "../GameCard/GameCard";
import Panel from "../Panel/Panel";
import SortSelect from "../SortSelect/SortSelect";
import { useState } from "react";

type BacklogProps = {
  games: Game[];
  onDelete: (id: string) => void;
  onChangeStatus: (gameStatus: GameStatus) => void;
};

function Backlog({ games, onDelete, onChangeStatus }: BacklogProps) {
  const [selectedSort, setSelectedSort] =
    useState<GameSortKey>("dateAdded_desc");

  const sortedGames = (): Game[] => {
    const [gameSortProperty, sortDirection] = selectedSort.split("_");

    if (
      isGameSortProperty(gameSortProperty) &&
      isSortDirection(sortDirection)
    ) {
      console.log();
    }

    return [];
  };

  return (
    <Panel
      title="Backlog"
      action={
        <SortSelect onChange={setSelectedSort} selectedSort={selectedSort} />
      }
    >
      <div className={styles.gamesCards}>
        {games.map((game) => (
          <GameCard
            key={game.id}
            {...game}
            onDelete={onDelete}
            onChangeStatus={onChangeStatus}
          />
        ))}
      </div>
    </Panel>
  );
}

export default Backlog;
