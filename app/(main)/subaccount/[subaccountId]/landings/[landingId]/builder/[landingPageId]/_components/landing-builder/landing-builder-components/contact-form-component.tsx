'use client'
import ContactForm from '@/components/ui/Forms/contact-form'
import { Badge } from '@/components/ui/badge'
import { toast } from '@/components/ui/use-toast'
import { BuilderBtns } from '@/types/projectTypes'
import {
  getLanding,
  saveActivityLogsNotification,
  upsertContact
} from '@/lib/queries'

import { ContactUserFormSchema } from '@/utils/constants'
import {
  BuilderElement,
  useBuilder
} from '@/providers/builder/builder-provider'
import clsx from 'clsx'
import { Trash } from 'lucide-react'
import { useRouter } from 'next/navigation'

import React from 'react'
import { z } from 'zod'
import { inter } from '@/app/fonts'

type Props = {
  element: BuilderElement
}

const ContactFormComponent = (props: Props) => {
  const { dispatch, state, subaccountId, landingId, pageDetails } = useBuilder()
  const router = useRouter()

  const handleDragStart = (e: React.DragEvent, type: BuilderBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }

  const handleOnClickBody = (e: React.MouseEvent) => {
    e.stopPropagation()
    dispatch({
      type: 'CHANGE_CLICKED_ELEMENT',
      payload: {
        elementDetails: props.element
      }
    })
  }

  const styles = props.element.styles

  const goToNextPage = async () => {
    if (!state.builder.liveMode) return
    const landingPages = await getLanding(landingId)
    if (!landingPages || !pageDetails) return
    if (landingPages.LandingPages.length > pageDetails.order + 1) {
      const nextPage = landingPages.LandingPages.find(
        page => page.order === pageDetails.order + 1
      )
      if (!nextPage) return
      router.replace(
        `${process.env.NEXT_PUBLIC_SCHEME}${landingPages.subDomainName}.${process.env.NEXT_PUBLIC_DOMAIN}/${nextPage.url}`
      )
    }
  }

  const handleDeleteElement = () => {
    dispatch({
      type: 'DELETE_ELEMENT',
      payload: { elementDetails: props.element }
    })
  }

  const onFormSubmit = async (
    values: z.infer<typeof ContactUserFormSchema>
  ) => {
    if (!state.builder.liveMode) return

    try {
      const response = await upsertContact({
        ...values,
        subAccountId: subaccountId
      })
      //WIP Call trigger endpoint
      await saveActivityLogsNotification({
        agencyId: undefined,
        description: `A New contact signed up | ${response?.name}`,
        subaccountId: subaccountId
      })
      toast({
        title: 'Success',
        description: 'Successfully Saved your info'
      })
      await goToNextPage()
    } catch (error) {
      console.error(error)
      toast({
        variant: 'destructive',
        title: 'Failed',
        description: 'Could not save your information'
      })
    }
  }

  return (
    <div
      data-testid={`contactform-component-${props.element.id}`}
      style={{
        ...styles,
        ...(styles.backgroundImage
          ? {
              background: `url(${styles.backgroundImage}) center/cover no-repeat`
            }
          : {})
      }}
      draggable
      onDragStart={e => handleDragStart(e, 'contactForm')}
      onClick={handleOnClickBody}
      className={clsx(
        'relative m-[5px] flex w-full items-center justify-center p-[2px] text-[16px] transition-all',
        {
          '!border-blue-500':
            state.builder.selectedElement.id === props.element.id,

          '!border-solid':
            state.builder.selectedElement.id === props.element.id,
          'border-[1px] border-dashed border-slate-300': !state.builder.liveMode
        }
      )}
    >
      {state.builder.selectedElement.id === props.element.id &&
        !state.builder.liveMode && (
          <Badge
            className={clsx(
              'absolute -left-[1px] -top-[23px] rounded-none rounded-t-lg',
              inter.className
            )}
          >
            {state.builder.selectedElement.name}
          </Badge>
        )}
      <ContactForm
        subTitle='Contact Us'
        title='Want a free quote? We can help you'
        apiCall={onFormSubmit}
      />
      {state.builder.selectedElement.id === props.element.id &&
        !state.builder.liveMode && (
          <div className='absolute -right-[1px] -top-[25px] rounded-none rounded-t-lg bg-primary px-2.5 py-1 text-xs font-bold !text-white'>
            <Trash
              className='cursor-pointer'
              size={16}
              onClick={handleDeleteElement}
            />
          </div>
        )}
    </div>
  )
}

export default ContactFormComponent
