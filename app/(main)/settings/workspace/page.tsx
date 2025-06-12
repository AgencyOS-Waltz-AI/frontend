import dynamic from 'next/dynamic'
import Loader from '@/components/ui/loader'

const WorkspaceSettingsClient = dynamic(
  () => import('@/components/settings/WorkspaceSettingsClient'),
  {
    ssr: false,
    loading: () => <Loader className='mt-24' />
  }
)

export default function Settings() {
  return <WorkspaceSettingsClient />
}
