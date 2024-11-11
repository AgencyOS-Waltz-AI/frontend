import { cn } from '@/lib/classMerge'

interface IIncorrectOTPProps {
  className?: string
}

const IncorrectOTP = ({ className }: IIncorrectOTPProps) => {
  return (
    <div
      className={cn(
        'w-full rounded border border-ui-black bg-[#E6E6E6] p-[18px] text-center text-ui-black',
        className
      )}
    >
      Incorrect OTP code
    </div>
  )
}

export default IncorrectOTP
