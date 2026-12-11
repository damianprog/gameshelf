import type { Deal } from "../../../api/cheapshark/schemas";
import styles from "./DealSearchResults.module.css";

type DealSearchResultsProps = {
  searchResults: Deal[];
};

function DealSearchResults({ searchResults }: DealSearchResultsProps) {
  return <div className={styles.dealSearchResults}></div>;
}

export default DealSearchResults;
