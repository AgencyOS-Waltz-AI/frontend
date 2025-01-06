import { Monitor, Smartphone, Tablet } from 'lucide-react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { device_type } from '@/context/analytics-context/types'

interface HeaderWithToggleGroupProps {
  deviceType: device_type
  onDeviceChange: (value: device_type) => void
  isLoading?: boolean
}

const HeaderWithToggleGroup = ({
  deviceType,
  onDeviceChange,
  isLoading = false
}: HeaderWithToggleGroupProps) => {
  return (
    <div className='mb-6 flex flex-col'>
      <div className='mb-4'>
        <ToggleGroup
          value={deviceType}
          onValueChange={onDeviceChange}
          className='block w-fit rounded-md border'
          type='single'
          disabled={isLoading}
        >
          <ToggleGroupItem value={device_type.desktop}>
            <Monitor />
          </ToggleGroupItem>
          <ToggleGroupItem value={device_type.tab}>
            <Tablet />
          </ToggleGroupItem>
          <ToggleGroupItem value={device_type.mobile}>
            <Smartphone />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    </div>
  )
}

export default HeaderWithToggleGroup
