/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useRef, useState } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { InputShadcnui } from '@/components/ui/InputShadcnui'
import { LabelShadcnui } from '@/components/ui/LabelShadcnui'
import {
  AlignCenter,
  AlignHorizontalJustifyCenterIcon,
  AlignHorizontalJustifyEndIcon,
  AlignHorizontalJustifyStart,
  AlignHorizontalSpaceAround,
  AlignHorizontalSpaceBetween,
  AlignJustify,
  AlignLeft,
  AlignRight,
  AlignVerticalJustifyCenter,
  AlignVerticalJustifyStart,
  Braces,
  CaseSensitive,
  ChevronsLeftRightIcon,
  Code,
  Image as ImageIcon,
  LucideImageDown,
  Pin,
  SquareDashed,
  History
  // Loader
} from 'lucide-react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useBuilder } from '@/providers/builder/builder-provider'
import { Slider } from '@/components/ui/slider'
import { defaultHeadingFontSize, HeaderLevel } from '@/types/projectTypes'
import { createClient } from '@/utils/supabase/client'
import { v4 as uuid } from 'uuid'
import {
  inter,
  roboto,
  dmSans,
  lora,
  poppins,
  openSans,
  merriweather
} from '@/app/fonts'
import Button from '@/components/ui/Button'
import imageSettings from '@/public/images/imageSettings.png'
import Image from 'next/image'

// Helper to construct margin and padding keys
const marginPaddingKeys = (prefix: string, side: string) =>
  `${prefix}${side.charAt(0).toUpperCase() + side.slice(1)}`

