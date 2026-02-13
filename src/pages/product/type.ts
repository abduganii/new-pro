
import { DistributorsData } from "@/pages/users/distributors/type";
import { TFile } from "@/types";

import { DiseasesData } from "../diseases/type";
import { ProductCategoriesData } from "../product-categories/type";
import { ProductsType } from "./form/schema";

export type ProductsData = {
  id: string;
  isSelectedForDelete: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  nameUz: string;
  nameKr: string;
  nameRu: string;
  nameEn: string;
  descriptionUz: string;
  descriptionKr: string;
  descriptionRu: string;
  descriptionEn: string;

  advantageUz: string;
  advantageKr: string;
  advantageRu: string;
  advantageEn: string;

  usageUz: string;
  usageKr: string;
  usageRu: string;
  usageEn: string;

  storageUz: string;
  storageKr: string;
  storageRu: string;
  storageEn: string;
  productCategory: ProductCategoriesData;
  distributor: DistributorsData;
  diseases: DiseasesData[];

  photos: TFile[]
};

export type ProductsQuery = {
  populate?: string;
  sort?: string;
  page?: number,
  limit?: number,
  search?: string;
  distributor?: string,
};

export type ITypesPayload = Omit<ProductsType, "productCategory" | "distributor" | "diseases" | "photos"> & {
  productCategory: string | undefined;
  distributor: string | undefined;
  // diseases: string[] | null;
  photos: string[] | null;
};
