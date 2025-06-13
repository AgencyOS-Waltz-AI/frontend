import { Message, Repo } from '../types'
import { HeroVariantsGrid } from './HeroVariants'
import { InfoIcon } from 'lucide-react'
import Image from 'next/image'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import ReactMarkdown from 'react-markdown'
import BrandKitCard from '@/components/brands-kit/cards/brandkit-card'
import RepositorySelect from './RepositorySelect'
import SkipRepoSelection from './SkipRepoSelectino'

interface ChatMessageProps {
  message: Message
  heroVariants?: Array<{
    id: number
    description: string
    html: string
  }> | null
  onVariantSelect?: (variant: {
    id: number
    description: string
    html: string
  }) => void
  onRepoSelect?: (variant: Repo) => void
  onRepoIgnore?:() => void,
  selectedVariantId?: number
  selectedRepoId?: string
  onChoiceSelect?: (choice: { id: number; text: string }) => void
  repos?: Repo[]
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  heroVariants,
  onVariantSelect,
  selectedVariantId,
  onChoiceSelect,
  repos,
  onRepoSelect,
  selectedRepoId,
  onRepoIgnore
}) => {
  return (
    <div
      className={`mb-4 flex items-start gap-3 ${
        message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      <div
        className={`flex h-8 w-8 flex-shrink-0 items-center justify-center overflow-hidden rounded-full ${
          message.sender === 'user' ? 'bg-white bg-opacity-80' : ''
        }`}
      >
        <Image
          src={
            message.sender === 'user'
              ? '/images/user.svg'
              : '/images/walter-logo.png'
          }
          alt={message.sender === 'user' ? 'User' : 'AI'}
          width={30}
          height={30}
          className='flex-shrink-0'
        />
      </div>
      <div
        className={`max-w-[80%] rounded-2xl ${message.sender === 'user' ? 'px-4 py-3' : 'py-[5px]'} ${
          message.sender === 'user' ? 'bg-white bg-opacity-10 text-white' : ''
        }`}
      >
        <p
          className={`text-[16px] font-normal ${message.sender !== 'user' && 'text-white'}`}
        >
          {message.text}
        </p>

        {message.sender === 'bot' &&
          message.choices &&
          message.choices.length > 0 && (
            <div className='mt-3 flex flex-col gap-2'>
              {message.choices.map(choice => (
                <div key={choice.id} className='relative'>
                  <button
                    onClick={() => onChoiceSelect?.(choice)}
                    className='group relative flex h-[40px] w-full cursor-pointer items-center justify-between rounded-xl bg-white px-4 py-2 text-left shadow-sm transition-all hover:shadow-md'
                  >
                    <div className='flex items-center gap-2'>
                      <span className='mx-2 text-[16px] font-semibold text-gray-900'>
                        {choice.text}
                      </span>

                      {choice.tooltip && (
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className='flex items-center gap-1 rounded-[8px] border border-[#FE6434] px-1 transition-colors'>
                                <Image
                                  src='/images/CreditsIconFill.svg'
                                  alt='Credits Image'
                                  width={15}
                                  height={15}
                                  className='h-[15px] w-[15px] object-cover'
                                />

                                <span className='text-[14px] font-medium text-[#FE6434]'>
                                  {
                                    choice.tooltip
                                      .split(':')[1]
                                      .trim()
                                      .split(' ')[0]
                                  }
                                </span>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent
                              side='bottom'
                              align='center'
                              className='rounded-lg bg-[#1E1E1E] px-4 py-2 text-sm text-white'
                            >
                              <div className='whitespace-nowrap text-center'>
                                <p className='font-medium'>{choice.text}</p>
                                <p>{choice.tooltip}</p>
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      )}
                    </div>
                    {choice.description && (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className='ml-2'>
                              <InfoIcon className='h-4 w-4 text-gray-400' />
                            </div>
                          </TooltipTrigger>
                          <TooltipContent
                            side='right'
                            className='max-w-[300px] rounded-md border border-gray-200 bg-white p-2 text-sm text-gray-500 shadow-lg'
                          >
                            <p>{choice.description || choice.tooltip}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}

        {message?.images && message?.images.length > 0 && (
          <div className='mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3'>
            {message.images.map((image, index) => (
              <div key={index} className='group relative'>
                <div className='relative aspect-square w-full'>
                  <Image
                    src={image.url}
                    alt={`Generated image ${index + 1}`}
                    fill
                    className='rounded-lg object-cover'
                  />
                  {image.actionButton && (
                    <div className='absolute inset-0 flex items-center justify-center rounded-lg bg-black/20 opacity-0 transition-all duration-200 group-hover:opacity-100'>
                      <button
                        onClick={image.actionButton.onClick}
                        className='flex h-[44px] w-[65px] items-center justify-center gap-[10px] rounded-[8px] bg-white p-[10px] text-[#2E6CFF] shadow-md transition-colors hover:bg-gray-100'
                      >
                        {image.actionButton.text}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Existing hero variants section */}
        {/* {message.sender === 'bot' && heroVariants && (
          <div className="mt-4">
            <HeroVariantsGrid 
              variants={message.showVariants ? heroVariants : null} 
              onSelect={onVariantSelect!}
              selectedId={selectedVariantId}
            />
          </div>
        )} */}

        {message.sender === 'bot' &&
          message?.repos &&
          message?.repos?.length > 0 && (
            <div className='mt-5 grid grid-cols-2 gap-2'>
              {repos?.map(repo => (
                <RepositorySelect
                  key={repo.id}
                  repo={repo}
                  onSelect={onRepoSelect!}
                  isSelected={repo.id === selectedRepoId}
                  colors={repo.colors ?? []}
                />
              ))}
              <SkipRepoSelection onSkip={onRepoIgnore!}  label='Skip Repo Selection'/>
            </div>
          )}

        {message.sender === 'bot' ? (
          heroVariants ? (
            <div className='mt-4'>
              <HeroVariantsGrid
                variants={message.showVariants ? heroVariants : null}
                onSelect={onVariantSelect!}
                selectedId={selectedVariantId}
              />
            </div>
          ) : message.variants ? (
            <HeroVariantsGrid
              variants={message.variants}
              onSelect={onVariantSelect!}
              selectedId={selectedVariantId}
            />
          ) : (
            ''
          )
        ) : (
          ''
        )}
      </div>
    </div>
  );
};
