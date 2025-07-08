'use client'
import { Search } from 'lucide-react'
import React, { useEffect, useState } from 'react'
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
import { getCreditsLogs } from '@/lib/credits-service'
import { useDebouncelog } from '@/hooks/useDebouncelog'

const CreditDetailsTable = () => {
  const [search, setSearch] = React.useState('')
  const [date, setDate] = React.useState<Date>()
  const [loading, setLoading] = useState(false)
  const [selectedOperation, setSelectedOperation] = useState<string>(''); // Add this new state
  const debouncedSearch = useDebouncelog(search, 1000); // Add this new state
  const [filters, setFilters] = useState<FiltersType>({
    page: 1,
    limit: 10,
    user_name: '',
    feature: '',
    date: ''
  });
  const [apiData, setApiData] = useState<LogsResponse>({
    logs: [],
    total_count: 0,
    page: 1,
    limit: 10,
    total_pages: 0
  });

  type FiltersType = {
    page: number;
    limit: number;
    user_name: string;
    feature: string;
    date: string; 
  };

  interface ApiLogEntry {
    user_name: string;
    user_role: string;
    feature: string;
    credits_used: number;
    used_at: string;
  }
  
  interface ApiLogsResponse {
    logs: ApiLogEntry[];
    total_count: number;
    page: number;
    limit: number;
    total_pages: number;
  }
  
  interface LogEntry {
    teamMember: string;
    operation: string;
    amountOfCredits: number;
    date: string;
    isOwner?: boolean;
  }
  
  interface LogsResponse {
    logs: LogEntry[];
    total_count: number;
    page: number;
    limit: number;
    total_pages: number;
  }
  
  function transformResponse(response: ApiLogsResponse): LogsResponse {
    
    if (!response || !response.logs) {
      // Return a safe default response if the input is null or missing logs
      return {
        logs: [],
        total_count: 0,
        page: 1,
        limit: 10,
        total_pages: 0
      };
    }
    
    const transformedLogs: LogEntry[] = response.logs.map((value: ApiLogEntry): LogEntry => {
      const {
        user_name,
        user_role,
        feature,
        credits_used,
        used_at
      } = value;
  
      const formattedFeature = feature
        ?.replace(/-/g, ' ') // Replace dashes with spaces
        .replace(/^./, (c: string) => c.toUpperCase()); // Capitalize first letter
  
      return {
        teamMember: user_name,
        operation: formattedFeature,
        amountOfCredits: credits_used,
        date: new Date(used_at).toLocaleString('en-US', {
          timeZone: 'UTC',
          hour12: false,
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
      }),
        isOwner: user_role === 'AGENCY_OWNER'
      };
    });
  
    return {
      logs: transformedLogs,
      total_count: response.total_count,
      page: response.page,
      limit: response.limit,
      total_pages: response.total_pages
    };
  }
  

  const handleDateChange = (newDate: Date | undefined) => {
    setDate(newDate);
    if (newDate) {
      const formattedDate = format(newDate, 'yyyy-MM-dd');
      setFilters(prev => ({
        ...prev,
        date: formattedDate  // Changed from used_at to date to match the API parameter
      }));
    } else {
      setFilters(prev => ({
        ...prev,
        date: ''
      }));
    }
  };

  const handleOperationChange = (operation: string) => {
    if (operation === "none") {
      setSelectedOperation('');  // clear selection
      setFilters(prev => ({ ...prev, feature: '' }));
    } else {
        const formattedFeature = operation
        ?.toLocaleLowerCase()
        ?.replace(/\s+/g, '-') // Replace spaces with dashes
        .replace(/^./, (c: string) => c.toLowerCase()); // Lowercase first letter (redundant here but stylistically matched)
        setSelectedOperation(operation);
        setFilters(prev => ({
          ...prev,
          feature: formattedFeature
      }));
    }

    
  };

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
        <Avatar className='xl:h-8 xl:w-8 w-7 h-7 rounded-full flex-shrink-0'>
          <AvatarImage
            src={`/avatars/${name.toLowerCase().replace(/\s+/g, '-')}.png`}
          />
          <AvatarFallback className='bg-[#FFF0EB] text-[#FE6434] text-xs xl:text-sm font-semibold'>
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className='min-w-0 flex-1'>
          <div className='flex flex-col xl:flex-row xl:items-center xl:justify-between gap-1'>
            <span className='truncate block'>{name}</span>
            {isOwner && (
              <span className='rounded-[6px] bg-[#DBDEE1] md:w-[100px] xl:w-auto px-2 py-0.5 xl:text-[14px] lg:text-[12px] text-[10px] font-normal text-[#42474D] whitespace-nowrap text-center'>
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
      accessorKey: "date",
      header: "DATE",
      cell: ({ row }) => {
        const dateStr = row.getValue("date") as string
        // Convert "Feb 18,2025 10:28 am" to "Feb 18, 2025"
        const date = new Date(dateStr)
        return (
          <div className="text-xs lg:text-sm flex xl:flex-row flex-col md:gap-1 gap-1 text-[#1D2126]">
            <div>{format(date, "MMM dd, yyyy")}</div>
            <div className="lg:text-sm text-xs text-[#1D2126] lowercase">{format(date, "h:mm a")}</div>
          </div>
        )
      },
    }
  ]

  useEffect(() => {
  setFilters(prev => ({
    ...prev,
    user_name: debouncedSearch
  }))
}, [debouncedSearch])
  
// handleChange should only update search state
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setSearch(e.target.value)
  // Remove filter update from here
}
  // const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   setSearch(e.target.value)
  //   setFilters(prev => ({
  //     ...prev,
  //     user_name: e.target.value
  //   }))
  // }


  useEffect(() => {
    const fetchCreditsLogs = async () => {
      try {
        // Clean the filters object by removing empty values
        const cleanFilters: FiltersType = Object.entries(filters).reduce((acc, [key, value]) => {
          if (value !== '' && value !== undefined && value !== null) {
            const typedKey = key as keyof FiltersType;
            if (typedKey === 'page' || typedKey === 'limit') {
              (acc[typedKey] as number) = Number(value);
            } else {
              (acc[typedKey] as string) = String(value);
            }
          }
          return acc;
        }, {} as FiltersType);

        setApiData({
          logs: [],
          total_count: 0,
          page: 1,
          limit: 10,
          total_pages: 0
        })
        setLoading(true)
        const response = await getCreditsLogs(cleanFilters);
        setLoading(false)
        const transformedData = transformResponse(response);
        setApiData(transformedData);

      } catch (error) {
        console.error('Error fetching credit logs:', error);
        setApiData({
          logs: [],
          total_count: 0,
          page: 1,
          limit: 10,
          total_pages: 0
        });
      }
    };
    
    fetchCreditsLogs();
  }, [filters]);


  return (
    <div className='mt-[24px] w-full'>
      <h2 className='text-[16px] font-semibold text-[#000000]'>Logs</h2>
      <div className='mt-[12px] flex flex-wrap w-full gap-5'>
        <div className='relative lg:w-[240px] w-full'>
          <input
            type='text'
            value={search}
            onChange={handleChange}
            className='h-[40px] lg:w-[240px] w-full lg:rounded-full rounded-md border-[1px] border-[#D3D6DA] pl-8 text-[14px] outline-none placeholder:text-[14px] placeholder:text-[#9BA2AB] focus:ring-0'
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

        <div className='flex h-[40px] lg:w-[240px] w-full items-center justify-between rounded-[8px] border border-[#D3D6DA] bg-white px-3 text-sm'>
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
              onSelect={handleDateChange}
              initialFocus
            />
            </PopoverContent>
          </Popover>
        </div>

        {/* Select option Field */}
        <div className='h-[40px] lg:w-[240px] w-full'>
          <Select value={selectedOperation} onValueChange={handleOperationChange}>
            <SelectTrigger className='focus:ring-none flex w-full items-center justify-between rounded-[8px] border-[1px] border-[#D3D6DA] bg-white px-3 text-sm outline-none focus:ring-0'>
              <SelectValue placeholder='Operation'>
                {selectedOperation || 'Operation'}
              </SelectValue>
            </SelectTrigger>
            <SelectContent align='end'>
            <SelectItem value='none'>None</SelectItem> {/* <-- This allows unselect */}
              {apiData.logs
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

      <CreditTable columns={columns} data={apiData.logs} setfilter={setFilters} filters={filters} total_pages={apiData.total_pages} total_count={apiData.total_count} loading={loading} />
    </div>
  )
}

export default CreditDetailsTable
