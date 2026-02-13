import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

import { useLocalizedKey } from "@/hooks/use-localized-key";
import { RolesInPanel } from "@/roles";
import { apiRoutes } from "@/service/api-routes";
import { useGlobalMutation } from "@/service/mutation-sender";
import { useUserMeStore } from "@/store/me-store";

import { ProductCategoriesData } from "../../product-categories/type";
import { ITypesPayload, ProductsData } from "../type";
import { useProductsById } from "./actions";
import FormContent from "./Content";
import { ProductsSchema, ProductsType } from "./schema";

const ActionPage = () => {
  const { userMe } = useUserMeStore();
  const form = useForm<ProductsType>({
    resolver: zodResolver(ProductsSchema),
    defaultValues: {
      distributor:
        userMe?.role.name == RolesInPanel?.DISTRIBUTOR
          ? {
            value: userMe?.id,
            label: userMe?.fullName,
          }
          : undefined,
    },
  });

  const { getLocalizedKey } = useLocalizedKey({ isBackend: true });

  const navigate = useNavigate();
  const { id } = useParams();
  const { t } = useTranslation();
  const { data } = useProductsById({
    id: id != "new" ? id : undefined,
    queries: {
      populate: "*",
    },
  });

  const transformProductsData = (data: ProductsType): ITypesPayload => ({
    ...data,
    productCategory: data?.productCategory?.value,
    distributor: data?.distributor?.value,
    // diseases: data?.diseases?.map((item) => item?.value),
    photos: [data?.photos?.id || ""],
  });

  const mapProductsToForm = (data: ProductsData) => ({
    nameKr: data?.nameKr ?? undefined,
    nameUz: data?.nameUz ?? undefined,
    nameEn: data?.nameEn ?? undefined,
    nameRu: data?.nameRu ?? undefined,

    descriptionUz: data?.descriptionUz ?? undefined,
    descriptionKr: data?.descriptionKr ?? undefined,
    descriptionRu: data?.descriptionRu ?? undefined,
    descriptionEn: data?.descriptionEn ?? undefined,

    usageUz: data?.usageUz ?? undefined,
    usageKr: data?.usageKr ?? undefined,
    usageRu: data?.usageRu ?? undefined,
    usageEn: data?.usageEn ?? undefined,

    storageUz: data?.storageUz ?? undefined,
    storageKr: data?.storageKr ?? undefined,
    storageRu: data?.storageRu ?? undefined,
    storageEn: data?.storageEn ?? undefined,

    distributor: {
      value: data?.distributor?.id ?? undefined,
      label: data?.distributor?.fullName ?? undefined,
    },
    photos: data?.photos[0] ?? undefined,

    // diseases: data?.diseases?.map((disease) => ({
    //   label:
    //     disease?.[getLocalizedKey("name") as keyof ProductCategoriesData] ??
    //     undefined,
    //   value: disease?.id,
    // })),
    productCategory: {
      value: data?.productCategory?.id ?? undefined,
      label:
        data?.productCategory?.[
        getLocalizedKey("name") as keyof ProductCategoriesData
        ] ?? undefined,
    },
  });

  const { mutate, isPending } = useGlobalMutation<ProductsType, ITypesPayload>({
    onSuccess: () => {
      if (id == "new") {
        toast.success(t("savedSuccessfully"));
      } else {
        toast.success(t("updatedSuccessfully"));
      }
      navigate(-1);
    },
  });

  useEffect(() => {
    if (data?.id) {
      form.reset(mapProductsToForm(data) as unknown as ProductsType);
    }
  }, [data]);

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit((Formdata) => {
          mutate({
            data: Formdata,
            transform: transformProductsData,
            id: id !== "new" ? id : undefined,
            url: apiRoutes.products,
          });
        })}
      >
        <FormContent isPending={isPending} />
      </form>
    </FormProvider>
  );
};

export default ActionPage;
