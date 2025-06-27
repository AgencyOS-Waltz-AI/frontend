
interface IExternalAuthButtonProps {
  icon: React.ElementType
  // platformName: string
  onClick: () => void
}

const ExternalAuthButton = ({
  icon: Icon,
  onClick
}: IExternalAuthButtonProps) => {
  return (
    <div></div>
  //   <button
  //   className='flex h-[48px] flex-1 items-center justify-center rounded-[40px] border border-[#EDEDED] bg-white hover:bg-gray-50'
  //   type='button'
  //   onClick={onClick}
  // >
  //   <Icon className="w-6 h-6" />
  // </button>
  )
}

export default ExternalAuthButton
