import dynamic from 'next/dynamic'
import Loader from '@/components/ui/loader'
import { redirect } from 'next/navigation'

// const SettingsClient = dynamic(
//   () => import('@/components/settings/SettingsClient'),
//   {
//     ssr: false,
//     loading: () => <Loader className='mt-24' />
//   }
// )

export default function Settings() {
  return redirect('/settings/workspace')
}
