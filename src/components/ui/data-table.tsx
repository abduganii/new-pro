"use client";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  OnChangeFn,
  PaginationState,
  useReactTable,
} from "@tanstack/react-table";
import { parseAsInteger, useQueryState } from "nuqs";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { DataTablePagination } from "./pagination";
import TableLoading from "./table-loading";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  total?: number;
  isLoading: boolean;
  className?: string;
  isRowClickble?: boolean;
  rowUrl?: string;
  rowClick?: (id: string) => void;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  total = 1,
  isLoading,
  className,
  rowUrl = "",
  rowClick,
  isRowClickble = true,
}: DataTableProps<TData, TValue>) {
  const [limit, setLimit] = useQueryState(
    "limit",
    parseAsInteger.withDefault(10)
  );
  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const navigate = useNavigate();
  const { t } = useTranslation();
  const handlePaginationChange: OnChangeFn<PaginationState> = (
    newPagination
  ) => {
    // @ts-expect-error - TODO: fix this
    const { pageSize, pageIndex } = newPagination({
      pageSize: limit,
      pageIndex: page,
    });
    setLimit(pageSize);
    setPage(pageIndex);
  };

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    initialState: {
      pagination: {
        pageIndex: page,
        pageSize: limit,
      },
    },
    pageCount: Math.ceil(total / limit),
    rowCount: limit,

    onPaginationChange: handlePaginationChange,
  });

  return (
    <>  <div className={`${className && className} rounded-md border bg-background`}>
      {isLoading ? (
        <TableLoading limit={limit} table={table} />
      ) : (
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                <TableHead style={{ width: "30px" }} className=" text-center">
                  №
                </TableHead>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead
                      style={{ width: header.getSize() + "px" }}
                      key={header.id}
                    >
                      {header.isPlaceholder
                        ? null
                        : typeof flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            ) == "string"
                          ? t(
                              String(
                                flexRender(
                                  header.column.columnDef.header,
                                  header.getContext()
                                )
                              )
                            )
                          : null}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="px-5"
                  onClick={() => {
                    const selection = window.getSelection();
                    if (selection && selection.toString().length > 0) return;
                    if (isRowClickble) {
                      if (rowClick) {
                        rowClick((row?.original as { id: string })?.id);
                      } else {
                        navigate(String((row?.original as { id: number })?.id) + rowUrl);
                      }
                    }
                  }}
                  data-state={row.getIsSelected() && "selected"}
                >
                  <TableCell
                    className=" text-center"
                    style={{ width: 50 + "px" }}
                  >
                    {Number(row.id) + 1 + limit * (page - 1)}
                  </TableCell>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                     
                      style={{ width: cell.column.getSize() + "px" }}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns?.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
    </div>
    <DataTablePagination table={table} />
    </>
  );
}
