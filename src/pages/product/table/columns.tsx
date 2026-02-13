import { ColumnDef } from "@tanstack/react-table";

import LocalizedKeyTable from "@/components/localized-key-table";
import TableAction from "@/components/table-action";
import { useLocalizedKey } from "@/hooks/use-localized-key";
import { apiRoutes } from "@/service/api-routes";
import SoftDeleteSwitch from "@/components/soft-delete-switch";

import { ProductCategoriesData } from "../../product-categories/type";
import { ProductsData } from "../type";

export const ProductsColumns: ColumnDef<ProductsData>[] = [
  {
    accessorKey: "name",
    header: "name",
    cell: ({ row }) => <LocalizedKeyTable field="name" row={row} />,
  },
  {
    accessorKey: "description",
    header: "description",
    cell: ({ row }) => <LocalizedKeyTable isTextArea field="description" row={row} />,
  },
  // {
  //   accessorKey: "advantage",
  //   header: "advantage",
  //   cell: ({ row }) => <LocalizedKeyTable isTextArea field="advantage" row={row} />,
  // },
  {
    accessorKey: "usage",
    header: "usage",
    cell: ({ row }) => <LocalizedKeyTable isTextArea field="usage" row={row} />,
  },
  {
    accessorKey: "storage",
    header: "storage",
    cell: ({ row }) => <LocalizedKeyTable isTextArea field="storage" row={row} />,
  },
  {
    accessorKey: "distributor",
    header: "distributor",
    cell: ({ row }) => {
      return <p>{row?.original?.distributor?.fullName}</p>;
    },
  },


  {
    id: "productCategory",
    header: "product-categories",
    cell: ({ row }) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const { getLocalizedKey } = useLocalizedKey({});
      const key = getLocalizedKey("name") as keyof ProductCategoriesData;
      const value = row.original?.productCategory?.[key];
      return <p>{typeof value === "string" ? value : ""}</p>;
    },
  },
  {
    id: "softDeleting",
    header: "softDeleting",
    size: 50,
    cell: ({ row }) => <SoftDeleteSwitch url={apiRoutes.products} id={row.original?.id} value={row.original?.isSelectedForDelete} />,
  },
  {
    id: "actions",
    size: 50,
    cell: ({ row }) => (
      <TableAction url={apiRoutes.products} id={row.original?.id} />
    ),
  },
];
