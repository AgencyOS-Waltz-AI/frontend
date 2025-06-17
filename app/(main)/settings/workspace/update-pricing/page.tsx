import Loader from '@/components/shared/Loader/Loader'
import dynamic from 'next/dynamic'

const  UpdatePricing= dynamic(
  () => import('@/components/settings/UpgradePlan'),
  {
    ssr: false,
    loading: () => <div className='min-h-screen flex items-center justify-center'>
    <Loader />
  </div>
  }
)

export default function Settings() {
  return <UpdatePricing />
}