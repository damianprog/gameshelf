import styles from "./StatusSelect.module.css";
import { isStatus, statuses, type Status } from "../../types/models";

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
  );
}

export default StatusSelect;
