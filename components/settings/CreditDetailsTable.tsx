'use client'
import { Search } from 'lucide-react'
import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { CreditTable } from './CreditTable'
import { ColumnDef } from '@tanstack/react-table'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { format } from 'date-fns'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'

const CreditDetailsTable = () => {
  const [search, setSearch] = React.useState('')
  console.log(search, 'search value')
  const [date, setDate] = React.useState<Date>()

  interface LogEntry {
    teamMember: string
    operation: string
    amountOfCredits: number
    date: string
    isOwner?: boolean
  }

  const columns: ColumnDef<LogEntry>[] = [
   {
  accessorKey: 'teamMember',
  header: 'TEAM MEMBER',
  enableSorting: false,
  enableColumnFilter: false,
  cell: ({ row }) => {
    const name = row.getValue('teamMember') as string
    const isOwner = row.original.isOwner
    const initials = name
      .split(' ')
      .map(n => n[0])
      .join('')

    return (
      <div className='flex items-start xl:items-center gap-3'>
        <Avatar className='xl:h-8 xl:w-8 w-5 h-5 rounded-full flex-shrink-0'>
          <AvatarImage
            src={`/avatars/${name.toLowerCase().replace(/\s+/g, '-')}.png`}
          />
          <AvatarFallback className='bg-[#FFF0EB] text-[#FE6434]'>
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className='min-w-0 flex-1'> {/* This is the key container */}
          <div className='flex flex-col xl:flex-row xl:items-center xl:justify-between gap-1'>
            <span className='truncate block'>{name}</span>
            {isOwner && (
              <span className='rounded-[6px] bg-[#DBDEE1] px-2 py-0.5 xl:text-[14px] lg:text-[12px] text-[10px] font-normal text-[#42474D] whitespace-nowrap text-center'>
                Owner
              </span>
            )}
          </div>
        </div>
      </div>
    )
  }
},
    {
      accessorKey: 'operation',
      header: 'OPERATION'
    },
    {
      accessorKey: 'amountOfCredits',
      header: 'AMOUNT OF CREDITS',
      cell: ({ row }) => {
        const amount = parseFloat(row.getValue('amountOfCredits'))
        return <span>{amount.toLocaleString()}</span>
      }
    },
    {
      accessorKey: 'date',
      header: 'DATE'
    }
  ]

  const data: LogEntry[] = [
    {
      teamMember: 'Katherine Jeason',
      operation: 'Buy',
      amountOfCredits: 1000,
      date: 'Feb 18,2025 10:28 am',
      isOwner: true
    },
    {
      teamMember: 'Paula Smith',
      operation: 'Send email',
      amountOfCredits: 0.1,
      date: 'Feb 18,2025 10:28 am'
    },
    {
      teamMember: 'James Hall',
      operation: 'Image edit',
      amountOfCredits: 15,
      date: 'Feb 18,2025 10:28 am'
    },
    {
      teamMember: 'Stephanie Johnson',
      operation: 'Object removal',
      amountOfCredits: 1,
      date: 'Feb 18,2025 10:28 am'
    },
    {
      teamMember: 'Nicole Algera',
      operation: 'Web page generation',
      amountOfCredits: 50,
      date: 'Feb 18,2025 10:28 am'
    }
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
  }

  const filteredData = data.filter(item => {
    return item.teamMember.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <div className='mt-[24px] w-full'>
      <h2 className='text-[16px] font-semibold text-[#000000]'>Logs</h2>
      <div className='mt-[12px] flex flex-wrap w-full gap-5'>
        <div className='relative'>
          <input
            type='text'
            value={search}
            onChange={handleChange}
            className='h-[40px] w-[240px] rounded-full border-[1px] border-[#D3D6DA] pl-8 text-[14px] outline-none placeholder:text-[14px] placeholder:text-[#9BA2AB] focus:ring-0'
            placeholder='Search by team members...'
          />
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='18'
            height='18'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            stroke-width='2'
            stroke-linecap='round'
            stroke-linejoin='round'
            className='lucide lucide-search-icon lucide-search absolute left-2 top-3 text-[#5C6167]'
          >
            <path d='m21 21-4.34-4.34' />
            <circle cx='11' cy='11' r='8' />
          </svg>
        </div>

        <div className='flex h-[40px] w-[240px] items-center justify-between rounded-[8px] border border-[#D3D6DA] bg-white px-3 text-sm'>
          <Popover>
            <PopoverTrigger asChild>
              <button className='flex h-[40px] w-full items-center justify-between text-left font-normal focus:outline-none'>
                <span className={date ? 'text-black' : 'text-zinc-400'}>
                  {date ? format(date, 'PPP') : 'mm/dd/yyyy'}
                </span>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='20'
                  height='20'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className='lucide lucide-calendar-days text-[#5C6167]'
                >
                  <path d='M8 2v4' />
                  <path d='M16 2v4' />
                  <rect width='18' height='18' x='3' y='4' rx='2' />
                  <path d='M3 10h18' />
                  <path d='M8 14h.01' />
                  <path d='M12 14h.01' />
                  <path d='M16 14h.01' />
                  <path d='M8 18h.01' />
                  <path d='M12 18h.01' />
                  <path d='M16 18h.01' />
                </svg>
              </button>
            </PopoverTrigger>
            <PopoverContent className='w-auto p-0' align='center'>
              <Calendar
                mode='single'
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Select option Field */}
        <div className='h-[40px] w-[240px]'>
          <Select>
            <SelectTrigger className='focus:ring-none flex w-full items-center justify-between rounded-[8px] border-[1px] border-[#D3D6DA] bg-white px-3 text-sm outline-none focus:ring-0'>
              <SelectValue placeholder='Operation' />
            </SelectTrigger>
            <SelectContent align='end'>
              {data
                .filter(
                  (item, index, self) =>
                    index ===
                    self.findIndex(t => t.operation === item.operation)
                )
                .map(item => (
                  <SelectItem key={item.operation} value={item.operation}>
                    {item.operation}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <CreditTable columns={columns} data={filteredData} />
    </div>
  )
}

export default CreditDetailsTable
