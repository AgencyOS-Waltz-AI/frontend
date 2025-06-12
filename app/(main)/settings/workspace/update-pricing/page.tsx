import dynamic from 'next/dynamic'
import Loader from '@/components/ui/loader'

const  UpdatePricing= dynamic(
  () => import('@/components/settings/UpgradePlan'),
  {
    ssr: false,
    loading: () => <Loader className='mt-24' />
  }
)

export default function Settings() {
  return <UpdatePricing />
}