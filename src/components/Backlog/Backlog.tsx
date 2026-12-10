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
      return games.toSorted((a, b) => {
        const propertyA = a[gameSortProperty];
        const propertyB = b[gameSortProperty];
        let result = 0;

        if (typeof propertyA === "number" && typeof propertyB === "number") {
          result = propertyA - propertyB;
        } else if (
          typeof propertyA === "string" &&
          typeof propertyB === "string"
        ) {
          result = propertyA.localeCompare(propertyB);
        } else if (propertyA instanceof Date && propertyB instanceof Date) {
          result = propertyA.getTime() - propertyB.getTime();
        } else if (propertyA === undefined && propertyB === undefined) {
          return 0;
        } else if (propertyA === undefined) {
          return 1;
        } else if (propertyB === undefined) {
          return -1;
        }

        if (sortDirection === "desc") {
          result = result * -1;
        }

        return result;
      });
    }

    return games;
  };

  return (
    <Panel
      title="Backlog"
      action={
        <SortSelect onChange={setSelectedSort} selectedSort={selectedSort} />
      }
    >
      <div className={styles.gamesCards}>
        {sortedGames().map((game) => (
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
