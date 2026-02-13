import { DefinedInitialDataOptions, useQuery } from "@tanstack/react-query";

import { getAllData } from "@/service/api-helpers";
import { apiRoutes } from "@/service/api-routes";
import { TResponse } from "@/types";

import { ProductsData, ProductsQuery } from "../type";

interface IProducts {
  options?: DefinedInitialDataOptions<TResponse<ProductsData>>;
  queries?: ProductsQuery;
}
const useProducts = ({ options, queries }: IProducts) =>
  useQuery({
    ...options,
    queryKey: [apiRoutes.products, queries],
    queryFn: () =>
      getAllData<TResponse<ProductsData>, ProductsQuery>(apiRoutes.products, queries),
  });

export default useProducts;
