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
interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  defaultPageSize?: number
  searchPlaceholder?: string
}

export function CreditTable<TData, TValue>({
  columns,
  data, 
  defaultPageSize = 10,
  searchPlaceholder = 'Search by team members...'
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

  return (
    <>
      <div className='mt-[16px] rounded-[16px] border-[1px] border-[#D3D6DA] overflow-hidden'>
        {/* Table */}
        <Table className=''>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}> 
                {headerGroup.headers.map((header, index) => {
                  return (
                    <TableHead
                      key={header.id}
                      className={`border-tl-[2px] h-[36px] bg-[#F9FAFA] text-[12px] font-medium text-[#9BA2AB] ${index == 0 ? 'rounded-tl-[16px]' : ''} ${index == headerGroup?.headers?.length - 1 ? 'rounded-tr-[16px]' : ''}`}
                    >
                      <div className='flex items-center justify-between'>
                        <div className='truncate'>
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                        </div>
                        <div className='flex items-center lg:gap-5 gap-2' >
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
                                className='lg:h-5 lg:w-5 w-7 h-7'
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
                                    className='lg:h-5 lg:w-5 w-7 h-7'
                                  />
                                ),
                                desc: (
                                  <Image
                                    src='/workspace-images/Sorting.svg'
                                    alt='sorted desc'
                                    width={20}
                                    height={20}
                                    className='lg:h-5 lg:w-5 w-7 h-7 rotate-180'
                                  />
                                )
                              }[header.column.getIsSorted() as string] ?? (
                                <Image
                                  src='/workspace-images/Sorting.svg'
                                  alt='sort'
                                  width={20}
                                  height={20}
                                  className='lg:h-5 lg:w-5 w-7 h-7 opacity-50'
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
                    <TableCell key={cell.id} className='truncate'>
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
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {/* Pagination */}
      <div className='mt-[16px] flex items-center justify-between p-4'>
        <div className='flex items-center gap-5 text-sm text-gray-500'>
          <div>
            <h3 className='text-[14px] font-normal text-[#5C6167]'>
              {' '}
              5 Results :
            </h3>
          </div>
          <div className='flex items-center'>
            <h2 className='text-[14px] font-semibold text-[#1D2126]'>Show:</h2>
            <Select
              value={`${table.getState().pagination.pageSize}`}
              onValueChange={value => {
                table.setPageSize(Number(value))
              }}
            >
              <SelectTrigger className='ml-2 h-[40px] w-[80px] border-[1px] border-[#D3D6DA] outline-none focus:outline-none focus:ring-0 [&>svg]:text-[19px] [&>svg]:text-[#5C6167]'>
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
            className='text-[#5C6167]'
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft className='h-5 w-5 text-[#5C6167]' />
          </button>

          {(() => {
            const pageCount = table.getPageCount()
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
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-[14px] font-semibold ${
                    table.getState().pagination.pageIndex === page
                      ? 'bg-[#FE6434] text-white'
                      : 'text-[#5C6167]'
                  }`}
                  onClick={() => table.setPageIndex(page)}
                >
                  {page + 1}
                </button>
              )
            )
          })()}

          <button
            className=''
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <ChevronRight className='h-5 w-5 text-[#5C6167]' />
          </button>
        </div>
      </div>
    </>
  )
}