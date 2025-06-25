'use client'

import React from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
// import { Loader } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface SaveModalProps {
    onClose: () => void
    onSubmit: () => void
    title?: string
    confirmLabel?: string
}

const CancelImageModal: React.FC<SaveModalProps> = ({
    title,
    onClose,
    // onSubmit,
    confirmLabel,
}) => {
    // const [isSubmitting, setIsSubmitting] = useState(false)
    const router = useRouter();
    const handleConfirm = async () => {
        // setIsSubmitting(true)
        // await onSubmit()
        // setIsSubmitting(false)
        onClose()
        router.push('/ai-design-center/manage-assets');
    }

    return (
        <Modal
            onClose={onClose}
            title=""
            className="text-center"
            hideHeaderMargin={true}
            headerClassName="hidden"
        >
            <div className='relative'>
                <button
                    onClick={() => onClose()}
                    className='self-end bg-[#F4F5F6] p-2 rounded-[28px] absolute right-2'
                >
                    <svg
                        width='14'
                        height='14'
                        viewBox='0 0 14 14'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                    >
                        <path
                            fillRule='evenodd'
                            clipRule='evenodd'
                            d='M0.46967 0.46967C0.762563 0.176777 1.23744 0.176777 1.53033 0.46967L7 5.93934L12.4697 0.46967C12.7626 0.176777 13.2374 0.176777 13.5303 0.46967C13.8232 0.762563 13.8232 1.23744 13.5303 1.53033L8.06066 7L13.5303 12.4697C13.8232 12.7626 13.8232 13.2374 13.5303 13.5303C13.2374 13.8232 12.7626 13.8232 12.4697 13.5303L7 8.06066L1.53033 13.5303C1.23744 13.8232 0.762563 13.8232 0.46967 13.5303C0.176777 13.2374 0.176777 12.7626 0.46967 12.4697L5.93934 7L0.46967 1.53033C0.176777 1.23744 0.176777 0.762563 0.46967 0.46967Z'
                            fill='#363538'
                        />
                    </svg>
                </button>
            </div>
            <div className='flex flex-col items-center text-center px-4 py-10'>
                <h6 className={`text-[22px] font-semibold text-[#363636] leading-6`}>
                    {title}
                </h6>

                <p className={`mt-4 text-[14px] font-normal leading-5 text-[#5C6167]`}>
                    {confirmLabel}
                </p>

                <div className='mt-10 flex gap-2 w-full px-10'>
                    <button
                        onClick={() => onClose()}
                        className={`flex px-5 py-2 items-center justify-center gap-2 rounded-[48px] text-base font-medium leading-6 text-[#5C6167] disabled:opacity-50 border border-[#D3D6DA] w-full`}
                    >
                        <span>Close</span>
                    </button>
                    <Button
                        onClick={handleConfirm}
                        // disabled={isSubmitting}
                        className='rounded-[40px] bg-[#FE6434] py-3 text-white hover:bg-[#FE6434]/90 w-full'
                    >
                        {/* {isSubmitting ? (
                            <Loader className='animate-spin' />
                        ) : ( */}
                        Save
                        {/* )} */}
                    </Button>
                </div>
            </div>
        </Modal>
    )
}

export default CancelImageModal