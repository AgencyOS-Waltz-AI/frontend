import Image from 'next/image'
import React from 'react'
import Button from '../ui/Button'

const LimitExhausted = ({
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
        <div className='mt-4 space-y-3 bg-[#FFFBE6] p-6 rounded-sm md:rounded-md'>
            <div className='flex items-center space-x-2'>
                <Image
                    src='/images/info-triangle.svg'
                    alt='Warning'
                    width={25}
                    height={25}
                    className='flex-shrink-0'
                />

                <div className='font-medium text-[#673800]'>{title}</div>
            </div>
            <div className='pl-8 text-sm text-[#673800]'>{description}</div>
            <div className='pl-8'>
            <Button
                variant={'plainBlue'}
                size='plain'
                className={`max-w-min whitespace-nowrap py-2 mt-2`}
                onClick={handleClick}
                type='button'
            >
                {buttonText}
            </Button>
            </div>
        </div>
    )
}

export default LimitExhausted
