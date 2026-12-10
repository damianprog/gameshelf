import { z } from "zod";

const PriceSchema = z.string().trim().min(1).pipe(z.coerce.number());

const GameSearchResultSchema = z
  .object({
    gameID: z.string(),
    cheapest: PriceSchema,
    cheapestDealID: z.string(),
    external: z.string(),
    thumb: z.string(),
  })
  .transform((raw) => ({
    id: raw.gameID,
    thumbnail: raw.thumb,
    title: raw.external,
    lowestPrice: raw.cheapest,
    cheapestDealID: raw.cheapestDealID,
  }));

const GameSearchResultsSchema = z.array(GameSearchResultSchema);

type GameSearchResult = z.infer<typeof GameSearchResultSchema>;

export {
  GameSearchResultSchema,
  GameSearchResultsSchema,
  type GameSearchResult,
};
