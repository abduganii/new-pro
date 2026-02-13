import { flexRender, Table as ITable } from "@tanstack/react-table";

import { Skeleton } from "./skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

interface TableLoadingProps<TData> {
  table: ITable<TData>;
  limit: number;
}

export default function TableLoading<TData>({
  table,
  limit,
}: TableLoadingProps<TData>) {
  return (
    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            <TableHead style={{ width: "30px" }} className=" text-center">
              N
            </TableHead>
            {headerGroup.headers.map((header) => {
              return (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </TableHead>
              );
            })}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {Array.from({ length: limit }).map((_, i) => (
          <TableRow key={i}>
            <TableCell className=" text-center" style={{ width: 50 + "px" }}>
              <Skeleton className="h-8 w-full" />
            </TableCell>
            {table.getAllColumns().map((cell) => (
              <TableCell key={cell.id}>
                <Skeleton className="h-8 w-full" />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
