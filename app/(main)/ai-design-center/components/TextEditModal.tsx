import React from 'react'
import Image from 'next/image'
import { Save } from 'lucide-react';
import { BoldIcon, ItalicIcon, UnderlineIcon, StrikethroughIcon, CaseIcon, ListNumberIcon, ListBulletIcon, AlignLeftIcon, AlignCenterIcon, AlignRightIcon } from '@/components/icons/TextEditIcons';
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
                  <BoldIcon fill={activeObject?.fontWeight === 'bold' && canvas?.getActiveObject() === activeObject ? '#FE6434' : '#FFFFFF'} />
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
                  <ItalicIcon fill={activeObject?.fontStyle === 'italic' && canvas?.getActiveObject() === activeObject ? '#FE6434' : '#FFFFFF'} /> 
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
                  <UnderlineIcon fill={activeObject?.underline && canvas?.getActiveObject() === activeObject ? '#FE6434' : '#FFFFFF'}  />
              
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
                  <StrikethroughIcon fill={activeObject?.linethrough && canvas?.getActiveObject() === activeObject ? '#FE6434' : '#FFFFFF'} />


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
                  <CaseIcon fill={activeObject?.isUppercase && canvas?.getActiveObject() === activeObject ? '#FE6434' : '#FFFFFF'} />
    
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
                    <AlignLeftIcon fill={isLeftAlignActive ? '#FE6434' : '#FFFFFF'} />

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
                    <AlignCenterIcon fill={isCenterAlignActive ? '#FE6434' : '#FFFFFF'} />
              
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
                    <AlignRightIcon fill={isRightAlignActive ? '#FE6434' : '#FFFFFF'} />
   
                  </button>
                </div>

                {/* List Controls */}
                <div className='flex flex-1 items-center justify-between gap-0 rounded-lg bg-gray-900'>
                  <button
                    onClick={() => setListStyle('number')}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${activeObject?.listStyle === 'number' ? 'bg-primary-900' : ''}`}
                  >
                    <ListNumberIcon fill={activeObject?.listStyle === 'number' ? '#FF6B00' : '#FFFFFF'} />

                  </button>
                  <button
                    onClick={() => setListStyle('bullet')}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${activeObject?.listStyle === 'bullet' ? 'bg-primary-900' : ''}`}
                  >
                    <ListBulletIcon fill={activeObject?.listStyle === 'bullet' ? '#FF6B00' : '#FFFFFF'} />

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
