import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { X, Paperclip, Eye, Trash } from 'lucide-react'

interface SendEmailSettings {
  type: 'send_email'
  templateId: string
  sender: {
    email: string
    name: string
  }
  subject: string
}

interface SendEmailConfigProps {
  nodeId: string
  initialSettings?: SendEmailSettings
  onClose: () => void
}

export const SendEmailConfig: React.FC<SendEmailConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const [settings, setSettings] = React.useState<SendEmailSettings>(
    initialSettings || {
      type: 'send_email',
      templateId: '',
      sender: {
        email: '',
        name: ''
      },
      subject: ''
    }
  )
  const [showTemplate, setShowTemplate] = React.useState(false)

  const handleSettingsChange = (newSettings: Partial<SendEmailSettings>) => {
    const updatedSettings = {
      ...settings,
      ...newSettings
    }
    setSettings(updatedSettings)
    updateNodeSettings(nodeId, {
      actionType: 'send_email',
      configuration: updatedSettings,
      nodeId
    })
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <div className='border-b p-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-100'>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 6C2 4.34315 3.34315 3 5 3H19C20.6569 3 22 4.34315 22 6V18C22 19.6569 20.6569 21 19 21H5C3.34315 21 2 19.6569 2 18V6ZM5 5C4.44772 5 4 5.44772 4 6V6.33105L12 11.4916L20 6.33105V6C20 5.44772 19.5523 5 19 5H5ZM20 8.99481L13.3994 13.6079C12.8819 13.9372 12.1181 13.9372 11.6006 13.6079L4 8.9948V18C4 18.5523 4.44772 19 5 19H19C19.5523 19 20 18.5523 20 18V8.99481Z"
                  fill="#1D4ED8"
                />
              </svg>
            </div>
            <div>
              <h2 className='text-xl font-medium text-gray-900'>
                Send an email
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
          <div>
            <h3 className='text-lg font-medium text-gray-900'>Email</h3>
            {!showTemplate ? (
              <div className='mt-2 rounded-lg bg-gray-50 p-8'>
                <div className='flex flex-col items-center justify-center text-center'>
                  <img
                    src="/images/send-an-email.svg"
                    alt="Email template"
                    className='mb-4 h-32 w-32'
                    width={25}
                    height={25}
                  />
                  <p className='mb-4 text-gray-600'>
                    Select an existing template, or create new one with Walter
                  </p>
                  <button
                    onClick={() => setShowTemplate(true)}
                    className='rounded-full bg-blue-600 px-6 py-2 text-white hover:bg-blue-700'
                  >
                    Select template
                  </button>
                </div>
              </div>
            ) : (
              <div className='mt-2 rounded-lg border border-gray-200 bg-white p-4'>
                <div className='flex items-center justify-between border-b pb-4'>
                  <div className='flex items-center space-x-2'>
                    <span className='rounded-md bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800'>
                      ACME
                    </span>
                    <div className='flex space-x-1'>
                      <button className='text-gray-400 hover:text-gray-600'>
                        <Paperclip className='h-4 w-4' />
                      </button>
                      <button className='text-gray-400 hover:text-gray-600'>
                        <Eye className='h-4 w-4' />
                      </button>
                      <button className='text-gray-400 hover:text-gray-600'>
                        <Trash className='h-4 w-4' />
                      </button>
                    </div>
                  </div>
                </div>
                <div className='mt-4'>
                  <img
                    src="/path-to-template-preview.jpg"
                    alt="Email template preview"
                    className='w-full rounded-lg'
                  />
                </div>
              </div>
            )}
          </div>

          <div className='space-y-4'>
            <div>
              <h3 className='mb-4 text-lg font-medium text-gray-900'>
                Who is sending this email?
              </h3>
              <p className='mb-4 text-sm text-gray-600'>
                Provide information about the account that will be used to send emails.
              </p>
              <div className='space-y-4'>
                <div>
                  <label className='mb-2 block text-sm font-medium text-gray-700'>
                    Email Address
                  </label>
                  <Select
                    value={settings.sender.email}
                    onValueChange={(email) =>
                      handleSettingsChange({ sender: { ...settings.sender, email } })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='example@example.com' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='support@example.com'>support@example.com</SelectItem>
                      <SelectItem value='sales@example.com'>sales@example.com</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className='mb-2 block text-sm font-medium text-gray-700'>
                    Name
                  </label>
                  <input
                    type='text'
                    value={settings.sender.name}
                    onChange={(e) =>
                      handleSettingsChange({
                        sender: { ...settings.sender, name: e.target.value }
                      })
                    }
                    placeholder='John Doe'
                    className='w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 focus:border-blue-500 focus:outline-none'
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className='mb-4 text-lg font-medium text-gray-900'>
                What is the subject line for this email?
              </h3>
              <input
                type='text'
                value={settings.subject}
                onChange={(e) => handleSettingsChange({ subject: e.target.value })}
                placeholder='Enter the subject of your message'
                className='w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 focus:border-blue-500 focus:outline-none'
              />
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