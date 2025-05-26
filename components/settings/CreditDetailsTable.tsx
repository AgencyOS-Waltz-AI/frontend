import { Search } from 'lucide-react'
import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CreditTable } from './CreditTable';
import { ColumnDef } from "@tanstack/react-table";
// import { DataTable } from "./Component/data-table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
const CreditDetailsTable = () => {
    // const operations = ['View', 'Edit', 'Delete', 'Create'];
interface LogEntry {
  teamMember: string;
  operation: string;
  amountOfCredits: number;
  date: string;
  isOwner?:boolean;
}

const columns: ColumnDef<LogEntry>[] = [
  {
    accessorKey: "teamMember",
    header: "TEAM MEMBER",
    enableSorting: false,
        enableColumnFilter: false,

    cell: ({ row }) => {
      const name = row.getValue("teamMember") as string;
      const isOwner=row.original.isOwner
      const initials = name
        .split(" ")
        .map((n) => n[0])
        .join("");
      
      return (
        <div className="flex items-center justify-between">
          <div className='flex items-center gap-3'>
          <Avatar className="h-8 w-8 rounded-full ">
            <AvatarImage src={`/avatars/${name.toLowerCase().replace(/\s+/g, '-')}.png`} />
            <AvatarFallback className='bg-[#FFF0EB] text-[#FE6434]'>{initials}</AvatarFallback>
          </Avatar>
          <span className=''>{name}</span>

          </div>
             <div className="flex items-center gap-1">
            {isOwner && (
              <span className="bg-[#DBDEE1] text-[#42474D] text-[14px] font-normal px-2 py-0.5 rounded-[6px]">
                Owner
              </span>
            )}
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "operation",
    header: "OPERATION",
  },
  {
    accessorKey: "amountOfCredits",
    header: "AMOUNT OF CREDITS",
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amountOfCredits"));
      return <span>{amount.toLocaleString()}</span>;
    },
  },
  {
    accessorKey: "date",
    header: "DATE",
  },
];

const data: LogEntry[] = [
  {
    teamMember: "Katherine Allen",
    operation: "Buy",
    amountOfCredits: 1000,
    date: "Feb 18,2025 10:28 am",
    isOwner:true

  },
  {
    teamMember: "Paula Smith",
    operation: "Send email",
    amountOfCredits: 0.1,
    date: "Feb 18,2025 10:28 am",
  },
  
  {
    teamMember: "JH James Hall",
    operation: "Image edit",
    amountOfCredits: 15,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Stephanie Johnson",
    operation: "Object removal",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
 
   {
    teamMember: "Katherine Allen",
    operation: "Buy",
    amountOfCredits: 1000,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Paula Smith",
    operation: "Send email",
    amountOfCredits: 0.1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "James Dukes",
    operation: "Generated image",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "JH James Hall",
    operation: "Image edit",
    amountOfCredits: 15,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Stephanie Johnson",
    operation: "Object removal",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "NA Nicole Algera",
    operation: "Web page generation",
    amountOfCredits: 50,
    date: "Feb 18,2025 10:28 am",
  },
   {
    teamMember: "Katherine Allen",
    operation: "Buy",
    amountOfCredits: 1000,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Paula Smith",
    operation: "Send email",
    amountOfCredits: 0.1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "James Dukes",
    operation: "Generated image",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "JH James Hall",
    operation: "Image edit",
    amountOfCredits: 15,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Stephanie Johnson",
    operation: "Object removal",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "NA Nicole Algera",
    operation: "Web page generation",
    amountOfCredits: 50,
    date: "Feb 18,2025 10:28 am",
  },
   {
    teamMember: "Katherine Allen",
    operation: "Buy",
    amountOfCredits: 1000,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Paula Smith",
    operation: "Send email",
    amountOfCredits: 0.1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "James Dukes",
    operation: "Generated image",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "JH James Hall",
    operation: "Image edit",
    amountOfCredits: 15,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Stephanie Johnson",
    operation: "Object removal",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "NA Nicole Algera",
    operation: "Web page generation",
    amountOfCredits: 50,
    date: "Feb 18,2025 10:28 am",
  },
   {
    teamMember: "Katherine Allen",
    operation: "Buy",
    amountOfCredits: 1000,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Paula Smith",
    operation: "Send email",
    amountOfCredits: 0.1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "James Dukes",
    operation: "Generated image",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "JH James Hall",
    operation: "Image edit",
    amountOfCredits: 15,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Stephanie Johnson",
    operation: "Object removal",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "NA Nicole Algera",
    operation: "Web page generation",
    amountOfCredits: 50,
    date: "Feb 18,2025 10:28 am",
  },
   {
    teamMember: "Katherine Allen",
    operation: "Buy",
    amountOfCredits: 1000,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Paula Smith",
    operation: "Send email",
    amountOfCredits: 0.1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "James Dukes",
    operation: "Generated image",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "JH James Hall",
    operation: "Image edit",
    amountOfCredits: 15,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Stephanie Johnson",
    operation: "Object removal",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "NA Nicole Algera",
    operation: "Web page generation",
    amountOfCredits: 50,
    date: "Feb 18,2025 10:28 am",
  },
   {
    teamMember: "Katherine Allen",
    operation: "Buy",
    amountOfCredits: 1000,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Paula Smith",
    operation: "Send email",
    amountOfCredits: 0.1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "James Dukes",
    operation: "Generated image",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "JH James Hall",
    operation: "Image edit",
    amountOfCredits: 15,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Stephanie Johnson",
    operation: "Object removal",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "NA Nicole Algera",
    operation: "Web page generation",
    amountOfCredits: 50,
    date: "Feb 18,2025 10:28 am",
  },
   {
    teamMember: "Katherine Allen",
    operation: "Buy",
    amountOfCredits: 1000,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Paula Smith",
    operation: "Send email",
    amountOfCredits: 0.1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "James Dukes",
    operation: "Generated image",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "JH James Hall",
    operation: "Image edit",
    amountOfCredits: 15,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Stephanie Johnson",
    operation: "Object removal",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "NA Nicole Algera",
    operation: "Web page generation",
    amountOfCredits: 50,
    date: "Feb 18,2025 10:28 am",
  },
   {
    teamMember: "Katherine Allen",
    operation: "Buy",
    amountOfCredits: 1000,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Paula Smith",
    operation: "Send email",
    amountOfCredits: 0.1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "James Dukes",
    operation: "Generated image",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "JH James Hall",
    operation: "Image edit",
    amountOfCredits: 15,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Stephanie Johnson",
    operation: "Object removal",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "NA Nicole Algera",
    operation: "Web page generation",
    amountOfCredits: 50,
    date: "Feb 18,2025 10:28 am",
  },
   {
    teamMember: "Katherine Allen",
    operation: "Buy",
    amountOfCredits: 1000,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Paula Smith",
    operation: "Send email",
    amountOfCredits: 0.1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "James Dukes",
    operation: "Generated image",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "JH James Hall",
    operation: "Image edit",
    amountOfCredits: 15,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Stephanie Johnson",
    operation: "Object removal",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "NA Nicole Algera",
    operation: "Web page generation",
    amountOfCredits: 50,
    date: "Feb 18,2025 10:28 am",
  },
   {
    teamMember: "Katherine Allen",
    operation: "Buy",
    amountOfCredits: 1000,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Paula Smith",
    operation: "Send email",
    amountOfCredits: 0.1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "James Dukes",
    operation: "Generated image",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "JH James Hall",
    operation: "Image edit",
    amountOfCredits: 15,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Stephanie Johnson",
    operation: "Object removal",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "NA Nicole Algera",
    operation: "Web page generation",
    amountOfCredits: 50,
    date: "Feb 18,2025 10:28 am",
  },
   {
    teamMember: "Katherine Allen",
    operation: "Buy",
    amountOfCredits: 1000,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Paula Smith",
    operation: "Send email",
    amountOfCredits: 0.1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "James Dukes",
    operation: "Generated image",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "JH James Hall",
    operation: "Image edit",
    amountOfCredits: 15,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Stephanie Johnson",
    operation: "Object removal",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "NA Nicole Algera",
    operation: "Web page generation",
    amountOfCredits: 50,
    date: "Feb 18,2025 10:28 am",
  },
   {
    teamMember: "Katherine Allen",
    operation: "Buy",
    amountOfCredits: 1000,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Paula Smith",
    operation: "Send email",
    amountOfCredits: 0.1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "James Dukes",
    operation: "Generated image",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "JH James Hall",
    operation: "Image edit",
    amountOfCredits: 15,
    date: "Feb 18,2025 10:28 am",
  },
  {
    teamMember: "Stephanie Johnson",
    operation: "Object removal",
    amountOfCredits: 1,
    date: "Feb 18,2025 10:28 am",
  },

];

  return (
    <div className='w-full mt-[24px]'>
        <h2 className='text-[#000000] text-[16px] font-semibold'>Log</h2>
        <div className='w-full mt-[12px] flex gap-5'>
          <div className='relative'>
          <input type='text'  className='w-[240px] h-[40px] border-[1px] border-[#D3D6DA] rounded-full  placeholder:text-[#9BA2AB] placeholder:text-[14px] pl-8 text-[14px] outline-none focus:ring-0' placeholder='Search by team members...'    />
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-search-icon lucide-search text-[#5C6167] absolute top-3 left-2"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>

          </div>

           <div className="relative w-[240px] h-[40px]">
          <div
            className="flex items-center rounded-[8px] border-[1px] border-[#D3D6DA] bg-white px-3 text-sm h-[40px]"
          >
            <input
              type="date"
              placeholder="mm/dd/yyyy"
              className="flex-1 border-0 bg-transparent p-0 text-zinc-400 focus:outline-none"
           
            />
          </div>
        </div>
         {/* Select option Field */}
      {/* Select option Field */}
<div className='w-[240px] h-[40px]'>
  <Select>
    <SelectTrigger 
      className="flex items-center justify-between w-full border-[1px] border-[#D3D6DA] bg-white px-3 text-sm outline-none focus:ring-0 focus:ring-none rounded-[8px]" >
      <SelectValue placeholder="Operation" />
    </SelectTrigger>
  <SelectContent align='end'>
  {data
    .filter((item, index, self) => 
      index === self.findIndex(t => t.operation === item.operation)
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

        <CreditTable  columns={columns} data={data}    />

    </div>
  )
}

export default CreditDetailsTable