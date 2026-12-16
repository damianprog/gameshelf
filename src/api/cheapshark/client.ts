import { z } from "zod";
import { DealsSchema, StoresSchema, type Deal, type Store } from "./schemas";

async function searchDeals(title: string): Promise<Deal[]> {
  const url = new URL(`https://www.cheapshark.com/api/1.0/deals`);
  url.searchParams.set("title", title);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Search deals request failed for title: "${title}". Response status: ${response.status}`,
    );
  }

  const json: unknown = await response.json();

  const result = DealsSchema.safeParse(json);

  if (!result.success) {
    console.error(z.prettifyError(result.error));
    throw new Error("Invalid Deals data");
  }

  return result.data;
}

async function getStores(): Promise<Store[]> {
  const url = new URL(`https://www.cheapshark.com/api/1.0/stores`);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Get stores request failed. Response status: ${response.status}`,
    );
  }

  const json: unknown = await response.json();

  const result = StoresSchema.safeParse(json);

  if (!result.success) {
    console.error(z.prettifyError(result.error));
    throw new Error("Invalid Stores data");
  }

  return result.data;
}

export { searchDeals, getStores };
