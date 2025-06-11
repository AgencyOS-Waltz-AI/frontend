import React from 'react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  // DialogTrigger
} from '@/components/ui/dialog'
import { useRouter } from 'next/navigation'
interface OneTimeChargeModelProps {
  open: boolean
  setOpen: (value: boolean) => void
  threshold: number
  currentCredits: number
  requiredCredits: number
}
const OneTimeChargeModel = ({
  open,
  setOpen,
  threshold,
  currentCredits,
  requiredCredits
}: OneTimeChargeModelProps) => {
  const creditNeeded =   currentCredits-requiredCredits
  const router = useRouter()

  const handleApprove = () => {
    router.push(
      `/crm/main?creditNeeded=${creditNeeded}`
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* <DialogTrigger asChild>
        <button>Open Dialog</button>
      </DialogTrigger> */}
      <DialogContent className='md:max-w-[560px] [&>button]:hidden px-[24px] pt-[20px] pb-[24px] w-[calc(100%-5px)] md:rounded-[16px] rounded-[16px]'>
        <DialogHeader>
          <DialogTitle className='flex items-center justify-between'>
            <h3 className='text-[20px] font-semibold text-[#1D2126]'>
              More credits
            </h3>
            <button
              className='flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded-full border-none bg-[#F4F5F6] outline-none'
              onClick={() => setOpen(false)}
              aria-label='Close dialog'
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='24'
                height='24'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
                className='lucide lucide-x text-[#5C6167] md:w-[24px] md:h-[24px] w-[20px] h-[20px]'
              >
                <path d='M18 6 6 18' />
                <path d='m6 6 12 12' />
              </svg>
            </button>
          </DialogTitle>
          <DialogDescription className='text-start py-[24px] text-[14px] font-normal text-[#5C6167]'>
            This journey step requires more credits than your default recharge
            amount. Approve a one-time charge of {creditNeeded} to continue ?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className='flex items-center flex-row justify-end md:gap-4 gap-5 pt-[16px]'>
          <DialogClose asChild>
            <button
              className='border-none text-[13px] font-semibold text-[#5C6167] outline-none'
              aria-label='Cancel'
            >
              Cancel
            </button>
          </DialogClose>
          <button
            className='h-[32px] md:w-[200px] w-[180px] rounded-[28px] bg-[#FE6434] md:text-[13px] text-[12px] font-semibold text-[#FFFFFF]'
            onClick={handleApprove}
            aria-label='Approve one-time charge'
          >
            Approve One-Time Charge
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default OneTimeChargeModel
