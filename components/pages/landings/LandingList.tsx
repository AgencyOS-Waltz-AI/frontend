import { type dialogInfo } from '@/utils/constants'
import Title from '@/components/ui/Title'
import LandingCard from './LandingCard'
import { v4 as uuid } from 'uuid'
import Button from '@/components/ui/Button'
import { Loader, Plus } from 'lucide-react'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import ModalDeletelanding from './modals/ModalDeleteLanding'
import ModalSharelanding from './modals/ModalShareLanding'
import ModalDuplicateLanding from './modals/ModalDuplicateLanding'
import ModalMoveToFolder from './modals/ModalMoveToFolder'
import {
  createlandingPage,
  DeleteLanding,
  DuplicateLanding,
  getAllLandings
} from '@/lib/queries'
import { createClient } from '@/utils/supabase/client'
import { LandingPage } from '@prisma/client'
import ModalCreateLanding from './modals/ModalCreateLanding'
// import axios from 'axios'

const landingDialogs: {
  [key: string]: (
    handleClose: () => void,
    handleSubmit: () => void | Promise<void>
  ) => JSX.Element
} = {
  'Move to folder': handleClose => <ModalMoveToFolder onClose={handleClose} />,
  Duplicate: (handleClose, handleSubmit) => (
    <ModalDuplicateLanding onClose={handleClose} handleSubmit={handleSubmit} />
  ),
  Delete: (handleClose, handleSubmit) => (
    <ModalDeletelanding onClose={handleClose} handleSubmit={handleSubmit} />
  ),
  Share: handleClose => <ModalSharelanding onClose={handleClose} />
}

interface ILandingList {
  searchQuery: string
  isCreateModalOpen: boolean
  handleCreateModalClose: () => void
  handleOpenModal: () => void
}

export default function LandingList({
  searchQuery,
  handleCreateModalClose,
  handleOpenModal,
  isCreateModalOpen
}: ILandingList) {
  const supabase = createClient()
  const [landings, setlandings] = useState<
    (LandingPage & { subAccountId: string })[]
  >([])
  const [isFetching, setIsFetching] = useState<boolean>(true)
  const [dialogInfo, setDialogInfo] = useState<dialogInfo | null>(null)
  const [selectedDropDownId, setSelectedDropDownId] = useState<string | null>(
    null
  )

  const openDialog = (type: dialogInfo) => {
    setDialogInfo(type)
  }

  const closeDialog = () => {
    setDialogInfo(null)
  }

  const handleSelectedDropDown = (dropdownId: string | null) => {
    if (selectedDropDownId) setSelectedDropDownId(null)
    else setSelectedDropDownId(dropdownId)
  }
  const fetchLandings = useCallback(async () => {
    setIsFetching(true)
    try {
      const { data: user, error: authError } = await supabase.auth.getUser()
      
      if (authError) {
        throw new Error(`Authentication error: ${authError.message}`)
      }

      if (!user.user?.email) {
        throw new Error('No user email found')
      }

      const landings = await getAllLandings(user.user.email)
      if (!landings) {
        throw new Error('Failed to fetch landings')
      }

      setlandings(landings)
    } catch (error) {
      console.error('Error details:', error)
      setlandings([])
    } finally {
      setIsFetching(false)
    }
  }, [supabase.auth])

  useEffect(() => {
    fetchLandings()
  }, [fetchLandings])

  const handleCreateLandingPage = async (name: string) => {
    const { data: user } = await supabase.auth.getUser()
    const newLanding = await createlandingPage(
      name,
      landings[0]?.landingId,
      landings[0]?.subAccountId,
      user.user?.email as string
    )

    if (newLanding) {
      setlandings(landings => [...landings, newLanding])
    }
  }

  const actions: { [key: string]: () => void | Promise<void> } = useMemo(
    () => ({
      Delete: async () => {
        const defaultSubAccountId = '79baa551-5d1c-4637-a3ba-9ab274381a31'
        const deletedlanidng = await DeleteLanding(
          dialogInfo?.landingPageId || '',
          landings[0]?.subAccountId || defaultSubAccountId
        )
        setlandings(landings =>
          landings.filter(landing =>
            deletedlanidng
              ? landing.landingPageId !== deletedlanidng.landingPageId
              : true
          )
        )
        closeDialog()
      },
      Duplicate: async () => {
        const duplicateLanding = await DuplicateLanding(
          dialogInfo?.landingPageId || ''
        )
        if (duplicateLanding) {
          setlandings(landings => [
            ...landings,
            { ...duplicateLanding, subAccountId: duplicateLanding.subAccountId }
          ])
        }
      }
    }),
    [landings, dialogInfo]
  )

  const getFilteredlandings = () => {
    if (searchQuery) {
      return landings.filter(landing =>
        landing.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    } else {
      return landings
    }
  }

  if (isFetching) {
    return (
      <div className='my-3 flex w-full items-center'>
        <Loader className='mx-auto animate-spin' />
      </div>
    )
  }
  if (landings.length <= 0)
    return (
      <div className='flex min-h-[50vh] w-full items-center justify-center'>
        <div className='text-center'>
          <Title
            tag='h1'
            text='Create Landing pages'
            className='my-5 text-2xl font-semibold text-[#010101]'
          />
          <p className='max-w-[450px] text-[16px] text-[#646363]'>
            No Landing pages
          </p>
          <Button
            onClick={handleOpenModal}
            variant={'cta'}
            size={'cta'}
            className='mx-auto my-6 flex items-center gap-2 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
          >
            <Plus />
            Add First landing
          </Button>
        </div>
        {isCreateModalOpen && (
          <ModalCreateLanding
            handleSubmit={(name: string) => handleCreateLandingPage(name)}
            onClose={handleCreateModalClose}
          />
        )}
      </div>
    )
  return (
    <div className='mx-auto mt-6'>
      <div className='grid grid-cols-[repeat(auto-fill,minmax(191px,1fr))] gap-6 p-4'>
        {getFilteredlandings().map(landing => (
          <LandingCard
            key={uuid()}
            title={landing.name}
            updateDate={landing.updatedAt}
            imageUrl={landing.previewImage}
            subaccountId={landing.subAccountId}
            landingId={landing.landingId}
            landingPageId={landing.landingPageId}
            selectedDropDownId={selectedDropDownId}
            handleSelectedDropDown={handleSelectedDropDown}
            openDialog={openDialog}
          />
        ))}
      </div>
      {dialogInfo?.landingPageId &&
        landingDialogs[dialogInfo.type] &&
        landingDialogs[dialogInfo.type](closeDialog, actions[dialogInfo.type])}
      {isCreateModalOpen && (
        <ModalCreateLanding
          handleSubmit={(name: string) => handleCreateLandingPage(name)}
          onClose={handleCreateModalClose}
        />
      )}
    </div>
  )
}
