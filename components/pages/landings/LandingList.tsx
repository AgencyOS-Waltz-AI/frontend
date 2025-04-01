import { type dialogInfo } from '@/utils/constants'
import Title from '@/components/ui/Title'
import LandingCard from './LandingCard'
import { v4 as uuid } from 'uuid'
import Button from '@/components/ui/Button'
import { Loader, Plus } from 'lucide-react'
import React, { useEffect, useMemo, useState } from 'react'
import ModalDeletelanding from './modals/ModalDeleteLanding'
import ModalSharelanding from './modals/ModalShareLanding'
import ModalDuplicateLanding from './modals/ModalDuplicateLanding'
import ModalMoveToFolder from './modals/ModalMoveToFolder'
import ModalRenameLanding from './modals/ModalRenameLanding'
import {
  createlandingPage,
  DeleteLanding,
  DuplicateLanding,
  getAllLandings,
  RenameLanding
} from '@/lib/queries'
import { LandingPage } from '@prisma/client'
import ModalCreateLanding from './modals/ModalCreateLanding'
import useFetchUser from '@/hooks/useFetchUser'
// import axios from 'axios'

const landingDialogs: {
  [key: string]: (
    handleClose: () => void,
    handleSubmit: (name?: string) => void | Promise<void>,
    dialogInfo?: dialogInfo,
    currentLandings?: (LandingPage & { subAccountId: string })[]
  ) => JSX.Element
} = {
  'Move to folder': handleClose => <ModalMoveToFolder onClose={handleClose} />,
  Rename: (handleClose, handleSubmit, dialogInfo, currentLandings = []) => {
    const landing = currentLandings.find(l => l.landingPageId === dialogInfo?.landingPageId);
    return (
      <ModalRenameLanding 
        onClose={handleClose} 
        handleSubmit={handleSubmit} 
        currentName={landing?.name || ''}
      />
    );
  },
  Duplicate: (handleClose, handleSubmit) => (
    <ModalDuplicateLanding onClose={handleClose} handleSubmit={handleSubmit} />
  ),
  Delete: (handleClose, handleSubmit) => (
    <ModalDeletelanding onClose={handleClose} handleSubmit={handleSubmit} />
  ),
  //  Share: handleClose => <ModalSharelanding onClose={handleClose} />
  Share: (handleClose, _, dialogInfo) => (
    <ModalSharelanding onClose={handleClose} landingPageId={dialogInfo?.landingPageId || ''} />
  )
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
  const { getUser } = useFetchUser()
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
  const fetchLandings = async () => {
    setIsFetching(true)
    const user = await getUser()
    try {
      if (user !== null) {
        const { landings } = await getAllLandings(user.email || '', false, 0, 0)
        setlandings(landings)
      } else {
        setlandings([])
        setIsFetching(false)
      }
    } catch (error) {
      console.error('Error fetching landings:', error)
      setlandings([])
    } finally {
      setIsFetching(false)
    }
  }

  useEffect(() => {
    fetchLandings()
  }, [])

  const handleCreateLandingPage = async (name: string) => {
    try {
      const user = await getUser()
      if (user !== null) {
        const newLanding = await createlandingPage(
          name,
          landings[0]?.landingId,
          landings[0]?.subAccountId,
          user.email as string
        )

        if (newLanding) {
          setlandings(landings => [newLanding, ...landings])
        }
      }
    } catch (err) {
      console.log(err)
    }
  }

  const actions: { [key: string]: (newName?: string) => void | Promise<void> } = useMemo(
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
          setlandings(landings => [{ ...duplicateLanding }, ...landings])
        }
      },
      Rename: async (newName?: string) => {
        if (!newName) return;
        
        const updatedLanding = await RenameLanding(
          dialogInfo?.landingPageId || '',
          newName
        );
        
        if (updatedLanding) {
          setlandings(prevLandings => 
            prevLandings.map(landing => 
              landing.landingPageId === updatedLanding.landingPageId
                ? { ...landing, name: updatedLanding.name }
                : landing
            )
          );
        }
        closeDialog();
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
  if (landings?.length <= 0)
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
        //landingDialogs[dialogInfo.type](closeDialog, actions[dialogInfo.type])}
        landingDialogs[dialogInfo.type](closeDialog, actions[dialogInfo.type], dialogInfo, landings)}
      {isCreateModalOpen && (
        <ModalCreateLanding
          handleSubmit={(name: string) => handleCreateLandingPage(name)}
          onClose={handleCreateModalClose}
        />
      )}
    </div>
  )
}
