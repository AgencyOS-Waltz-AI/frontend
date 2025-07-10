import { type dialogInfo } from '@/utils/constants'
import Title from '@/components/ui/Title'
import LandingCard from './LandingCard'
import { v4 as uuid } from 'uuid'
import Button from '@/components/ui/Button'
import Image from 'next/image'
import { Loader, Plus } from 'lucide-react'
import React, { useEffect, useMemo, useState, useCallback } from 'react'
import ModalDeletelanding from './modals/ModalDeleteLanding'
import ModalSharelanding from './modals/ModalShareLanding'
import ModalDuplicateLanding from './modals/ModalDuplicateLanding'
import ModalMoveToFolder from './modals/ModalMoveToFolder'
import ModalRenameLanding from './modals/ModalRenameLanding'
import { LandingPage } from '@prisma/client'
import ModalCreateLanding from './modals/ModalCreateLanding'
import { MainLoader } from '@/components/ui/loading_'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import {
  createlandingPage,
  deleteLandingPage,
  getSimplifiedLandingPages,
  // getLandingPageUrl,
  duplicateLanding,
  renameLanding
} from '@/lib/landing-service'
import { useToast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'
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
    const landing = currentLandings.find(
      l => l.landingPageId === dialogInfo?.landingPageId
    )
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
    <ModalSharelanding
      onClose={handleClose}
      landingPageId={dialogInfo?.landingPageId || ''}
    />
  )
}

interface ILandingList {
  searchQuery: string
  isCreateModalOpen: boolean
  isAgencyOwner: boolean
  isAICapReached: boolean
  handleCreateModalClose: () => void
  handleOpenModal: () => void
}

