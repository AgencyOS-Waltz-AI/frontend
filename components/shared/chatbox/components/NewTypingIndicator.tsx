import Image from 'next/image'

export const TypingIndicator = () => (
  <div className='flex items-start gap-3'>
    <div className='flex h-8 w-8 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-blue-400 to-purple-500'>
      <Image
        src='/images/walter-logo.png'
        alt='AI'
        width={30}
        height={30}
        className='flex-shrink-0'
        loading='eager'
      />
    </div>
    <div className='rounded-2xl bg-transparent px-4 py-3 text-gray-900'>
      <div className='flex items-center gap-1.5'>
        <div
          className='h-2 w-2 animate-bounce rounded-full bg-white'
          style={{ animationDelay: '0ms' }}
        ></div>
        <div
          className='h-2 w-2 animate-bounce rounded-full bg-white'
          style={{ animationDelay: '150ms' }}
        ></div>
        <div
          className='h-2 w-2 animate-bounce rounded-full bg-white'
          style={{ animationDelay: '300ms' }}
        ></div>
      </div>
    </div>
  </div>
)
