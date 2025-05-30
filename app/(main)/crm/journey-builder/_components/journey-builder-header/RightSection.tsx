import React from 'react'
import Button from '@/components/ui/Button'

interface RightSectionProps {
  canActivate: boolean
  onHelpClick: () => void
  onActivateClick: () => void
}

const RightSection: React.FC<RightSectionProps> = ({
  canActivate,
  onHelpClick,
  onActivateClick
}) => {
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
        variant='plainBlue'
        className='rounded-[40px] px-4 py-2'
        disabled={!canActivate}
        onClick={onActivateClick}
      >
        Activate Journey
      </Button>
    </div>
  )
}

export default RightSection