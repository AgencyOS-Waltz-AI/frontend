interface ThreadHistoryPopupProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  threads: any[]
  onSelectThread: (threadId: string) => void
  onClose: () => void
}
export const ThreadHistoryPopup: React.FC<ThreadHistoryPopupProps> = ({
  threads,
  onSelectThread,
  onClose
}) => {
  // Add this console log to debug
  // console.log('ThreadHistoryPopup rendered with threads:', threads)

  return (
    <div className='absolute right-0 top-16 z-50 max-h-[80vh] w-80 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg'>
      <div className='flex items-center justify-between border-b bg-gray-50 p-3'>
        <h3 className='font-medium text-gray-700'>
          Chat History ({threads.length})
        </h3>
        <button onClick={onClose} className='text-gray-400 hover:text-gray-600'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='16'
            height='16'
            fill='currentColor'
            viewBox='0 0 16 16'
          >
            <path d='M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z' />
          </svg>
        </button>
      </div>

      <div className='max-h-[60vh] overflow-y-auto p-2'>
        {!threads || threads.length === 0 ? (
          <div className='py-8 text-center text-gray-500'>
            No conversation history
          </div>
        ) : (
          threads.map(thread => (
            <div
              key={thread.threadId}
              onClick={() => onSelectThread(thread.threadId)}
              className='cursor-pointer rounded-md border-b border-gray-100 p-3 transition-colors hover:bg-gray-50'
            >
              <div className='truncate font-medium text-gray-800'>
                {thread.threadTitle || 'Untitled'}
              </div>
              <div className='mt-1 text-xs text-gray-500'>
                {new Date(thread.createdAt).toLocaleDateString()} at{' '}
                {new Date(thread.createdAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
              <div className='mt-1 truncate text-xs text-gray-400'>
                {thread.messages.length} messages
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
