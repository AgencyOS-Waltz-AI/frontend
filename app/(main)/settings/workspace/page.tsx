import Loader from '@/components/shared/Loader/Loader'
import dynamic from 'next/dynamic'

const WorkspaceSettingsClient = dynamic(
  () => import('@/components/settings/WorkspaceSettingsClient'),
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
  return <WorkspaceSettingsClient />
}
