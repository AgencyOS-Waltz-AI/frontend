
// 'use client'

// import React, { use } from 'react'
// import Modal from '@/components/shared/Modal'
// import { useRouter } from 'next/navigation'
//  // eslint-disable-next-line @typescript-eslint/no-explicit-any
// export default function ModalRequestForEmailCredits({ onClose, getTopupDetails }: any) {
//     const router = useRouter()

//     const handleClick = () => {
//         onClose()
//         console.log("clicked");
//         getTopupDetails()
//     }


//     return (
//         <Modal title="Request more email credits" onClose={onClose}>
//             <div className='flex items-center gap-3'>
//                 <div className='border rounded-sm w-full py-3 px-5 cursor-pointer' onClick={handleClick}>
//                     <img src="/images/coins.svg" alt="email" className='w-6 h-6 mb-4' />
//                     <div className='flex justify-between'>
//                         <p className='text-[#646363]'>1,000 emails for</p>
//                         <strong className='text-[#2E6CFF] text-2xl font-semibold'>$1</strong>
//                     </div>
//                 </div>
//                 <div className='border rounded-sm w-full py-3 px-5 cursor-pointer' onClick={handleClick}>
//                     <img src="/images/coins.svg" alt="email" className='w-6 h-6 mb-4' />
//                     <div className='flex justify-between'>
//                         <p className='text-[#646363]'>10,000 emails for</p>
//                         <span className='text-[#2E6CFF] text-2xl font-semibold'>$2</span>
//                     </div>
//                 </div>
//             </div>
//         </Modal>
//     )
// }
'use client'

import React from 'react'
import Image from 'next/image'
import Modal from '@/components/shared/Modal'
import { useRouter } from 'next/navigation'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function ModalRequestForEmailCredits({ onClose, getTopupDetails }: any) {
    const router = useRouter()

    const handleClick = (plan: 'basic' | 'pro') => {
        onClose()
        console.log("clicked:", plan)
        getTopupDetails(plan)
    }

    return (
        <Modal title="Request more email credits" onClose={onClose}>
            <div className='flex items-center gap-3'>
                <div
                    className='border rounded-sm w-full py-3 px-5 cursor-pointer'
                    onClick={() => handleClick('basic')}
                >
                    <Image src="/images/coins.svg" alt="email" className='w-6 h-6 mb-4' />
                    <div className='flex justify-between'>
                        <p className='text-[#646363]'>1,000 emails for</p>
                        <strong className='text-[#2E6CFF] text-2xl font-semibold'>$1</strong>
                    </div>
                </div>

                <div
                    className='border rounded-sm w-full py-3 px-5 cursor-pointer'
                    onClick={() => handleClick('pro')}
                >
                    <Image src="/images/coins.svg" alt="email" className='w-6 h-6 mb-4' />
                    <div className='flex justify-between'>
                        <p className='text-[#646363]'>10,000 emails for</p>
                        <span className='text-[#2E6CFF] text-2xl font-semibold'>$2</span>
                    </div>
                </div>
            </div>
        </Modal>
    )
}
