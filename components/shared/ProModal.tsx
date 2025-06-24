import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import Button from '@/components/ui/Button'
import Image from 'next/image'
import { Switch } from '@/components/ui/switch'
import { useRouter } from 'next/navigation'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'

const FEATURES = [
  { text: '2,800 credits' },
  { text: 'All features in Business, plus:' },
  { text: 'Stripe Payment Integration' },
  { text: 'Custom Domain Publishing' },
  { text: 'Custom Fields in CRM' },
  { text: 'Trigger-based Journeys & Automations' }
]

export function ProModal({
  open,
  onOpenChange,
  title,
  imageSrc,
  redirectURL
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  imageSrc: string
  redirectURL: string
}) {
  
  const [isYearly, setIsYearly] = useState(false)
  const router = useRouter()
  const { isRedirected, setIsRedirected } = useSubscription()

  useEffect(() => {
    if (isRedirected) {
      onOpenChange(false)
      setIsRedirected(false)
    }
  }, [isRedirected, onOpenChange, setIsRedirected])


  const navigateUpgradePlan = () => {
    const user = getUserData()
    if (!user) {
      throw new Error('Failed to get user details')
    }
    const planName = 'pro'
    const agencyId = user?.agencyId
    const isComingFromGrapes = false
    const checkoutUrl = `/agency/${agencyId}/payment-checkout?plan=${encodeURIComponent(planName)}&yearly=${isYearly}&agencyId=${agencyId}&isComingFromGrapes=${isComingFromGrapes}&fromSettings=true&redirectURL=${redirectURL}`
    router.push(checkoutUrl)
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* Added this title to remove the error from console  */}
      <DialogTitle className='flex hidden items-center justify-between text-lg font-semibold'></DialogTitle>
      <DialogContent className='grid h-[518px] w-full max-w-[350px] sm:max-w-[500px] md:max-w-[880px] grid-cols-1 md:grid-cols-2 !rounded-2xl p-0'>
        <div className='relative h-full hidden md:block rounded-l-2xl bg-[#101110]'>
          <Image
            src={imageSrc}
            alt='Pro Plan'
            layout='fill'
            objectFit='contain'
          />
        </div>
        <div className='relative h-full rounded-2xl md:rounded-r-2xl bg-white'>
          <div className='mt-2 flex h-full w-full items-center justify-center overflow-hidden px-10'>
            <div className='scrollbar-none-custom max-h-[470px] overflow-y-auto'>
              <div className='mb-6 flex w-full flex-col gap-2'>
                <p className='flex items-center gap-2 text-sm text-primary-500'>
                  <Image
                    src={'/images/proplan/upgrade.svg'}
                    alt='Pro Plan icon'
                    width={24}
                    height={24}
                  />
                  Unlock Pro Plan Benefits
                </p>
                <h2 className='text-[24px] font-bold leading-[32px] text-[#1D2126]'>
                  {title}
                </h2>
                {/* <p className='text-[14px] leading-[22px] text-[#5C6167]'>
                  {description}
                </p> */}
                <div className='mb-4 flex items-center gap-2'>
                  <span className='text-regular text-gray-500'>Monthly</span>
                  <Switch checked={isYearly} onCheckedChange={setIsYearly} />
                  <span className='text-regular text-gray-500'>Yearly</span>
                </div>
                <div className='mt-2 text-[36px] font-semibold leading-[48px] text-[#1D2126]'>
                  {isYearly ? '$999.90 / year' : '$99.99 / month'}
                </div>
              </div>

              <Button
                className='mb-8 w-full rounded-full bg-primary-500 py-3 text-base font-semibold text-white hover:bg-primary-600'
                onClick={navigateUpgradePlan}
              >
                Upgrade To Pro
              </Button>

              <div className='w-full'>
                <h3 className='mb-4 text-[18px] font-bold leading-[28px] text-[#1D2126]'>
                  Features
                </h3>
                <ul className='flex flex-col gap-2'>
                  {FEATURES.map(f => (
                    <li key={f.text} className='flex items-start gap-2'>
                      <svg
                        width={20}
                        height={20}
                        fill='none'
                        stroke='#FE6434'
                        strokeWidth={2}
                        className='mt-0.5 flex-shrink-0'
                      >
                        <path d='M5 11l4 4L19 7' />
                      </svg>
                      <span
                        className={`text-[14px] leading-[22px] text-[#5C6167]`}
                      >
                        {f.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
