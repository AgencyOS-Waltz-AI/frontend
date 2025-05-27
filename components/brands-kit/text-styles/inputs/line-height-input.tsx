import Input from '@/components/ui/Input'

const LineHeightInput = ({
  value,
  onChange,
  min
}: {
  min: number
  value: string | number
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}) => (
  <div>
    <label className='mb-1 block text-xs font-semibold text-gray-700'>
      Line Height
    </label>
    <div className='relative'>
      <div className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3'>
        <span className='font-bold text-gray-400'>≡</span>
      </div>
      <Input
        type='number'
        value={value.toString()}
        onChange={(val: string) =>
          onChange({
            target: { value: val }
          } as React.ChangeEvent<HTMLInputElement>)
        }
        className='focus:ring-primary-500 h-8 rounded-lg border border-gray-300 bg-transparent pl-8 text-sm focus:ring-2'
        placeholder=''
        name='lineHeight'
        id='lineHeight'
      />
    </div>
  </div>
)

export default LineHeightInput
