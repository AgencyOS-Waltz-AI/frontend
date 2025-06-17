import Link from 'next/link'
import Image from 'next/image'

interface BackDropProps {
  description: string
  buttonText: string
  linkRoute: string
  onButtonClick?: () => void
}

export default function BackDrop({
  description,
  buttonText,
  linkRoute,
  onButtonClick
}: BackDropProps) {
  return (
    <div className='fixed inset-0 z-[999] flex flex-col items-center justify-center bg-black/80 p-4 md:hidden'>
      <div className='text-center'>
        <div className='mx-auto mb-4 h-16 w-16'>
          <Image
            src='/images/small-size.svg'
            alt='Small size icon'
            width={64}
            height={64}
            className='h-full w-full'
          />
        </div>
        <p className='mb-6 text-lg text-white'>{description}</p>
        <Link href={linkRoute}>
          <button
            onClick={onButtonClick}
            className='inline-flex items-center justify-center rounded-full bg-[#FE6434] px-8 py-3 text-lg font-medium text-white transition-colors hover:bg-[#FE6434]'
          >
            {buttonText}
          </button>
        </Link>
      </div>
    </div>
  )
}
