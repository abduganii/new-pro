import { DefinedInitialDataOptions, useQuery } from "@tanstack/react-query";

import { getByIdData } from "@/service/api-helpers";
import { apiRoutes } from "@/service/api-routes";

import { ProductsData, ProductsQuery } from "../type";

interface IProducts {
  options?: DefinedInitialDataOptions<ProductsData>;
  id: string | undefined;
  queries?: ProductsQuery;
}

export const useProductsById = ({ options, id, queries }: IProducts) =>
  useQuery({
    ...options,
    queryKey: [apiRoutes.products, id],
    enabled: Boolean(id),
    queryFn: () =>
      getByIdData<ProductsData, ProductsQuery>(apiRoutes.products, id || "", queries),
  });
