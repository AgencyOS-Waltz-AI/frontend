import dynamic from 'next/dynamic'
import Loader from '@/components/ui/loader'

const SettingsClient = dynamic(
  () => import('@/components/settings/SettingsClient'),
  {
    ssr: false,
    loading: () => <Loader className='mt-24' />
  }
)

export default function Settings() {
  return <SettingsClient />
}