export default function LandingList({
  searchQuery,
  handleCreateModalClose,
  handleOpenModal,
  isCreateModalOpen,
  isAgencyOwner,
  isAICapReached
}: ILandingList) {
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
  const { toast } = useToast()
  const router = useRouter()

  const openDialog = (type: dialogInfo) => {
    setDialogInfo(type)
    setSelectedDropDownId(null)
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
      const user = getUserData()
      if (user !== null) {
        const response = await getSimplifiedLandingPages(true, currentPage, 10)
        const allLanding = response?.landings
        const totalCount = response?.totalCount
        if (response?.landings) {
          setlandings(prevLandings =>
            currentPage > 1 ? [...prevLandings, ...allLanding] : allLanding
          )
          setTotalCount(totalCount || 0)
        } else setlandings([])
      } else {
        setlandings([])
        setIsFetching(false)
      }
    } catch (error) {
      console.error('Error fetching landings:', error)
      toast({
        title: 'Error',
        description:
          error instanceof Error
            ? error.message
            : 'An unexpected error occurred',
        variant: 'destructive',
        duration: 3000
      })
      setlandings([])
    } finally {
      setIsFetching(false)
    }
  }, [currentPage, toast])

  useEffect(() => {
    if (searchQuery.length >= 1) return
    fetchLandings()
  }, [currentPage, searchQuery, fetchLandings])

  const fetchLandingsWithSearchQuery = useCallback(async () => {
    if (searchQuery.length < 1) {
      return
    }
    setIsSearchFetching(true)
    try {
      const user = getUserData()
      if (user !== null) {
        const response = await getSimplifiedLandingPages(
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
  }, [searchQuery])

  useEffect(() => {
    if (searchQuery.length >= 1) {
      fetchLandingsWithSearchQuery()
    } else {
      if (searchQuery === '') {
        setSearchedList([])
      }
    }
  }, [searchQuery, fetchLandingsWithSearchQuery])

  const handleCreateLandingPage = async (name: string) => {
    const landingId = landings[0]?.landingId
    try {
      const user = getUserData()
      if (user !== null) {
        const newLanding = await createlandingPage(name, landingId)
        const response = await getSimplifiedLandingPages(false, 1, 1)
        if (response) {
          router.push(
            `/subaccount/${response.landings[0].subAccountId}/landings/${response.landings[0].landingId}/builder/${newLanding.landingPageId}`
          )
        }
        if (newLanding) {
          setlandings(landings => [newLanding, ...landings])
        }
      }
    } catch (err) {
      console.error(err)
      toast({
        title: 'Error',
        description:
          err instanceof Error ? err.message : 'An unexpected error occurred.',
        variant: 'destructive'
      })
    }
  }

  const actions: { [key: string]: (newName?: string) => void | Promise<void> } =
    useMemo(
      () => ({
        Delete: async () => {
          try {
            const deletedLanding = await deleteLandingPage(
              dialogInfo?.landingPageId || '',
              landings[0]?.subAccountId || ''
            )

            setlandings(landings =>
              landings.filter(landing =>
                deletedLanding
                  ? landing.landingPageId !==
                    deletedLanding?.deletedLanding?.landingPageId
                  : true
              )
            )
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
          } catch (error: any) {
            console.error(error)
            toast({
              title: 'Error',
              description: error?.message || 'An unexpected error occurred.',
              variant: 'destructive'
            })
          }
          // const deletedLanding = await deleteLandingPage(
          //   dialogInfo?.landingPageId || '',
          //   landings[0]?.subAccountId || defaultSubAccountId
          // )
          // console.log('Error is as', deletedLanding)
          // if (deletedLanding.status === 200) {
          //   toast({
          //     title: 'Success',
          //     description:
          //       deletedLanding?.data?.message || 'Deleted Successfully',
          //     duration: 3000,
          //      className: 'border-green-500 '
          //   })
          //   setlandings(landings =>
          //     landings.filter(landing =>
          //       deletedLanding?.data
          //         ? landing.landingPageId !== deletedLanding?.data?.deletedLanding?.landingPageId
          //         : true
          //     )
          //   )
          // } else {
          //   toast({
          //     title: 'Error',
          //     description:
          //       deletedLanding?.response?.data?.detail ||
          //       'Error deleting landing page',
          //     variant: 'destructive'
          //   })
          // }
          closeDialog()
        },

        Duplicate: async () => {
          try {
            const duplicatedLanding = await duplicateLanding(
              dialogInfo?.landingPageId || ''
            )
            if (duplicatedLanding && duplicatedLanding) {
              setlandings(prevLandings => [duplicatedLanding, ...prevLandings])
              setSelectedDropDownId(null)
            }

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
          } catch (error: any) {
            console.error(error)
            toast({
              title: 'Error',
              description: error?.message || 'An unexpected error occurred.',
              variant: 'destructive'
            })
          }
          closeDialog()
        },

        Rename: async (newName?: string) => {
          if (!newName) return
          try {
            const updatedLanding = await renameLanding(
              dialogInfo?.landingPageId || '',
              newName
            )

            if (updatedLanding.success) {
              setlandings(prevLandings =>
                prevLandings.map(landing =>
                  landing.landingPageId === updatedLanding.data.landingPageId
                    ? { ...landing, name: updatedLanding.data.name }
                    : landing
                )
              )
            }
          } catch (error: unknown) {
            console.error(error)
            toast({
              title: 'Error',
              description:
                error instanceof Error
                  ? error.message
                  : 'Failed to rename landing page.',
              variant: 'destructive'
            })
          } finally {
            closeDialog()
          }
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
          text="You haven't created any web pages yet."
          className='mt-6 text-center text-2xl font-semibold leading-[32px] text-[#010101] md:leading-[40px] lg:leading-[48px]'
        />
        <p className='mt-3 text-center text-base text-gray-500'>
          Start by creating your first one - it&apos;s quick and easy.
        </p>
        <div className='mt-6'>
          <Button
            onClick={handleOpenModal}
            variant={'cta'}
            size={'cta'}
            className='flex items-center gap-2 bg-orange-500 text-base text-white duration-100 ease-in-out hover:bg-orange-600 hover:text-white'
            disabled={isAgencyOwner && isAICapReached}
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
      {searchQuery.length >= 1 &&
        searchedList?.length === 0 &&
        !isSearchFetching && (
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
      <div className='grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-8 sm:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(320px,1fr))] lg:grid-cols-[repeat(auto-fill,minmax(340px,1fr))]'>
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
              className='flex h-[40px] min-w-[150px] items-center justify-center gap-[8px] rounded-[48px] bg-orange-500 px-4 py-3 text-white hover:bg-orange-700'
            >
              {!isFetching ? 'Load More' : <Loader className='animate-spin' />}
            </Button>
          </div>
        )}

      {dialogInfo?.landingPageId &&
        landingDialogs[dialogInfo.type] &&
        //landingDialogs[dialogInfo.type](closeDialog, actions[dialogInfo.type])}
        landingDialogs[dialogInfo.type](
          closeDialog,
          actions[dialogInfo.type],
          dialogInfo,
          landings
        )}
      {isCreateModalOpen && (
        <ModalCreateLanding
          handleSubmit={(name: string) => handleCreateLandingPage(name)}
          onClose={handleCreateModalClose}
        />
      )}
    </div>
  )
}
