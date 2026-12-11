import { z } from "zod";

const PriceSchema = z.string().trim().min(1).pipe(z.coerce.number());
const IsOnSaleSchema = z.enum(["0", "1"]).transform((v) => v === "1");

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

export { DealSchema, DealsSchema, type Deal };
