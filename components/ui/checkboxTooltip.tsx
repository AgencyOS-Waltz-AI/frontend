import { InfoIcon } from 'lucide-react'

interface ICheckboxTooltipProps {
  position: 'lb' | 'rb' | 'lt' | 'rt'
  content: React.ReactNode
}

const CheckboxTooltip: React.FC<ICheckboxTooltipProps> = ({
  position,
  content
}: ICheckboxTooltipProps) => {
  const arrowBase =
    "before:content-[''] before:absolute before:w-0 before:h-0 before:border-l-4 before:border-l-transparent before:border-r-4 before:border-r-transparent"

  const positions = {
    lb: `top-6 -right-1 ${arrowBase} before:-top-1 before:right-2 before:border-b-4 before:border-b-[#f6f6f6]`,
    rb: `top-6 -left-1 ${arrowBase} before:-top-1 before:left-2 before:border-b-4 before:border-b-[#f6f6f6]`,
    lt: `bottom-6 -right-1 ${arrowBase} before:-bottom-[5px] before:right-2 before:border-t-4 before:border-t-[#f6f6f6]`,
    rt: `bottom-6 -left-1 ${arrowBase} before:-bottom-[5px] before:left-2 before:border-t-4 before:border-t-[#f6f6f6]`
  }

  return (
    <div className='group relative inline-block'>
      <InfoIcon size={16} className='text-[#646363]' />
      <div
        className={`absolute z-10 hidden w-[330px] rounded-sm bg-[#f6f6f6] px-2 py-1 text-sm text-neutral-700 shadow-sm group-hover:block ${positions[position]}`}
      >
        <div className='pointer-events-auto relative z-20'>{content}</div>
        <div className='absolute -bottom-4 -left-4 -right-4 -top-4' />
      </div>
    </div>
  )
}

export default CheckboxTooltip
