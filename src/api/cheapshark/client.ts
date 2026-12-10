import { z } from "zod";
import { GameSearchResultsSchema, type GameSearchResult } from "./schemas";

async function searchGames(title: string): Promise<GameSearchResult[]> {
  const url = new URL(`https://www.cheapshark.com/api/1.0/games`);
  url.searchParams.set("title", title);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Search games request failed for title: "${title}". Response status: ${response.status}`,
    );
  }

  const json: unknown = await response.json();

  const result = GameSearchResultsSchema.safeParse(json);

  if (!result.success) {
    console.error(z.prettifyError(result.error));
    throw new Error("Invalid GameSearchResults data");
  }

  return result.data;
}

export default searchGames;
