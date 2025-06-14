import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

interface EmailCampaignSelectorProps {
  value: string
  onChange: (value: string) => void
  description?: string
  isCampaignLoaded: boolean
  emailCampaigns: Array<{ id?: string | number; name?: string }>
}

export const EmailCampaignSelector = ({
  value,
  onChange,
  description,
  isCampaignLoaded,
  emailCampaigns
}: EmailCampaignSelectorProps) => {
  return (
    <div>
      <label className='mb-2 block text-base font-medium text-gray-700'>
        Email campaign
      </label>
      {description && (
        <p className='mb-2 text-sm text-gray-500'>{description}</p>
      )}
      <Select
        value={value}
        onValueChange={onChange}
        disabled={isCampaignLoaded}
      >
        <SelectTrigger>
          <SelectValue placeholder='Select an email campaign' />
        </SelectTrigger>
        <SelectContent>
          {isCampaignLoaded ? (
            <SelectItem value='loading' disabled>
              Loading campaigns...
            </SelectItem>
          ) : emailCampaigns?.length === 0 ? (
            <SelectItem value='no-campaigns' disabled>
              No campaigns available
            </SelectItem>
          ) : (
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            emailCampaigns?.map((campaign: any) => (
              <SelectItem
                key={campaign?.id ?? ''}
                value={(campaign?.id ?? '')?.toString()}
              >
                {campaign?.name}
              </SelectItem>
            ))
          )}
        </SelectContent>
      </Select>
    </div>
  )
}
