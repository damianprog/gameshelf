import type { Deal } from "../../../api/cheapshark/schemas";
import DealCard from "../DealCard/DealCard";
import styles from "./DealSearchResults.module.css";

type DealSearchResultsProps = {
  searchResults: Deal[];
};

function DealSearchResults({ searchResults }: DealSearchResultsProps) {
  return (
    <div className={styles.dealSearchResults}>
      {searchResults.map((result) => (
        <DealCard key={result.dealID} {...result} />
      ))}
    </div>
  );
}

export default DealSearchResults;
