import styles from "./DealSearch.module.css";
import { useEffect, useState } from "react";
import { getStores, searchDeals } from "../../api/cheapshark/client";
import Panel from "../Panel/Panel";
import DealSearchForm from "./DealSearchForm/DealSearchForm";
import type { Deal, Store } from "../../api/cheapshark/schemas";
import DealSearchResults from "./DealSearchResults/DealSearchResults";

function DealSearch() {
  type StoresState =
    | {
        type: "loading";
      }
    | {
        type: "success";
        results: Store[];
      }
    | {
        type: "error";
        message: string;
      };

  type DealSearchState =
    | {
        type: "idle";
      }
    | {
        type: "loading";
      }
    | {
        type: "success";
        results: Deal[];
      }
    | {
        type: "error";
        message: string;
      };

  const [storesState, setStoresState] = useState<StoresState>({
    type: "loading",
  });

  const [dealSearchState, setDealSearchState] = useState<DealSearchState>({
    type: "idle",
  });

  const handleSearch = async (title: string) => {
    try {
      setDealSearchState({
        type: "loading",
      });

      const foundDeals = await searchDeals(title);

      setDealSearchState({
        type: "success",
        results: foundDeals,
      });

      console.log("foundDeals: ", foundDeals);
    } catch (error) {
      console.error("Search deals request failed: ", error);

      setDealSearchState({
        type: "error",
        message: "Couldn't load games. Try again.",
      });
    }
  };

  useEffect(() => {
    const loadStores = async () => {
      try {
        const stores = await getStores();
      } catch (error) {
        console.error("Get Stores request failed: ", error);

        setStoresState({
          type: "error",
          message: "Couldn't load stores. Try again.",
        });
      }
    };
  }, []);

  return (
    <Panel className={styles.dealSearch} title="Deal Search">
      <div className={styles.wrapper}>
        <DealSearchForm onSearch={handleSearch} />
        {dealSearchState.type === "success" && (
          <DealSearchResults
            searchResults={[
              dealSearchState.results[0],
              dealSearchState.results[1],
            ]}
          />
        )}
      </div>
    </Panel>
  );
}

export default DealSearch;
