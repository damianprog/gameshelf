import styles from "./SortSelect.module.css";
import {
  type GameSortKey,
  gameSortKeys,
  isGameSortKey,
} from "../../types/models";
import ChevronDownIcon from "../Icons/ChevronDownIcon";

type SortSelectProps = {
  selectedSort: GameSortKey;
  onChange: (gameSortKey: GameSortKey) => void;
};

const sortLabels: Record<GameSortKey, string> = {
  title_asc: "Title A-Z",
  title_desc: "Title Z-A",
  dateAdded_asc: "Oldest first",
  dateAdded_desc: "Newest first",
  rating_asc: "Lowest rated",
  rating_desc: "Highest rated",
};

function SortSelect({ selectedSort, onChange }: SortSelectProps) {
  const handleChange: React.ChangeEventHandler<
    HTMLSelectElement,
    HTMLSelectElement
  > = (e) => {
    if (isGameSortKey(e.target.value)) {
      onChange(e.target.value);
    }
  };

  return (
    <div className={styles.sortSelect}>
      <select
        className={styles.select}
        value={selectedSort}
        onChange={handleChange}
      >
        {gameSortKeys.map((gameSortKey) => (
          <option key={gameSortKey} value={gameSortKey}>
            {sortLabels[gameSortKey]}
          </option>
        ))}
      </select>
      <ChevronDownIcon className={styles.chevronDownIcon} aria-hidden />
    </div>
  );
}

export default SortSelect;
