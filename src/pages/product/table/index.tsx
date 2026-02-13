import { parseAsInteger, useQueryState } from "nuqs";

import { DataTable } from "@/components/ui/data-table";
import { RolesInPanel } from "@/roles";
import { useUserMeStore } from "@/store/me-store";

import { ProductsColumns } from "./columns";
import Filters from "./filters";
import useProducts from "./queries";

export default function Page() {
  const [limit] = useQueryState("limit", parseAsInteger.withDefault(10));
  const [page] = useQueryState("page", parseAsInteger.withDefault(1));
  const [search] = useQueryState("search");
  const { userMe } = useUserMeStore()

  const { data, isLoading } = useProducts({
    queries: {
      page,
      limit: limit,
      sort: "createdAt:desc",
      distributor: userMe?.role?.name == RolesInPanel.DISTRIBUTOR ? userMe?.id : undefined,
      search: search || undefined,
    },
  });

  return (
    <div className="p-5">
      <Filters />
      <DataTable
        isLoading={isLoading}
        columns={ProductsColumns}
        data={data?.data ?? []}
        total={data?.total}
      />
    </div>
  );
}
