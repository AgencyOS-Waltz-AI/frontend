import Header from '@/components/shared/Header/Header'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/ui/app-sidebar'
import { UnifiedCalProvider } from '@/components/calcom/UnifiedCalProvider'

export default function CalLayout({ children }: { children: React.ReactNode }) {
  return (
    <UnifiedCalProvider>
      <Header />
      <SidebarProvider>
        <div className='flex w-full'>
          <AppSidebar />
          <div className='flex-1 overflow-auto'>{children}</div>
        </div>
      </SidebarProvider>
    </UnifiedCalProvider>
  )
}
