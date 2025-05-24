import { Search } from "lucide-react"

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="bg-[#f7f7f7] w-full flex justify-center p-2 pb-6">
      <div className="relative rounded-full border border-[#E6E6E6] bg-white w-full max-w-[90%]">
        <div className="pointer-events-none absolute inset-y-0 left-5 flex items-center">
          <Search className="h-6 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 w-full rounded-full border-none bg-transparent pl-14 pr-4 text-xl font-normal text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-0"
        />
      </div>
    </div>
  )
}

export default SearchBar