import type { Deal, Store } from "../../../api/cheapshark/schemas";
import DealCard from "../DealCard/DealCard";
import styles from "./DealSearchResults.module.css";

type DealSearchResultsProps = {
  searchResults: Deal[];
  idToStore: Map<string, Store>;
};

function DealSearchResults({
  searchResults,
  idToStore,
}: DealSearchResultsProps) {
  return (
    <div className={styles.dealSearchResults}>
      {searchResults.map((result) => {
        const store = idToStore.get(result.storeID);

        return store ? (
          <DealCard key={result.dealID} {...result} store={store} />
        ) : null;
      })}
    </div>
  );
}

export default DealSearchResults;
