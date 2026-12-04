import styles from "./Status.module.css";
import type { Status } from "../../types/models";

const statuses: Record<Status, string> = {
  Planned: styles.planned,
  Playing: styles.playing,
  Finished: styles.finished,
  Dropped: styles.dropped,
};

export default statuses;
