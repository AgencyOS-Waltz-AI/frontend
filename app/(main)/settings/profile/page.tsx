import Loader from '@/components/shared/Loader/Loader'
import dynamic from 'next/dynamic'

const ProfileSettingsClient = dynamic(
  () => import('@/components/settings/ProfileSettingsClient'),
  {
    ssr: false,
    loading: () => (
      <div className='flex min-h-screen items-center justify-center'>
        <Loader />
      </div>
    )
  }
)

export default function Settings() {
  return <ProfileSettingsClient />
}
