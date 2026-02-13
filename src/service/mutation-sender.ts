import { useMutation, UseMutationOptions } from "@tanstack/react-query";

import { AddData, UpdateData } from "@/service/api-helpers";

// Generic Global Mutation
interface IGlobalMute<DataType, TransformedType> {
  data: DataType;
  id?: string;
  transform?: (data: DataType) => TransformedType;
  url: string;
}

export const useGlobalMutation = <
  DataType,
  TransformedType extends object,
  ResultType = object,
>(
  options: UseMutationOptions<
    ResultType,
    Error,
    IGlobalMute<DataType, TransformedType>,
    unknown
  >
) =>
  useMutation({
    ...options,
    mutationFn: async ({ data, id, transform, url }) => {
      const costomData = transform
        ? {
          ...transform(data),
        }
        : data as unknown as TransformedType;
      if (id) {
        return await UpdateData<TransformedType>(url, id, costomData);
      }
      return await AddData<TransformedType>(url, costomData);
    },
  });
