import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { Info, X } from 'lucide-react'

interface EmailLinkClickedSettings {
  type: 'email_link_clicked'
  emailCampaignId: string
  url: string
}

interface EmailLinkClickedConfigProps {
  nodeId: string
  initialSettings?: EmailLinkClickedSettings
  onClose: () => void
}

export const EmailLinkClickedConfig: React.FC<EmailLinkClickedConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const [settings, setSettings] = React.useState<EmailLinkClickedSettings>(
    initialSettings || {
      type: 'email_link_clicked',
      emailCampaignId: '',
      url: ''
    }
  )

  const handleCampaignChange = (emailCampaignId: string) => {
    const newSettings = { ...settings, emailCampaignId }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      triggerType: 'email_link_clicked',
      configuration: newSettings,
      nodeId
    })
  }

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSettings = { ...settings, url: e.target.value }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      triggerType: 'email_link_clicked',
      configuration: newSettings,
      nodeId
    })
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <div className='border-b p-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-pink-100'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='24'
                height='24'
                viewBox='0 0 24 24'
                fill='none'
              >
                <path
                  fillRule='evenodd'
                  clipRule='evenodd'
                  d='M12.5 22C18.0228 22 22.5 17.5228 22.5 12C22.5 6.47715 18.0228 2 12.5 2C6.97715 2 2.5 6.47715 2.5 12C2.5 17.5228 6.97715 22 12.5 22ZM12.5 20C16.9183 20 20.5 16.4183 20.5 12C20.5 7.58172 16.9183 4 12.5 4C8.08172 4 4.5 7.58172 4.5 12C4.5 16.4183 8.08172 20 12.5 20Z'
                  fill='#9E1D4C'
                />
                <path
                  d='M12.8839 7.11612C13.372 6.62796 13.372 5.84204 12.8839 5.35388C12.3957 4.86571 11.6098 4.86571 11.1216 5.35388L7.11612 9.35939C6.62796 9.84755 6.62796 10.6335 7.11612 11.1216L11.1216 15.1271C11.6098 15.6153 12.3957 15.6153 12.8839 15.1271C13.372 14.639 13.372 13.853 12.8839 13.3649L9.63343 10.1144L12.8839 7.11612ZM17.8894 9.35939C18.3776 9.84755 18.3776 10.6335 17.8894 11.1216L13.8839 15.1271C13.3957 15.6153 12.6098 15.6153 12.1216 15.1271C11.6335 14.639 11.6335 13.853 12.1216 13.3649L15.372 10.1144L12.1216 7.11612C11.6335 6.62796 11.6335 5.84204 12.1216 5.35388C12.6098 4.86571 13.3957 4.86571 13.8839 5.35388L17.8894 9.35939Z'
                  fill='#9E1D4C'
                />
              </svg>
            </div>
            <div>
              <h2 className='text-xl font-medium text-gray-900'>
                Link clicked in an email
              </h2>
              <p className='text-sm text-gray-500'>Step ID #{nodeId}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className='rounded-full bg-gray-100 p-2 hover:bg-gray-200'
          >
            <X className='h-5 w-5 text-gray-500' />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className='flex-1 overflow-y-auto p-6'>
        <div className='space-y-6'>
          <p className='text-base text-gray-600'>
            Kick off this journey whenever a contact clicks a specific link inside one of your emails
          </p>

          <div className='space-y-4'>
            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Email campaign
              </label>
              <Select value={settings.emailCampaignId} onValueChange={handleCampaignChange}>
                <SelectTrigger>
                  <SelectValue placeholder='Select' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='campaign1'>Welcome Series</SelectItem>
                  <SelectItem value='campaign2'>Newsletter</SelectItem>
                  <SelectItem value='campaign3'>Product Updates</SelectItem>
                </SelectContent>
              </Select>
              <p className='mt-1 text-sm text-gray-600'>
                The email campaign clicked
              </p>
            </div>

            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                URL
              </label>
              <input
                type="text"
                value={settings.url}
                onChange={handleUrlChange}
                placeholder="Enter URL"
                className='w-full rounded-md border border-gray-300 px-3 py-2'
              />
              <p className='mt-1 text-sm text-gray-600'>
                The URL clicked
              </p>
            </div>

            {/* Contact Filters Section */}
            <div className='rounded-lg border border-gray-200 p-4'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M2.5 6.66667H17.5M6.66667 10H13.3333M9.16667 13.3333H10.8333" 
                      stroke="currentColor" strokeWidth="1.67" strokeLinecap="round"/>
                  </svg>
                  <span className='font-medium text-gray-900'>Contact filters</span>
                </div>
                <button className='rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700'>
                  Add
                </button>
              </div>
              <p className='mt-1 text-sm text-gray-600'>
                Define the contacts to include in your automation using filters.
              </p>
            </div>

            {/* Info Box */}
            <div className='rounded-md bg-blue-50 p-4'>
              <div className='flex'>
                <div className='flex-shrink-0'>
                  <Info className='h-5 w-5 text-blue-400' />
                </div>
                <div className='ml-3'>
                  <p className='text-sm text-blue-700'>
                    Set up filters for your email. Contacts matching these filters will take the Yes branch. Everyone else will take the No branch.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className='border-t bg-white p-4'>
        <div className='flex justify-end gap-3'>
          <button
            onClick={onClose}
            className='rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100'
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className='rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}