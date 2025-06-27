import React from 'react'
import Image from 'next/image'
import { Save } from 'lucide-react';
import { Canvas } from 'fabric'


// interface AspectRatio {
//   id: string
//   label: string
//   value: string
//   w: number
//   h: number
// }

interface TextEditModalProps {
  onFontChange: (value: string) => void
  onClose: () => void
  fontSize: number
  onFontSizeChange: (value: number) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  activeObject: any,
  canvas: Canvas | null
  lineHeight: number
  onLineHeightChange: (value: number) => void
  charSpacing: number
  onCharspacingChange: (value: number) => void
  toggleTextStyle: (
    style: 'bold' | 'italic' | 'underline' | 'strikethrough' | 'case'
  ) => void
  setTextAlign: (text: 'left' | 'center' | 'right') => void
  setListStyle: (value: 'bullet' | 'number') => void
  textColor: string
  handleTextColor: (value: string) => void
}

export default function TextEditModal({
  onFontChange,
  onClose,
  fontSize,
  onFontSizeChange,
  activeObject,
  canvas,
  lineHeight,
  onLineHeightChange,
  charSpacing,
  onCharspacingChange,
  toggleTextStyle,
  setTextAlign,
  setListStyle,
  textColor,
  handleTextColor
}: TextEditModalProps) {

  const isLeftAlignActive =
    activeObject?.textAlign === 'left' &&
    canvas?.getActiveObject() === activeObject;

  const isCenterAlignActive =
    activeObject?.textAlign === 'center' &&
    canvas?.getActiveObject() === activeObject;

  const isRightAlignActive =
    activeObject?.textAlign === 'right' &&
    canvas?.getActiveObject() === activeObject;

  return (
    <div className='mb-2 rounded-[20px] border border-gray-500 bg-gray-800 p-4'>
      <div className='mb-4 flex items-center justify-between'>
        <h2 className='text-gray-40 font-semibold'>Add Text</h2>
        <button onClick={onClose} className='text-gray-400 hover:text-white'>
          <Image
            src='/images/cross.svg'
            alt='Close'
            width={24}
            height={24}
            className='cursor-pointer'
          />
        </button>
      </div>{' '}
      <div className='max-h-[300px] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
        <div className='flex flex-col gap-6'>
          {/* Aspect Ratio */}
          <div className='flex flex-col gap-4'>
            <div>
              <p className='text-sm font-normal text-white'>
                From here you can add texts to your image. You can ask Walter to
                generate it for you.
              </p>
            </div>
            <div className='grid'>
              {/* <div className='absolute left-[10px] top-[150px] h-[484px] w-[326px] gap-4 rounded-[8px] bg-white px-4 pb-6 pt-3 shadow-lg'> */}
              {/* Header */}

              {/* <div className='flex justify-end'>
                    <button
                      onClick={onClose}
                      className='self-end'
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
                  </div> */}
              {/* <div className='relative'>
                    <div className='my-4 flex h-[100px] w-[294px] items-center rounded-[16px] bg-[#F6F6F6]'>
                      <div className='h-[100px] w-[100px]'>
                        <Image
                          src='/images/add-text-image.png'
                          alt='Add Text'
                          width={100}
                          height={100}
                          className='h-full w-full rounded-l-[16px] object-cover'
                        />
                      </div>
                      <div className='px-3'>
                        <h3 className='text-base font-semibold text-black'>
                          Add & Edit Text
                        </h3>
                        <p className='text-sm text-gray-500'>
                          Easily place text on your image and tweak it however you
                          like.
                        </p>
                      </div>
                    </div>
                  </div> */}

              {/* Font Family */}
              <div className='mb-2'>
                <select
                  className='w-full rounded-lg bg-gray-900 p-2.5 text-white'
                  onChange={e => onFontChange(e.target.value)}
                  defaultValue='Inter'
                >
                  <option value='Inter'>Inter</option>
                  <option value='Arial'>Arial</option>
                  <option value='Times New Roman'>Times New Roman</option>
                  <option value='Courier New'>Courier New</option>
                  <option value='Georgia'>Georgia</option>
                  <option value='Comic Sans MS'>Comic Sans MS</option>
                  <option value='Trebuchet MS'>Trebuchet MS</option>
                  <option value='Verdana'>Verdana</option>
                  <option value='Roboto'>Roboto</option>
                  <option value='Lato'>Lato</option>
                  <option value='Open Sans'>Open Sans</option>
                  <option value='Poppins'>Poppins</option>
                  <option value='Montserrat'>Montserrat</option>
                  <option value='Playfair Display'>Playfair Display</option>
                  <option value='Raleway'>Raleway</option>
                </select>
              </div>

              {/* Text Controls */}
              <div className='mb-2 flex h-[40px] w-full items-center gap-2'>
                {/* Font Size */}
                <div className='flex h-[40px] flex-1 items-center gap-1 rounded-lg bg-gray-900 px-2 min-w-0'>
                  <button
                    className='text-gray-0 hover:text-gray-600'
                    onClick={() => onFontSizeChange(Math.max(10, fontSize - 1))} // Minimum font size is 10
                  >
                    −
                  </button>
                  <input
                    type='number'
                    value={fontSize}
                    className='text-gray-0 w-full min-w-0 bg-gray-900 text-center focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none'
                    readOnly
                  />
                  <button
                    className='text-gray-0 hover:text-white'
                    onClick={() =>
                      onFontSizeChange(Math.min(100, fontSize + 1))
                    } // Maximum font size is 100
                  >
                    +
                  </button>
                </div>

                {/* Line Height */}
                <div className='flex h-[40px] flex-1 items-center gap-1 rounded-lg bg-gray-900 px-2 min-w-0'>
                  <span className='text-gray-0'>↕</span>
                  <input
                    type='number'
                    value={lineHeight}
                    step='0.1'
                    className='text-gray-0 w-full min-w-0 bg-gray-900 text-center focus:outline-none'
                    onChange={e => {
                      const newHeight = Number(e.target.value)
                      onLineHeightChange(newHeight)
                    }}
                  />
                </div>

                {/* Letter Spacing */}
                <div className='flex h-[40px] flex-1 items-center gap-1 rounded-lg bg-gray-900 px-2 min-w-0'>
                  <span className='text-gray-0'>↔</span>
                  <input
                    type='number'
                    value={charSpacing}
                    step={1}
                    className='text-gray-0 w-full min-w-0 bg-gray-900 text-center focus:outline-none'
                    onChange={e => {
                      const newSpacing = Number(e.target.value)
                      onCharspacingChange(newSpacing)
                    }}
                  />
                </div>
              </div>

              {/* Text Style Controls */}

              <div className='mb-2  w-full flex h-[40px] w-[294px] items-center justify-between rounded-lg bg-gray-900'>
                <button
                  onClick={() => toggleTextStyle('bold')}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-base font-bold ${
                    activeObject?.fontWeight === 'bold' &&
                    canvas?.getActiveObject() === activeObject
                      ? 'bg-primary-900'
                      : ''
                    }`}
                >
                  <svg
                    width='20'
                    height='20'
                    viewBox='0 0 20 20'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      fillRule='evenodd'
                      clipRule='evenodd'
                      d='M10.8335 2.70801H5.8335C5.48832 2.70801 5.2085 2.98783 5.2085 3.33301V16.6663C5.2085 17.0115 5.48832 17.2913 5.8335 17.2913H10.8335C13.0196 17.2913 14.7918 15.5191 14.7918 13.333C14.7918 11.9334 14.0655 10.7035 12.9692 9.99968C14.0655 9.29581 14.7918 8.0659 14.7918 6.66634C14.7918 4.48021 13.0196 2.70801 10.8335 2.70801ZM10.8335 10.6247L6.4585 10.6247L6.4585 16.0413H10.8335C12.3293 16.0413 13.5418 14.8288 13.5418 13.333C13.5418 11.8372 12.3293 10.6247 10.8335 10.6247ZM10.8335 9.37467C12.3293 9.37467 13.5418 8.16211 13.5418 6.66634C13.5418 5.17057 12.3293 3.95801 10.8335 3.95801L6.4585 3.95801L6.4585 9.37467L10.8335 9.37467Z'
                      fill={activeObject?.fontWeight === 'bold' && canvas?.getActiveObject() === activeObject ? '#FE6434' : '#FFFFFF'}                    />
                  </svg>
                </button>
                <button
                  onClick={() => toggleTextStyle('italic')}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-base italic ${
                    activeObject?.fontStyle === 'italic' &&
                    canvas?.getActiveObject() === activeObject
                      ? 'bg-primary-900'
                      : ''
                    }`}
                >
                  <svg
                    width='20'
                    height='20'
                    viewBox='0 0 20 20'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M8.33317 2.70801C7.98799 2.70801 7.70817 2.98783 7.70817 3.33301C7.70817 3.67819 7.98799 3.95801 8.33317 3.95801H10.1252L8.61477 16.0413H6.6665C6.32133 16.0413 6.0415 16.3212 6.0415 16.6663C6.0415 17.0115 6.32133 17.2913 6.6665 17.2913H11.6665C12.0117 17.2913 12.2915 17.0115 12.2915 16.6663C12.2915 16.3212 12.0117 16.0413 11.6665 16.0413H9.87449L11.3849 3.95801H13.3332C13.6783 3.95801 13.9582 3.67819 13.9582 3.33301C13.9582 2.98783 13.6783 2.70801 13.3332 2.70801H8.33317Z'
                      fill={activeObject?.fontStyle === 'italic' && canvas?.getActiveObject() === activeObject ? '#FE6434' : '#FFFFFF'}
                    />
                  </svg>
                </button>
                <button
                  onClick={() => toggleTextStyle('underline')}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-base underline ${
                    activeObject?.underline &&
                    canvas?.getActiveObject() === activeObject
                      ? 'bg-primary-900'
                      : ''
                    }`}
                >
                  <svg
                    width='14'
                    height='16'
                    viewBox='0 0 14 16'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M3.45817 1.33301C3.45817 0.98783 3.17835 0.708008 2.83317 0.708008C2.48799 0.708008 2.20817 0.98783 2.20817 1.33301V8.83301C2.20817 11.4794 4.35347 13.6247 6.99984 13.6247C9.6462 13.6247 11.7915 11.4794 11.7915 8.83301V1.33301C11.7915 0.98783 11.5117 0.708008 11.1665 0.708008C10.8213 0.708008 10.5415 0.98783 10.5415 1.33301V8.83301C10.5415 10.789 8.95585 12.3747 6.99984 12.3747C5.04383 12.3747 3.45817 10.789 3.45817 8.83301V1.33301Z'
                      fill={activeObject?.underline && canvas?.getActiveObject() === activeObject ? '#FE6434' : '#FFFFFF'}                    />
                    <path
                      d='M1.1665 14.0413C0.821326 14.0413 0.541504 14.3212 0.541504 14.6663C0.541504 15.0115 0.821326 15.2913 1.1665 15.2913H12.8332C13.1783 15.2913 13.4582 15.0115 13.4582 14.6663C13.4582 14.3212 13.1783 14.0413 12.8332 14.0413H1.1665Z'
                      fill={activeObject?.underline && canvas?.getActiveObject() === activeObject ? '#FE6434' : '#FFFFFF'}                    />
                  </svg>
                </button>
                <button
                  onClick={() => toggleTextStyle('strikethrough')}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-base line-through ${
                    activeObject?.linethrough &&
                    canvas?.getActiveObject() === activeObject
                      ? 'bg-primary-900'
                      : ''
                    }`}
                >
                  <svg
                    width='16'
                    height='16'
                    viewBox='0 0 16 16'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M3.20843 4.66634C3.20843 2.48021 4.98064 0.708008 7.16676 0.708008H10.3034C11.6821 0.708008 12.9425 1.48698 13.5591 2.72017C13.7135 3.0289 13.5883 3.40432 13.2796 3.55869C12.9709 3.71306 12.5954 3.58792 12.4411 3.27918C12.0362 2.46948 11.2086 1.95801 10.3034 1.95801H7.16676C5.67099 1.95801 4.45843 3.17057 4.45843 4.66634C4.45843 5.50402 4.83874 6.25288 5.43611 6.74967H3.80039C3.42511 6.14455 3.20843 5.43075 3.20843 4.66634Z'
                      fill={activeObject?.linethrough && canvas?.getActiveObject() === activeObject ? '#FE6434' : '#FFFFFF'}                    />
                    <path
                      d='M10.5641 9.24967H12.1998C12.5751 9.8548 12.7918 10.5686 12.7918 11.333C12.7918 13.5191 11.0196 15.2913 8.83343 15.2913H5.69682C4.31808 15.2913 3.05767 14.5124 2.44108 13.2792C2.28671 12.9704 2.41185 12.595 2.72059 12.4407C3.02932 12.2863 3.40474 12.4114 3.55911 12.7202C3.96396 13.5299 4.79154 14.0413 5.69682 14.0413H8.83343C10.3292 14.0413 11.5418 12.8288 11.5418 11.333C11.5418 10.4953 11.1615 9.74647 10.5641 9.24967Z'
                      fill={activeObject?.linethrough && canvas?.getActiveObject() === activeObject ? '#FE6434' : '#FFFFFF'}                    />
                    <path
                      d='M1.3335 7.37467C0.988318 7.37467 0.708496 7.6545 0.708496 7.99967C0.708496 8.34485 0.988318 8.62467 1.3335 8.62467H14.6668C15.012 8.62467 15.2918 8.34485 15.2918 7.99967C15.2918 7.6545 15.012 7.37467 14.6668 7.37467H1.3335Z'
                      fill={activeObject?.linethrough && canvas?.getActiveObject() === activeObject ? '#FE6434' : '#FFFFFF'}                    />
                  </svg>
                </button>
                <button
                  onClick={() => toggleTextStyle('case')}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-base ${
                    activeObject?.isUppercase &&
                    canvas?.getActiveObject() === activeObject
                      ? 'bg-primary-900'
                      : ''
                    }`}
                >
                  <svg
                    width='20'
                    height='20'
                    viewBox='0 0 20 20'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      fillRule='evenodd'
                      clipRule='evenodd'
                      d='M8.07652 5.23687C7.77006 4.2661 6.3963 4.26609 6.08983 5.23687L4.14477 11.3982L2.73992 15.6364C2.63131 15.964 2.80888 16.3177 3.13653 16.4263C3.46418 16.5349 3.81783 16.3573 3.92643 16.0297L5.1907 12.2156H8.97566L10.2399 16.0297C10.3485 16.3573 10.7022 16.5349 11.0298 16.4263C11.3575 16.3177 11.535 15.964 11.4264 15.6364L10.0216 11.3983L8.07652 5.23687ZM7.08318 6.24249L8.57422 10.9656H5.59214L7.08318 6.24249Z'
                      fill={activeObject?.isUppercase && canvas?.getActiveObject() === activeObject ? '#FE6434' : '#FFFFFF'}                    />
                    <path
                      fillRule='evenodd'
                      clipRule='evenodd'
                      d='M13.0802 11.5609C13.3663 10.8456 14.0286 10.5767 14.7126 10.6312C15.0552 10.6586 15.3543 10.7677 15.5504 10.9042C15.7513 11.0441 15.7746 11.1552 15.7746 11.1943V11.6183C15.0737 11.5864 14.2245 11.6256 13.4944 11.8355C12.9951 11.9791 12.4739 12.2243 12.1201 12.6578C11.7395 13.1241 11.6217 13.7223 11.7901 14.3969C11.9456 15.02 12.242 15.5154 12.6997 15.8182C13.1578 16.1212 13.6838 16.1693 14.1736 16.0856C14.7123 15.9934 15.263 15.7347 15.7746 15.3862V15.4955C15.7746 15.8407 16.0544 16.1205 16.3996 16.1205C16.7448 16.1205 17.0246 15.8407 17.0246 15.4955V11.1943C17.0246 10.604 16.6646 10.1568 16.2645 9.87828C15.8597 9.59646 15.3401 9.4273 14.8119 9.38519C13.7544 9.30088 12.4668 9.72873 11.9196 11.0967C11.7914 11.4172 11.9473 11.7809 12.2678 11.9091C12.5883 12.0373 12.952 11.8814 13.0802 11.5609ZM13.8398 13.0368C14.4229 12.8692 15.1575 12.8374 15.7746 12.8698V13.7789C15.1622 14.3666 14.4864 14.7639 13.9628 14.8535C13.6918 14.8998 13.5119 14.8567 13.3894 14.7757C13.2664 14.6943 13.1073 14.5126 13.0028 14.0941C12.9161 13.7466 12.9912 13.5674 13.0885 13.4482C13.2127 13.2961 13.4545 13.1476 13.8398 13.0368Z'
                      fill={activeObject?.isUppercase && canvas?.getActiveObject() === activeObject ? '#FE6434' : '#FFFFFF'}                    />
                  </svg>
                </button>
              </div>

              {/* Text Alignment and List Controls */}
              <div className='mb-2 flex h-[40px] w-full gap-2'>
                {/* Text Alignment */}
                <div className='flex flex-1 items-center justify-center gap-1 rounded-lg bg-gray-900'>
                  <button
                    onClick={() => setTextAlign('left')}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                      isLeftAlignActive
                        ? 'bg-primary-900'
                        : ''
                      }`}
                  >
                    <svg
                      width='21'
                      height='20'
                      viewBox='0 0 21 20'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M2.0415 4.16699C2.0415 3.82181 2.32133 3.54199 2.6665 3.54199H17.6665C18.0117 3.54199 18.2915 3.82181 18.2915 4.16699C18.2915 4.51217 18.0117 4.79199 17.6665 4.79199H2.6665C2.32133 4.79199 2.0415 4.51217 2.0415 4.16699Z'
                        fill={isLeftAlignActive ? '#FE6434' : '#FFFFFF'}
                      />
                      <path
                        d='M2.0415 10.0003C2.0415 9.65515 2.32133 9.37533 2.6665 9.37533H12.6665C13.0117 9.37533 13.2915 9.65515 13.2915 10.0003C13.2915 10.3455 13.0117 10.6253 12.6665 10.6253H2.6665C2.32133 10.6253 2.0415 10.3455 2.0415 10.0003Z'
                        fill={isLeftAlignActive ? '#FE6434' : '#FFFFFF'}
                      />
                      <path
                        d='M2.6665 15.2087C2.32133 15.2087 2.0415 15.4885 2.0415 15.8337C2.0415 16.1788 2.32133 16.4587 2.6665 16.4587H14.3332C14.6783 16.4587 14.9582 16.1788 14.9582 15.8337C14.9582 15.4885 14.6783 15.2087 14.3332 15.2087H2.6665Z'
                        fill={isLeftAlignActive ? '#FE6434' : '#FFFFFF'}
                      />
                    </svg>
                  </button>
                  <button
                    onClick={() => setTextAlign('center')}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                      // activeObject?.textAlign === 'center' ? 'bg-[#EAF0FF]' : ''
                      isCenterAlignActive
                        ? 'bg-primary-900'
                        : ''
                      }`}
                  >
                    <svg
                      width='21'
                      height='20'
                      viewBox='0 0 21 20'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M2.0415 4.16699C2.0415 3.82181 2.32133 3.54199 2.6665 3.54199H17.6665C18.0117 3.54199 18.2915 3.82181 18.2915 4.16699C18.2915 4.51217 18.0117 4.79199 17.6665 4.79199H2.6665C2.32133 4.79199 2.0415 4.51217 2.0415 4.16699Z'
                        fill={isCenterAlignActive ? '#FE6434' : '#FFFFFF'}
                      />
                      <path
                        d='M2.0415 10.0003C2.0415 9.65515 2.32133 9.37533 2.6665 9.37533H12.6665C13.0117 9.37533 13.2915 9.65515 13.2915 10.0003C13.2915 10.3455 13.0117 10.6253 12.6665 10.6253H2.6665C2.32133 10.6253 2.0415 10.3455 2.0415 10.0003Z'
                        fill={isCenterAlignActive ? '#FE6434' : '#FFFFFF'}
                      />
                      <path
                        d='M2.6665 15.2087C2.32133 15.2087 2.0415 15.4885 2.0415 15.8337C2.0415 16.1788 2.32133 16.4587 2.6665 16.4587H14.3332C14.6783 16.4587 14.9582 16.1788 14.9582 15.8337C14.9582 15.4885 14.6783 15.2087 14.3332 15.2087H2.6665Z'
                        fill={isCenterAlignActive ? '#FE6434' : '#FFFFFF'}
                      />
                    </svg>
                  </button>
                  <button
                    onClick={() => setTextAlign('right')}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                      // activeObject?.textAlign === 'right' ? 'bg-[#EAF0FF]' : ''
                      isRightAlignActive
                        ? 'bg-primary-900'
                        : ''
                      }`}
                  >
                    <svg
                      width='21'
                      height='20'
                      viewBox='0 0 21 20'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M2.0415 4.16699C2.0415 3.82181 2.32133 3.54199 2.6665 3.54199H17.6665C18.0117 3.54199 18.2915 3.82181 18.2915 4.16699C18.2915 4.51217 18.0117 4.79199 17.6665 4.79199H2.6665C2.32133 4.79199 2.0415 4.51217 2.0415 4.16699Z'
                        fill={isRightAlignActive ? '#FE6434' : '#FFFFFF'}
                      />
                      <path
                        d='M2.0415 10.0003C2.0415 9.65515 2.32133 9.37533 2.6665 9.37533H12.6665C13.0117 9.37533 13.2915 9.65515 13.2915 10.0003C13.2915 10.3455 13.0117 10.6253 12.6665 10.6253H2.6665C2.32133 10.6253 2.0415 10.3455 2.0415 10.0003Z'
                        fill={isRightAlignActive ? '#FE6434' : '#FFFFFF'}
                      />
                      <path
                        d='M2.6665 15.2087C2.32133 15.2087 2.0415 15.4885 2.0415 15.8337C2.0415 16.1788 2.32133 16.4587 2.6665 16.4587H14.3332C14.6783 16.4587 14.9582 16.1788 14.9582 15.8337C14.9582 15.4885 14.6783 15.2087 14.3332 15.2087H2.6665Z'
                        fill={isRightAlignActive ? '#FE6434' : '#FFFFFF'}
                      />
                    </svg>
                  </button>
                </div>

                {/* List Controls */}
                <div className='flex flex-1 items-center justify-between gap-0 rounded-lg bg-gray-900'>
                  <button
                    onClick={() => setListStyle('number')}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${activeObject?.listStyle === 'number' ? 'bg-primary-900' : ''}`}
                  >
                    <svg
                      width='18'
                      height='17'
                      viewBox='0 0 18 17'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M2.6192 4.04096V0.101562H1.83632L0.861091 0.719017V1.45765L1.76323 0.892134H1.78631V4.04096H2.6192Z'
                        fill={activeObject?.listStyle === 'number' ? '#FF6B00' : '#FFFFFF'}
                      />
                      <path
                        d='M6.41936 3.20763L16.4194 3.20762C16.7645 3.20762 17.0444 2.9278 17.0444 2.58262C17.0444 2.23745 16.7645 1.95762 16.4194 1.95762L6.41936 1.95763C6.07418 1.95763 5.79436 2.23745 5.79436 2.58262C5.79436 2.9278 6.07418 3.20763 6.41936 3.20763Z'
                        fill={activeObject?.listStyle === 'number' ? '#FF6B00' : '#FFFFFF'}
                      />
                      <path
                        d='M6.41936 9.04096L16.4194 9.04096C16.7645 9.04096 17.0444 8.76113 17.0444 8.41596C17.0444 8.07078 16.7645 7.79096 16.4194 7.79096L6.41936 7.79096C6.07418 7.79096 5.79436 8.07078 5.79436 8.41596C5.79436 8.76114 6.07418 9.04096 6.41936 9.04096Z'
                        fill={activeObject?.listStyle === 'number' ? '#FF6B00' : '#FFFFFF'}
                      />
                      <path
                        d='M16.4194 14.8743L6.41936 14.8743C6.07418 14.8743 5.79436 14.5945 5.79436 14.2493C5.79436 13.9041 6.07418 13.6243 6.41936 13.6243L16.4194 13.6243C16.7645 13.6243 17.0444 13.9041 17.0444 14.2493C17.0444 14.5945 16.7645 14.8743 16.4194 14.8743Z'
                        fill={activeObject?.listStyle === 'number' ? '#FF6B00' : '#FFFFFF'}
                      />
                      <path
                        d='M0.488666 9.87429V9.27415L1.89092 7.97576C2.01018 7.86035 2.1102 7.75648 2.19099 7.66415C2.27306 7.57182 2.33526 7.48142 2.37757 7.39293C2.41989 7.30317 2.44105 7.20635 2.44105 7.10248C2.44105 6.98707 2.41476 6.88769 2.36219 6.80433C2.30961 6.7197 2.2378 6.65494 2.14675 6.61006C2.0557 6.56389 1.95247 6.54081 1.83706 6.54081C1.71652 6.54081 1.61137 6.56517 1.5216 6.6139C1.43184 6.66263 1.36259 6.73252 1.31386 6.82357C1.26513 6.91462 1.24077 7.02297 1.24077 7.14864H0.450195C0.450195 6.89089 0.508543 6.66712 0.625237 6.47733C0.741931 6.28754 0.905431 6.14071 1.11574 6.03684C1.32604 5.93297 1.56841 5.88104 1.84283 5.88104C2.12495 5.88104 2.37052 5.93105 2.57955 6.03107C2.78985 6.12981 2.95335 6.26703 3.07005 6.44271C3.18674 6.61839 3.24509 6.81972 3.24509 7.0467C3.24509 7.19545 3.21559 7.34228 3.15661 7.48719C3.0989 7.63209 2.99567 7.79303 2.84692 7.96999C2.69816 8.14568 2.4885 8.35662 2.21792 8.60284L1.64279 9.16643V9.19336H3.29702V9.87429H0.488666Z'
                        fill={activeObject?.listStyle === 'number' ? '#FF6B00' : '#FFFFFF'}
                      />
                      <path
                        d='M1.17729 16.03C1.4017 16.1288 1.65753 16.1782 1.94478 16.1782C2.23972 16.1782 2.50132 16.1281 2.72958 16.0281C2.95784 15.9281 3.13673 15.7909 3.26625 15.6165C3.39705 15.4421 3.46181 15.2427 3.46052 15.0183C3.46181 14.7733 3.38615 14.5694 3.23355 14.4066C3.08223 14.2424 2.86166 14.1418 2.57185 14.1046V14.0738C2.79242 14.0341 2.9713 13.9404 3.10852 13.793C3.24701 13.6455 3.31562 13.4615 3.31433 13.2409C3.31562 13.0332 3.25919 12.846 3.14506 12.6792C3.03222 12.5113 2.87385 12.3779 2.66995 12.2792C2.46606 12.1804 2.22818 12.131 1.95632 12.131C1.68703 12.131 1.4453 12.1804 1.23115 12.2792C1.01828 12.3766 0.849008 12.5119 0.723337 12.685C0.597666 12.8581 0.532907 13.0582 0.52906 13.2852H1.32733C1.33117 13.1851 1.36131 13.0979 1.41773 13.0236C1.47416 12.9492 1.54917 12.8921 1.64279 12.8524C1.7364 12.8113 1.83963 12.7908 1.95247 12.7908C2.06404 12.7908 2.1615 12.812 2.24485 12.8543C2.32949 12.8966 2.39489 12.9556 2.44105 13.0313C2.4885 13.1056 2.51222 13.1922 2.51222 13.2909C2.51222 13.3948 2.48529 13.4858 2.43143 13.5641C2.37757 13.641 2.30192 13.7013 2.20446 
                          13.7449C2.10828 13.7885 1.99736 13.8103 1.87169 13.8103H1.50429V14.422H1.87169C2.02044 14.422 2.14867 14.445 2.25639 14.4912C2.36539 14.5374 2.44875 14.6015 2.50645 14.6836C2.56544 14.7644 2.59493 14.8573 2.59493 14.9625C2.59493 15.0663 2.56736 15.158 2.51222 15.2375C2.45708 15.317 2.38078 15.3792 2.28332 15.4241C2.18586 15.469 2.07366 15.4914 1.9467 15.4914C1.82488 15.4914 1.71524 15.4716 1.61778 15.4318C1.52032 15.3921 1.4421 15.3363 1.38311 15.2645C1.3254 15.1914 1.29398 15.1067 1.28886 15.0106H0.450195C0.454042 15.2401 0.520084 15.4427 0.648319 15.6184C0.777837 15.7928 0.954161 15.93 1.17729 16.03Z'
                          fill={activeObject?.listStyle === 'number' ? '#FF6B00' : '#FFFFFF'}
                          />
                    </svg>
                  </button>
                  <button
                    onClick={() => setListStyle('bullet')}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${activeObject?.listStyle === 'bullet' ? 'bg-primary-900' : ''}`}
                  >
                    <svg
                      width='21'
                      height='20'
                      viewBox='0 0 21 20'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M3.48324 5.62467C4.28865 5.62467 4.94157 4.97176 4.94157 4.16634C4.94157 3.36093 4.28865 2.70801 3.48324 2.70801C2.67782 2.70801 2.0249 3.36093 2.0249 4.16634C2.0249 4.97176 2.67782 5.62467 3.48324 5.62467Z'
                        fill={activeObject?.listStyle === 'bullet' ? '#FF6B00' : '#FFFFFF'}
                      />
                      <path
                        d='M7.85824 4.79134L17.8582 4.79134C18.2034 4.79134 18.4832 4.51152 18.4832 4.16634C18.4832 3.82116 18.2034 3.54134 17.8582 3.54134L7.85824 3.54134C7.51306 3.54134 7.23324 3.82117 7.23324 4.16634C7.23324 4.51152 7.51306 4.79134 7.85824 4.79134Z'
                        fill={activeObject?.listStyle === 'bullet' ? '#FF6B00' : '#FFFFFF'}
                      />
                      <path
                        d='M7.85824 10.6247L17.8582 10.6247C18.2034 10.6247 18.4832 10.3449 18.4832 9.99967C18.4832 9.6545 18.2034 9.37467 17.8582 9.37467L7.85824 9.37468C7.51306 9.37468 7.23324 9.6545 7.23324 9.99967C7.23324 10.3449 7.51306 10.6247 7.85824 10.6247Z'
                        fill={activeObject?.listStyle === 'bullet' ? '#FF6B00' : '#FFFFFF'}
                      />
                      <path
                        d='M17.8582 16.458L7.85824 16.458C7.51306 16.458 7.23324 16.1782 7.23324 15.833C7.23324 15.4878 7.51306 15.208 7.85824 15.208L17.8582 15.208C18.2034 15.208 18.4832 15.4878 18.4832 15.833C18.4832 16.1782 18.2034 16.458 17.8582 16.458Z'
                        fill={activeObject?.listStyle === 'bullet' ? '#FF6B00' : '#FFFFFF'}
                      />
                      <path
                        d='M4.94157 15.833C4.94157 16.6384 4.28865 17.2913 3.48324 17.2913C2.67782 17.2913 2.0249 16.6384 2.0249 15.833C2.0249 15.0276 2.67782 14.3747 3.48324 14.3747C4.28865 14.3747 4.94157 15.0276 4.94157 15.833Z'
                        fill={activeObject?.listStyle === 'bullet' ? '#FF6B00' : '#FFFFFF'}
                      />
                      <path
                        d='M3.48324 11.458C4.28865 11.458 4.94157 10.8051 4.94157 9.99967C4.94157 9.19426 4.28865 8.54134 3.48324 8.54134C2.67782 8.54134 2.0249 9.19426 2.0249 9.99967C2.0249 10.8051 2.67782 11.458 3.48324 11.458Z'
                        fill={activeObject?.listStyle === 'bullet' ? '#FF6B00' : '#FFFFFF'}
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Color Picker */}
              <div className='flex h-[40px] w-full items-center justify-between rounded-[8px] bg-gray-900 px-1'>
                <div className='flex items-center gap-2 pl-[4px]'>
                  <input
                    type='color'
                    value={textColor}
                    onChange={e => handleTextColor(e.target.value)}
                    className='h-6 w-6 cursor-pointer rounded-lg'
                  />
                  <input
                    type='text'
                    value={textColor}
                    className='text-gray-0 border-none bg-transparent text-sm outline-none'
                    onChange={e => handleTextColor(e.target.value)}
                  />
                </div>
                <div className='flex items-center gap-2'>
                  <div className='h-5 w-[1px] bg-gray-200'></div>
                  <span className='text-gray-0 pr-2 font-medium'>100%</span>
                </div>
              </div>

              <div className='flex space-x-4 justify-end mt-5'>
                <button className='rounded-2xl bg-gray-900 px-4 py-2 text-sm font-medium text-gray-0 hover:bg-gray-900' onClick={() => {
                 if (canvas) {
                  const activeObject = canvas.getActiveObject();
                  if (activeObject) {
                    canvas.remove(activeObject);
                    canvas.renderAll();
                  }
                }
                  onClose();
                }}>
                  Cancel
                </button>

                <button className='flex items-center rounded-2xl bg-primary-500 px-4 py-2 text-sm font-medium text-white gap-1' onClick={onClose}>
                    <Save size={15}/>
                  Save
                </button>
              </div>
            </div>
            {/* </div> */}
          </div>
        </div>
      </div>
    </div>
  )
}
