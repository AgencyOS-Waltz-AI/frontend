import { FC } from 'react'
import Button from '@/components/ui/Button'

interface FeatureUnavailableMessageProps {
  /** Title of the message */
  title: string
  /** Main message content */
  message: string
  /** Text for the call-to-action button */
  buttonText: string
  /** Callback when button is clicked */
  onButtonClick?: () => void
  /** Additional CSS classes */
  className?: string
}

/**
 * Reusable component for displaying a feature unavailable message with upgrade CTA
 */
export const FeatureUnavailableMessage: FC<FeatureUnavailableMessageProps> = ({
  title,
  message,
  buttonText,
  onButtonClick,
  className = ''
}) => {
  return (
    <div className={`rounded-md bg-[#eaf0ff] p-4 sm:p-6 ${className}`}>
      <div className='flex flex-col gap-3 sm:flex-row sm:items-start'>
        {/* Info icon */}
        <div className='flex-shrink-0'>
          <div className='flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white'>
            <span className='text-sm font-bold'>i</span>
          </div>
        </div>

        {/* Content */}
        <div className='flex-1'>
          <h3 className='text-sm font-medium text-[rgba(19,45,107,1)]'>
            {title}
          </h3>
          <div className='mt-2'>
            <p className='text-[14px] font-normal leading-[20px] text-[rgba(19,45,107,1)]'>
              {message}
            </p>
          </div>
          <div className='mt-4'>
            <Button
              type='button'
              onClick={onButtonClick}
              className='h-[48px] w-full min-w-[152px] rounded-[40px] bg-[rgba(46,108,255,1)] px-[24px] py-[12px] text-[16px] font-medium text-white hover:bg-[rgba(46,108,255,0.9)] focus:outline-none focus:ring-2 focus:ring-[rgba(46,108,255,0.5)] focus:ring-offset-2 sm:w-auto'
            >
              {buttonText}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}