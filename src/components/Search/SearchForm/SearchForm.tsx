import Button from "../../Button/Button";
import TextField from "../../TextField/TextField";
import styles from "./SearchForm.module.css";

type SearchFormProps = {
  onSearch: (title: string) => void;
};

function SearchForm({ onSearch }: SearchFormProps) {
  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
  };

  return (
    <form className={styles.searchForm} onSubmit={handleSubmit}>
      <TextField
        name="title"
        placeholder="Search games. e.g. Hades, Hollow Knight..."
        className={styles.input}
      />
      <Button type="submit">Search</Button>
    </form>
  );
}

export default SearchForm;
