import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable
} from '@tanstack/react-table'
import { useState } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'



type FiltersType = {
  page: number;
  limit: number;
  user_name: string;
  feature: string;
  date: string;
};

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  setfilter: (filter: FiltersType) => void
  filters: FiltersType
  total_pages: number
  total_count: number
  loading: boolean
}

export function CreditTable<TData, TValue>({
  columns,
  data,
  setfilter,
  filters,
  total_pages,
  total_count,
  loading,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = useState('')

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      globalFilter
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel()
  })

  console.log( "Total Pages" , total_pages, "Total Count" , total_count, "Loading" , loading)


  return (
    <>
      <div className='mt-[16px] overflow-hidden rounded-[16px] border-[1px] border-[#D3D6DA]'>
        {/* Table */}
        <Table className='w-full'>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}> 
                {headerGroup.headers.map((header, index) => {
                  return (
                    <TableHead
                      key={header.id}
                      className={`h-9 bg-[#F9FAFA] px-2 text-[10px] font-medium text-[#9BA2AB] md:h-10 md:px-4 lg:text-xs md:text-[11px] ${index == 0 ? 'min-w-[140px] rounded-tl-2xl md:min-w-[180px]' : ''} ${index == 1 ? 'min-w-[120px] md:min-w-[160px]' : ''} ${index == 2 ? 'min-w-[170px] lg:min-w-[140px] md:min-w-[220px]' : ''} ${index == 3 ? 'min-w-[100px] md:min-w-[120px]' : ''} ${index == headerGroup?.headers?.length - 1 ? 'rounded-tr-2xl' : ''} `}
                    >
                      <div className='flex w-full items-center justify-between'>
                        <div className='min-w-0 flex-1 truncate  pr-2'>
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                        </div>
                        <div className='flex flex-shrink-0 items-center gap-1' >
                          {/* Filter Icon - Separate click handler */}
                          <span
                            className='flex cursor-pointer items-center'
                            onClick={e => {
                              e.stopPropagation()
                              // Add your filter logic here
                              console.log(
                                'Filter clicked for column:',
                                header.id
                              )
                            }}
                          >
                            {header.column.getCanFilter() && (
                              <Image
                                src='/workspace-images/filter.svg'
                                alt='filter'
                                width={20}
                                height={20}
                                className='md:w-5 md:h-5 w-4 h-4'
                              />
                            )}
                          </span>

                          {/* Sorting Icon - Original sorting functionality */}
                          <span
                            className='flex cursor-pointer items-center'
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            {header.column.getCanSort() &&
                              ({
                                asc: (
                                  <Image
                                    src='/workspace-images/Sorting.svg'
                                    alt='sorted asc'
                                    width={20}
                                    height={20}
                                    className='md:w-5 md:h-5 w-4 h-4'
                                  />
                                ),
                                desc: (
                                  <Image
                                    src='/workspace-images/Sorting.svg'
                                    alt='sorted desc'
                                    width={20}
                                    height={20}
                                    className='md:w-5 md:h-5 w-4 h-4 rotate-180'
                                  />
                                )
                              }[header.column.getIsSorted() as string] ?? (
                                <Image
                                  src='/workspace-images/Sorting.svg'
                                  alt='sort'
                                  width={20}
                                  height={20}
                                  className='md:w-5 md:h-5 w-4 h-4'
                                />
                              ))}
                          </span>
                        </div>
                      </div>
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className='lg:text-[14px] text-[12px] font-normal text-[#1D2126] '>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                  className='rounded-b-[16px]'
                >
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id} className={`px-2 md:px-4 py-3 md:py-4 ${
                        // Remove truncation for date column
                        cell.column.id === 'date' ? 'whitespace-nowrap' : 'truncate'
                      } ${
                        // Remove truncation for date column
                        cell.column.id === 'operation' ? 'lg:text-[14px] text-[12px] font-semibold text-[#1D2126]' : ''
                      } `}>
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
                  colSpan={columns.length}
                  className='h-24 text-center'
                >
                  {loading ? "Loading..." : "No results."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {/* Pagination */}
      <div className='mt-[16px] flex items-end md:tems-center justify-between p-4'>
        <div className='flex md:items-center items-start md:flex-row flex-col gap-5 text-sm text-gray-500'>
          <div>
            <h3 className='md:text-[14px] text-[12px] font-normal text-[#5C6167]'>
              {' '}
              {total_count} Results :
            </h3>
          </div>
          <div className='flex items-center'>
            <h2 className='text-[14px] font-semibold text-[#1D2126]'>Show:</h2>
            <Select
              value={`${table.getState().pagination.pageSize}`}
              onValueChange={value => {
                table.setPageSize(Number(value))
                if (total_pages > Number(value)) {
                  setfilter({ ...filters, limit: Number(value) })
                  console.log( "Filters" , filters)
                }}
              }
            >
              <SelectTrigger className='ml-2 md:h-[40px] h-[28px] w-[80px] border-[1px] border-[#D3D6DA] outline-none focus:outline-none focus:ring-0 [&>svg]:text-[19px] [&>svg]:text-[#5C6167]'>
                <SelectValue
                  placeholder={table.getState().pagination.pageSize}
                />
              </SelectTrigger>
              <SelectContent>
                {[10, 20, 30, 40, 50].map(pageSize => (
                  <SelectItem key={pageSize} value={`${pageSize}`}>
                    {pageSize}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
    <div className='flex items-center gap-2'>
          <button
            className={` ${filters.page > 1} ? hover:cursor-pointer hover:bg-slate-200 rounded-[50%] p-1 text-white : '' `}
            onClick={() => {
              const newPage = filters.page - 1;  // Decrease current page by 1
              setfilter({ ...filters, page: newPage });
              table.previousPage();
            }}
            disabled={filters.page <= 1}
          >
            <ChevronLeft className='md:h-5 md:w-5 w-4 h-4 text-[#5C6167]' />
          </button>

          {(() => {
            const pageCount = total_pages
            const currentPage = table.getState().pagination.pageIndex
            const pages: (number | string)[] = []
            const showPagesAround = 2

            const start = Math.max(1, currentPage - showPagesAround)
            const end = Math.min(pageCount - 2, currentPage + showPagesAround)

            pages.push(0)
            if (start > 1) pages.push('...')
            for (let i = start; i <= end; i++) pages.push(i)
            if (end < pageCount - 2) pages.push('...')
            if (pageCount > 1) pages.push(pageCount - 1)

            return pages.map((page, index) =>
              typeof page === 'string' ? (
                <span
                  key={`ellipsis-${index}`}
                  className='px-1 text-[13px] font-semibold text-[#5C6167]'
                >
                  ...
                </span>
              ) : (
                <button
                  key={page}
                  className={`flex lg:h-8 lg:w-8 w-5 h-5 items-center justify-center rounded-full lg:text-[14px] text-[12px] font-semibold ${
                    (filters.page === page + 1) 
                      ? 'bg-[#FE6434] text-white'
                      : 'text-[#5C6167]'
                  }`}
                  onClick={() => {
                    console.log("Page clicked:", page + 1);
                    table.setPageIndex(page);
                    setfilter({ ...filters, page: page + 1 }); // Add 1 because API uses 1-based indexing
                  }}
                >
                  {page + 1}
                </button>
              )
            )
          })()}

          <button
            className={` ${filters.page < total_pages} ? hover:cursor-pointer hover:bg-slate-200 rounded-[50%] p-1 text-white : '' `}
            onClick={() => {
              const newPage = filters.page + 1;  // Increase current page by 1
              setfilter({ ...filters, page: newPage });
              table.nextPage();
            }}
            disabled={filters.page >= total_pages}
          >
            <ChevronRight className='md:h-5 md:w-5 w-4 h-4 text-[#5C6167]' />
          </button>
        </div>
      </div>
    </>
  )
}