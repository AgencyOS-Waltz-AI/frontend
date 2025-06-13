import React, { useState, useEffect } from 'react'
import { Info, Lightbulb } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { provisionDomain, getSubdomainSuggestions } from '@/lib/crm-services'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { useIsMobile } from '@/hooks/use-mobile'
import TooltipC from '../crm/Tooltip'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'
import Button from '@/components/ui/Button'

interface CustomEmailInputProps {
  onSubdomainSubmit: (subdomain: string) => void
  onRefresh: () => void
}

const CustomEmailInput = ({
  onSubdomainSubmit,
  onRefresh
}: CustomEmailInputProps) => {
  const [customSubdomain, setCustomSubdomain] = useState('')
  const [isProvisioning, setIsProvisioning] = useState(false)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [loadingSuggestions, setLoadingSuggestions] = useState(false)
  const isMobile = useIsMobile()
  const { toast } = useToast()

  useEffect(() => {
    const fetchSuggestions = async () => {
      setLoadingSuggestions(true)
      try {
        const agencyUser = getAgencyUserData()
        const response = await getSubdomainSuggestions(
          agencyUser?.agencyId || ''
        )
        if (response && response.suggestions) {
          setSuggestions(response.suggestions || [])
        }
      } catch (error) {
        console.error('Error fetching subdomain suggestions:', error)
      } finally {
        setLoadingSuggestions(false)
      }
    }

    fetchSuggestions()
  }, [])

  const handleSuggestionClick = (suggestion: string) => {
    setCustomSubdomain(suggestion)
  }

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

    // Ensure subdomain is lowercase and only contains allowed characters
    const formattedSubdomain = customSubdomain
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '')

    setIsProvisioning(true)
    try {
      const agencyUser = getAgencyUserData()
      const response = await provisionDomain({
        agency_id: agencyUser?.agencyId || '',
        agency_user_id: agencyUser?.userId || '',
        subdomain: formattedSubdomain
      })

      onRefresh()

      if (response) {
        toast({
          title: 'Success',
          description: response?.message || 'Domain provisioning initiated',
          variant: 'default'
        })
      }

      setCustomSubdomain('')
      onSubdomainSubmit(formattedSubdomain)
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
    <div className='flex flex-col md:flex-row h-full gap-4'>
      {/* Left Section */}
      <div className='flex flex-1 flex-col'>
        <div className='flex items-center space-x-2'>
          <h2 className='text-base font-semibold text-gray-900'>
            Enter your agency subdomain
          </h2>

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
                        const currentState = tooltip.getAttribute('data-state')
                        tooltip.setAttribute(
                          'data-state',
                          currentState === 'open' ? 'closed' : 'open'
                        )
                      }
                    }
                  }}
                  className='cursor-pointer'
                >
                  <Info className='text-xs text-[#5C6167]' size={16} />
                </div>
              </TooltipTrigger>
              <TooltipContent
                side='top'
                align='center'
                variant='custom'
                className='bg-black text-white after:bottom-[-4px] after:top-auto after:border-black after:bg-black'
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
                  Your subdomain will be used to create email addresses like
                  contact@yourbrand.wz.tc
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        <form onSubmit={handleSubmit} className='mt-4 flex flex-col gap-4'>
          <div className='relative w-full'>
            <input
              type='text'
              value={customSubdomain}
              onChange={e =>
                setCustomSubdomain(
                  e.target.value
                    .toLowerCase()
                    .replace(/[^a-z0-9-]/g, '')
                    .slice(0, 20)
                )
              }
              placeholder='youragency'
              className='w-full rounded border bg-white px-4 py-3 pr-18 placeholder:text-neutral-500 outline-none focus:border-gray-300'
              disabled={isProvisioning}
              maxLength={20}
            />
            <span className='pointer-events-none absolute inset-y-0 right-3 mt-3 flex text-neutral-500'>
              .wz.tc
            </span>
          </div>

          {!loadingSuggestions && suggestions.length > 0 && (
            <div className='flex flex-wrap gap-2'>
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  onClick={() =>
                    handleSuggestionClick(suggestion.toLowerCase())
                  }
                  className='flex cursor-pointer items-center justify-center rounded-full bg-orange-200 px-3 py-2 transition-colors hover:bg-orange-300'
                >
                  <div className='text-sm text-gray-500 hover:text-white'>
                    {suggestion.toLowerCase()}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className='flex justify-start'>
            <Button
              variant='plainBlue'
              className='w-full max-w-[200px]'
              size='plain'
              disabled={isProvisioning || !customSubdomain}
              type='submit'
            >
              {isProvisioning ? 'Confirming...' : 'Confirm Subdomain'}
            </Button>
          </div>
        </form>
      </div>

      {/* Vertical Divider */}
      <div className='mx-2 self-stretch'>
        <div className='h-full w-px bg-gray-40'></div>
      </div>

      {/* Right Section */}
      <div className='flex flex-1 flex-col gap-2'>
        <Lightbulb className='text-[#5C6167]' size={24} />
        <h3 className='text-base font-medium text-gray-900'>
          Help your email campaigns land in inboxes
        </h3>
        <p className='text-sm text-gray-500'>
          Enter your agency subdomain to create custom email addresses for your
          email campaigns.
        </p>
        <p className='text-sm text-gray-500'>[youragency].wz.tc</p>
      </div>
    </div>
  )
}

export default CustomEmailInput
