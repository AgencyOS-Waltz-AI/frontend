'use client'

import * as React from 'react'
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState
} from '@tanstack/react-table'
import { ArrowUpDown, MoreHorizontal, Folder, Video } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu.tsx'
import Button from '@/components/ui/Button.tsx'
import { Checkbox } from '@/components/ui/checkbox.tsx'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table.tsx'
import Link from 'next/link'
import { formateDateFromUtc } from '@/utils/formatDate'
import { convertBytestoMBs } from '@/utils/formDataConverter'
import ImageComponent from './ImageComponent'
import { useParams } from 'next/navigation'

export interface Assets {
  id: string
  name: string
  url?: string
  type: string
  format: string
  size: string
  tags: string[]
  updated_at: string
}

const AssetTable = ({ data, type }: { data: Assets[]; type?: string }) => {
  const [tableData, setTableData] = React.useState<Assets[]>(data || []) // Ensure correct typing for state
  const params = useParams()

  React.useEffect(() => {
    if (!type) {
      setTableData(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        data?.map((e: any) => ({
          id: e?.id,
          name: e?.name,
          updated_at: e?.updated_at,
          size: e?.metadata?.size,
          type: e?.metadata?.mimetype?.split('/')[0],
          format: e?.metadata?.mimetype?.split('/')[1]
        })) as Assets[] // Assert type for the mapped data
      )
    }
  }, [data, type]) // Added `type` as a dependency

  const assetColumns: ColumnDef<Assets>[] = React.useMemo(
    () => [
      {
        id: 'select',
        header: ({ table }) => (
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && 'indeterminate')
            }
            onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
            aria-label='Select all'
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={value => row.toggleSelected(!!value)}
            aria-label='Select row'
          />
        ),
        enableSorting: false,
        enableHiding: false
      },
      {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ row }) => {
          const folderId = params?.folderId
          const isImageFolder = folderId === 'images'
          const assetName = row.getValue<string>('name')

          return (
            <div className='flex items-center gap-3 truncate'>
              {type === 'folders' ? (
                <>
                  <Folder />
                  {/* <Link href={`assets/folders/${assetName}`}> */}
                  <Link href={`folders/${assetName}`}>
                    <div className='capitalize'>{assetName}</div>
                  </Link>
                </>
              ) : (
                <>
                  {isImageFolder ? (
                    <ImageComponent
                      name={assetName}
                      src={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/Media/public/${params?.subaccountId}/${params?.landingId}/${assetName}`}
                      alt={assetName}
                      className='h-8 w-8 rounded-md object-cover'
                    />
                  ) : (
                    <Video className='h-6 w-6' />
                  )}
                  <div className='capitalize'>{assetName}</div>
                </>
              )}
            </div>
          )
        }
      },
      {
        accessorKey: 'type',
        header: 'Type',
        cell: ({ row }) => (
          <div className='capitalize'>{row.getValue<string>('type')}</div> // Cast to string
        )
      },
      {
        accessorKey: 'size',
        header: ({ column }) => (
          <Button
            variant='ghost'
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Size
            <ArrowUpDown className='ml-2 h-4 w-4' />
          </Button>
        ),
        cell: ({ row }) => (
          <div className='lowercase'>
            {!type &&
              convertBytestoMBs(
                parseInt(row.getValue<string>('size'), 10)
              )}{' '}
            {/* Convert to number */}
          </div>
        )
      },
      {
        accessorKey: 'tags',
        header: 'Tags',
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        cell: ({ row }) => {
          return <div></div>
          // return <div className='truncate'>{!type && <TagsComponent name={row.getValue('name')} folderId={params?.folderId as string} />}</div>
        }
      },
      {
        accessorKey: 'updated_at',
        header: 'Last Change',
        cell: ({ row }) => (
          <div>
            {!type &&
              formateDateFromUtc(
                new Date(row.getValue<string>('updated_at'))
              )}{' '}
            {/* Convert to Date */}
          </div>
        )
      },
      {
        id: 'actions',
        enableHiding: false,
        cell: () => (
          <DropdownMenu>
            <DropdownMenuTrigger>
              <MoreHorizontal />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Team</DropdownMenuItem>
              <DropdownMenuItem>Subscription</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      }
    ],
    [params?.folderId, params?.landingId, params?.subaccountId, type]
  ) // Wrap assetColumns in useMemo

  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})

  const table = useReactTable({
    data: React.useMemo(() => tableData, [tableData]),
    columns: assetColumns, // No need to memoize here as assetColumns is already memoized
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection
    }
  })

  return (
    <div className='w-full'>
      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                >
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id}>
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
                  colSpan={assetColumns.length}
                  className='h-24 text-center'
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className='flex items-center justify-end space-x-2 py-4'>
        <div className='flex-1 text-sm text-muted-foreground'>
          {table.getFilteredSelectedRowModel().rows.length} of{' '}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className='space-x-2'>
          <Button
            onClick={() =>
              table.getIsAllPageRowsSelected()
                ? table.resetRowSelection()
                : table.toggleAllPageRowsSelected(true)
            }
          >
            Select All
          </Button>
        </div>
      </div>
    </div>
  )
}

export default AssetTable
