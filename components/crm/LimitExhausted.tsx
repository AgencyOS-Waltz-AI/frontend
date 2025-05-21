import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import Button from '../ui/Button'
import { getUserPersonalInfo } from '@/lib/queries'

const LimitExhausted = ({
    title,
    description,
    buttonText,
    handleClick,
    isAgencyOwner = false
}: {
    title: string
    description: string | React.ReactNode
    buttonText: string
    isAgencyOwner?: boolean
    handleClick?: () => void
}) => {
    const [isOwner, setIsOwner] = useState<boolean>(isAgencyOwner)

    useEffect(() => {
        const fetchUserRole = async () => {
            try {
                const userInfo = await getUserPersonalInfo()
                setIsOwner(userInfo?.roleName === 'AGENCY_OWNER')
            } catch (error) {
                console.error('Error fetching user role:', error)
            }
        }

        if (!isAgencyOwner)
            fetchUserRole()
    }, [])

    // Customize description based on user role
    const customDescription = isOwner 
        ? description 
        : "You’ve used up your quota for sending emails this month. \
            To continue sending emails, please contact agency owner."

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
            <div className='pl-8 text-sm text-[#673800]'>{customDescription}</div>
            {isOwner && (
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
            )}
        </div>
    )
}

export default LimitExhausted
