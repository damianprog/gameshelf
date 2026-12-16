import { z } from "zod";

const PriceSchema = z.string().trim().min(1).pipe(z.coerce.number());
const IsOnSaleSchema = z.enum(["0", "1"]).transform((v) => v === "1");
const IsActiveSchema = z.literal([0, 1]).transform((v) => v === 1);

const DealSchema = z
  .object({
    gameID: z.string(),
    thumb: z.string(),
    title: z.string(),
    dealID: z.string(),
    storeID: z.string(),
    salePrice: PriceSchema,
    normalPrice: PriceSchema,
    isOnSale: IsOnSaleSchema,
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
  }));

const DealsSchema = z.array(DealSchema);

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

export {
  DealSchema,
  DealsSchema,
  type Deal,
  StoreSchema,
  StoresSchema,
  type Store,
};
