'use client'

import Image from "next/image"
import { useRef, useState } from "react"
import { PromptInputOptions } from "../lib/types"
import { useCredits } from "@/context/credits-context/Credits-context"
import { useIsMobile } from '@/hooks/use-mobile'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { CREDIT_COSTS, Feature } from '../lib/constants'
import * as Select from '@radix-ui/react-select';

interface PromptInputProps {
  value: string
  onChange: (value: string) => void
  onGenerate: (options: PromptInputOptions) => void
}

// export default function PromptInput({
//   value,
//   onChange,
//   onGenerate
// }: PromptInputProps) {

//   const handleGenerate = () => {
//     if (value.trim()) {
//       onGenerate()
//     }
//   }
//   return (
//     <div className='mx-auto w-full'>
//       <div className='mx-auto rounded-[24px] bg-[#FFF5F2] px-8 py-10'>
//         <h2 className='mb-2 text-center text-[28px] font-semibold text-[#1E1E1E]'>
//           Describe your ideas and generate images
//         </h2>
//         <p className='mb-6 text-center text-base text-[#666666]'>
//           Transform your words into visual masterpieces: Leverage AI technology
//           to craft breathtaking images.
//         </p>
//         <div className='flex justify-center'>
//           <div className='flex w-full max-w-[800px] items-center rounded-full border border-[#E5E7EB] bg-white shadow-sm'>
//             <input
//               type='text'
//               value={value}
//               onChange={e => onChange(e.target.value)}
//               placeholder='Write your prompt to generate'
//               className='flex-grow rounded-l-full bg-transparent px-6 py-4 text-[#1E1E1E] placeholder-[#9CA3AF] focus:outline-none'
//               onKeyPress={(e) => {
//                 if (e.key === 'Enter' && value.trim()) {
//                   handleGenerate()
//                 }
//               }}
//             />
//             <button
//               onClick={onGenerate}
//               className='flex items-center gap-2 rounded-full bg-[#FE6434] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#e55a2f]'
//             >
//               <svg
//                 xmlns='http://www.w3.org/2000/svg'
//                 width='16'
//                 height='16'
//                 viewBox='0 0 16 16'
//                 fill='none'
//               >
//                 <path
//                   d='M5.31919 1.7878C5.09504 1.18206 4.23829 1.18206 4.01415 1.7878L3.70387 2.62631C3.6334 2.81675 3.48325 2.9669 3.29281 3.03737L2.45431 3.34764C1.84857 3.57179 1.84856 4.42854 2.45431 4.65268L3.29281 4.96296C3.48325 5.03343 3.6334 5.18358 3.70387 5.37402L4.01415 6.21252C4.23829 6.81826 5.09504 6.81827 5.31919 6.21252L5.62946 5.37402C5.69993 5.18358 5.85008 5.03343 6.04052 4.96296L6.87903 4.65268C7.48477 4.42854 7.48477 3.57179 6.87903 3.34764L6.04052 3.03737C5.85008 2.9669 5.69993 2.81675 5.62946 2.62631L5.31919 1.7878Z'
//                   fill='white'
//                 />
//                 <path
//                   d='M10.8901 5.51865C10.4699 4.38289 8.86347 4.38289 8.4432 5.51865L7.86143 7.09085C7.7293 7.44793 7.44776 7.72946 7.09068 7.86159L5.51849 8.44336C4.38273 8.86363 4.38273 10.47 5.51849 10.8903L7.09068 11.4721C7.44776 11.6042 7.7293 11.8857 7.86143 12.2428L8.44319 13.815C8.86346 14.9508 10.4699 14.9508 10.8901 13.815L11.4719 12.2428C11.604 11.8857 11.8856 11.6042 12.2427 11.4721L13.8148 10.8903C14.9506 10.47 14.9506 8.86363 13.8148 8.44336L12.2427 7.86159C11.8856 7.72946 11.604 7.44793 11.4719 7.09085L10.8901 5.51865Z'
//                   fill='white'
//                 />
//               </svg>
//               <span>Generate</span>
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

