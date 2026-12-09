import styles from "./SortSelect.module.css";
import { type GameSortKey, gameSortKeys } from "../../types/models";

type SortSelectProps = {
  selectedSort: GameSortKey;
  onChange: (gameSortKey: GameSortKey) => void;
};

const sortLabels: Record<GameSortKey, string> = {
  title_asc: "Title A-Z",
  title_desc: "Title Z-A",
  dateAdded_asc: "Oldest first",
  dateAdded_desc: "Newest first",
  rating_asc: "Highest rated",
  rating_desc: "Lowest rated",
};

function SortSelect({ selectedSort, onChange }: SortSelectProps) {
  return (
    <select className={styles.sortSelect}>
      {gameSortKeys.map((gameSortKey) => (
        <option value={gameSortKey}>{sortLabels[gameSortKey]}</option>
      ))}
    </select>
  );
}

export default SortSelect;
