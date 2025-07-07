'use client'

import * as React from 'react'
import Image from 'next/image'
import landingCardPlaceholder from '@/public/images/landingCardPlaceholder.png'
import Button from '@/components/ui/Button'
import { useRouter } from 'next/navigation'
import { useCRM } from '@/context/crm-context/CRMContext'
import { PenLine, Trash2 } from 'lucide-react'
import { useIsMobile } from '@/hooks/use-mobile'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'

interface ITemplateCardProps {
  title?: string
  imageUrl?: string | null
  id: string
  setId?: (id: string) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setSelectedTemplate?: (template: any) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any
  templatePage?: boolean,
  hideActions?: boolean
}

export default function TemplateCard({
  title,
  imageUrl,
  id,
  setId,
  setSelectedTemplate,
  data,
  templatePage = false,
  hideActions
}: ITemplateCardProps) {
  const [isHovered, setIsHovered] = React.useState(false)
  const navigate = useRouter()
  const { crmDispatch } = useCRM()
  const isMobile = useIsMobile()

  return (
    <div className='w-full rounded-lg border border-[#EDEDED]'>
      <div
        className='relative z-0 mb-4 min-h-44 w-full overflow-hidden rounded-lg'
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title || 'N/A'}
            fill
            // sizes='191px'
            className='object-cotnain object-center'
            style={{
              width: '100%',
              height: '100%'
            }}
          />
        ) : (
          <Image
            src={landingCardPlaceholder.src}
            alt={title || 'N/A'}
            fill
            sizes='191px'
            className='object-cover object-center'
            style={{
              width: '100%',
              height: '100%'
            }}
          />
        )}
        {!hideActions && (isHovered || isMobile) && (
          <div className='absolute inset-0 flex items-center justify-center bg-black bg-opacity-20'>
            <div className='relative flex w-full flex-col items-center justify-center space-y-2 px-2'>
              {templatePage && (
                <div className='absolute right-1 top-[-33px] z-10'>
                  <Button
                    variant={'ghost'}
                    size={'sm'}
                    onClick={() => {
                      crmDispatch({
                        type: 'SET_IS_SHOWING_TEMPLATE_DELETE_MODAL',
                        payload: true
                      })
                      setId?.(id)
                    }}
                    className='flex h-8 w-8 items-center justify-center rounded-full bg-white/80 p-0 text-[#5C6167] hover:bg-white hover:text-red-500'
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              )}
              <Button
                variant={'cta'}
                size={'cta'}
                onClick={() => {
                  crmDispatch({
                    type: 'SET_CAMPAIGN_TEMPLATE_TYPE',
                    payload: data.type
                  })
                  crmDispatch({
                    type: 'SET_IS_SHOWING_COPILOT_SIDEBAR',
                    payload: false
                  })
                  navigate.push(`/crm/builder/${id}`)
                }}
                className='flex w-44 flex-grow items-center justify-center gap-2 bg-[#FE6434] px-4 py-2 text-white duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:text-white'
              >
                Preview
              </Button>
              {
                templatePage ? <Button
                  variant={'cta'}
                  size={'cta'}
                  onClick={() => {
                    crmDispatch({
                      type: 'SET_IS_SHOWING_TEMPLATE_RENAME_MODAL',
                      payload: true
                    })
                    crmDispatch({
                      type: 'SET_TEMP_RENAME',
                      payload: data?.name
                    })

                    setId?.(id)
                    setSelectedTemplate?.(data)
                  }}
                  className='flex w-44 flex-grow items-center justify-center gap-2 bg-white px-4 py-2 text-[#5C6167] duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:text-white'
                >
                  Edit
                </Button>
                  :
                  <Button
                    variant={'cta'}
                    size={'cta'}
                    onClick={() => {
                      navigate.push(`/crm/email-campaigns/campaign-form/${id}`)
                    }}
                    className='flex w-44 flex-grow items-center justify-center gap-2 bg-white px-4 py-2 text-[#5C6167] duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:text-white'
                  >
                    Apply
                  </Button>
              }
            </div>
          </div>
        )}
      </div>
      <div className='my-2 flex items-start justify-between px-4 text-center'>
        {title && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger className="overflow-hidden">
                <p className='whitespace-wrap line-clamp-2 break-words text-left text-xs font-semibold text-[#646363] sm:text-sm md:text-base lg:text-lg'>
                  {title}
                </p>
              </TooltipTrigger>
              <TooltipContent>
                <p>{title}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
        {!hideActions && (
          <>
            {!templatePage &&
              <div className='group relative cursor-pointer text-[#646363] self-center'>
                <Image
                  src={'/images/dots-v.svg'}
                  alt='dots'
                  width={20}
                  height={20}
                />
                <div className='absolute right-0 z-10 mt-0 hidden w-40 whitespace-nowrap rounded-md bg-white py-2 text-xs shadow-lg group-hover:block 2xl:text-sm'>
                  <div
                    onClick={() => {
                      crmDispatch({
                        type: 'SET_IS_SHOWING_TEMPLATE_RENAME_MODAL',
                        payload: true
                      })
                      crmDispatch({
                        type: 'SET_TEMP_RENAME',
                        payload: data?.name
                      })

                      setId?.(id)
                      setSelectedTemplate?.(data)
                    }}
                    className='flex h-8 items-center space-x-2 px-4 hover:bg-[#FFCFC0] 2xl:h-10'
                  >
                    <PenLine size={20} />
                    <div>Rename</div>
                  </div>
                  {/* <div 
              onClick={() => handleCopyToClipboard(row?.original?.id)}
              className='flex h-8 items-center space-x-2 px-4 hover:bg-white 2xl:h-10'>
                <Copy size={20} />
                <div>Copy</div>
              </div> */}
                  <div
                    onClick={() => {
                      crmDispatch({
                        type: 'SET_IS_SHOWING_TEMPLATE_DELETE_MODAL',
                        payload: true
                      })
                      setId?.(id)
                    }}
                    className='flex h-8 items-center space-x-2 px-4 hover:bg-[#FFCFC0] 2xl:h-10'
                  >
                    <Trash2 size={20} />
                    <div>Delete</div>
                  </div>
                </div>
              </div>
            }
          </>
        )}
      </div>
    </div>
  )
}