export default function PromptInput({
  value,
  onChange,
  onGenerate
}: PromptInputProps) {
  const isMobile = useIsMobile()
  const [activeTab, setActiveTab] = useState('');
  const [promptInputOptions, setPromptInputOptions] = useState<PromptInputOptions>({
    quality: 'Super',
    aspectRatio: '1:1',
    imagesCount: '1'
  });
  const selectRefs = useRef<{
    quality: HTMLSelectElement | null
    aspectRatio: HTMLSelectElement | null
    imagesCount: HTMLSelectElement | null
  }>({
    quality: null,
    aspectRatio: null,
    imagesCount: null
  })
  const { creditsSummary } = useCredits();

  const openSelect = (key: keyof typeof selectRefs.current) => {
    const el = selectRefs.current[key]
    if (el) {
      el.focus()
      el.click()
    }
  }

  function handleTab(tab: 'image' | 'social') {
    setActiveTab(tab)
    onChange('')
  }

  const handleGenerate = () => {
    if (isButtonDisabled) return
    if (activeTab === 'image') {
      onGenerate({
        quality: 'Super',
        aspectRatio: '1:1',
        imagesCount: '1'
      })
    } else {
      onGenerate(promptInputOptions)
    }
  }
  

  const isAIDisabled = !creditsSummary || creditsSummary.remaining === 0
  const isButtonDisabled = !value.trim() || isAIDisabled

  
  const getTotalCost = (activeTab: string, promptInputOptions: PromptInputOptions) => {
    let imagesCount = 1;
    let quality = 'Super';
    if (activeTab === 'image') {
      quality = promptInputOptions.quality;
      imagesCount = parseInt(promptInputOptions.imagesCount, 10);
    } else if (activeTab === 'social') {
      quality = promptInputOptions.quality;
      imagesCount = parseInt(promptInputOptions.imagesCount, 10);
    }
    const costPerImage = quality === 'Ultra'
      ? CREDIT_COSTS[Feature.IMAGE_GENERATION_ULTRA]
      : CREDIT_COSTS[Feature.IMAGE_GENERATION_SUPER];
    return costPerImage * imagesCount;
  }

  const aspectRatioOptions = [
    { label: 'Image Ratio 1:1', value: '1:1' },
    { label: 'Image Ratio 4:3', value: '4:3' },
    { label: 'Image Ratio 3:2', value: '3:2' },
    { label: 'Image Ratio 16:9', value: '16:9' },
    { label: 'Image Ratio 3:4', value: '3:4' },
    { label: 'Image Ratio 2:3', value: '2:3' }
  ];

  return (
    <div className='mx-auto w-full'>
      <div className={`mx-auto rounded-[24px] bg-[#FFF5F2] ${isMobile ? 'px-2 py-6' : 'px-8 py-12'}`}>
        <h2 className={`mb-2 text-center font-bold text-[#1D2126] ${isMobile ? 'text-[18px]' : 'text-[24px]'}`}>
          Let&apos;s create together today
        </h2>
        <p className={`mb-6 text-center text-base text-[#5C6167] ${isMobile ? '!text-[13px]' : 'text-[16px]'}`}>
          Transform your words into visual masterpieces: Leverage AI technology
          to craft breathtaking images.
        </p>
        <div className='mx-auto flex max-w-[800px] flex-col'>
          <div className='flex w-full items-center rounded-full border border-[#E5E7EB] bg-white shadow-sm'>
            <input
              type='text'
              value={value}
              onChange={e => onChange(e.target.value)}
              placeholder='Write your prompt to generate'
              className={`flex-grow w-full rounded-l-full bg-transparent text-[#1E1E1E] placeholder-[#9CA3AF] focus:outline-none ${isMobile ? 'text-[13px] px-2 py-4' : 'text-[16px] px-6 py-4'}`}
              onKeyPress={e => {
                if (e.key === 'Enter' && !isButtonDisabled) {
                  handleGenerate()
                }
              }}
            />
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={handleGenerate}
                    className={`flex items-center gap-2 rounded-full ${!isButtonDisabled
                      ? 'bg-[#FE6434] hover:bg-[#e55a2f]'
                      : 'cursor-not-allowed bg-[#FE6434]/50'
                      } mr-2 px-6 py-3 font-semibold text-white transition-colors`}
                    disabled={isButtonDisabled}
                  >
                    {!isMobile && (
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        width='16'
                        height='16'
                        viewBox='0 0 16 16'
                        fill='none'
                      >
                        <path
                          d='M5.31919 1.7878C5.09504 1.18206 4.23829 1.18206 4.01415 1.7878L3.70387 2.62631C3.6334 2.81675 3.48325 2.9669 3.29281 3.03737L2.45431 3.34764C1.84857 3.57179 1.84856 4.42854 2.45431 4.65268L3.29281 4.96296C3.48325 5.03343 3.6334 5.18358 3.70387 5.37402L4.01415 6.21252C4.23829 6.81826 5.09504 6.81827 5.31919 6.21252L5.62946 5.37402C5.69993 5.18358 5.85008 5.03343 6.04052 4.96296L6.87903 4.65268C7.48477 4.42854 7.48477 3.57179 6.87903 3.34764L6.04052 3.03737C5.85008 2.9669 5.69993 2.81675 5.62946 2.62631L5.31919 1.7878Z'
                          fill='white'
                        />
                        <path
                          d='M10.8901 5.51865C10.4699 4.38289 8.86347 4.38289 8.4432 5.51865L7.86143 7.09085C7.7293 7.44793 7.44776 7.72946 7.09068 7.86159L5.51849 8.44336C4.38273 8.86363 4.38273 10.47 5.51849 10.8903L7.09068 11.4721C7.44776 11.6042 7.7293 11.8857 7.86143 12.2428L8.44319 13.815C8.86346 14.9508 10.4699 14.9508 10.8901 13.815L11.4719 12.2428C11.604 11.8857 11.8856 11.6042 12.2427 11.4721L13.8148 10.8903C14.9506 10.47 14.9506 8.86363 13.8148 8.44336L12.2427 7.86159C11.8856 7.72946 11.604 7.44793 11.4719 7.09085L10.8901 5.51865Z'
                          fill='white'
                        />
                      </svg>
                    )}
                    <>
                      <span>Generate</span>
                      {!isMobile && (
                        <svg
                          xmlns='http://www.w3.org/2000/svg'
                          width='17'
                          height='16'
                          viewBox='0 0 17 16'
                          fill='none'
                        >
                          <path
                            d='M10.5 9.99984C10.5 12.209 8.70914 13.9998 6.5 13.9998C4.29086 13.9998 2.5 12.209 2.5 9.99984C2.5 7.7907 4.29086 5.99984 6.5 5.99984C8.70914 5.99984 10.5 7.7907 10.5 9.99984Z'
                            fill='white'
                          />
                          <path
                            d='M11.1261 10.6178C13.0378 10.3173 14.5 8.66264 14.5 6.6665C14.5 4.45736 12.7091 2.6665 10.5 2.6665C8.75637 2.6665 7.27331 3.78214 6.72572 5.33853C9.19822 5.45628 11.1667 7.49818 11.1667 9.99984C11.1667 10.2093 11.1529 10.4156 11.1261 10.6178Z'
                            fill='white'
                          />
                        </svg>
                      )}
                      {!isMobile && (
                        <span>
                          {getTotalCost(activeTab, promptInputOptions)}
                        </span>
                      )}
                    </>
                  </button>
                </TooltipTrigger>
                {isButtonDisabled && (
                  <TooltipContent
                    side='bottom'
                    className='rounded-md border-none text-sm font-normal shadow-lg'
                  >
                    Generating uses 1 Walter credit
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
          </div>
          <div className="flex w-full overflow-x-auto gap-2 items-center mt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {!activeTab && (
              <div className='flex gap-2 self-start'>
                <button
                  onClick={() => handleTab('image')}
                  className='text-nowrap rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-[#1E1E1E] max-md:text-[14px]'
                >
                  Image Generation
                </button>
                <button
                  onClick={() => handleTab('social')}
                  className='text-nowrap rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-[#1E1E1E] max-md:text-[14px]'
                >
                  Social Media Content
                </button>
              </div>
            )}
            {/* Image pill */}
            {activeTab === 'image' && (
                <>
                <div className='flex items-center rounded-full border border-[#E5E7EB] bg-[#FE6434] px-4 py-2'>
                  <span className='text-nowrap text-white'>
                    Image Generation
                  </span>
                  <button
                    onClick={() => {
                      onChange('')
                      setActiveTab('')
                    }}
                    className='ml-2 text-gray-400 hover:text-gray-600'
                  >
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='16'
                      height='16'
                      viewBox='0 0 16 16'
                      fill='none'
                    >
                      <path
                        d='M4.35355 3.64645C4.15829 3.45118 3.84171 3.45118 3.64645 3.64645C3.45118 3.84171 3.45118 4.15829 3.64645 4.35355L7.29289 8L3.64645 11.6464C3.45118 11.8417 3.45118 12.1583 3.64645 12.3536C3.84171 12.5488 4.15829 12.5488 4.35355 12.3536L8 8.70711L11.6464 12.3536C11.8417 12.5488 12.1583 12.5488 12.3536 12.3536C12.5488 12.1583 12.5488 11.8417 12.3536 11.6464L8.70711 8L12.3536 4.35355C12.5488 4.15829 12.5488 3.84171 12.3536 3.64645C12.1583 3.45118 11.8417 3.45118 11.6464 3.64645L8 7.29289L4.35355 3.64645Z'
                        fill='white'
                      />
                    </svg>
                  </button>
                </div>

                {/* Quality */}
                <div className='relative'>
                  <Select.Root
                    value={promptInputOptions.quality}
                    onValueChange={value =>
                      setPromptInputOptions(prev => ({
                        ...prev,
                        quality: value as PromptInputOptions['quality']
                      }))
                    }
                  >
                    <Select.Trigger className='flex w-full text-nowrap items-center justify-between rounded-full bg-white px-4 py-2 text-base text-[#1D2126] shadow-sm border border-[#E5E7EB] data-[state=open]:border-[#FE6434]'>
                      <span>
                        {promptInputOptions.quality}
                      </span>
                      <Image
                        src='/images/manage-assests-dropdown-icon.svg'
                        alt='AI Design Center Logo'
                        width={15}
                        height={15}
                        className='ml-2'
                        onClick={() => openSelect('quality')}
                      />
                    </Select.Trigger>
                    <Select.Content position="popper" className='z-50 mt-1 w-[100px] rounded-xl bg-white py-2 shadow-lg'>
                      {[{ label: 'Super', value: 'Super' }, { label: 'Ultra', value: 'Ultra' }].map(option => (
                        <Select.Item
                          key={option.value}
                          value={option.value}
                          className='flex cursor-pointer text-nowrap text-[#5C6167] flex-col rounded-lg px-4 py-2 text-base text-[#1D2126] hover:bg-[#FFF0EB]'
                        >
                          <span>{option.label}</span>
                        </Select.Item>
                      ))}
                    </Select.Content>
                  </Select.Root>
                </div>

                {/* aspectRatio */}
                <div className='relative'>
                  <Select.Root
                    value={promptInputOptions.aspectRatio}
                    onValueChange={value =>
                      setPromptInputOptions(prev => ({
                        ...prev,
                        aspectRatio: value as PromptInputOptions['aspectRatio']
                      }))
                    }
                  >
                    <Select.Trigger className='flex w-full  text-nowrap items-center justify-between rounded-full bg-white px-4 py-2 text-base text-[#1D2126] shadow-sm data-[state=open]:border data-[state=open]:border-[#FE6434]'>
                      <span>
                        {
                          aspectRatioOptions.find(
                            option =>
                              option.value === promptInputOptions.aspectRatio
                          )?.label
                        }
                      </span>
                      <Image
                        src='/images/manage-assests-dropdown-icon.svg'
                        alt='AI Design Center Logo'
                        width={15}
                        height={15}
                        className='ml-2'
                        onClick={() => openSelect('quality')}
                      />
                    </Select.Trigger>
                    <Select.Content position="popper" className='z-50 mt-2 w-[170px] rounded-xl bg-white py-2 shadow-lg'>
                      {aspectRatioOptions.map(option => (
                        <Select.Item
                          key={option.value}
                          value={option.value}
                          className='flex cursor-pointer text-[#5C6167] flex-col rounded-lg px-4 py-2 text-base text-[#1D2126] hover:bg-[#FFF0EB]'
                        >
                          <span>{option.label}</span>
                        </Select.Item>
                      ))}
                    </Select.Content>
                  </Select.Root>
                </div>
                {/* Images count */}
                <div className='relative'>
                  <Select.Root
                    value={promptInputOptions.imagesCount}
                    onValueChange={value =>
                      setPromptInputOptions(prev => ({
                        ...prev,
                        imagesCount: value as PromptInputOptions['imagesCount']
                      }))
                    }
                  >
                    <Select.Trigger className='flex w-full text-nowrap items-center justify-between rounded-full bg-white px-4 py-2 text-base text-[#1D2126] shadow-sm data-[state=open]:border data-[state=open]:border-[#FE6434]'>
                      <span>
                        {(() => {
                          const count = promptInputOptions.imagesCount;
                          switch (count) {
                            case '1': return '1 Image';
                            case '2': return '2 Images';
                            case '3': return '3 Images';
                            case '4': return '4 Images';
                            default: return `${count} Images`;
                          }
                        })()}
                      </span>
                      <Image
                        src='/images/manage-assests-dropdown-icon.svg'
                        alt='AI Design Center Logo'
                        width={15}
                        height={15}
                        className='ml-2'
                        onClick={() => openSelect('imagesCount')}
                      />
                    </Select.Trigger>
                    <Select.Content position="popper" className='z-50 mt-1 w-[110px] rounded-xl bg-white py-2 shadow-lg'>
                      {[{ label: '1 Image', value: '1' }, { label: '2 Images', value: '2' }, { label: '3 Images', value: '3' }, { label: '4 Images', value: '4' }].map(option => (
                        <Select.Item
                          key={option.value}
                          value={option.value}
                          className='flex cursor-pointer text-[#5C6167] flex-col rounded-lg px-4 py-2 text-base text-[#1D2126] hover:bg-[#FFF0EB]'
                        >
                          <span>{option.label}</span>
                        </Select.Item>
                      ))}
                    </Select.Content>
                  </Select.Root>
                </div>
              </>
            )}

            {/* Social Media pills + dropdowns */}
            {activeTab === 'social' && (
              <>
                <div className='flex items-center rounded-full border border-[#E5E7EB] bg-[#FE6434] px-4 py-2'>
                  <span className='text-nowrap text-white'>
                    Social Media Content
                  </span>
                  <button
                    onClick={() => {
                      onChange('')
                      setActiveTab('')
                    }}
                    className='ml-2 text-gray-400 hover:text-gray-600'
                  >
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='16'
                      height='16'
                      viewBox='0 0 16 16'
                      fill='none'
                    >
                      <path
                        d='M4.35355 3.64645C4.15829 3.45118 3.84171 3.45118 3.64645 3.64645C3.45118 3.84171 3.45118 4.15829 3.64645 4.35355L7.29289 8L3.64645 11.6464C3.45118 11.8417 3.45118 12.1583 3.64645 12.3536C3.84171 12.5488 4.15829 12.5488 4.35355 12.3536L8 8.70711L11.6464 12.3536C11.8417 12.5488 12.1583 12.5488 12.3536 12.3536C12.5488 12.1583 12.5488 11.8417 12.3536 11.6464L8.70711 8L12.3536 4.35355C12.5488 4.15829 12.5488 3.84171 12.3536 3.64645C12.1583 3.45118 11.8417 3.45118 11.6464 3.64645L8 7.29289L4.35355 3.64645Z'
                        fill='white'
                      />
                    </svg>
                  </button>
                </div>

                {/* Quality */}
                <div className='relative'>
                  <Select.Root
                    value={promptInputOptions.quality}
                    onValueChange={value =>
                      setPromptInputOptions(prev => ({
                        ...prev,
                        quality: value as PromptInputOptions['quality']
                      }))
                    }
                  >
                    <Select.Trigger className='flex w-full text-nowarp items-center justify-between rounded-full bg-white px-4 py-2 text-base text-[#1D2126] shadow-sm border border-[#E5E7EB] data-[state=open]:border-[#FE6434]'>
                      <span>
                        {promptInputOptions.quality}
                      </span>
                      <Image
                        src='/images/manage-assests-dropdown-icon.svg'
                        alt='AI Design Center Logo'
                        width={15}
                        height={15}
                        className='ml-2'
                        onClick={() => openSelect('quality')}
                      />
                    </Select.Trigger>
                    <Select.Content className='z-50 mt-1 w-[100px] rounded-xl bg-white py-2 shadow-lg'>
                      {[{ label: 'Super', value: 'Super' }, { label: 'Ultra', value: 'Ultra' }].map(option => (
                        <Select.Item
                          key={option.value}
                          value={option.value}
                          className='flex cursor-pointer text-[#5C6167] flex-col rounded-lg px-4 py-2 text-base text-[#1D2126] hover:bg-[#FFF0EB]'
                        >
                          <span>{option.label}</span>
                        </Select.Item>
                      ))}
                    </Select.Content>
                  </Select.Root>
                </div>

                {/* aspectRatio */}
                <div className='relative'>
                  <Select.Root
                    value={promptInputOptions.aspectRatio}
                    onValueChange={value =>
                      setPromptInputOptions(prev => ({
                        ...prev,
                        aspectRatio: value as PromptInputOptions['aspectRatio']
                      }))
                    }
                  >
                    <Select.Trigger className='flex w-full text-nowrap items-center justify-between rounded-full bg-white px-4 py-2 text-base text-[#1D2126] shadow-sm data-[state=open]:border data-[state=open]:border-[#FE6434]'>
                      <span>
                        {
                          aspectRatioOptions.find(
                            option =>
                              option.value === promptInputOptions.aspectRatio
                          )?.label
                        }
                      </span>
                      <Image
                        src='/images/manage-assests-dropdown-icon.svg'
                        alt='AI Design Center Logo'
                        width={15}
                        height={15}
                        className='ml-2'
                        onClick={() => openSelect('quality')}
                      />
                    </Select.Trigger>
                    <Select.Content className='z-50 mt-2 w-[170px] rounded-xl bg-white py-2 shadow-lg'>
                      {aspectRatioOptions.map(option => (
                        <Select.Item
                          key={option.value}
                          value={option.value}
                          className='flex cursor-pointer text-[#5C6167] flex-col rounded-lg px-4 py-2 text-base text-[#1D2126] hover:bg-[#FFF0EB]'
                        >
                          <span>{option.label}</span>
                        </Select.Item>
                      ))}
                    </Select.Content>
                  </Select.Root>
                </div>
                {/* Images count */}
                <div className='relative'>
                  <Select.Root
                    value={promptInputOptions.imagesCount}
                    onValueChange={value =>
                      setPromptInputOptions(prev => ({
                        ...prev,
                        imagesCount: value as PromptInputOptions['imagesCount']
                      }))
                    }
                  >
                    <Select.Trigger className='flex w-full text-nowrap items-center justify-between rounded-full bg-white px-4 py-2 text-base text-[#1D2126] shadow-sm data-[state=open]:border data-[state=open]:border-[#FE6434]'>
                      <span>
                        {(() => {
                          const count = promptInputOptions.imagesCount;
                          switch (count) {
                            case '1': return '1 Image';
                            case '2': return '2 Images';
                            case '3': return '3 Images';
                            case '4': return '4 Images';
                            default: return `${count} Images`;
                          }
                        })()}
                      </span>
                      <Image
                        src='/images/manage-assests-dropdown-icon.svg'
                        alt='AI Design Center Logo'
                        width={15}
                        height={15}
                        className='ml-2'
                        onClick={() => openSelect('imagesCount')}
                      />
                    </Select.Trigger>
                    <Select.Content className='z-50 mt-1 w-[110px] rounded-xl bg-white py-2 shadow-lg'>
                      {[{ label: '1 Image', value: '1' }, { label: '2 Images', value: '2' }, { label: '3 Images', value: '3' }, { label: '4 Images', value: '4' }].map(option => (
                        <Select.Item
                          key={option.value}
                          value={option.value}
                          className='flex cursor-pointer text-[#5C6167] flex-col rounded-lg px-4 py-2 text-base text-[#1D2126] hover:bg-[#FFF0EB]'
                        >
                          <span>{option.label}</span>
                        </Select.Item>
                      ))}
                    </Select.Content>
                  </Select.Root>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
