import Panel from "../Panel/Panel";
import SearchForm from "../Search/SearchForm/SearchForm";

function GameSearch() {
  const handleSearch = (title: string) => {
    console.log("GameSearch handleSearch for title: ", title);
  };

  return (
    <Panel title="Game Search">
      <SearchForm onSearch={handleSearch} />
    </Panel>
  );
}

export default GameSearch;
