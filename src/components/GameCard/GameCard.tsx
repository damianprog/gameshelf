import type { Game, GameStatus } from "../../types/models";
import Button from "../Button/Button";
import TrashIcon from "../Icons/TrashIcon";
import StatusBadge from "../StatusBadge/StatusBadge";
import styles from "./GameCard.module.css";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

type GameCardProps = Game & {
  onDelete: (id: string) => void;
  onChangeStatus: (gameStatus: GameStatus) => void;
};

function GameCard({
  id,
  thumbnail,
  title,
  platform,
  status,
  dateAdded,
  rating,
  onDelete,
  onChangeStatus,
}: GameCardProps) {
  return (
    <div className={styles.gameCard}>
      <Button
        className={styles.deleteButton}
        variant="danger"
        size="sm"
        shape="square"
        aria-label={`Remove ${title}`}
        onClick={() => onDelete(id)}
      >
        <TrashIcon aria-hidden />
      </Button>
      <div className={styles.thumbnailContainer}>
        {thumbnail && (
          <img className={styles.thumbnail} src={thumbnail} alt="" />
        )}
      </div>
      <div className={styles.details}>
        <div className={styles.heading}>
          <h3 className={styles.title}>{title}</h3>
          <span className={styles.meta}>
            {platform} &middot; {dateFormatter.format(dateAdded)}
          </span>
        </div>
        <footer className={styles.footer}>
          <StatusBadge status={status} />
          <span className={styles.rating}>
            {rating !== undefined ? `${rating}/10` : "\u2014"}
          </span>
        </footer>
      </div>
    </div>
  );
}

export default GameCard;
