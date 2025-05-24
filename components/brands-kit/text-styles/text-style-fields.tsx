import { Pencil, Minus, Plus } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Input from "@/components/ui/Input"
import Button from "@/components/ui/Button"

export const fontOptions = [
  {
    label: "Uploaded Fonts",
    options: [
      { value: "Instrument Sans", label: "Instrument Sans", fontFamily: "'Instrument Sans', sans-serif" },
    ],
  },
  {
    label: "Popular Fonts",
    options: [
      { value: "Instrument Sans", label: "Instrument Sans", fontFamily: "'Instrument Sans', sans-serif" },
      { value: "Hammersmith One", label: "Hammersmith One", fontFamily: "'Hammersmith One', sans-serif", fontWeight: "bold" },
      { value: "Gasok One", label: "Gasok One", fontFamily: "'Gasok One', sans-serif", fontWeight: "bold" },
      { value: "Fredoka", label: "Fredoka", fontFamily: "'Fredoka', sans-serif" },
      { value: "Fontspring", label: "Fontspring", fontFamily: "'Fontspring', sans-serif", fontWeight: "bold" },
      { value: "Erica", label: "Erica", fontFamily: "'Erica', sans-serif" },
      { value: "NOTABLE", label: "NOTABLE", fontFamily: "'NOTABLE', sans-serif", fontWeight: "bold" },
    ],
  },
]

export const FontFamilySelector = ({ value, onChange }: { value: string, onChange: (value: string) => void }) => (
  <div>
    <label className="block text-xs font-semibold text-gray-700 mb-1">Font Family</label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-8 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 text-sm">
        <SelectValue placeholder="Select font" />
      </SelectTrigger>
      <SelectContent className="max-h-80 min-w-[260px]">
        <div className="px-3 py-2">
          <div className="relative">
            <span className="absolute left-3 mt-[-4px] text-gray-400 pointer-events-none flex items-center h-full">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </span>
            <input
              className="w-full rounded-full border border-gray-200 bg-gray-50 pl-9 pr-2 py-2 text-xs mb-2 focus:outline-none focus:ring-2 focus:ring-primary-500 transition placeholder:text-gray-400"
              placeholder="Search by fonts"
              readOnly
            />
          </div>
        </div>
        <div className="border-b border-gray-100 mb-1" />
        {fontOptions.map((group, idx) => (
          <div key={group.label}>
            <div className="px-3 py-1 text-xs text-gray-400 font-semibold">{group.label}</div>
            {group.options.map(opt => (
              <SelectItem
                key={opt.value}
                value={opt.value}
                className="py-2 px-3 text-[15px] flex items-center"
                style={{
                  fontFamily: opt.fontFamily,
                  fontWeight: opt.fontWeight || "normal",
                  fontSize: opt.value === "NOTABLE" ? "1.1em" : undefined,
                  letterSpacing: opt.value === "NOTABLE" ? "0.04em" : undefined,
                }}
              >
                {opt.label}
              </SelectItem>
            ))}
            {idx !== fontOptions.length - 1 && <div className="my-1 border-b border-gray-100" />}
          </div>
        ))}
      </SelectContent>
    </Select>
  </div>
)

export const FontWeightSelector = ({ value, onChange }: { value: string, onChange: (value: string) => void }) => (
  <div>
    <label className="block text-xs font-semibold text-gray-700 mb-1">Font Weight</label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-8 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 text-sm">
        <SelectValue placeholder="Select weight" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="Regular">Regular</SelectItem>
        <SelectItem value="Medium">Medium</SelectItem>
        <SelectItem value="Bold">Bold</SelectItem>
        <SelectItem value="Black">Black</SelectItem>
      </SelectContent>
    </Select>
  </div>
)

export const FontSizeSelector = ({
  value,
  onIncrement,
  onDecrement,
  onChange,
}: {
  value: number
  onIncrement: () => void
  onDecrement: () => void
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}) => (
  <div className="flex flex-col mt-[-2px]">
    <label className="block text-xs font-semibold text-gray-700 mb-1">Select font size </label>
    <div className="border border-gray-300 rounded-lg overflow-hidden flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-0">
      <Button
        variant="ghost"
        size="icon"
        className="h-8 sm:w-1/3 w-full rounded-none border-none bg-transparent flex justify-center items-center"
        onClick={onDecrement}
      >
        <Minus className="h-3 w-3 text-gray-700 sm:mr-4" />
      </Button>
      <input
        type="text"
        value={value.toString()}
        onChange={onChange}
        className="h-8 sm:w-1/3 w-full border-none text-center text-sm bg-transparent outline-none"
        placeholder=""
        name="fontSize"
        id="fontSize"
      />
      <Button
        variant="ghost"
        size="icon"
        className="h-8 sm:w-1/3 w-full rounded-none border-none bg-transparent flex justify-center items-center"
        onClick={onIncrement}
      >
        <Plus className="h-3 w-3 text-gray-700 sm:ml-4" />
      </Button>
    </div>
  </div>
)

export const LetterSpacingInput = ({
  value,
  onChange,
}: {
  value: number
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}) => (
  <div>
    <label className="block text-xs font-semibold text-gray-700 mb-1">Letter Spacing</label>
    <div className="relative">
      <div className="absolute inset-y-0 left-0 flex items-center pl-3 ">
        <span className="text-gray-400 font-bold">A</span>
      </div>
      <Input
        type="number"
        value={value.toString()}
        onChange={(val: string) => onChange({ target: { value: val } } as React.ChangeEvent<HTMLInputElement>)}
        className="h-8 border border-gray-300 pl-8 text-sm focus:ring-2 focus:ring-primary-500 rounded-lg bg-transparent"
        placeholder=""
        name="letterSpacing"
        id="letterSpacing"
      />
    </div>
  </div>
)

export const LineHeightInput = ({
  value,
  onChange,
  min,
}: {
  min: number
  value: string | number
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}) => (
  <div>
    <label className="block text-xs font-semibold text-gray-700 mb-1">Line Height</label>
    <div className="relative">
      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
        <span className="text-gray-400 font-bold">≡</span>
      </div>
      <Input
        type="number"
        value={value.toString()}
        onChange={(val: string) => onChange({ target: { value: val } } as React.ChangeEvent<HTMLInputElement>)}
        className="h-8 border border-gray-300 pl-8 text-sm focus:ring-2 focus:ring-primary-500 rounded-lg bg-transparent"
        placeholder=""
        name="lineHeight"
        id="lineHeight"
      />
    </div>
  </div>
)

export const ActionButtons = ({ onCancel, onSave }: { onCancel: () => void; onSave: () => void }) => (
  <div className="flex gap-2">
    <Button
      variant="secondary"
      className="rounded-full px-3 py-1 text-xs font-medium"
      onClick={onCancel}
    >
      Cancel
    </Button>
    <Button
      variant="primary"
      className="rounded-full px-3 py-1 text-xs font-medium shadow"
      onClick={onSave}
    >
      Save
    </Button>
  </div>
)

export const EditButton = ({ onClick }: { onClick: () => void }) => (
  <Button variant="secondary" className="rounded-full flex items-center space-x-2 px-6" onClick={onClick}>
    <Pencil className="w-4 h-4 mr-1" />
    Edit
  </Button>
)
