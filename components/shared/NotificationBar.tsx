import Link from 'next/link'

interface NotificationBarProps {
  message: string | React.ReactNode
  mainMessage?: string
  className?: string
  buttonText?: string
  buttonLink?: string
  secondaryButtonText?: string
  secondaryButtonLink?: string
  variant?: 'warning' | 'error' | 'success' | 'info'
}

const NotificationBar: React.FC<NotificationBarProps> = ({
  message,
  mainMessage,
  className = '',
  buttonText,
  buttonLink,
  secondaryButtonText,
  secondaryButtonLink,
  variant = 'warning'
}) => {
  const styles = {
    warning: {
      bg: 'bg-[#FFFAE6]',
      text: 'text-black',
      iconColor: 'text-[#824D07]',
      icon: (
        <svg
          width='20'
          height='18'
          viewBox='0 0 20 18'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
          className='text-[#824D07]'
        >
          <path
            fillRule='evenodd'
            clipRule='evenodd'
            d='M8.44392 1.01802L0.639427 14.8677C-0.111863 16.2009 0.851489 17.8496 2.38182 17.8496H17.6165C19.1285 17.8496 20.0937 16.2365 19.3789 14.9041L11.9487 1.05438C11.2033 -0.335117 9.21804 -0.355714 8.44392 1.01802ZM10.8618 6.37951C10.8722 5.89679 10.4837 5.49988 10.0009 5.49988C9.51828 5.49988 9.12989 5.89644 9.13993 6.37895L9.25184 11.7535C9.26031 12.1601 9.59239 12.4854 9.99914 12.4854C10.4057 12.4854 10.7377 12.1604 10.7464 11.754L10.8618 6.37951ZM9.28981 15.1907C9.48678 15.3968 9.72314 15.4999 9.9989 15.4999C10.1807 15.4999 10.3459 15.4532 10.4944 15.3598C10.6459 15.2632 10.7671 15.1343 10.858 14.9733C10.9519 14.8123 10.9989 14.6335 10.9989 14.4371C10.9989 14.1472 10.8989 13.8992 10.6989 13.6931C10.5019 13.487 10.2686 13.3839 9.9989 13.3839C9.72314 13.3839 9.48678 13.487 9.28981 13.6931C9.09587 13.8992 8.9989 14.1472 8.9989 14.4371C8.9989 14.7334 9.09587 14.9846 9.28981 15.1907Z'
            fill='currentColor'
          />
        </svg>
      )
    },

    info: {
      bg: 'bg-[#E8F1FD]',
      text: 'text-black',
      iconColor: 'text-[#1D5BBF]',
      icon: (
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='20'
          height='20'
          fill='none'
          viewBox='0 0 20 20'
          className='rotate-180 text-[#1D5BBF]'
        >
          <path
            fill='currentColor'
            fillRule='evenodd'
            d='M10 18.333c4.602 0 8.333-3.731 8.333-8.333S14.602 1.667 10 1.667 1.667 5.398 1.667 10 5.398 18.333 10 18.333Zm0-13.333a.833.833 0 1 1 0 1.667.833.833 0 0 1 0-1.667ZM9.167 9.167a.833.833 0 1 1 1.666 0v5a.833.833 0 1 1-1.666 0v-5Z'
            clipRule='evenodd'
          />
        </svg>
      )
    },
    error: {
      bg: 'bg-[#FFEFEB]',
      text: 'text-[#B54128]',
      iconColor: 'text-[#B54128]',
      icon: (
        <svg
          width='20'
          height='18'
          viewBox='0 0 20 18'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
          className='text-[#B54128]'
        >
          <path
            fillRule='evenodd'
            clipRule='evenodd'
            d='M8.44392 1.01802L0.639427 14.8677C-0.111863 16.2009 0.851489 17.8496 2.38182 17.8496H17.6165C19.1285 17.8496 20.0937 16.2365 19.3789 14.9041L11.9487 1.05438C11.2033 -0.335117 9.21804 -0.355714 8.44392 1.01802ZM10.8618 6.37951C10.8722 5.89679 10.4837 5.49988 10.0009 5.49988C9.51828 5.49988 9.12989 5.89644 9.13993 6.37895L9.25184 11.7535C9.26031 12.1601 9.59239 12.4854 9.99914 12.4854C10.4057 12.4854 10.7377 12.1604 10.7464 11.754L10.8618 6.37951ZM9.28981 15.1907C9.48678 15.3968 9.72314 15.4999 9.9989 15.4999C10.1807 15.4999 10.3459 15.4532 10.4944 15.3598C10.6459 15.2632 10.7671 15.1343 10.858 14.9733C10.9519 14.8123 10.9989 14.6335 10.9989 14.4371C10.9989 14.1472 10.8989 13.8992 10.6989 13.6931C10.5019 13.487 10.2686 13.3839 9.9989 13.3839C9.72314 13.3839 9.48678 13.487 9.28981 13.6931C9.09587 13.8992 8.9989 14.1472 8.9989 14.4371C8.9989 14.7334 9.09587 14.9846 9.28981 15.1907Z'
            fill='currentColor'
          />
        </svg>
      )
    },
    success: {
      bg: 'bg-[#E6F4EA]',
      text: 'text-black',
      iconColor: 'text-[#2E7D32]',
      icon: (
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='20'
          height='20'
          fill='none'
          viewBox='0 0 20 20'
          className='text-[#2E7D32]'
        >
          <path
            fill='currentColor'
            fillRule='evenodd'
            d='M10 18.333c4.602 0 8.333-3.731 8.333-8.333S14.602 1.667 10 1.667 1.667 5.398 1.667 10 5.398 18.333 10 18.333Zm3.417-11.25a.833.833 0 0 0-1.178-1.178L8.333 9.81 7.083 8.561a.833.833 0 1 0-1.178 1.178l1.667 1.667a.833.833 0 0 0 1.178 0l4.167-4.167Z'
            clipRule='evenodd'
          />
        </svg>
      )
    }
    // Extend for other variants if needed
  }

  const style = styles[variant as keyof typeof styles]

  return (
    <div className={`rounded-lg px-3 py-3 ${style.bg} ${className}`}>
      <div className='flex items-start'>
        <div className={`mr-3 ${style.iconColor}`}>{style.icon}</div>
        <div className="flex-1">
          {mainMessage && (
            <div className='mb-2 text-base font-semibold leading-[20px] text-black'>
              {mainMessage}
            </div>
          )}
          <div className={`text-[15px] leading-[20px] ${style.text}`}>
            {message}
          </div>
          {(buttonText || secondaryButtonText) && (
            <div className='mt-3 flex gap-2'>
              {buttonText && buttonLink && (
                <Link
                  href={buttonLink}
                  className='inline-block rounded-full border border-[#D3D6DA] bg-white px-4 py-1 text-[13px] font-semibold text-[#5C6167] hover:bg-gray-100'
                >
                  {buttonText}
                </Link>
              )}
              {secondaryButtonText && secondaryButtonLink && (
                <Link
                  href={secondaryButtonLink}
                  className='inline-block rounded-full border border-[#D3D6DA] bg-white px-4 py-1 text-[13px] font-semibold text-[#5C6167] hover:bg-gray-100'
                >
                  {secondaryButtonText}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default NotificationBar
