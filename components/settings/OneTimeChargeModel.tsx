import React, { useState } from 'react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { useRouter } from 'next/navigation'
import { getAxiosApiClientByUser } from '@/lib/axiosInstance'
import { useToast } from '@/hooks/use-toast'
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
  const creditNeeded = requiredCredits - currentCredits
  const cost = creditNeeded / 100 // Assuming 1 credit = $0.01 like in the other component :bulb::bulb:
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const handleApprove = async () => {
    if (creditNeeded <= 0) {
      toast({
        title: 'Error',
        description: 'No credits needed for this action',
        variant: 'destructive'
      })
      return
    }
    setIsLoading(true)
    try {
      setIsLoading(true)
      // Prepare the payload for the purchase credits API **************
      const payload = {
        amount: cost,
        credits: creditNeeded,
        description: `One-time charge for additional credits`,
        currency: 'usd'
      }
      // console.log(payload, 'One Time Charge Modal Payload')
      // ****** Make the API call to purchase credits
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post('/stripe/purchase-credits', payload)
      // ********* Handle the successful response
      // console.log(response.data,"One Time Charge Modal")
      if (response.data && response.data.success) {
        toast({
          variant: 'success',
          title: 'Success',
          description: 'Credits purchased successfully!'
        })
        // **** If the API returns a URL (e.g. for Stripe checkout), redirect to it
        if (response.data.url) {
          window.location.href = response.data.url
        } else {
          // Otherwise, close the dialog
          setOpen(false)
        }
      } else {
        throw new Error(response.data?.error || 'Failed to purchase credits')
      }
    } catch (error) {
      console.error('Error purchasing credits:', error)
      toast({
        title: 'Error',
        description:
          error instanceof Error ? error.message : 'Failed to purchase credits',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className='w-[calc(100%-5px)] rounded-[16px] px-[24px] pb-[24px] pt-[20px] md:max-w-[560px] md:rounded-[16px] [&>button]:hidden'>
        <DialogHeader>
          <DialogTitle className='flex items-center justify-between'>
            <h3 className='text-[20px] font-semibold text-[#1D2126]'>
              More credits needed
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
                className='lucide lucide-x h-[20px] w-[20px] text-[#5C6167] md:h-[24px] md:w-[24px]'
              >
                <path d='M18 6 6 18' />
                <path d='m6 6 12 12' />
              </svg>
            </button>
          </DialogTitle>
          <DialogDescription className='py-[24px] text-start text-[14px] font-normal text-[#5C6167]'>
            This journey step requires more credits than your default recharge
            amount. Approve a one-time charge of {creditNeeded} to continue?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className='flex flex-row items-center justify-end gap-5 pt-[16px] md:gap-4'>
          <DialogClose asChild>
            <button
              className='border-none text-[13px] font-semibold text-[#5C6167] outline-none'
              aria-label='Cancel'
              disabled={isLoading}
            >
              Cancel
            </button>
          </DialogClose>
          <button
            className='flex h-[32px] w-[180px] items-center justify-center rounded-[28px] bg-[#FE6434] text-[12px] font-semibold text-[#FFFFFF] md:w-[200px] md:text-[13px]'
            onClick={handleApprove}
            aria-label='Approve one-time charge'
          >
            {isLoading ? (
              <span className='flex items-center'>
                <svg
                  className='-ml-1 mr-2 h-4 w-4 animate-spin text-white'
                  xmlns='http://www.w3.org/2000/svg'
                  fill='none'
                  viewBox='0 0 24 24'
                >
                  <circle
                    className='opacity-25'
                    cx='12'
                    cy='12'
                    r='10'
                    stroke='currentColor'
                    strokeWidth='4'
                  ></circle>
                  <path
                    className='opacity-75'
                    fill='currentColor'
                    d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                  ></path>
                </svg>
                Processing...
              </span>
            ) : (
              'Approve One-Time Charges'
            )}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
export default OneTimeChargeModel
