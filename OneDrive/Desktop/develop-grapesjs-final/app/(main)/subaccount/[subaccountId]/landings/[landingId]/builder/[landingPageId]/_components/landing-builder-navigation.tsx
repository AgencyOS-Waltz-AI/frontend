'use client'
import { ButtonSchadcnui } from '@/components/ui/ButtonSchadcnui'
import { InputShadcnui } from '@/components/ui/InputShadcnui'
import { Switch } from '@/components/ui/switch'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import api from '@/lib/axios'
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger
// } from '@/components/ui/tooltip'
import { saveActivityLogsNotification, upsertLandingPage } from '@/lib/queries'
import { DeviceTypes, useBuilder } from '@/providers/builder/builder-provider'
import { LandingPage } from '@prisma/client'
import clsx from 'clsx'
import {
  ArrowLeftCircle,
  EyeIcon,
  Laptop,
  Loader,
  Redo2,
  Smartphone,
  Tablet,
  Undo2
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { FocusEventHandler, useEffect, useState } from 'react'
import { toast } from 'sonner'

type Props = {
  landingId: string
  landingPageDetails: LandingPage
  subaccountId: string
}

const LandingBuilderNavigation = ({
  landingId,
  landingPageDetails,
  subaccountId
}: Props) => {
  const router = useRouter()
  const { state, dispatch } = useBuilder()
  const [aiContentToggler, setaiContentToggler] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const [isSaveLoading, setisSaveLoading] = useState(false);

  useEffect(() => {
    dispatch({
      type: 'SET_LANDINGPAGE_ID',
      payload: { landingPageId: landingPageDetails.landingPageId }
    })
    // }, [landingPageDetails])
  }, [landingPageDetails, dispatch])

  const handleOnBlurTitleChange: FocusEventHandler<
    HTMLInputElement
  > = async event => {
    if (event.target.value === landingPageDetails.name) return
    if (event.target.value) {
      await upsertLandingPage(
        subaccountId,
        {
          landingPageId: landingPageDetails.landingPageId,
          name: event.target.value,
          order: landingPageDetails.order
        },
        landingId
      )

      toast('Success', {
        description: 'Saved Landing Page title'
      })
      router.refresh()
    } else {
      toast('Oppse!', {
        description: 'You need to have a title!'
      })
      event.target.value = landingPageDetails.name
    }
  }

  const handlePreviewClick = () => {
    dispatch({ type: 'TOGGLE_PREVIEW_MODE' })
    dispatch({ type: 'TOGGLE_LIVE_MODE' })
  }

  const handleUndo = () => {
    dispatch({ type: 'UNDO' })
  }

  const handleRedo = () => {
    dispatch({ type: 'REDO' })
  }

  const handleOnSave = async () => {
    const content = JSON.stringify(state.builder.elements)
    try {
      setisSaveLoading(true);
      const response = await upsertLandingPage(
        subaccountId,
        {
          ...landingPageDetails,
          content,
          aiContentJson: landingPageDetails.aiContentJson ?? undefined // Adjust aiContentJson to match expected type
        },
        landingId
      )
      await saveActivityLogsNotification({
        agencyId: undefined,
        description: `Updated a landing page | ${response?.name}`,
        subaccountId: subaccountId
      })
      toast('Success', {
        description: 'Saved Editor'
      })
    } catch (error) {
      console.error('Error saving builder:', error) // Log the error
      toast('Oppse!', {
        description: 'Could not save editor'
      })
    } finally {
      setisSaveLoading(false);
    }
  }

  const createEnhancedContent = async () => {
    try {
      setisLoading(true);
      const [res] = await Promise.all([api.post('/landing-page/generate', {
        "landingPageId": landingPageDetails.landingPageId,
        "fetchAlreadyGenerated": false
        // method: "POST",
        // headers: {
        //   "Authorization": `Bearer ${session?.access_token || ""}`,
        //   "Content-Type": "application/json"
        // },
        // body: JSON.stringify({
        //   "landingPageId": landingPageDetails.landingPageId,
        //   "fetchAlreadyGenerated": false
        // })
      })])
      const aiData = res.data;
      // await updateAIEnhanced(landingPageDetails.landingPageId)
      landingPageDetails.aiContentJson = aiData?.aiContentJson;
      /* eslint-disable @typescript-eslint/no-explicit-any */
    } catch (error: any) {
      console.log(error?.message);
    } finally {
      setisLoading(false);
    }
  }

  const switchToAiContent = async () => {
    const toggler = !aiContentToggler;
    setaiContentToggler(() => !aiContentToggler);
    dispatch({
      type: "LOAD_DATA",
      payload: {
        /* eslint-disable @typescript-eslint/no-explicit-any */
        elements: toggler ? landingPageDetails.aiContentJson as any : JSON.parse(landingPageDetails.content || '[]'),
        withLive: false
      }
    })
  }

  return (
    // <TooltipProvider>
    <nav
      className={clsx(
        'flex items-center justify-between gap-2 border-b-[1px] p-6 transition-all',
        { '!h-0 !overflow-hidden !p-0': state.builder.previewMode }
      )}
    >
      <aside className='flex w-[300px] max-w-[260px] items-center gap-4'>
        {/* <Link href={`/subaccount/${subaccountId}/landings/${landingId}`}>
          <ArrowLeftCircle />
        </Link> */}
        <Link href='/agency'>
          <ArrowLeftCircle />
        </Link>
        <div className='flex w-full flex-col'>
          <InputShadcnui
            defaultValue={landingPageDetails.name}
            className='m-0 h-5 border-none p-0 text-lg'
            onBlur={handleOnBlurTitleChange}
          />
          <span className='text-sm text-muted-foreground'>
            Path: /{landingPageDetails.url}
          </span>
        </div>
      </aside>
      <aside>
        <Tabs
          defaultValue='Desktop'
          className='w-fit'
          value={state.builder.device}
          onValueChange={value => {
            dispatch({
              type: 'CHANGE_DEVICE',
              payload: { device: value as DeviceTypes }
            })
          }}
        >
          <TabsList className='grid h-fit w-full grid-cols-3 bg-transparent'>
            {/* <Tooltip>
                <TooltipTrigger> */}
            <TabsTrigger
              value='Desktop'
              className='h-10 w-10 p-0 data-[state=active]:bg-muted'
            >
              <Laptop />
            </TabsTrigger>
            {/* </TooltipTrigger>
                <TooltipContent>
                  <p>Desktop</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger> */}
            <TabsTrigger
              value='Tablet'
              className='h-10 w-10 p-0 data-[state=active]:bg-muted'
            >
              <Tablet />
            </TabsTrigger>
            {/* </TooltipTrigger>
                <TooltipContent>
                  <p>Tablet</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger> */}
            <TabsTrigger
              value='Mobile'
              className='h-10 w-10 p-0 data-[state=active]:bg-muted'
            >
              <Smartphone />
            </TabsTrigger>
            {/* </TooltipTrigger>
                <TooltipContent>
                  <p>Mobile</p>
                </TooltipContent>
              </Tooltip> */}
          </TabsList>
        </Tabs>
      </aside>
      <aside className='flex items-center gap-2'>
        <ButtonSchadcnui
          variant={'ghost'}
          size={'icon'}
          className='hover:bg-slate-800'
          onClick={handlePreviewClick}
        >
          <EyeIcon />
        </ButtonSchadcnui>
        <ButtonSchadcnui
          disabled={!(state.history.currentIndex > 0)}
          onClick={handleUndo}
          variant={'ghost'}
          size={'icon'}
          className='hover:bg-slate-800'
        >
          <Undo2 />
        </ButtonSchadcnui>
        <ButtonSchadcnui
          disabled={
            !(state.history.currentIndex < state.history.history.length - 1)
          }
          onClick={handleRedo}
          variant={'ghost'}
          size={'icon'}
          className='mr-4 hover:bg-slate-800'
        >
          <Redo2 />
        </ButtonSchadcnui>
        <div className='item-center mr-4 flex flex-col'>
          <div className='flex flex-row items-center gap-4'>
            Draft
            <Switch disabled defaultChecked={true} />
            Publish
          </div>
          <span className='text-sm text-muted-foreground'>
            Last updated {landingPageDetails.updatedAt.toLocaleDateString()}
          </span>
        </div>
        <ButtonSchadcnui disabled={isSaveLoading} onClick={handleOnSave}>{isSaveLoading ?  <Loader className='animate-spin' width={24} /> :'Save'}</ButtonSchadcnui>
        <ButtonSchadcnui disabled={isLoading} onClick={createEnhancedContent}>{isLoading ? <Loader className='animate-spin' width={24} /> : 'Enhanced Content'}</ButtonSchadcnui>
        {/* <pre>{JSON.stringify(landingPageDetails?.aiContentJson)}</pre> */}
        {/* eslint-disable @typescript-eslint/no-explicit-any */}
        {(Array.isArray(landingPageDetails?.aiContentJson) && (landingPageDetails?.aiContentJson as Array<any>)?.length > 0) && <ButtonSchadcnui onClick={switchToAiContent}>AI Content</ButtonSchadcnui>}
        {/* {JSON.stringify(landingPageDetails?.aiContentJson)} */}
      </aside>
    {/* {JSON.stringify(landingPage)} */}
    </nav>
    // </TooltipProvider>
  )
}

export default LandingBuilderNavigation
