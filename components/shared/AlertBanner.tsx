import React from 'react';
import Link from 'next/link';

interface AlertBannerProps {
  message: string;
  className?: string;
  buttonText?: string;
  buttonLink?: string;
  variant?: 'warning' | 'error' | 'success' | 'info';
}

const AlertBanner: React.FC<AlertBannerProps> = ({ 
  message, 
  className = '',
  buttonText,
  buttonLink,
  variant = 'warning'
}) => {
  const bgColor = variant === 'warning' ? 'bg-[#FFFAE6]' : 'bg-gray-50';
  const textColor = variant === 'warning' ? 'text-[#824D07]' : 'text-gray-800';

  return (
    <div className={`mb-4 flex items-center flex-wrap gap-2 justify-between rounded-lg ${bgColor} p-2 ${className}`}>
      <div className='flex items-center'>
        <div className='mt-1'>
          <svg
            width='20'
            height='18'
            viewBox='0 0 20 18'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              fillRule='evenodd'
              clipRule='evenodd'
              d='M8.44392 1.01802L0.639427 14.8677C-0.111863 16.2009 0.851489 17.8496 2.38182 17.8496H17.6165C19.1285 17.8496 20.0937 16.2365 19.3789 14.9041L11.9487 1.05438C11.2033 -0.335117 9.21804 -0.355714 8.44392 1.01802ZM10.8618 6.37951C10.8722 5.89679 10.4837 5.49988 10.0009 5.49988C9.51828 5.49988 9.12989 5.89644 9.13993 6.37895L9.25184 11.7535C9.26031 12.1601 9.59239 12.4854 9.99914 12.4854C10.4057 12.4854 10.7377 12.1604 10.7464 11.754L10.8618 6.37951ZM9.28981 15.1907C9.48678 15.3968 9.72314 15.4999 9.9989 15.4999C10.1807 15.4999 10.3459 15.4532 10.4944 15.3598C10.6459 15.2632 10.7671 15.1343 10.858 14.9733C10.9519 14.8123 10.9989 14.6335 10.9989 14.4371C10.9989 14.1472 10.8989 13.8992 10.6989 13.6931C10.5019 13.487 10.2686 13.3839 9.9989 13.3839C9.72314 13.3839 9.48678 13.487 9.28981 13.6931C9.09587 13.8992 8.9989 14.1472 8.9989 14.4371C8.9989 14.7334 9.09587 14.9846 9.28981 15.1907Z'
              fill='currentColor'
              className={textColor}
            />
          </svg>
        </div>
        <div className={`ml-2 mt-1 text-sm ${textColor}`}>{message}</div>
      </div>
      {buttonText && buttonLink && (
        <Link 
          href={buttonLink}
          className="text-center justify-center text-sm font-semibold text-orange-500"
        >
          {buttonText}
        </Link>
      )}
    </div>
  )
}

export default AlertBanner
