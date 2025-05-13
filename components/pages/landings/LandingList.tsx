import { type dialogInfo } from '@/utils/constants'
import Title from '@/components/ui/Title'
import LandingCard from './LandingCard'
import { v4 as uuid } from 'uuid'
import Button from '@/components/ui/Button'
import Image from 'next/image'
import { Loader, Plus } from 'lucide-react'
import React, { useEffect, useMemo, useState } from 'react'
import ModalDeletelanding from './modals/ModalDeleteLanding'
import ModalSharelanding from './modals/ModalShareLanding'
import ModalDuplicateLanding from './modals/ModalDuplicateLanding'
import ModalMoveToFolder from './modals/ModalMoveToFolder'
import ModalRenameLanding from './modals/ModalRenameLanding'
import {
  // createlandingPage,
  DeleteLanding,
  DuplicateLanding,
  getAllLandings,
  RenameLanding
} from '@/lib/queries'
import { LandingPage } from '@prisma/client'
import ModalCreateLanding from './modals/ModalCreateLanding'
import useFetchUser from '@/hooks/useFetchUser'
import { MainLoader } from '@/components/ui/loading_'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { createlandingPage } from '@/lib/landing-service'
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
    )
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
  const [currentPage, setCurrentPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [searchedList, setSearchedList] = useState<
    (LandingPage & { subAccountId: string })[]
  >([])
  const [isSearchFetching, setIsSearchFetching] = useState<boolean>(false)
  const user = getUserData()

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
    try {
      if (user !== null) {
        const response = await getAllLandings(
          user.email || '',
          true,
          currentPage,
          10
        )
        const allLanding = response?.landings
        const totalCount = response?.totalCount
        setlandings(prev => [...prev, ...allLanding])
        setTotalCount(totalCount || 0)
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

  const fetchLandingsWithSearchQuery = async () => {
    if (searchQuery.length < 1) {
      return
    }
    setIsSearchFetching(true)
    const user = await getUser()
    try {
      if (user !== null) {
        const response = await getAllLandings(
          user.email || '',
          true,
          1, // Just fetch the first page for search
          100,
          searchQuery
        )
        const allLanding = response?.landings
        setSearchedList(allLanding)
      } else {
        setSearchedList([])
        setIsSearchFetching(false)
      }
    } catch (error) {
      console.error('Error fetching landings:', error)
      setSearchedList([])
    } finally {
      setIsSearchFetching(false)
    }
  }

  useEffect(() => {
    if (searchQuery.length >= 1) return
    fetchLandings()
  }, [currentPage])

  useEffect(() => {
    if (searchQuery.length >= 1) {
      fetchLandingsWithSearchQuery()
    } else {
      if (searchQuery === '') {
        // setIsFetching(false)
        setSearchedList([])
      }
    }
  }, [searchQuery])

  const handleCreateLandingPage = async (name: string) => {
    const landingId = landings[0]?.landingId
    const subAccountId = landings[0]?.subAccountId 
    try {
      if (user !== null) {
        const newLanding = await createlandingPage(
          name,
          landingId,
          subAccountId,
          user.email as string,
          user.userId,
        )

        if (newLanding) {
          setlandings(landings => [newLanding, ...landings])
        }
      }
    } catch (err) {
      console.error(err)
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

  if (isFetching && landings.length <= 0) {
    return (
      <div className='my-3 flex min-h-[400px] w-full items-center justify-center'>
        <MainLoader />
      </div>
    )
  }
  if (landings?.length <= 0)
    return (
      <div className='mt-11 flex flex-col items-center justify-center'>
        <Image
          src='https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//Empty.svg'
          alt='No data available'
          width={192}
          height={192}
        />
        <Title
          tag='h2'
          text='You haven&apos;t created any web pages yet.'
          className='mt-6 text-2xl leading-[32px] font-semibold text-[#010101] text-center'
        />
        <p className='mt-3 text-base text-gray-500 text-center'>
          Start by creating your first one - it&apos;s quick and easy.
        </p>
        <div className='mt-6'>
          <Button
            onClick={handleOpenModal}
            variant={'cta'}
            size={'cta'}
            className='flex items-center gap-2 bg-[#2E6CFF] text-white text-base duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
          >
            <Plus />
            Add First Web Page
          </Button>
        </div>
        {isCreateModalOpen && (
          <ModalCreateLanding
            handleSubmit={(name: string) => handleCreateLandingPage(name)}
            onClose={handleCreateModalClose}
          />
        )}
      </div>

      // <div className='flex min-h-[50vh] w-full items-center justify-center'>
      //   <div className='text-center'>
      //     <Title
      //       tag='h1'
      //       text='Create Web Pages'
      //       className='my-5 text-2xl font-semibold text-[#010101]'
      //     />
      //     <p className='max-w-[450px] text-[16px] text-[#646363]'>
      //       No Web Pages
      //     </p>
      //     <Button
      //       onClick={handleOpenModal}
      //       variant={'cta'}
      //       size={'cta'}
      //       className='mx-auto my-6 flex items-center gap-2 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
      //     >
      //       <Plus />
      //       Add First Web Page
      //     </Button>
      //   </div>
      //   {isCreateModalOpen && (
      //     <ModalCreateLanding
      //       handleSubmit={(name: string) => handleCreateLandingPage(name)}
      //       onClose={handleCreateModalClose}
      //     />
      //   )}
      // </div>
    )

  const landingsToDisplay = searchQuery.length >= 1 ? searchedList : landings

  return (
    <div className='mx-auto mt-6'>
      {searchQuery.length >= 1 && isSearchFetching && (
        <div className='flex min-h-[10vh] w-full flex-col items-center justify-center'>
          <MainLoader />
        </div>
      )}
      {searchQuery.length >= 1 && searchedList?.length === 0 && !isSearchFetching && (
        <div className='flex min-h-[50vh] w-full items-center justify-center'>
          <div className='text-center'>
            <Title
              tag='h1'
              text='Sorry, no results found'
              className='my-5 text-2xl font-semibold text-[#010101]'
            />{' '}
          </div>
        </div>
      )}
      {/* Wrapper that centers only on mobile */}
<div className='flex justify-center sm:block'>
  <div className='grid grid-cols-[repeat(auto-fill,minmax(191px,1fr))] gap-6'>
    {landingsToDisplay?.map(landing => (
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
</div>

      {/* <div className='grid grid-cols-[repeat(auto-fill,minmax(191px,1fr))] gap-6 p-4'>
        {landingsToDisplay?.map(landing => (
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
      </div> */}

      {(searchQuery === '' || searchQuery.length < 1) &&
        landings?.length < totalCount && (
          <div className='mt-10 flex items-center justify-center'>
            <Button
              onClick={() => {
                setCurrentPage(currentPage + 1)
              }}
              disabled={isFetching}
              className='flex h-[40px] min-w-[150px] items-center justify-center gap-[8px] rounded-[48px] bg-[#2E6CFF] px-4 py-3 text-white hover:bg-[#2E6CFF]/90'
            >
              {!isFetching ? 'Load More' : <Loader className='animate-spin' />}
            </Button>
          </div>
        )}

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