const fontOptions = [
  { label: 'Inter', value: inter.style.fontFamily },
  { label: 'Roboto', value: roboto.style.fontFamily },
  { label: 'DM Sans', value: dmSans.style.fontFamily },
  { label: 'Lora', value: lora.style.fontFamily },
  { label: 'Poppins', value: poppins.style.fontFamily },
  { label: 'Open Sans', value: openSans.style.fontFamily },
  { label: 'Merriweather', value: merriweather.style.fontFamily }
]

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
type Props = {}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const SettingsTab = (props: Props) => {
  const { state, dispatch } = useBuilder()
  const [showMarginInput, setShowMarginInput] = useState<
    Record<string, boolean>
  >({
    top: false,
    bottom: false,
    left: false,
    right: false
  })
  const [showPaddingInput, setShowPaddingInput] = useState<
    Record<string, boolean>
  >({
    top: false,
    bottom: false,
    left: false,
    right: false
  })
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isLoading, setisLoading] = useState(false)
  const imageUploaderRef = useRef<HTMLInputElement>(null)
  const urlRegex = /^(https?:\/\/)/i

  // const [showWidthInput, setShowWidthInput] = useState(false)
  // const [showHeightInput, setShowHeightInput] = useState(false)

  // Function to toggle visibility of margin and padding inputs
  const toggleMarginInput = (side: string) => {
    setShowMarginInput(prev => ({ ...prev, [side]: !prev[side] }))
  }

  const togglePaddingInput = (side: string) => {
    setShowPaddingInput(prev => ({ ...prev, [side]: !prev[side] }))
  }

  // // Function to toggle width input visibility
  // const toggleWidthInput = () => {
  //   setShowWidthInput(prev => !prev)
  // }

  // // Function to toggle height input visibility
  // const toggleHeightInput = () => {
  //   setShowHeightInput(prev => !prev)
  // }

  // Helper function to handle input changes for X, Y, W, H
  const handlePositionSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    const updateValue = value || '0px'

    // Update state for positioning or size
    dispatch({
      type: 'UPDATE_ELEMENT',
      payload: {
        elementDetails: {
          ...state.builder.selectedElement,
          styles: {
            ...state.builder.selectedElement.styles,
            [id]: updateValue
          } as Partial<Record<string, string>>
        }
      }
    })
  }

  const typeName = React.useMemo(
    () => state.builder.selectedElement.name,
    [state.builder.selectedElement.name]
  )

  const uploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      try {
        setisLoading(true)
        const uid = uuid()
        const file = e.target.files[0]
        const supabase = createClient()
        const { data } = await supabase.auth.getUser()
        const filename = `public/${data?.user?.id}/${file?.type?.split('/')?.[0]}/${file?.name}_${uid}`
        const { error: uploadError } = await supabase.storage
          .from('Media')
          .upload(`${filename}`, file, {
            cacheControl: '3600'
          })

        if (!uploadError) {
          const { data: signedUrlData, error: signedUrlError } =
            await supabase.storage
              .from('Media')
              .createSignedUrl(`${filename}`, 300)

          if (!signedUrlError) {
            dispatch({
              type: 'UPDATE_ELEMENT',
              payload: {
                elementDetails: {
                  ...state.builder.selectedElement,
                  content: {
                    src: signedUrlData.signedUrl
                  }
                }
              }
            })
            imageUploaderRef.current!.value = ''
          }
        }
      } catch (error: any) {
        console.log(error?.message)
      } finally {
        setisLoading(false)
      }
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleFontFamilyChange = (value: string) => {
    dispatch({
      type: 'UPDATE_ELEMENT',
      payload: {
        elementDetails: {
          ...state.builder.selectedElement,
          styles: {
            ...state.builder.selectedElement.styles,
            fontFamily: value
          }
        }
      }
    })
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleOnChanges = (e: any) => {
    const styleSettings = e.target.id
    // eslint-disable-next-line prefer-const
    let value = e.target.value

    if (styleSettings === 'backgroundImage') {
      if (!urlRegex.test(value) && value) {
        value = ''
        e.target.value = ''
        return
      }
    }
    const styleObject = {
      [styleSettings]: value
    }

    dispatch({
      type: 'UPDATE_ELEMENT',
      payload: {
        elementDetails: {
          ...state.builder.selectedElement,
          styles: {
            ...state.builder.selectedElement.styles,
            ...styleObject
          }
        }
      }
    })
  }

  // Handle header level changes
  // const handleHeaderLevelChange = (value: string) => {
  //   if (!Array.isArray(state.builder.selectedElement.content)) {
  //     dispatch({
  //       type: 'UPDATE_ELEMENT',
  //       payload: {
  //         elementDetails: {
  //           ...state.builder.selectedElement,
  //           content: {
  //             ...state.builder.selectedElement.content,
  //             headerLevel: value
  //           }
  //         }
  //       }
  //     })
  //   }
  // }
  const handleHeaderLevelChange = (value: string) => {
    const headerLevel = value as HeaderLevel // Typecast the value to the defined HeaderLevel type

    dispatch({
      type: 'UPDATE_ELEMENT',
      payload: {
        elementDetails: {
          ...state.builder.selectedElement,
          content: {
            ...state.builder.selectedElement.content,
            headerLevel
          },
          name: `Heading ${headerLevel.charAt(1)}`, // Set the correct name
          styles: {
            ...state.builder.selectedElement.styles,
            fontSize: defaultHeadingFontSize[headerLevel] // Correct font size based on the level
          }
        }
      }
    })
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  // const handleChangeCustomValues = (e: any) => {
  //   const settingProperty = e.target.id
  //   // eslint-disable-next-line prefer-const
  //   let value = e.target.value
  //   const styleObject = {
  //     [settingProperty]: value
  //   }

  //   dispatch({
  //     type: 'UPDATE_ELEMENT',
  //     payload: {
  //       elementDetails: {
  //         ...state.builder.selectedElement,
  //         content: {
  //           ...state.builder.selectedElement.content,
  //           ...styleObject
  //         }
  //       }
  //     }
  //   })
  // }

  const handleChangeCustomValues = (e: React.ChangeEvent<HTMLInputElement>) => {
    const settingProperty = e.target.id
    const value = e.target.value

    const updatedContent = {
      ...state.builder.selectedElement.content,
      [settingProperty]: value
    }

    dispatch({
      type: 'UPDATE_ELEMENT',
      payload: {
        elementDetails: {
          ...state.builder.selectedElement,
          content: updatedContent
        }
      }
    })
  }

  const handleStyleChange = (value: string, key: string) => {
    dispatch({
      type: 'UPDATE_ELEMENT',
      payload: {
        elementDetails: {
          ...state.builder.selectedElement,
          styles: {
            ...state.builder.selectedElement.styles,
            [key]: value
          }
        }
      }
    })
  }

  const handleListTypeChange = (value: string) => {
    if (value === 'ol') {
      handleStyleChange('decimal', 'listStyleType') // Default for ordered lists
    } else {
      handleStyleChange('disc', 'listStyleType') // Default for unordered lists
    }
  }

  // Add a state to track the borderRadius unit
  // const [borderRadiusUnit, setBorderRadiusUnit] = useState('px')
  // const [opacityUnit, setOpacityUnit] = useState('%')

  return (
    <Accordion
      type='multiple'
      className='w-full'
      defaultValue={['page-background']}
    >
      {state.builder.selectedElement.type === '__body' ? (
        <div>
          <AccordionItem
            value='page-background'
            className='border-y-[1px] px-6 py-0'
          >
            <AccordionTrigger className='!no-underline'>
              <div className='flex items-center gap-2'>
                <ImageIcon className='h-6 w-6' />
                <span>Page Background</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <p>Coming Soon...</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='default-fonts' className='px-6 py-0'>
            <AccordionTrigger className='!no-underline'>
              <div className='flex items-center gap-2'>
                <CaseSensitive className='h-6 w-6' />
                <span>Default Fonts</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <p>Coming Soon...</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='sticky-bar' className='px-6 py-0'>
            <AccordionTrigger className='!no-underline'>
              <div className='flex items-center gap-2'>
                <Pin className='h-6 w-6' />
                <span>Sticky Bar</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <p>Coming Soon...</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='page-modal' className='px-6 py-0'>
            <AccordionTrigger className='!no-underline'>
              <div className='flex items-center gap-2'>
                <SquareDashed className='h-6 w-6' />
                <span>Page Modal</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <p>Coming Soon...</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='html-css' className='px-6 py-0'>
            <AccordionTrigger className='!no-underline'>
              <div className='flex items-center gap-2'>
                <Code className='h-6 w-6' />
                <span>HTML/CSS</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <p>Coming Soon...</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='javascript' className='px-6 py-0'>
            <AccordionTrigger className='!no-underline'>
              <div className='flex items-center gap-2'>
                <Braces className='h-6 w-6' />
                <span>JavaScript</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <p>Coming Soon...</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='version-history' className='px-6 py-0'>
            <AccordionTrigger className='!no-underline'>
              <div className='flex items-center gap-2'>
                <History className='h-6 w-6' />
                <span>Version History</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <p>Coming Soon...</p>
            </AccordionContent>
          </AccordionItem>
        </div>
      ) : (
        <>
          {['image', 'audio']?.includes(
            state.builder.selectedElement.type || ''
          ) && (
            <AccordionItem value={`${typeName}`} className='px-6 py-0'>
              <AccordionTrigger className='!no-underline'>
                {typeName}
              </AccordionTrigger>
              <AccordionContent>
                {state.builder.selectedElement?.type === 'image' && (
                  <>
                    <div className='relative flex flex-col gap-4'>
                      <Image
                        className='w-full rounded-xl'
                        src={
                          !Array.isArray(
                            state.builder.selectedElement.content
                          ) && state.builder.selectedElement.content?.src
                            ? state.builder.selectedElement.content.src
                            : imageSettings
                        }
                        alt='Image'
                        height={200}
                        width={300}
                      />
                    </div>
                    <p className='mt-2 text-[#757981]'>
                      Image should be JPEG, PNG, GIF, up to 2 MB, and SVG Format
                    </p>
                  </>
                )}
                <div className='mt-1'>
                  {/* <Button className='w-full rounded-3xl border bg-secondary p-3'>
                    Upload from library
                  </Button> */}
                  <Button className='relative mt-2 w-full rounded-3xl border bg-[#2E6CFF] p-3 text-white hover:bg-[#2e6dffca]'>
                    Upload from device
                    <input
                      type='file'
                      ref={imageUploaderRef}
                      onChange={uploadFile}
                      className='absolute bottom-0 left-0 right-0 top-0 h-full w-full cursor-pointer opacity-0'
                      accept={
                        state.builder.selectedElement?.type === 'audio'
                          ? 'audio/*'
                          : 'image/*'
                      }
                    />
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>
          )}
          {/* Position & Size Section */}
          <AccordionItem
            value='Position & Size'
            className='border-y-[1px] px-6 py-0'
          >
            <AccordionTrigger className='!no-underline'>
              Position & Size
            </AccordionTrigger>
            <AccordionContent>
              {/* // X, Y, W, H Inputs
              <div className='mb-4 flex gap-4'>
                {['X', 'Y', 'W', 'H'].map(dim => (
                  <div key={dim} className='flex flex-col'>
                    <LabelShadcnui className='text-muted-foreground'>
                      {dim}
                    </LabelShadcnui>
                    <InputShadcnui
                      id={dim.toLowerCase()}
                      placeholder='0'
                      defaultValue={0}
                      onChange={handlePositionSizeChange}
                      value={
                        (
                          state.builder.selectedElement.styles as Record<
                            string,
                            any
                          >
                        )[dim.toLowerCase()] || '0'
                      }
                    />
                  </div>
                ))}
              </div> */}
              <div className='mb-4 flex flex-col gap-4'>
                <div className='flex flex-col gap-2'>
                  <p>Margin</p>
                  <div className='flex flex-col gap-4'>
                    <div className='flex gap-4'>
                      {/* Margin Top */}
                      <div className='flex flex-col gap-1'>
                        <LabelShadcnui className='text-muted-foreground'>
                          Top
                        </LabelShadcnui>
                        <div className='flex items-center rounded-md border shadow-sm'>
                          <InputShadcnui
                            id='marginTop'
                            placeholder='0'
                            onChange={e => {
                              const value = e.target.value
                              if (/^\d*$/.test(value)) {
                                handleOnChanges({
                                  target: {
                                    id: 'marginTop',
                                    value: value ? `${value}px` : ''
                                  }
                                })
                              }
                            }}
                            value={
                              typeof state.builder.selectedElement.styles
                                .marginTop === 'string'
                                ? state.builder.selectedElement.styles.marginTop.replace(
                                    /[^\d]/g,
                                    ''
                                  )
                                : state.builder.selectedElement.styles
                                    .marginTop || ''
                            }
                            className='w-14 border-0 p-2'
                          />
                          <Select
                            value={
                              typeof state.builder.selectedElement.styles
                                .marginTop === 'string'
                                ? state.builder.selectedElement.styles.marginTop.replace(
                                    /[\d]/g,
                                    ''
                                  )
                                : 'px'
                            }
                            onValueChange={value => {
                              const numericValue =
                                typeof state.builder.selectedElement.styles
                                  .marginTop === 'string'
                                  ? state.builder.selectedElement.styles.marginTop.replace(
                                      /[^\d]/g,
                                      ''
                                    )
                                  : state.builder.selectedElement.styles
                                      .marginTop || '0'
                              handleOnChanges({
                                target: {
                                  id: 'marginTop',
                                  value: `${numericValue}${value}`
                                }
                              })
                            }}
                          >
                            <SelectTrigger className='w-[70px]'>
                              <SelectValue placeholder='px' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectItem value='px'>px</SelectItem>
                                <SelectItem value='em'>em</SelectItem>
                                <SelectItem value='rem'>rem</SelectItem>
                                <SelectItem value='%'>%</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Margin Bottom */}
                      <div className='flex flex-col gap-1'>
                        <LabelShadcnui className='text-muted-foreground'>
                          Bottom
                        </LabelShadcnui>
                        <div className='flex items-center rounded-md border shadow-sm'>
                          <InputShadcnui
                            id='marginBottom'
                            placeholder='0'
                            onChange={e => {
                              const value = e.target.value
                              if (/^\d*$/.test(value)) {
                                handleOnChanges({
                                  target: {
                                    id: 'marginBottom',
                                    value: value ? `${value}px` : ''
                                  }
                                })
                              }
                            }}
                            value={
                              typeof state.builder.selectedElement.styles
                                .marginBottom === 'string'
                                ? state.builder.selectedElement.styles.marginBottom.replace(
                                    /[^\d]/g,
                                    ''
                                  )
                                : state.builder.selectedElement.styles
                                    .marginBottom || ''
                            }
                            className='w-14 border-0 p-2'
                          />
                          <Select
                            value={
                              typeof state.builder.selectedElement.styles
                                .marginBottom === 'string'
                                ? state.builder.selectedElement.styles.marginBottom.replace(
                                    /[\d]/g,
                                    ''
                                  )
                                : 'px'
                            }
                            onValueChange={value => {
                              const numericValue =
                                typeof state.builder.selectedElement.styles
                                  .marginBottom === 'string'
                                  ? state.builder.selectedElement.styles.marginBottom.replace(
                                      /[^\d]/g,
                                      ''
                                    )
                                  : state.builder.selectedElement.styles
                                      .marginBottom || '0'
                              handleOnChanges({
                                target: {
                                  id: 'marginBottom',
                                  value: `${numericValue}${value}`
                                }
                              })
                            }}
                          >
                            <SelectTrigger className='w-[70px]'>
                              <SelectValue placeholder='px' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectItem value='px'>px</SelectItem>
                                <SelectItem value='em'>em</SelectItem>
                                <SelectItem value='rem'>rem</SelectItem>
                                <SelectItem value='%'>%</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    <div className='flex gap-4'>
                      {/* Margin Left */}
                      <div className='flex flex-col gap-1'>
                        <LabelShadcnui className='text-muted-foreground'>
                          Left
                        </LabelShadcnui>
                        <div className='flex items-center rounded-md border shadow-sm'>
                          <InputShadcnui
                            id='marginLeft'
                            placeholder='0'
                            onChange={e => {
                              const value = e.target.value
                              if (/^\d*$/.test(value)) {
                                handleOnChanges({
                                  target: {
                                    id: 'marginLeft',
                                    value: value ? `${value}px` : ''
                                  }
                                })
                              }
                            }}
                            value={
                              typeof state.builder.selectedElement.styles
                                .marginLeft === 'string'
                                ? state.builder.selectedElement.styles.marginLeft.replace(
                                    /[^\d]/g,
                                    ''
                                  )
                                : state.builder.selectedElement.styles
                                    .marginLeft || ''
                            }
                            className='w-14 border-0 p-2'
                          />
                          <Select
                            value={
                              typeof state.builder.selectedElement.styles
                                .marginLeft === 'string'
                                ? state.builder.selectedElement.styles.marginLeft.replace(
                                    /[\d]/g,
                                    ''
                                  )
                                : 'px'
                            }
                            onValueChange={value => {
                              const numericValue =
                                typeof state.builder.selectedElement.styles
                                  .marginLeft === 'string'
                                  ? state.builder.selectedElement.styles.marginLeft.replace(
                                      /[^\d]/g,
                                      ''
                                    )
                                  : state.builder.selectedElement.styles
                                      .marginLeft || '0'
                              handleOnChanges({
                                target: {
                                  id: 'marginLeft',
                                  value: `${numericValue}${value}`
                                }
                              })
                            }}
                          >
                            <SelectTrigger className='w-[70px]'>
                              <SelectValue placeholder='px' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectItem value='px'>px</SelectItem>
                                <SelectItem value='em'>em</SelectItem>
                                <SelectItem value='rem'>rem</SelectItem>
                                <SelectItem value='%'>%</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Margin Right */}
                      <div className='flex flex-col gap-1'>
                        <LabelShadcnui className='text-muted-foreground'>
                          Right
                        </LabelShadcnui>
                        <div className='flex items-center rounded-md border shadow-sm'>
                          <InputShadcnui
                            id='marginRight'
                            placeholder='0'
                            onChange={e => {
                              const value = e.target.value
                              if (/^\d*$/.test(value)) {
                                handleOnChanges({
                                  target: {
                                    id: 'marginRight',
                                    value: value ? `${value}px` : ''
                                  }
                                })
                              }
                            }}
                            value={
                              typeof state.builder.selectedElement.styles
                                .marginRight === 'string'
                                ? state.builder.selectedElement.styles.marginRight.replace(
                                    /[^\d]/g,
                                    ''
                                  )
                                : state.builder.selectedElement.styles
                                    .marginRight || ''
                            }
                            className='w-14 border-0 p-2'
                          />
                          <Select
                            value={
                              typeof state.builder.selectedElement.styles
                                .marginRight === 'string'
                                ? state.builder.selectedElement.styles.marginRight.replace(
                                    /[\d]/g,
                                    ''
                                  )
                                : 'px'
                            }
                            onValueChange={value => {
                              const numericValue =
                                typeof state.builder.selectedElement.styles
                                  .marginRight === 'string'
                                  ? state.builder.selectedElement.styles.marginRight.replace(
                                      /[^\d]/g,
                                      ''
                                    )
                                  : state.builder.selectedElement.styles
                                      .marginRight || '0'
                              handleOnChanges({
                                target: {
                                  id: 'marginRight',
                                  value: `${numericValue}${value}`
                                }
                              })
                            }}
                          >
                            <SelectTrigger className='w-[70px]'>
                              <SelectValue placeholder='px' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectItem value='px'>px</SelectItem>
                                <SelectItem value='em'>em</SelectItem>
                                <SelectItem value='rem'>rem</SelectItem>
                                <SelectItem value='%'>%</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='flex flex-col gap-2'>
                  <p>Padding</p>
                  <div className='flex flex-col gap-4'>
                    <div className='flex gap-4'>
                      {/* Padding Top */}
                      <div className='flex flex-col gap-1'>
                        <LabelShadcnui className='text-muted-foreground'>
                          Top
                        </LabelShadcnui>
                        <div className='flex items-center rounded-md border shadow-sm'>
                          <InputShadcnui
                            id='paddingTop'
                            placeholder='0'
                            onChange={e => {
                              const value = e.target.value
                              if (/^\d*$/.test(value)) {
                                handleOnChanges({
                                  target: {
                                    id: 'paddingTop',
                                    value: value ? `${value}px` : ''
                                  }
                                })
                              }
                            }}
                            value={
                              typeof state.builder.selectedElement.styles
                                .paddingTop === 'string'
                                ? state.builder.selectedElement.styles.paddingTop.replace(
                                    /[^\d]/g,
                                    ''
                                  )
                                : state.builder.selectedElement.styles
                                    .paddingTop || ''
                            }
                            className='w-14 border-0 p-2'
                          />
                          <Select
                            value={
                              typeof state.builder.selectedElement.styles
                                .paddingTop === 'string'
                                ? state.builder.selectedElement.styles.paddingTop.replace(
                                    /[\d]/g,
                                    ''
                                  )
                                : 'px'
                            }
                            onValueChange={value => {
                              const numericValue =
                                typeof state.builder.selectedElement.styles
                                  .paddingTop === 'string'
                                  ? state.builder.selectedElement.styles.paddingTop.replace(
                                      /[^\d]/g,
                                      ''
                                    )
                                  : state.builder.selectedElement.styles
                                      .paddingTop || '0'
                              handleOnChanges({
                                target: {
                                  id: 'paddingTop',
                                  value: `${numericValue}${value}`
                                }
                              })
                            }}
                          >
                            <SelectTrigger className='w-[70px]'>
                              <SelectValue placeholder='px' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectItem value='px'>px</SelectItem>
                                <SelectItem value='em'>em</SelectItem>
                                <SelectItem value='rem'>rem</SelectItem>
                                <SelectItem value='%'>%</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Padding Bottom */}
                      <div className='flex flex-col gap-1'>
                        <LabelShadcnui className='text-muted-foreground'>
                          Bottom
                        </LabelShadcnui>
                        <div className='flex items-center rounded-md border shadow-sm'>
                          <InputShadcnui
                            id='paddingBottom'
                            placeholder='0'
                            onChange={e => {
                              const value = e.target.value
                              if (/^\d*$/.test(value)) {
                                handleOnChanges({
                                  target: {
                                    id: 'paddingBottom',
                                    value: value ? `${value}px` : ''
                                  }
                                })
                              }
                            }}
                            value={
                              typeof state.builder.selectedElement.styles
                                .paddingBottom === 'string'
                                ? state.builder.selectedElement.styles.paddingBottom.replace(
                                    /[^\d]/g,
                                    ''
                                  )
                                : state.builder.selectedElement.styles
                                    .paddingBottom || ''
                            }
                            className='w-14 border-0 p-2'
                          />
                          <Select
                            value={
                              typeof state.builder.selectedElement.styles
                                .paddingBottom === 'string'
                                ? state.builder.selectedElement.styles.paddingBottom.replace(
                                    /[\d]/g,
                                    ''
                                  )
                                : 'px'
                            }
                            onValueChange={value => {
                              const numericValue =
                                typeof state.builder.selectedElement.styles
                                  .paddingBottom === 'string'
                                  ? state.builder.selectedElement.styles.paddingBottom.replace(
                                      /[^\d]/g,
                                      ''
                                    )
                                  : state.builder.selectedElement.styles
                                      .paddingBottom || '0'
                              handleOnChanges({
                                target: {
                                  id: 'paddingBottom',
                                  value: `${numericValue}${value}`
                                }
                              })
                            }}
                          >
                            <SelectTrigger className='w-[70px]'>
                              <SelectValue placeholder='px' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectItem value='px'>px</SelectItem>
                                <SelectItem value='em'>em</SelectItem>
                                <SelectItem value='rem'>rem</SelectItem>
                                <SelectItem value='%'>%</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                    <div className='flex gap-4'>
                      {/* Padding Left */}
                      <div className='flex flex-col gap-1'>
                        <LabelShadcnui className='text-muted-foreground'>
                          Left
                        </LabelShadcnui>
                        <div className='flex items-center rounded-md border shadow-sm'>
                          <InputShadcnui
                            id='paddingLeft'
                            placeholder='0'
                            onChange={e => {
                              const value = e.target.value
                              if (/^\d*$/.test(value)) {
                                handleOnChanges({
                                  target: {
                                    id: 'paddingLeft',
                                    value: value ? `${value}px` : ''
                                  }
                                })
                              }
                            }}
                            value={
                              typeof state.builder.selectedElement.styles
                                .paddingLeft === 'string'
                                ? state.builder.selectedElement.styles.paddingLeft.replace(
                                    /[^\d]/g,
                                    ''
                                  )
                                : state.builder.selectedElement.styles
                                    .paddingLeft || ''
                            }
                            className='w-14 border-0 p-2'
                          />
                          <Select
                            value={
                              typeof state.builder.selectedElement.styles
                                .paddingLeft === 'string'
                                ? state.builder.selectedElement.styles.paddingLeft.replace(
                                    /[\d]/g,
                                    ''
                                  )
                                : 'px'
                            }
                            onValueChange={value => {
                              const numericValue =
                                typeof state.builder.selectedElement.styles
                                  .paddingLeft === 'string'
                                  ? state.builder.selectedElement.styles.paddingLeft.replace(
                                      /[^\d]/g,
                                      ''
                                    )
                                  : state.builder.selectedElement.styles
                                      .paddingLeft || '0'
                              handleOnChanges({
                                target: {
                                  id: 'paddingLeft',
                                  value: `${numericValue}${value}`
                                }
                              })
                            }}
                          >
                            <SelectTrigger className='w-[70px]'>
                              <SelectValue placeholder='px' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectItem value='px'>px</SelectItem>
                                <SelectItem value='em'>em</SelectItem>
                                <SelectItem value='rem'>rem</SelectItem>
                                <SelectItem value='%'>%</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Padding Right */}
                      <div className='flex flex-col gap-1'>
                        <LabelShadcnui className='text-muted-foreground'>
                          Right
                        </LabelShadcnui>
                        <div className='flex items-center rounded-md border shadow-sm'>
                          <InputShadcnui
                            id='paddingRight'
                            placeholder='0'
                            onChange={e => {
                              const value = e.target.value
                              if (/^\d*$/.test(value)) {
                                handleOnChanges({
                                  target: {
                                    id: 'paddingRight',
                                    value: value ? `${value}px` : ''
                                  }
                                })
                              }
                            }}
                            value={
                              typeof state.builder.selectedElement.styles
                                .paddingRight === 'string'
                                ? state.builder.selectedElement.styles.paddingRight.replace(
                                    /[^\d]/g,
                                    ''
                                  )
                                : state.builder.selectedElement.styles
                                    .paddingRight || ''
                            }
                            className='w-14 border-0 p-2'
                          />
                          <Select
                            value={
                              typeof state.builder.selectedElement.styles
                                .paddingRight === 'string'
                                ? state.builder.selectedElement.styles.paddingRight.replace(
                                    /[\d]/g,
                                    ''
                                  )
                                : 'px'
                            }
                            onValueChange={value => {
                              const numericValue =
                                typeof state.builder.selectedElement.styles
                                  .paddingRight === 'string'
                                  ? state.builder.selectedElement.styles.paddingRight.replace(
                                      /[^\d]/g,
                                      ''
                                    )
                                  : state.builder.selectedElement.styles
                                      .paddingRight || '0'
                              handleOnChanges({
                                target: {
                                  id: 'paddingRight',
                                  value: `${numericValue}${value}`
                                }
                              })
                            }}
                          >
                            <SelectTrigger className='w-[70px]'>
                              <SelectValue placeholder='px' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectItem value='px'>px</SelectItem>
                                <SelectItem value='em'>em</SelectItem>
                                <SelectItem value='rem'>rem</SelectItem>
                                <SelectItem value='%'>%</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='flex flex-col gap-2'>
                  <p>Width & Height</p>
                  <div className='flex gap-4'>
                    {/* Width */}
                    <div className='flex flex-col gap-1'>
                      <LabelShadcnui className='text-muted-foreground'>
                        Width
                      </LabelShadcnui>
                      <div className='flex items-center rounded-md border shadow-sm'>
                        <InputShadcnui
                          id='width'
                          placeholder='0'
                          onChange={e => {
                            const value = e.target.value
                            if (/^\d*$/.test(value)) {
                              handleOnChanges({
                                target: {
                                  id: 'width',
                                  value: value ? `${value}px` : ''
                                }
                              })
                            }
                          }}
                          value={
                            typeof state.builder.selectedElement.styles
                              .width === 'string'
                              ? state.builder.selectedElement.styles.width.replace(
                                  /[^\d]/g,
                                  ''
                                )
                              : state.builder.selectedElement.styles.width || ''
                          }
                          className='w-16 border-0 p-2'
                        />
                        <Select
                          value={
                            typeof state.builder.selectedElement.styles
                              .width === 'string'
                              ? state.builder.selectedElement.styles.width.replace(
                                  /[\d]/g,
                                  ''
                                )
                              : 'px'
                          }
                          onValueChange={value => {
                            const numericValue =
                              typeof state.builder.selectedElement.styles
                                .width === 'string'
                                ? state.builder.selectedElement.styles.width.replace(
                                    /[^\d]/g,
                                    ''
                                  )
                                : state.builder.selectedElement.styles.width ||
                                  '0'
                            handleOnChanges({
                              target: {
                                id: 'width',
                                value: `${numericValue}${value}`
                              }
                            })
                          }}
                        >
                          <SelectTrigger className='w-[60px]'>
                            <SelectValue placeholder='px' />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value='px'>px</SelectItem>
                              <SelectItem value='em'>em</SelectItem>
                              <SelectItem value='rem'>rem</SelectItem>
                              <SelectItem value='%'>%</SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Height */}
                    <div className='flex flex-col gap-1'>
                      <LabelShadcnui className='text-muted-foreground'>
                        Height
                      </LabelShadcnui>
                      <div className='flex items-center rounded-md border shadow-sm'>
                        <InputShadcnui
                          id='height'
                          placeholder='0'
                          onChange={e => {
                            const value = e.target.value
                            if (/^\d*$/.test(value)) {
                              handleOnChanges({
                                target: {
                                  id: 'height',
                                  value: value ? `${value}px` : ''
                                }
                              })
                            }
                          }}
                          value={
                            typeof state.builder.selectedElement.styles
                              .height === 'string'
                              ? state.builder.selectedElement.styles.height.replace(
                                  /[^\d]/g,
                                  ''
                                )
                              : state.builder.selectedElement.styles.height ||
                                ''
                          }
                          className='w-16 border-0 p-2'
                        />
                        <Select
                          value={
                            typeof state.builder.selectedElement.styles
                              .height === 'string'
                              ? state.builder.selectedElement.styles.height.replace(
                                  /[\d]/g,
                                  ''
                                )
                              : 'px'
                          }
                          onValueChange={value => {
                            const numericValue =
                              typeof state.builder.selectedElement.styles
                                .height === 'string'
                                ? state.builder.selectedElement.styles.height.replace(
                                    /[^\d]/g,
                                    ''
                                  )
                                : state.builder.selectedElement.styles.height ||
                                  '0'
                            handleOnChanges({
                              target: {
                                id: 'height',
                                value: `${numericValue}${value}`
                              }
                            })
                          }}
                        >
                          <SelectTrigger className='w-[60px]'>
                            <SelectValue placeholder='px' />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value='px'>px</SelectItem>
                              <SelectItem value='em'>em</SelectItem>
                              <SelectItem value='rem'>rem</SelectItem>
                              <SelectItem value='%'>%</SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* // Margin and Padding Box */}
              <div className='relative flex items-center justify-center rounded-md border border-gray-400 bg-gray-200 px-9 py-6'>
                <span className='absolute left-6 top-0 -translate-x-1/2 transform px-2'>
                  Margin
                </span>
                {['top', 'bottom', 'left', 'right'].map(side => (
                  <span
                    key={side}
                    className={`absolute ${side === 'top' ? 'left-1/2 top-0' : side === 'bottom' ? 'bottom-0 left-1/2' : side === 'left' ? 'left-0 top-1/2' : 'right-0 top-1/2'} transform ${side === 'top' || side === 'bottom' ? '-translate-x-1/2' : '-translate-y-1/2'} cursor-pointer`}
                    onClick={() => toggleMarginInput(side)}
                  >
                    {showMarginInput[side] ? (
                      <input
                        type='number'
                        value={
                          (
                            state.builder.selectedElement.styles as Record<
                              string,
                              any
                            >
                          )[marginPaddingKeys('margin', side)]?.replace(
                            'px',
                            ''
                          ) || '0'
                        } // Remove 'px' for input value
                        onChange={e =>
                          handlePositionSizeChange({
                            target: {
                              id: marginPaddingKeys('margin', side),
                              value: e.target.value + 'px'
                            }
                          } as React.ChangeEvent<HTMLInputElement>)
                        }
                        className='w-10 text-center'
                      />
                    ) : (
                      (
                        state.builder.selectedElement.styles as Record<
                          string,
                          any
                        >
                      )[marginPaddingKeys('margin', side)] || '0'
                    )}
                  </span>
                ))}
                {/* // Inner Padding Rectangle */}
                <div className='relative flex items-center justify-center rounded-md border border-gray-400 px-11 py-8'>
                  <span className='absolute left-7 top-0 -translate-x-1/2 transform px-2'>
                    Padding
                  </span>
                  {['top', 'bottom', 'left', 'right'].map(side => (
                    <span
                      key={side}
                      className={`absolute ${side === 'top' ? 'left-1/2 top-0' : side === 'bottom' ? 'bottom-0 left-1/2' : side === 'left' ? 'left-0 top-1/2' : 'right-0 top-1/2'} transform ${side === 'top' || side === 'bottom' ? '-translate-x-1/2' : '-translate-y-1/2'} cursor-pointer`}
                      onClick={() => togglePaddingInput(side)}
                    >
                      {showPaddingInput[side] ? (
                        <input
                          type='number'
                          value={
                            (
                              state.builder.selectedElement.styles as Record<
                                string,
                                any
                              >
                            )[marginPaddingKeys('padding', side)]?.replace(
                              'px',
                              ''
                            ) || '0' // Make sure to extract the numeric value
                          }
                          onChange={e =>
                            handlePositionSizeChange({
                              target: {
                                id: marginPaddingKeys('padding', side),
                                value: e.target.value + 'px' // Add 'px' back here
                              }
                            } as React.ChangeEvent<HTMLInputElement>)
                          }
                          className='w-10 text-center'
                        />
                      ) : (
                        (
                          state.builder.selectedElement.styles as Record<
                            string,
                            any
                          >
                        )[marginPaddingKeys('padding', side)] || '0'
                      )}
                    </span>
                  ))}
                  {/* // Center Rectangle */}
                  <div className='flex h-5 w-20 items-center justify-center rounded-md border border-gray-300 bg-white shadow-sm'>
                    <span className='text-xs text-gray-600'>
                      {state.builder.selectedElement.styles.width &&
                      state.builder.selectedElement.styles.width !==
                        'fit-content'
                        ? state.builder.selectedElement.styles.width
                        : 'auto'}{' '}
                      x{' '}
                      {state.builder.selectedElement.styles.height &&
                      state.builder.selectedElement.styles.height !==
                        'fit-content'
                        ? state.builder.selectedElement.styles.height
                        : 'auto'}
                    </span>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Typography */}
          <AccordionItem
            value='Typography'
            className='border-y-[1px] px-6 py-0'
          >
            <AccordionTrigger className='!no-underline'>
              Typography
            </AccordionTrigger>
            <AccordionContent className='flex flex-col gap-2'>
              {/* <div className='flex flex-col gap-2'>
                <p className='text-muted-foreground'>Style</p>
                <Tabs value={state.builder.selectedElement.styles.fontStyle}>
                  <TabsList className='flex h-fit w-full flex-wrap items-center gap-1 rounded-md border-[1px] bg-transparent p-1'>
                    <TabsTrigger
                      value='bold'
                      className={`h-8 min-w-[40px] flex-1 p-0 ${
                        state.builder.selectedElement.styles.fontWeight ===
                        'bold'
                          ? 'bg-muted'
                          : ''
                      }`}
                      onClick={() =>
                        handleOnChanges({
                          target: {
                            id: 'fontWeight',
                            value:
                              state.builder.selectedElement.styles
                                .fontWeight === 'bold'
                                ? 'normal'
                                : 'bold'
                          }
                        })
                      }
                    >
                      <Bold size={14} />
                    </TabsTrigger>
                    <TabsTrigger
                      value='italic'
                      className={`h-8 min-w-[40px] flex-1 p-0 ${
                        state.builder.selectedElement.styles.fontStyle ===
                        'italic'
                          ? 'bg-muted'
                          : ''
                      }`}
                      onClick={() =>
                        handleOnChanges({
                          target: {
                            id: 'fontStyle',
                            value:
                              state.builder.selectedElement.styles.fontStyle ===
                              'italic'
                                ? 'normal'
                                : 'italic'
                          }
                        })
                      }
                    >
                      <Italic size={14} />
                    </TabsTrigger>
                    <TabsTrigger
                      value='underline'
                      className={`h-8 min-w-[35px] flex-1 p-0 ${
                        typeof state.builder.selectedElement.styles
                          .textDecoration === 'string' &&
                        state.builder.selectedElement.styles.textDecoration.includes(
                          'underline'
                        )
                          ? 'bg-muted'
                          : ''
                      }`}
                      onClick={() => {
                        const currentDecoration =
                          state.builder.selectedElement.styles.textDecoration ||
                          'none'
                        const hasUnderline =
                          typeof currentDecoration === 'string' &&
                          currentDecoration.includes('underline')

                        handleOnChanges({
                          target: {
                            id: 'textDecoration',
                            value: hasUnderline
                              ? typeof currentDecoration === 'string'
                                ? currentDecoration
                                    .replace('underline', '')
                                    .trim() || 'none'
                                : 'none'
                              : `${currentDecoration === 'none' ? '' : currentDecoration + ' '}underline`.trim()
                          }
                        })
                      }}
                    >
                      <Underline size={14} />
                    </TabsTrigger>
                    <TabsTrigger
                      value='strikethrough'
                      className={`h-8 min-w-[35px] flex-1 p-0 ${
                        typeof state.builder.selectedElement.styles
                          .textDecoration === 'string' &&
                        state.builder.selectedElement.styles.textDecoration.includes(
                          'line-through'
                        )
                          ? 'bg-muted'
                          : ''
                      }`}
                      onClick={() => {
                        const currentDecoration =
                          state.builder.selectedElement.styles.textDecoration ||
                          'none'
                        const hasStrike =
                          typeof currentDecoration === 'string' &&
                          currentDecoration.includes('line-through')

                        handleOnChanges({
                          target: {
                            id: 'textDecoration',
                            value: hasStrike
                              ? currentDecoration
                                  .replace('line-through', '')
                                  .trim() || 'none'
                              : `${currentDecoration === 'none' ? '' : currentDecoration + ' '}line-through`.trim()
                          }
                        })
                      }}
                    >
                      <Strikethrough size={14} />
                    </TabsTrigger>
                    <TabsTrigger
                      value='superscript'
                      className='h-8 min-w-[35px] flex-1 p-0'
                      onClick={() =>
                        handleOnChanges({
                          target: {
                            id: 'verticalAlign',
                            value:
                              state.builder.selectedElement.styles
                                .verticalAlign === 'super'
                                ? 'normal'
                                : 'super'
                          }
                        })
                      }
                    >
                      <Superscript size={14} />
                    </TabsTrigger>
                    <TabsTrigger
                      value='subscript'
                      className='h-8 min-w-[35px] flex-1 p-0'
                      onClick={() =>
                        handleOnChanges({
                          target: {
                            id: 'verticalAlign',
                            value:
                              state.builder.selectedElement.styles
                                .verticalAlign === 'sub'
                                ? 'normal'
                                : 'sub'
                          }
                        })
                      }
                    >
                      <Subscript size={14} />
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div> */}
              <div className='flex flex-col gap-2'>
                <p className='text-muted-foreground'>Align</p>
                <Tabs
                  onValueChange={e =>
                    handleOnChanges({
                      target: {
                        id: 'textAlign',
                        value: e
                      }
                    })
                  }
                  value={state.builder.selectedElement.styles.textAlign}
                >
                  <TabsList className='flex h-fit flex-row items-center justify-between gap-4 rounded-md border-[1px] bg-transparent'>
                    <TabsTrigger
                      value='left'
                      className='h-10 w-10 p-0 data-[state=active]:bg-muted'
                    >
                      <AlignLeft size={14} />
                    </TabsTrigger>
                    <TabsTrigger
                      value='center'
                      className='h-10 w-10 p-0 data-[state=active]:bg-muted'
                    >
                      <AlignCenter size={14} />
                    </TabsTrigger>
                    <TabsTrigger
                      value='right'
                      className='h-10 w-10 p-0 data-[state=active]:bg-muted'
                    >
                      <AlignRight size={14} />
                    </TabsTrigger>

                    <TabsTrigger
                      value='justify'
                      className='h-10 w-10 p-0 data-[state=active]:bg-muted'
                    >
                      <AlignJustify size={14} />
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div className='flex flex-col gap-2'>
                <p className='text-muted-foreground'>Color</p>
                <div className='relative w-full'>
                  {/* Color Input Wrapper */}
                  <div
                    className='absolute left-2 top-1/2 h-8 w-8 -translate-y-1/2 transform rounded border border-gray-300'
                    style={{
                      backgroundColor:
                        state.builder.selectedElement.styles.color
                    }}
                  />
                  {/* Input Field */}
                  <InputShadcnui
                    id='color'
                    onChange={handleOnChanges}
                    value={state.builder.selectedElement.styles.color}
                    className='pl-12' // Add padding to the left to make space for the color square
                  />
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Font Style */}
          <AccordionItem
            value='Font Style'
            className='border-y-[1px] px-6 py-0'
          >
            <AccordionTrigger className='!no-underline'>
              Font Style
            </AccordionTrigger>
            <AccordionContent className='flex flex-col gap-2'>
              <div className='flex flex-col gap-2'>
                <p className='text-muted-foreground'>Font Family</p>
                <Select
                  onValueChange={handleFontFamilyChange}
                  value={state.builder.selectedElement.styles.fontFamily || ''}
                >
                  <SelectTrigger>
                    <SelectValue placeholder='Select font family' />
                  </SelectTrigger>
                  <SelectContent>
                    {fontOptions.map(font => (
                      <SelectItem key={font.value} value={font.value}>
                        {font.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className='flex flex-col gap-2'>
                <LabelShadcnui className='text-muted-foreground'>
                  Weight
                </LabelShadcnui>
                <Select
                  onValueChange={e =>
                    handleOnChanges({
                      target: {
                        id: 'font-weight',
                        value: e
                      }
                    })
                  }
                >
                  <SelectTrigger className='w-full'>
                    <SelectValue placeholder='Select a weight' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Font Weights</SelectLabel>
                      <SelectItem value='bold'>Bold</SelectItem>
                      <SelectItem value='normal'>Regular</SelectItem>
                      <SelectItem value='lighter'>Light</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className='flex gap-4'>
                <div className='flex flex-col gap-1'>
                  <LabelShadcnui className='text-muted-foreground'>
                    Size
                  </LabelShadcnui>
                  <div className='flex items-center rounded-md border shadow-sm'>
                    <InputShadcnui
                      id='fontSize'
                      placeholder='0'
                      onChange={e => {
                        const value = e.target.value
                        if (/^\d*$/.test(value)) {
                          handleOnChanges({
                            target: {
                              id: 'fontSize',
                              value: value ? `${value}px` : ''
                            }
                          })
                        }
                      }}
                      value={
                        typeof state.builder.selectedElement.styles.fontSize ===
                        'string'
                          ? state.builder.selectedElement.styles.fontSize.replace(
                              /[^\d]/g,
                              ''
                            )
                          : state.builder.selectedElement.styles.fontSize || ''
                      }
                      className='w-16 border-0 p-2'
                    />
                    <Select
                      value={
                        typeof state.builder.selectedElement.styles.fontSize ===
                        'string'
                          ? state.builder.selectedElement.styles.fontSize.replace(
                              /[\d]/g,
                              ''
                            )
                          : 'px'
                      }
                      onValueChange={value => {
                        const numericValue =
                          typeof state.builder.selectedElement.styles
                            .fontSize === 'string'
                            ? state.builder.selectedElement.styles.fontSize.replace(
                                /[^\d]/g,
                                ''
                              )
                            : state.builder.selectedElement.styles.fontSize ||
                              '0'
                        handleOnChanges({
                          target: {
                            id: 'fontSize',
                            value: `${numericValue}${value}`
                          }
                        })
                      }}
                    >
                      <SelectTrigger className='w-[60px]'>
                        <SelectValue placeholder='px' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value='px'>px</SelectItem>
                          <SelectItem value='em'>em</SelectItem>
                          <SelectItem value='rem'>rem</SelectItem>
                          <SelectItem value='%'>%</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className='flex flex-col gap-1'>
                  <LabelShadcnui className='text-muted-foreground'>
                    Height
                  </LabelShadcnui>
                  <div className='flex items-center rounded-md border shadow-sm'>
                    <InputShadcnui
                      id='lineHeight'
                      placeholder='0'
                      onChange={e => {
                        const value = e.target.value
                        if (/^\d*$/.test(value)) {
                          handleOnChanges({
                            target: {
                              id: 'lineHeight',
                              value: value ? `${value}px` : ''
                            }
                          })
                        }
                      }}
                      value={
                        typeof state.builder.selectedElement.styles
                          .lineHeight === 'string'
                          ? state.builder.selectedElement.styles.lineHeight.replace(
                              /[^\d]/g,
                              ''
                            )
                          : state.builder.selectedElement.styles.lineHeight ||
                            ''
                      }
                      className='w-16 border-0 p-2'
                    />
                    <Select
                      value={
                        typeof state.builder.selectedElement.styles
                          .lineHeight === 'string'
                          ? state.builder.selectedElement.styles.lineHeight.replace(
                              /[\d]/g,
                              ''
                            )
                          : 'px'
                      }
                      onValueChange={value => {
                        const numericValue =
                          typeof state.builder.selectedElement.styles
                            .lineHeight === 'string'
                            ? state.builder.selectedElement.styles.lineHeight.replace(
                                /[^\d]/g,
                                ''
                              )
                            : state.builder.selectedElement.styles.lineHeight ||
                              '0'
                        handleOnChanges({
                          target: {
                            id: 'lineHeight',
                            value: `${numericValue}${value}`
                          }
                        })
                      }}
                    >
                      <SelectTrigger className='w-[60px]'>
                        <SelectValue placeholder='px' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value='px'>px</SelectItem>
                          <SelectItem value='em'>em</SelectItem>
                          <SelectItem value='rem'>rem</SelectItem>
                          <SelectItem value='%'>%</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              {state.builder.selectedElement.type === 'heading' &&
                !Array.isArray(state.builder.selectedElement.content) && (
                  <div className='flex flex-col gap-2'>
                    <p className='text-muted-foreground'>Header Level</p>
                    <Select
                      onValueChange={handleHeaderLevelChange}
                      value={
                        state.builder.selectedElement.content?.headerLevel ||
                        'h1'
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder='Select header level' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='h1'>H1</SelectItem>
                        <SelectItem value='h2'>H2</SelectItem>
                        <SelectItem value='h3'>H3</SelectItem>
                        <SelectItem value='h4'>H4</SelectItem>
                        <SelectItem value='h5'>H5</SelectItem>
                        <SelectItem value='h6'>H6</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
            </AccordionContent>
          </AccordionItem>

          {/* Decorations */}
          <AccordionItem value='Decorations' className='px-6 py-0'>
            <AccordionTrigger className='!no-underline'>
              Decorations
            </AccordionTrigger>
            <AccordionContent className='flex flex-col gap-4'>
              <div>
                <LabelShadcnui className='text-muted-foreground'>
                  Opacity
                </LabelShadcnui>
                <div className='flex items-center justify-end'>
                  <small className='p-2'>
                    {typeof state.builder.selectedElement.styles?.opacity ===
                    'number'
                      ? state.builder.selectedElement.styles?.opacity
                      : parseFloat(
                          (
                            state.builder.selectedElement.styles?.opacity ||
                            '100'
                          ).replace('%', '')
                        ) || 100}
                    %
                  </small>
                </div>
                <Slider
                  onValueChange={e => {
                    handleOnChanges({
                      target: {
                        id: 'opacity',
                        value: `${e[0]}%`
                      }
                    })
                  }}
                  defaultValue={[
                    typeof state.builder.selectedElement.styles?.opacity ===
                    'number'
                      ? state.builder.selectedElement.styles?.opacity
                      : parseFloat(
                          (
                            state.builder.selectedElement.styles?.opacity ||
                            '100'
                          ).replace('%', '')
                        ) || 100
                  ]}
                  max={100}
                  step={1}
                />
              </div>
              <div>
                <LabelShadcnui className='text-muted-foreground'>
                  Border Radius
                </LabelShadcnui>
                <div className='flex items-center justify-end'>
                  <small className=''>
                    {typeof state.builder.selectedElement.styles
                      ?.borderRadius === 'number'
                      ? state.builder.selectedElement.styles?.borderRadius
                      : parseFloat(
                          (
                            state.builder.selectedElement.styles
                              ?.borderRadius || '0'
                          ).replace('px', '')
                        ) || 0}
                    px
                  </small>
                </div>
                <Slider
                  onValueChange={e => {
                    handleOnChanges({
                      target: {
                        id: 'borderRadius',
                        value: `${e[0]}px`
                      }
                    })
                  }}
                  defaultValue={[
                    typeof state.builder.selectedElement.styles
                      ?.borderRadius === 'number'
                      ? state.builder.selectedElement.styles?.borderRadius
                      : parseFloat(
                          (
                            state.builder.selectedElement.styles
                              ?.borderRadius || '0'
                          ).replace('%', '')
                        ) || 0
                  ]}
                  max={100}
                  step={1}
                />
              </div>
              {/* Opacity
                 <div>
                <LabelShadcnui className='text-muted-foreground'>
                  Opacity
                </LabelShadcnui>
                <div className='flex items-center'>
                  <Slider
                    onValueChange={e => {
                      const value =
                        opacityUnit === '%' ? `${e[0]}%` : e[0].toFixed(1)
                      handleOnChanges({
                        target: {
                          id: 'opacity',
                          value
                        }
                      })
                    }}
                    defaultValue={[
                      opacityUnit === '%'
                        ? parseFloat(
                            String(
                              state.builder.selectedElement.styles?.opacity ||
                                '100'
                            )
                          ) || 100
                        : parseFloat(
                            String(
                              state.builder.selectedElement.styles?.opacity ||
                                '1'
                            )
                          )
                    ]}
                    max={opacityUnit === '%' ? 100 : 1}
                    step={opacityUnit === '%' ? 1 : 0.1}
                    className='flex-1'
                  />
                  <div className='ml-2 flex items-center'>
                    <small className='p-2'>
                      {opacityUnit === '%'
                        ? parseFloat(
                            String(
                              state.builder.selectedElement.styles?.opacity ||
                                '100'
                            )
                          ) || 100
                        : parseFloat(
                            String(
                              state.builder.selectedElement.styles?.opacity ||
                                '1'
                            )
                          )}
                    </small>
                    <Select
                      value={opacityUnit}
                      onValueChange={value => {
                        setOpacityUnit(value === 'decimal' ? '' : value)
                        // Convert value when switching units
                        const currentOpacity = parseFloat(
                          String(
                            state.builder.selectedElement.styles?.opacity ||
                              '100'
                          )
                        )
                        const newValue =
                          value === 'decimal'
                            ? (currentOpacity / 100).toFixed(1)
                            : Math.round(currentOpacity * 100)

                        handleOnChanges({
                          target: {
                            id: 'opacity',
                            value:
                              value === 'decimal' ? newValue : `${newValue}%`
                          }
                        })
                      }}
                    >
                      <SelectTrigger className='w-[60px]'>
                        <SelectValue placeholder='%' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value='%'>%</SelectItem>
                          <SelectItem value='decimal'>Number</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              // Border Radius
              <div>
                <LabelShadcnui className='text-muted-foreground'>
                  Border Radius
                </LabelShadcnui>
                <div className='flex items-center'>
                  <Slider
                    onValueChange={e => {
                      handleOnChanges({
                        target: {
                          id: 'borderRadius',
                          value: `${e[0]}${borderRadiusUnit}`
                        }
                      })
                    }}
                    defaultValue={[
                      typeof state.builder.selectedElement.styles
                        ?.borderRadius === 'number'
                        ? state.builder.selectedElement.styles?.borderRadius
                        : parseFloat(
                            (
                              state.builder.selectedElement.styles
                                ?.borderRadius || '0'
                            ).replace(borderRadiusUnit, '')
                          ) || 0
                    ]}
                    max={100}
                    step={1}
                    className='flex-1'
                  />
                  <div className='ml-2 flex items-center'>
                    <small className='p-2'>
                      {typeof state.builder.selectedElement.styles
                        ?.borderRadius === 'number'
                        ? state.builder.selectedElement.styles?.borderRadius
                        : parseFloat(
                            (
                              state.builder.selectedElement.styles
                                ?.borderRadius || '0'
                            ).replace(borderRadiusUnit, '')
                          ) || 0}
                    </small>
                    <Select
                      value={borderRadiusUnit}
                      onValueChange={value => {
                        setBorderRadiusUnit(value)
                        const numericValue =
                          typeof state.builder.selectedElement.styles
                            ?.borderRadius === 'string'
                            ? state.builder.selectedElement.styles?.borderRadius.replace(
                                /[^\d]/g,
                                ''
                              )
                            : '0'
                        handleOnChanges({
                          target: {
                            id: 'borderRadius',
                            value: `${numericValue}${value}`
                          }
                        })
                      }}
                    >
                      <SelectTrigger className='w-[60px]'>
                        <SelectValue placeholder='px' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value='px'>px</SelectItem>
                          <SelectItem value='em'>em</SelectItem>
                          <SelectItem value='rem'>rem</SelectItem>
                          <SelectItem value='%'>%</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div> */}
              <div className='flex flex-col gap-2'>
                <LabelShadcnui className='text-muted-foreground'>
                  Background Color
                </LabelShadcnui>
                <div className='flex overflow-clip rounded-md border-[1px]'>
                  <div
                    className='w-12'
                    style={{
                      backgroundColor:
                        state.builder.selectedElement.styles.backgroundColor
                    }}
                  />
                  <InputShadcnui
                    placeholder='#HFI245'
                    className='mr-2 rounded-none !border-y-0 !border-r-0'
                    id='backgroundColor'
                    onChange={handleOnChanges}
                    value={state.builder.selectedElement.styles.backgroundColor}
                  />
                </div>
              </div>
              <div className='flex flex-col gap-2'>
                <LabelShadcnui className='text-muted-foreground'>
                  Background Image
                </LabelShadcnui>
                <div className='flex overflow-clip rounded-md border-[1px]'>
                  <div
                    className='w-12'
                    style={{
                      backgroundImage:
                        state.builder.selectedElement.styles.backgroundImage
                    }}
                  />
                  <InputShadcnui
                    placeholder='url()'
                    className='mr-2 rounded-none !border-y-0 !border-r-0'
                    id='backgroundImage'
                    onChange={handleOnChanges}
                    value={state.builder.selectedElement.styles.backgroundImage}
                  />
                </div>
              </div>
              <div className='flex flex-col gap-2'>
                <LabelShadcnui className='text-muted-foreground'>
                  Image Position
                </LabelShadcnui>
                <Tabs
                  onValueChange={e =>
                    handleOnChanges({
                      target: {
                        id: 'backgroundSize',
                        value: e
                      }
                    })
                  }
                  value={state.builder.selectedElement.styles.backgroundSize?.toString()}
                >
                  <TabsList className='flex h-fit flex-row items-center justify-between gap-4 rounded-md border-[1px] bg-transparent'>
                    <TabsTrigger
                      value='cover'
                      className='h-10 w-10 p-0 data-[state=active]:bg-muted'
                    >
                      <ChevronsLeftRightIcon size={18} />
                    </TabsTrigger>
                    <TabsTrigger
                      value='contain'
                      className='h-10 w-10 p-0 data-[state=active]:bg-muted'
                    >
                      <AlignVerticalJustifyCenter size={22} />
                    </TabsTrigger>
                    <TabsTrigger
                      value='auto'
                      className='h-10 w-10 p-0 data-[state=active]:bg-muted'
                    >
                      <LucideImageDown size={18} />
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </AccordionContent>
          </AccordionItem>
          {/* List Settings Accordion */}
          {state.builder.selectedElement.type === 'list' && (
            <AccordionItem
              value='ListSettings'
              className='border-y-[1px] px-6 py-0'
            >
              <AccordionTrigger className='!no-underline'>
                List Settings
              </AccordionTrigger>
              <AccordionContent>
                <div className='flex flex-col gap-4'>
                  {/* List Type (ul/ol) */}
                  <div>
                    <p className='text-muted-foreground'>List Type</p>
                    <Select
                      onValueChange={value => handleListTypeChange(value)}
                      value={
                        state.builder.selectedElement.styles.listStyleType ===
                        'decimal'
                          ? 'ol'
                          : 'ul'
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder='Select list type' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='ul'>Unordered (ul)</SelectItem>
                        <SelectItem value='ol'>Ordered (ol)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* List Style Type (disc, circle, etc.) */}
                  <div>
                    <p className='text-muted-foreground'>List Style Type</p>
                    <Select
                      onValueChange={value =>
                        handleStyleChange(value, 'listStyleType')
                      }
                      value={
                        state.builder.selectedElement.styles.listStyleType ||
                        'disc'
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder='Select list style' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='disc'>Disc</SelectItem>
                        <SelectItem value='circle'>Circle</SelectItem>
                        <SelectItem value='square'>Square</SelectItem>
                        <SelectItem value='decimal'>Numbers</SelectItem>
                        <SelectItem value='upper-alpha'>
                          Uppercase Letters
                        </SelectItem>
                        <SelectItem value='lower-alpha'>
                          Lowercase Letters
                        </SelectItem>
                        <SelectItem value='upper-roman'>
                          Uppercase Roman
                        </SelectItem>
                        <SelectItem value='lower-roman'>
                          Lowercase Roman
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          )}
          {/* Link settings */}
          {state.builder.selectedElement.type === 'link' && (
            <AccordionItem value='LinkSettings' className='px-6 py-0'>
              <AccordionTrigger className='!no-underline'>
                Link settings
              </AccordionTrigger>
              <AccordionContent>
                {!Array.isArray(state.builder.selectedElement.content) && (
                  <div className='flex flex-col gap-2'>
                    <p className='text-muted-foreground'>Link Path</p>
                    <InputShadcnui
                      id='href'
                      placeholder='https://domain.example.com/pathname' // Fixed the placeholder URL format
                      onChange={handleChangeCustomValues}
                      value={state.builder.selectedElement.content.href}
                    />
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          )}
          {/* Button settings */}
          {state.builder.selectedElement.type === 'button' && (
            <AccordionItem value='ButtonSettings' className='px-6 py-0'>
              <AccordionTrigger className='!no-underline'>
                Button settings
              </AccordionTrigger>
              <AccordionContent>
                {!Array.isArray(state.builder.selectedElement.content) && (
                  <div className='flex flex-col gap-2'>
                    <p className='text-muted-foreground'>Link Path</p>
                    <InputShadcnui
                      id='href'
                      placeholder='https://domain.example.com/pathname' // Fixed the placeholder URL format
                      onChange={handleChangeCustomValues}
                      value={state.builder.selectedElement.content.href}
                    />
                    <p className='text-muted-foreground'>Button Text</p>
                    <InputShadcnui
                      id='innerText'
                      placeholder='Enter button text'
                      onChange={handleChangeCustomValues}
                      value={state.builder.selectedElement.content.innerText}
                    />
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          )}
          {/* Video Settings */}
          {state.builder.selectedElement.type === 'video' && (
            <AccordionItem value='VideoSettings' className='px-6 py-0'>
              <AccordionTrigger className='!no-underline'>
                Video Settings
              </AccordionTrigger>
              <AccordionContent>
                {!Array.isArray(state.builder.selectedElement.content) && (
                  <div className='flex flex-col gap-2'>
                    <p className='text-muted-foreground'>Video URL</p>
                    {/* // Use Input field for changing the video URL */}
                    <InputShadcnui
                      id='src'
                      placeholder='https://www.youtube.com/embed/exampleURL'
                      onChange={handleChangeCustomValues}
                      value={state.builder.selectedElement.content.src}
                    />
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Flexbox */}
          <AccordionItem value='Flexbox' className='px-6 py-0'>
            <AccordionTrigger className='!no-underline'>
              Flexbox
            </AccordionTrigger>
            <AccordionContent className='flex flex-col gap-6'>
              {/* Increased gap between sections */}
              <div className='flex flex-col gap-2'>
                {/* Justify Content section */}
                <LabelShadcnui className='text-muted-foreground'>
                  Justify Content
                </LabelShadcnui>
                <Tabs
                  onValueChange={e =>
                    handleOnChanges({
                      target: {
                        id: 'justifyContent',
                        value: e
                      }
                    })
                  }
                  value={state.builder.selectedElement.styles.justifyContent}
                >
                  <TabsList className='flex h-fit flex-row items-center justify-between gap-4 rounded-md border-[1px] bg-transparent'>
                    <TabsTrigger
                      value='space-between'
                      className='h-10 w-10 p-0 data-[state=active]:bg-muted'
                    >
                      <AlignHorizontalSpaceBetween size={18} />
                    </TabsTrigger>
                    <TabsTrigger
                      value='space-evenly'
                      className='h-10 w-10 p-0 data-[state=active]:bg-muted'
                    >
                      <AlignHorizontalSpaceAround size={18} />
                    </TabsTrigger>
                    <TabsTrigger
                      value='center'
                      className='h-10 w-10 p-0 data-[state=active]:bg-muted'
                    >
                      <AlignHorizontalJustifyCenterIcon size={18} />
                    </TabsTrigger>
                    <TabsTrigger
                      value='start'
                      className='h-10 w-10 p-0 data-[state=active]:bg-muted'
                    >
                      <AlignHorizontalJustifyStart size={18} />
                    </TabsTrigger>
                    <TabsTrigger
                      value='end'
                      className='h-10 w-10 p-0 data-[state=active]:bg-muted'
                    >
                      <AlignHorizontalJustifyEndIcon size={18} />
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              <div className='flex flex-col gap-2'>
                {' '}
                {/* Align Items section */}
                <LabelShadcnui className='text-muted-foreground'>
                  Align Items
                </LabelShadcnui>
                <Tabs
                  onValueChange={e =>
                    handleOnChanges({
                      target: {
                        id: 'alignItems',
                        value: e
                      }
                    })
                  }
                  value={state.builder.selectedElement.styles.alignItems}
                >
                  <TabsList className='flex h-fit flex-row items-center justify-between gap-4 rounded-md border-[1px] bg-transparent'>
                    <TabsTrigger
                      value='center'
                      className='h-10 w-10 p-0 data-[state=active]:bg-muted'
                    >
                      <AlignVerticalJustifyCenter size={18} />
                    </TabsTrigger>
                    <TabsTrigger
                      value='normal'
                      className='h-10 w-10 p-0 data-[state=active]:bg-muted'
                    >
                      <AlignVerticalJustifyStart size={18} />
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              <div className='flex flex-col gap-4'>
                {/* Display and Direction section */}
                <div className='flex items-center gap-2'>
                  <InputShadcnui
                    className='h-4 w-4'
                    type='checkbox'
                    id='display'
                    onChange={va => {
                      handleOnChanges({
                        target: {
                          id: 'display',
                          value: va.target.checked ? 'block' : 'flex'
                        }
                      })
                    }}
                    checked={
                      state.builder.selectedElement.styles.display === 'block'
                    }
                  />
                  <LabelShadcnui className='text-muted-foreground'>
                    Block
                  </LabelShadcnui>
                </div>

                <div className='flex flex-col gap-2'>
                  <LabelShadcnui className='text-muted-foreground'>
                    Direction
                  </LabelShadcnui>
                  <Select
                    value={
                      state.builder.selectedElement.styles.flexDirection ||
                      'column'
                    }
                    onValueChange={value => {
                      handleOnChanges({
                        target: {
                          id: 'flexDirection',
                          value: value
                        }
                      })
                    }}
                    disabled={
                      state.builder.selectedElement.styles.display === 'block'
                    }
                  >
                    <SelectTrigger className='w-full'>
                      <SelectValue placeholder='Select direction' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value='row'>Row</SelectItem>
                        <SelectItem value='column'>Column</SelectItem>
                        <SelectItem value='row-reverse'>Row Reverse</SelectItem>
                        <SelectItem value='column-reverse'>
                          Column Reverse
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </>
      )}
    </Accordion>
  )
}

export default SettingsTab
