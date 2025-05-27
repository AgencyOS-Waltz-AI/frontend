import Input from '@/components/ui/Input'

const LetterSpacingInput = ({
  value,
  onChange
}: {
  value: number
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}) => (
  <div>
    <label className='mb-1 block text-xs font-semibold text-gray-700'>
      Letter Spacing
    </label>
    <div className='relative'>
      <div className='absolute inset-y-0 left-0 flex items-center pl-3'>
        <span className='font-bold text-gray-400'>A</span>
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
        name='letterSpacing'
        id='letterSpacing'
      />
    </div>
  </div>
)

export default LetterSpacingInput
