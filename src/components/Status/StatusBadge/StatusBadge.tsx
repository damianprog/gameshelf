import styles from "./StatusBadge.module.css";
import type { Status } from "../../../types/models";
import statusToClass from "../statusToClass";

type StatusBadgeProps = {
  status: Status;
};

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`${styles.statusBadge} ${statusToClass[status]}`}>
      {status}
    </span>
  );
}

export default StatusBadge;
