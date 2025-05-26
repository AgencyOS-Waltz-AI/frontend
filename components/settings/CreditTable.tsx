import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
// import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
// import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";
import { headers } from "next/headers";
import Image from "next/image";
interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  defaultPageSize?: number;
  searchPlaceholder?: string;
}

export function CreditTable<TData, TValue>({
  columns,
  data,
  defaultPageSize = 10,
  searchPlaceholder = "Search by team members...",
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      globalFilter,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <>
    <div className="border-[1px] border-[#D3D6DA] rounded-[16px]  mt-[16px]">
      {/* Table */}
      <Table className="">
       <TableHeader>
  {table.getHeaderGroups().map((headerGroup) => (
    <TableRow key={headerGroup.id} >
      {headerGroup.headers.map((header,index) => {
        return (
     <TableHead 
  key={header.id}
  className={`bg-[#F9FAFA] text-[#9BA2AB] text-[12px] font-medium h-[36px] border-tl-[2px] ${index == 0 ? "rounded-tl-[16px]" : ""} ${index == headerGroup?.headers?.length-1 ? "rounded-tr-[16px]" : ""}`}
>
  <div className="flex justify-between items-center">
    <div>
      {flexRender(header.column.columnDef.header, header.getContext())}
    </div>
    <div className="flex items-center gap-5">
      {/* Filter Icon - Separate click handler */}
      <span 
        className="flex items-center cursor-pointer"
        onClick={(e) => {
          e.stopPropagation(); 
          // Add your filter logic here
          console.log('Filter clicked for column:', header.id);
        }}
      >
        {header.column.getCanFilter() && (
          <Image 
            src="/workspace-images/filter.svg" 
            alt="filter" 
            width={20} 
            height={20} 
            className="h-6 w-6" 
          />
        )}
      </span>

      {/* Sorting Icon - Original sorting functionality */}
      <span 
        className="flex items-center cursor-pointer"
        onClick={header.column.getToggleSortingHandler()}
      >
        {header.column.getCanSort() && (
          {
            asc: <Image src="/workspace-images/Sorting.svg" alt="sorted asc" width={20} height={20} className="h-6 w-6" />,
            desc: <Image src="/workspace-images/Sorting.svg" alt="sorted desc" width={20} height={20} className="h-6 w-6 rotate-180" />,
          }[header.column.getIsSorted() as string] ?? (
            <Image src="/workspace-images/Sorting.svg" alt="sort" width={20} height={20} className="h-6 w-6 opacity-50" />
          )
        )}
      </span>
    </div>
  </div>
</TableHead>
        );
      })}
    </TableRow>
  ))}
</TableHeader>
        <TableBody className="text-[#1D2126] text-[14px] font-normal ">
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                className="rounded-b-[16px]"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

    
    </div>
      {/* Pagination */}
      <div className="flex items-center justify-between p-4 mt-[16px]">
        <div className="flex gap-5 items-center text-sm text-gray-500">
            <div>
              <h3 className="text-[14px] text-[#5C6167] font-normal">  5 Results :</h3>
            </div>
          <div className="flex items-center">
            <h2 className="text-[14px] text-[#1D2126] font-semibold">Show:</h2>
          <Select
            value={`${table.getState().pagination.pageSize}`}
            onValueChange={(value) => {
              table.setPageSize(Number(value));
            }}
          >
            <SelectTrigger className="ml-2 w-[80px] h-[40px] border-[1px] border-[#D3D6DA] outline-none focus:outline-none focus:ring-0 [&>svg]:text-[#5C6167] [&>svg]:text-[19px]">
              <SelectValue placeholder={table.getState().pagination.pageSize} />
            </SelectTrigger>
            <SelectContent>
              {[10, 20, 30, 40, 50].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          </div>
        </div>
         <div className="flex items-center space-x-2">
    {/* <button
    //   variant="outline"
    //   size="sm"
      onClick={() => table.previousPage()}
      disabled={!table.getCanPreviousPage()}
    >
      <ChevronLeft className="h-4 w-4" />
    </button> */}
    <span className="flex items-center justify-center text-[#FFFFFF] text-[14px] font-semibold w-[32px] h-[32px] bg-[#FE6434] rounded-full">
      {table.getState().pagination.pageIndex + 1}
    </span>
    {/* <button
    //   variant="outline"
    //   size="sm"
      onClick={() => table.nextPage()}
      disabled={!table.getCanNextPage()}
    >
      <ChevronRight className="h-4 w-4" />
    </button> */}
  </div>
      </div>
    
    </>

  );
}