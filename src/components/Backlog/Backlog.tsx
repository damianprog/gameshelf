import styles from "./Backlog.module.css";
import type { Game } from "../../types/models";
import GameCard from "../GameCard/GameCard";
import Panel from "../Panel/Panel";

type BacklogProps = {
  games: Game[];
  onDelete: (id: string) => void;
};

function Backlog({ games, onDelete }: BacklogProps) {
  return (
    <Panel title="Backlog">
      <div className={styles.gamesCards}>
        {games.map((game) => (
          <GameCard key={game.id} {...game} onDelete={onDelete} />
        ))}
      </div>
    </Panel>
  );
}

export default Backlog;
