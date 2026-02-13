import { Table } from "@tanstack/react-table";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { parseAsInteger, useQueryState } from "nuqs";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
interface DataTablePaginationProps<TData> {
  table: Table<TData>;
}

export function DataTablePagination<TData>({
  table,
}: DataTablePaginationProps<TData>) {
  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const [limit] = useQueryState("limit", parseAsInteger.withDefault(10));
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-between p-2 mt-2  ">
      <div className="flex items-center space-x-2">
        <p className="text-sm font-medium">{t("PageRows")}</p>
        <Select
          defaultValue={String(limit)}
          value={String(limit)}
          onValueChange={(value) => {
            table.setPageSize(Number(value));
            setPage(1);
          }}
        >
          <SelectTrigger className="h-8 w-[70px]">
            <SelectValue placeholder={table.getState().pagination.pageSize} />
          </SelectTrigger>
          <SelectContent className="bg-background" side="top">
            {[10, 20, 30, 40, 50].map((pageSize) => (
              <SelectItem key={pageSize} value={`${pageSize}`}>
                {pageSize}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          className="hidden h-8 w-8 p-0 lg:flex"
          onClick={() => setPage(1)}
          disabled={page === 1}
        >
          <span className="sr-only">{t("goFirst")}</span>
          <ChevronsLeft />
        </Button>
        <Button
          variant="outline"
          className="h-8 w-8 p-0"
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          <span className="sr-only">{t("goPrevious")}</span>
          <ChevronLeft />
        </Button>
        <div className="flex w-[100px] items-center justify-center text-sm font-medium">
          {page} / {table.getPageCount()} sahifa
        </div>
        <Button
          variant="outline"
          className="h-8 w-8 p-0"
          onClick={() => setPage(page + 1)}
          disabled={table.getPageCount() === page || table.getPageCount() === 1}
        >
          <span className="sr-only">{t("goNext")}</span>
          <ChevronRight />
        </Button>
        <Button
          variant="outline"
          className="hidden h-8 w-8 p-0 lg:flex"
          onClick={() => setPage(table.getPageCount())}
          disabled={table.getPageCount() === page || table.getPageCount() === 1}
        >
          <span className="sr-only">{t("goLast")}</span>
          <ChevronsRight />
        </Button>
      </div>
    </div>
  );
}
