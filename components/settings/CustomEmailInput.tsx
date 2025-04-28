import React, { useState } from 'react'
import { Info, Lightbulb } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { provisionDomain } from '@/lib/crm-services'
import { getAgencyUserForm } from '@/lib/queries'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { useIsMobile } from '@/hooks/use-mobile'
import TooltipC from '../crm/Tooltip'


interface CustomEmailInputProps {
  onSubdomainSubmit: (subdomain: string) => void
  onRefresh: () => void
}

const CustomEmailInput = ({ onSubdomainSubmit, onRefresh }: CustomEmailInputProps) => {
  const [customSubdomain, setCustomSubdomain] = useState('')
  const [isProvisioning, setIsProvisioning] = useState(false)
  const isMobile = useIsMobile()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!customSubdomain) {
      toast({
        title: 'Error',
        description: 'Please enter a subdomain',
        variant: 'destructive'
      })
      return
    }

    setIsProvisioning(true)
    try {
      const agencyUser = await getAgencyUserForm()
      const response = await provisionDomain({
        agency_id: agencyUser.agencyUser?.agencyId || '',
        agency_user_id: agencyUser.agencyUser?.userId || '',
        subdomain: customSubdomain,
        // selector: 's1'
      })

        onRefresh()

        if(response && response.status === 200) {
            toast({
            title: 'Success',
            description: 'Domain provisioning initiated',
            variant: 'default'
            })
        }

        setCustomSubdomain('')
        onSubdomainSubmit(customSubdomain)
    } catch (error) {
      console.error('Error provisioning domain:', error)
      toast({
        title: 'Error',
        description: 'Failed to provision domain',
        variant: 'destructive'
      })
    } finally {
      setIsProvisioning(false)
    }
  }

  return (
    <div className="flex gap-4 h-full">
        {/* Left Section */}
        <div className='flex flex-col flex-1'>
            <div className="flex items-center space-x-2">
                <h2 className="text-base font-semibold">Enter your agency subdomain</h2>

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div
                        role='button'
                        tabIndex={0}
                        onClick={e => {
                          if (isMobile) {
                            e.preventDefault()
                            const tooltip =
                              e.currentTarget.parentElement?.querySelector(
                                '[role="tooltip"]'
                              )
                            if (tooltip) {
                              const currentState =
                                tooltip.getAttribute('data-state')
                              tooltip.setAttribute(
                                'data-state',
                                currentState === 'open' ? 'closed' : 'open'
                              )
                            }
                          }
                        }}
                        className='cursor-pointer'
                      >
                        <Info className="text-xs text-[#646363]" size={16} />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent
                      side='top'
                      align='center'
                      variant='custom'
                      className="bg-black text-white after:border-black after:bg-black after:top-auto after:bottom-[-4px]"
                      onPointerDown={e => isMobile && e.preventDefault()}
                      onPointerDownOutside={e => {
                        if (isMobile) {
                          e.preventDefault()
                          const tooltip = e.target as HTMLElement
                          tooltip.setAttribute('data-state', 'closed')
                        }
                      }}
                    >
                      <p>
                        Your subdomain will be used to create email addresses like contact@yourbrand.wz.tc
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
            </div>

            <form onSubmit={handleSubmit} className="mt-4">
                <div className="relative w-full">
                    <input
                        type="text"
                        value={customSubdomain}
                        onChange={(e) => setCustomSubdomain(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 20))}
                        placeholder="youragency"
                        className="mb-4 w-full rounded border bg-white px-4 py-3 pr-18 placeholder:text-neutral-500"
                        disabled={isProvisioning}
                        maxLength={20}
                    />
                    <span className='pointer-events-none absolute inset-y-0 right-3 mt-3 flex text-neutral-500'>.wz.tc</span>
                </div>
                <div className='mt-2 flex justify-start'>
                    <button
                        className='rounded-full bg-[#4F7DF3] px-8 py-3 text-base font-medium text-white transition-colors hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed'
                        type="submit"
                        disabled={isProvisioning || !customSubdomain}
                    >
                        {isProvisioning ? 'Confirming...' : 'Confirm Subdomain'}
                    </button>
                </div>
            </form>
        </div>

        {/* Vertical Divider */}
        <div className="mx-2 self-stretch">
            <div className="h-full w-px bg-gray-200"></div>
        </div>

        {/* Right Section */}
        <div className='flex flex-col flex-1 gap-2'>
                <Lightbulb className="text-[#5C6167]" size={24} />
                <h3 className="text-base font-medium">Help your email campaigns land in inboxes</h3>
                <p className="text-sm text-gray-500">
                    Enter your agency subdomain to create custom email addresses for your email campaigns.
                </p>
                <p className="text-sm text-gray-500">
                    [youragency].wz.tc
                </p>
        </div>
    </div>
  )
}

export default CustomEmailInput 
