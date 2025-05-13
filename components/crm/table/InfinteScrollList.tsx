import { useRef, useEffect, ReactNode } from 'react'

type Props = {
  children: ReactNode
  onLoadMore: () => void
  hasMore: boolean
  //   isLoading?: boolean;
  /** e.g. 'h-40' for a fixed height of 10rem */
  height?: string
  thresholdPx?: number
  isInitialLoading?: boolean
}

export function InfiniteScrollList({
  children,
  onLoadMore,
  hasMore,
  //   isLoading,
  height = 'h-40',
  thresholdPx = 50,
  isInitialLoading
}: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    function handle() {
      //   console.log('scrollTop:', el?.scrollTop, 'scrollHeight:', el?.scrollHeight);
      if (
        hasMore &&
        !isInitialLoading &&
        el &&
        el.scrollTop + el.clientHeight >= el.scrollHeight - thresholdPx
      ) {
        console.log('load more!');
        onLoadMore()
      }
    }

    el.addEventListener('scroll', handle)
    return () => el.removeEventListener('scroll', handle)
  }, [hasMore, isInitialLoading, onLoadMore, thresholdPx])

  return (
    <div ref={ref} className={`${height} overflow-y-auto border`}>
      {children}
      {isInitialLoading && (
        <div className='flex items-center justify-center flex-col'>
          <div className='h-12 w-12 animate-spin rounded-full border-b-2 border-t-2 border-blue-500'></div>
          <h4>Searching...</h4>
        </div>
      )}
    </div>
  )
}
