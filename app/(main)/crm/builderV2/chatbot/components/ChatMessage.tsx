import { BrandRepositoryResponse } from '@/lib/brand-repo-services'
import { Message } from '../types'
import { HeroVariantsGrid } from './HeroVariants'
import Image from 'next/image'
import ReactMarkdown from 'react-markdown'
import { Repo } from '@/components/shared/chatbox/types'
import RepositorySelect from '@/components/shared/chatbox/components/RepositorySelect'
import SkipRepoSelection from '@/components/shared/chatbox/components/SkipRepoSelectino'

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
  selectedVariantId?: number
  isDefaultFlow?: boolean
  
  onChoiceSelect?: (choice: { id: number; text: string }) => void;
  
  repos?: Repo[];
  onRepoSelect?: (repo: Repo) => void;
  onRepoIgnore?: () => void;
  selectedRepoId?: string;
  
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  heroVariants,
  onVariantSelect,
  selectedVariantId,
  isDefaultFlow,
  repos,
  onRepoSelect,
  onRepoIgnore,
  selectedRepoId
}) => {
  return (
    <div
      className={`mb-4 flex items-start gap-2 ${
        message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      <div
        className={`flex flex-shrink-0 items-center justify-center rounded-full p-1.5 ${
          message.sender === 'user'
            ? 'bg-[#EAF0FF]'
            : isDefaultFlow
              ? 'bg-[#1E1E1E]'
              : 'bg-[#2E6CFF]'
        }`}
      >
        <Image
          src={
            message.sender === 'user'
              ? '/images/user.svg'
              : isDefaultFlow
                ? '/images/orange-AI.svg'
                : '/images/AI.svg'
          }
          alt={message.sender === 'user' ? 'User' : 'AI'}
          width={25}
          height={25}
          className='flex-shrink-0'
        />
      </div>
      <div
        className={`max-w-full rounded-lg px-4 py-2 ${
          message.sender === 'user'
            ? isDefaultFlow
              ? 'bg-[#1E1E1E] text-white'
              : 'bg-[#2E6CFF] text-white'
            : isDefaultFlow
              ? 'bg-[#1E1E1E] text-white'
              : 'bg-[#F3F4F6] text-gray-900'
        }`}
      >
        <ReactMarkdown>{message.text}</ReactMarkdown>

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


        {message.sender === 'bot' &&
          message?.repos &&
          message?.repos?.length > 0 && (
            <div className='mt-5 grid grid-cols-2 gap-2'>
              {repos?.map((repo) => (
                <RepositorySelect
                  key={repo.id}
                  repo={repo}
                  colors={repo?.colors}
                  onSelect={onRepoSelect!}
                  isSelected={repo.id === selectedRepoId}
                />
              ))}
              <SkipRepoSelection
                onSkip={onRepoIgnore!}
                label='Skip Repo Selection'
              />
            </div>
          )}

          

        {message.sender === 'bot' && heroVariants && (
          <div className='mt-4'>
            <HeroVariantsGrid
              variants={message.showVariants ? heroVariants : null}
              onSelect={onVariantSelect!}
              selectedId={selectedVariantId}
            />
          </div>
        )}
      </div>
    </div>
  )
}
