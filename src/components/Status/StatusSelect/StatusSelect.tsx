import styles from "./StatusSelect.module.css";
import { isStatus, statuses, type Status } from "../../../types/models";
import statusToClass from "../statusToClass";
import ChevronDownIcon from "../../Icons/ChevronDownIcon";

type StatusSelectProps = {
  selectedStatus: Status;
  onChange: (status: Status) => void;
};

function StatusSelect({ selectedStatus, onChange }: StatusSelectProps) {
  const handleChange: React.ChangeEventHandler<
    HTMLSelectElement,
    HTMLSelectElement
  > = (e) => {
    if (isStatus(e.target.value)) {
      onChange(e.target.value);
    }
  };

  return (
    <div className={`${styles.statusSelect} ${statusToClass[selectedStatus]}`}>
      <select
        className={styles.select}
        value={selectedStatus}
        onChange={handleChange}
      >
        {statuses.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
      <ChevronDownIcon className={styles.chevronDownIcon} aria-hidden />
    </div>
  );
}

export default StatusSelect;
