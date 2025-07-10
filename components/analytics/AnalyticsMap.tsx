import { Info } from 'lucide-react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { useIsMobile } from '@/hooks/use-mobile'
import { MainLoader } from '../ui/loading_'
import { NotFound } from '../ui/not-found'

const AnalyticsMap = ({
  type,
  name,
  identifier,
  iframes,
  isFetching,
  path,
  showExploreButton = true
}: {
  type: string
  name: string
  path: string
  identifier: string
  iframes: { [key: string]: string }
  isFetching: boolean
  showExploreButton?: boolean
}) => {
  const params = useParams()
  const isMobile = useIsMobile()

  const iframeContainerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const defaultHeatmapWidth = 1350
  const isHeatmap = identifier === 'heat_map'

  useEffect(() => {
    if (isHeatmap && iframeContainerRef.current) {
      const containerWidth = iframeContainerRef.current.clientWidth
      setScale(containerWidth / defaultHeatmapWidth)
    }
  }, [isHeatmap])

  const getIframeUrl = (url: string) => {
    if (!url) return ''
    const urlObj = new URL(url)
    // Only add widget parameter for heatmaps
    if (isHeatmap) {
      urlObj.searchParams.set('widget', '1')
    }
    return urlObj.toString()
  }

  const getIframeStyles = () => {
    if (isHeatmap) {
      return {
        maxWidth: `${defaultHeatmapWidth}px`,
        height: '100vh',
        border: 'none',
        // transform: `scale(${scale})`,
        transformOrigin: 'top left'
      }
    }

    return {
      width: '100%',
      height: '100%',
      border: 'none'
    }
  }

  const getExploreLink = () => {
    const basePath = `/subaccount/${params.subaccountId}/landings/${params.landingId}/analytics`
    return `${basePath}/${path}`
  }

  return (
    <div
      ref={isHeatmap ? iframeContainerRef : null}
      className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'
    >
      <div className='border-slate-250 -mx-4 mb-4 flex items-center gap-2 border-b px-4 pb-4'>
        <div className='flex w-full items-center justify-between'>
          <div className='flex items-center'>
            <div className='mr-2 flex items-center gap-2'>
              <Image
                src={`/images/${type}.svg`}
                alt='Regional Map Icon'
                width={48}
                height={48}
                className='text-slate-600'
              />
              <h3 className='font-semibold capitalize text-slate-700'>
                {name}
              </h3>
            </div>
            {/* <Info /> */}
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div
                    role='button'
                    tabIndex={0}
                    onClick={e => {
                      if (isMobile) {
                        e.preventDefault()
                        const tooltip =
                          e.currentTarget.parentElement?.querySelector(
                            '[role="tooltip"]'
                          )
                        if (tooltip) {
                          const currentState =
                            tooltip.getAttribute('data-state')
                          tooltip.setAttribute(
                            'data-state',
                            currentState === 'open' ? 'closed' : 'open'
                          )
                        }
                      }
                    }}
                    className='cursor-pointer'
                  >
                    <Info />
                  </div>
                </TooltipTrigger>
                <TooltipContent
                  side='bottom'
                  align='center'
                  variant='custom'
                  onPointerDown={e => isMobile && e.preventDefault()}
                  onPointerDownOutside={e => {
                    if (isMobile) {
                      e.preventDefault()
                      const tooltip = e.target as HTMLElement
                      tooltip.setAttribute('data-state', 'closed')
                    }
                  }}
                >
                  <p>
                    {name === 'Heatmaps'
                      ? 'See where users click, scroll, and engage the most to improve page usability and layout.'
                      : 'Analyze user traffic by region to tailor content and marketing strategies for different audiences.'}
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>

          {showExploreButton && path && (
            <Link
              href={getExploreLink()}
              className='rounded-md px-4 py-2 text-blue-600 hover:bg-blue-50'
            >
              Explore
            </Link>
          )}
        </div>
      </div>
      <div
        className="w-full h-full"
      >
        {isFetching ? (
          <div className='flex h-full w-full items-center justify-center'>
            <MainLoader />
          </div>
        ) : iframes[identifier] ? (
          <div className='flex sm:h-full w-full items-center justify-cente overflow-hidden rounded-md border border-slate-200 bg-slate-50'>
            <iframe
              id='widgetIframe'
              src={getIframeUrl(iframes[identifier])}
              style={getIframeStyles()}
              allowFullScreen
              loading='lazy'
              className="w-full max-w-full overflow-hidden"
            ></iframe>{' '}
          </div>
        ) : (
          <div className='flex sm:h-full w-full items-center justify-center'>
            <NotFound />
          </div>
        )}
      </div>
    </div>
  )
}

export default AnalyticsMap
