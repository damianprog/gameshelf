import type { Status } from "../../types/models";

type StatusSelectProps = {
  status: Status;
  onChange: (status: Status) => void;
};

function StatusSelect({ status, onChange }: StatusSelectProps) {
  return <></>;
}

export default StatusSelect;
