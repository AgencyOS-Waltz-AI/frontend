import dynamic from 'next/dynamic'
import Loader from '@/components/ui/loader'

const ProfileSettingsClient = dynamic(
  () => import('@/components/settings/ProfileSettingsClient'),
  {
    ssr: false,
    loading: () => <Loader className='mt-24' />
  }
)

export default function Settings() {
  return <ProfileSettingsClient />
}