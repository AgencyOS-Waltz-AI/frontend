import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface SenderSectionProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  settings: any
  selectedSenderEmail: string
  senderEmails: string[]
  onSenderEmailChange: (value: string) => void
  onSenderNameChange: (value: string) => void
}

export const SenderSection= ({
  settings,
  selectedSenderEmail,
  senderEmails,
  onSenderEmailChange,
  onSenderNameChange
}: SenderSectionProps) => {
  return(<div className='space-y-4'>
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
          value={selectedSenderEmail}
          onValueChange={onSenderEmailChange}
        >
          <SelectTrigger className='w-full'>
            <SelectValue placeholder='Select sender email' />
          </SelectTrigger>
          <SelectContent>
            {senderEmails.map(email => (
              <SelectItem key={email} value={email}>
                {email}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className='mb-2 block text-sm font-medium text-gray-700'>
          Name
        </label>
        <input
          type='text'
          value={settings?.fromName}
          onChange={(e) => onSenderNameChange(e.target.value)}
          placeholder='John Doe'
          className='w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 focus:border-blue-500 focus:outline-none'
        />
      </div>
    </div>
  </div>
  )
}