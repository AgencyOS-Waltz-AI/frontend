import React from 'react'
import Button from '@/components/ui/Button'

interface RightSectionProps {
  canActivate: boolean
  onHelpClick: () => void
  onActivateClick: () => void
  onSaveClick: () => void
  status: 'active' | 'paused' | 'drafted' | 'inactive' | 'completed'
}

const RightSection: React.FC<RightSectionProps> = ({
  canActivate,
  onHelpClick,
  onActivateClick,
  onSaveClick,
  status
}) => {
  const isActive = status === 'active'

  return (
    <div className='flex h-full items-center gap-3'>
      <Button
        disabled={!canActivate}
        variant='secondary'
        className='rounded-[40px] px-4 py-1'
        onClick={onSaveClick}
        type='button'
      >
        Save
      </Button>
      <Button
        variant='secondary'
        className='rounded-[40px] px-4 py-1'
        onClick={onHelpClick}
      >
        Help
      </Button>
      <Button
        disabled={!canActivate}
        className={
          isActive
            ? 'h-10 min-w-[141px] rounded-full border bg-white px-4 py-2 text-[16px] font-medium'
            : 'h-10 min-w-[141px] rounded-full bg-[#FE6434] px-4 py-2 text-[16px] font-medium text-white'
        }
        onClick={onActivateClick}
        type='button'
      >
        {isActive ? 'Pause Journey' : 'Activate Journey'}
      </Button>
    </div>
  )
}

export default RightSection
