import { z } from "zod";

import { FileSchema } from "@/utils/schema-helper";

export const ProductsSchema = z.object({
  nameUz: z.string(),
  nameKr: z.string().optional(),
  nameRu: z.string().optional(),
  nameEn: z.string().optional(),

  descriptionUz: z.string().optional(),
  descriptionKr: z.string().optional(),
  descriptionRu: z.string().optional(),
  descriptionEn: z.string().optional(),

  // advantageUz: z.string().optional(),
  // advantageKr: z.string().optional(),
  // advantageRu: z.string().optional(),
  // advantageEn: z.string().optional(),

  usageUz: z.string().optional(),
  usageKr: z.string().optional(),
  usageRu: z.string().optional(),
  usageEn: z.string().optional(),

  storageUz: z.string().optional(),
  storageKr: z.string().optional(),
  storageRu: z.string().optional(),
  storageEn: z.string().optional(),

  distributor: z.object({
    value: z.string().optional(),
    label: z.string().optional(),
  }),
  // diseases: z.array(
  //   z.object({
  //     value: z.string(),
  //     label: z.string(),
  //   })
  // ),
  photos: FileSchema.optional(),
  productCategory: z.object({
    value: z.string().optional(),
    label: z.string().optional(),
  }),
});

export type ProductsType = z.infer<typeof ProductsSchema>;