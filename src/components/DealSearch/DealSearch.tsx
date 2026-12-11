import { useState } from "react";
import searchDeals from "../../api/cheapshark/client";
import Panel from "../Panel/Panel";
import DealSearchForm from "./DealSearchForm/DealSearchForm";
import type { Deal } from "../../api/cheapshark/schemas";

function DealSearch() {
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

  return (
    <Panel title="Deal Search">
      <DealSearchForm onSearch={handleSearch} />
    </Panel>
  );
}

export default DealSearch;
