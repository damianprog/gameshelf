import { isPlatform, isStatus, type NewGame } from "../../types/models";
import Button from "../Button/Button";
import TextField from "../TextField/TextField";
import styles from "./AddGameForm.module.css";

type AddGameFormProps = {
  onSubmit: (newGame: NewGame) => void;
};

function AddGameForm({ onSubmit }: AddGameFormProps) {
  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const title = formData.get("title");
    const platform = formData.get("platform");
    const status = formData.get("status");
    const rating = formData.get("rating");
    const note = formData.get("note");

    if (
      typeof title !== "string" ||
      title.trim() === "" ||
      typeof platform !== "string" ||
      !isPlatform(platform) ||
      typeof status !== "string" ||
      !isStatus(status) ||
      typeof rating !== "string" ||
      typeof note !== "string"
    ) {
      return;
    }

    const newGame: NewGame = {
      title: title.trim(),
      platform: platform,
      status: status,
    };

    if (rating !== "") {
      newGame.rating = Number(rating);
    }

    if (note.trim() !== "") {
      newGame.note = note.trim();
    }

    onSubmit(newGame);

    e.currentTarget.reset();
  };

  return (
    <form className={styles.addGameForm} onSubmit={handleSubmit}>
      <TextField
        label="Title"
        name="title"
        placeholder="e.g. Hollow Knight"
        pattern=".*\S.*"
        required
      />
      <div className={styles.status}>
        <label className={styles.statusLabel} htmlFor="status">
          Status
        </label>
        <select
          className={styles.statusSelect}
          name="status"
          id="status"
          required
        >
          <option value="Planned">Planned</option>
          <option value="Playing">Playing</option>
          <option value="Finished">Finished</option>
          <option value="Dropped">Dropped</option>
        </select>
      </div>
      <div className={styles.platform}>
        <label className={styles.platformLabel} htmlFor="platform">
          Platform
        </label>
        <select
          className={styles.platformSelect}
          name="platform"
          id="platform"
          required
        >
          <option value="PC">PC</option>
          <option value="PlayStation">PlayStation</option>
          <option value="Xbox">Xbox</option>
          <option value="Switch">Switch</option>
        </select>
      </div>
      <TextField
        label="Rating (1-10)"
        name="rating"
        type="number"
        min={1}
        max={10}
      />
      <TextField label="Note" name="note"></TextField>
      <Button type="submit">Add Game</Button>
    </form>
  );
}

export default AddGameForm;
