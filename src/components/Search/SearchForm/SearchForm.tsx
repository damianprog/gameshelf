import Button from "../../Button/Button";
import TextField from "../../TextField/TextField";
import styles from "./SearchForm.module.css";

type SearchFormProps = {
  onSearch: (title: string) => void;
};

function SearchForm({ onSearch }: SearchFormProps) {
  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const title = formData.get("title");

    if (typeof title !== "string" || title.trim() === "") {
      return;
    }

    onSearch(title.trim());
  };

  return (
    <form className={styles.searchForm} onSubmit={handleSubmit}>
      <TextField
        name="title"
        placeholder="Search games. e.g. Hades, Hollow Knight..."
        className={styles.input}
        aria-label="Search games"
      />
      <Button type="submit">Search</Button>
    </form>
  );
}

export default SearchForm;
