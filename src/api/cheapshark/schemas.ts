import { z } from "zod";

const StringToNumberSchema = z.string().trim().min(1).pipe(z.coerce.number());
const IsOnSaleSchema = z.enum(["0", "1"]).transform((v) => v === "1");
const IsActiveSchema = z.literal([0, 1]).transform((v) => v === 1);
const ScoreSchema = StringToNumberSchema.transform((v) => (v === 0 ? null : v));
const SteamRatingTextSchema = z.string().nullable();
const DateInSecondsSchema = z
  .number()
  .transform((v) => (v === 0 ? null : new Date(v * 1000)));
const PublisherSchema = z.string().transform((v) => (v === "N/A" ? null : v));

const DealSchema = z
  .object({
    gameID: z.string(),
    thumb: z.string(),
    title: z.string(),
    dealID: z.string(),
    storeID: z.string(),
    salePrice: StringToNumberSchema,
    normalPrice: StringToNumberSchema,
    isOnSale: IsOnSaleSchema,
    metacriticScore: ScoreSchema,
    steamRatingText: SteamRatingTextSchema,
  })
  .refine((r) => r.salePrice <= r.normalPrice, {
    message: "Sale price must not be greater than normal price",
    path: ["salePrice"],
  })
  .transform((raw) => ({
    id: raw.gameID,
    thumbnail: raw.thumb,
    title: raw.title,
    dealID: raw.dealID,
    storeID: raw.storeID,
    salePrice: raw.salePrice,
    normalPrice: raw.normalPrice,
    isOnSale: raw.isOnSale,
    metacriticScore: raw.metacriticScore,
    steamRatingText: raw.steamRatingText,
  }));

type Deal = z.infer<typeof DealSchema>;

const StoreSchema = z
  .object({
    storeID: z.string(),
    storeName: z.string(),
    isActive: IsActiveSchema,
  })
  .transform((raw) => ({
    id: raw.storeID,
    name: raw.storeName,
    isActive: raw.isActive,
  }));

const StoresSchema = z.array(StoreSchema);

type Store = z.infer<typeof StoreSchema>;

const DealDetailsSchema = z
  .object({
    gameInfo: z.object({
      gameID: z.string(),
      thumb: z.string(),
      salePrice: StringToNumberSchema,
      retailPrice: StringToNumberSchema,
      publisher: PublisherSchema,
      name: z.string(),
      steamRatingPercent: ScoreSchema,
      steamRatingText: SteamRatingTextSchema,
      releaseDate: DateInSecondsSchema,
      storeID: z.string(),
    }),
  })
  .transform((raw) => ({
    id: raw.gameInfo.gameID,
    thumbnail: raw.gameInfo.thumb,
    salePrice: raw.gameInfo.salePrice,
    normalPrice: raw.gameInfo.retailPrice,
    publisher: raw.gameInfo.publisher,
    title: raw.gameInfo.name,
    steamRatingPercent: raw.gameInfo.steamRatingPercent,
    steamRatingText: raw.gameInfo.steamRatingText,
    releaseDate: raw.gameInfo.releaseDate,
    storeID: raw.gameInfo.storeID,
  }));

type DealDetails = z.infer<typeof DealDetailsSchema>;

export {
  DealSchema,
  type Deal,
  StoreSchema,
  StoresSchema,
  type Store,
  DealDetailsSchema,
  type DealDetails,
};
