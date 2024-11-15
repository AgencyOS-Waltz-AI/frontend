import { cn } from '@/lib/classMerge'

interface IExternalAuthButtonProps {
  icon: React.ElementType
  platformName: string
  onClick: () => void
}

const ExternalAuthButton = ({
  icon: Icon,
  platformName,
  onClick
}: IExternalAuthButtonProps) => {
  return (
    <button
      className={cn(
        'border-gray relative flex w-full items-center justify-center rounded-lg border p-4 font-medium text-black duration-200 ease-in-out',
        'hover:border-ui-gray hover:bg-ui-lightGray'
      )}
      onClick={onClick}
    >
      <Icon className='absolute left-4 top-1/2 translate-y-[-50%]' />
      <p>Continue with {platformName}</p>
    </button>
  )
}

export default ExternalAuthButton
