import type { Game } from "../../types/models";
import TextField from "../TextField/TextField";
import styles from "./AddGameForm.module.css";

type AddGameFormProps = {
  onSubmit: (game: Game) => void;
};

function AddGameForm({ onSubmit }: AddGameFormProps) {
  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
  };

  return (
    <form className={styles.addGameForm} onSubmit={handleSubmit}>
      <TextField label="Title" name="title" placeholder="e.g. Hollow Knight" />
    </form>
  );
}

export default AddGameForm;
