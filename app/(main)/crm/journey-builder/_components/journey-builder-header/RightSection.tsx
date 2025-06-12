import React from 'react'
import Button from '@/components/ui/Button'


interface RightSectionProps {
  canActivate: boolean
  onHelpClick: () => void
  onActivateClick: () => void
  status: 'active' | 'paused' | 'drafted' | 'inactive' | 'completed'
}

const RightSection: React.FC<RightSectionProps> = ({
  canActivate,
  onHelpClick,
  onActivateClick,
  status
}) => {
  const isActive = status === 'active';

  return (
    <div className='flex h-full items-center gap-3'>
      <Button
        variant='secondary'
        className='rounded-[40px] px-4 py-2'
        onClick={onHelpClick}
      >
        Help
      </Button>
      <Button
       disabled={!canActivate}
        className={
          isActive
            ? 'min-w-[141px] h-10 rounded-full border bg-white text-[16px] font-medium px-4 py-2'
            : 'min-w-[141px] h-10 rounded-full bg-blue-500 text-white text-[16px] font-medium px-4 py-2'
        }
        onClick={onActivateClick}
        type="button"
      >
        {isActive ? 'Pause Journey' : 'Activate Journey'}
      </Button>
    </div>
  )
}

export default RightSection
