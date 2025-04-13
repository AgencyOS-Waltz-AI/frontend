import Image from 'next/image'
import React from 'react'
import Button from '../ui/Button'

const NotLimitExhausted = ({
    title,
    description,
    buttonText,
    handleClick
}: {
    title: string
    description: string | React.ReactNode
    buttonText: string
    handleClick?: () => void
}) => {
    return (
        <div className='mt-4 space-y-3 bg-[#EAF0FF] p-6 rounded-sm md:rounded-md'>
            <div className='flex items-center space-x-2'>
                <Image
                    src='/images/icon.svg'
                    alt='Warning'
                    width={25}
                    height={25}
                    className='flex-shrink-0'
                />

                <div className='font-medium text-[#132D6B]'>{title}</div>
            </div>
            <div className='pl-8 text-sm text-[#132D6B]'>{description}</div>
            <div className='pl-8'>
            <Button
                variant={'plainBlue'}
                size='plain'
                className={`max-w-min whitespace-nowrap py-2 mt-2 bg-[#FFF] border-none text-[#646363] hover:bg-[#FFF]`}
                onClick={handleClick}
                type='button'
            >
                {buttonText}
            </Button>
            </div>
        </div>
    )
}

export default NotLimitExhausted
