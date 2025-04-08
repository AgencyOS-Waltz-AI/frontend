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
import { MainLoader } from '@/components/ui/loading_'
import { getUserPlan } from '@/lib/services'
import { useToast } from '@/hooks/use-toast'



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
  onLandingCreatedOrDeleted?: () => void
}

export default function LandingList({ searchQuery, handleCreateModalClose, handleOpenModal, isCreateModalOpen, onLandingCreatedOrDeleted }: ILandingList) {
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
  const [userPlan, setUserPlan] = useState<'basic' | 'pro' | null>(null)
  const [hasPlanError, setHasPlanError] = useState(false)
  const { toast } = useToast()

  const LANDING_LIMITS: Record<string, number> = {
    basic: 10,
    pro: 15
  }

  const openDialog = (type: dialogInfo) => {
    if (type.type === 'Duplicate') {
      const limit = userPlan ? LANDING_LIMITS[userPlan] : 0
      if (landings.length >= limit || hasPlanError) {
        toast({
          title: 'Limit Reached',
          description: `You’ve reached the maximum landing pages limit for your current plan`,
          variant: 'destructive',
          duration: 3000
        })
        return
      }
    }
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

  const fetchUserPlan = async () => {
    try {
      const user = await getUser()
      if (!user) return
      const planRes = await getUserPlan(user.id)
      if ('plan' in planRes.data) {
        const planName = planRes.data.plan.toLowerCase()
        if (planName.includes('pro')) setUserPlan('pro')
        else if (planName.includes('basic')) setUserPlan('basic')
        else setUserPlan(null)
      } else {
        setHasPlanError(true)
        toast({ title: 'Error', description: 'No plan found for user', variant: 'destructive' })
      }
    } catch (error) {
      console.log("Error fetching the user plan", error)
      setHasPlanError(true)
    }
  }

  const handleCreateLandingPage = async (name: string) => {
    const limit = userPlan ? LANDING_LIMITS[userPlan] : 0
    if (landings.length >= limit || hasPlanError) {
      toast({
        title: 'Limit Reached',
        description: `You’ve reached the maximum landing pages limit for your current plan`,
        variant: 'destructive',
        duration: 3000
      })
      return
    }
    try {
      const user = await getUser()
      if (!user) return
      const newLanding = await createlandingPage(
        name,
        landings[0]?.landingId,
        landings[0]?.subAccountId,
        user.email as string
      )
      if (newLanding) {
        setlandings(prev => [newLanding, ...prev])
        onLandingCreatedOrDeleted?.()
      }
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    if (searchQuery.length < 1) {
      fetchUserPlan()
      fetchLandings()
    }
  }, [currentPage])

  useEffect(() => {
    if (searchQuery.length >= 1) fetchLandingsWithSearchQuery()
    else setSearchedList([])
  }, [searchQuery])

  const fetchLandingsWithSearchQuery = async () => {
    if (searchQuery.length < 1) return
    setIsSearchFetching(true)
    try {
      const user = await getUser()
      if (!user) return
      const response = await getAllLandings(user.email || '', true, 1, 100, searchQuery)
      setSearchedList(response?.landings || [])
    } catch (error) {
      console.error('Error fetching landings:', error)
      setSearchedList([])
    } finally {
      setIsSearchFetching(false)
    }
  }

  const actions: { [key: string]: (newName?: string) => void | Promise<void> } = useMemo(() => ({
    Delete: async () => {
      const deleted = await DeleteLanding(dialogInfo?.landingPageId || '', landings[0]?.subAccountId || '')
      setlandings(prev => prev.filter(l => l.landingPageId !== deleted?.landingPageId))
      closeDialog()
      onLandingCreatedOrDeleted?.()
    },
    Duplicate: async () => {
      if (hasPlanError || !userPlan) {
        toast({
          title: 'Error',
          description: 'Cannot create landing page without valid plan subscription',
          variant: 'destructive',
          duration: 3000
        })
        return
      }
    
      const limit = LANDING_LIMITS[userPlan]
      if (landings.length >= limit) {
        toast({
          title: 'Limit Reached',
          description: `You’ve reached the maximum landing pages limit for your current plan`,
          variant: 'destructive',
          duration: 3000
        })
        return
      }
    
      const duplicate = await DuplicateLanding(dialogInfo?.landingPageId || '')
      if (duplicate) setlandings(prev => [duplicate, ...prev])
    },
    Rename: async (newName?: string) => {
      if (!newName) return
      const updated = await RenameLanding(dialogInfo?.landingPageId || '', newName)
      if (updated) {
        setlandings(prev => prev.map(l => l.landingPageId === updated.landingPageId ? { ...l, name: updated.name } : l))
      }
      closeDialog()
    }
  }), [landings, dialogInfo, userPlan, hasPlanError])

  if (isFetching && landings.length <= 0) {
    return <div className='my-3 flex min-h-[400px] w-full items-center justify-center'><MainLoader /></div>
  }

  if (landings.length === 0) {
    return (
      <div className='flex min-h-[50vh] w-full items-center justify-center'>
        <div className='text-center'>
          <Title tag='h1' text='Create Landing pages' className='my-5 text-2xl font-semibold text-[#010101]' />
          <p className='max-w-[450px] text-[16px] text-[#646363]'>No Landing pages</p>
          <Button onClick={handleOpenModal} variant='cta' size='cta' className='mx-auto my-6 flex items-center gap-2 bg-[#2E6CFF] text-white'>
            <Plus /> Add First landing
          </Button>
        </div>
        {isCreateModalOpen && <ModalCreateLanding handleSubmit={handleCreateLandingPage} onClose={handleCreateModalClose} />}
      </div>
    )
  }

  const landingsToDisplay = searchQuery.length >= 1 ? searchedList : landings

  return (
    <div className='mx-auto mt-6'>
      {searchQuery.length >= 1 && isSearchFetching && (
        <div className='flex min-h-[10vh] w-full flex-col items-center justify-center'><MainLoader /></div>
      )}
      {searchQuery.length >= 1 && searchedList.length === 0 && !isSearchFetching && (
        <div className='flex min-h-[50vh] w-full items-center justify-center'>
          <div className='text-center'>
            <Title tag='h1' text='Sorry, no results found' className='my-5 text-2xl font-semibold text-[#010101]' />
          </div>
        </div>
      )}
      <div className='grid grid-cols-[repeat(auto-fill,minmax(191px,1fr))] gap-6 p-4'>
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

      {(searchQuery === '' || searchQuery.length < 1) && landings.length < totalCount && (
        <div className='mt-10 flex items-center justify-center'>
          <Button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={isFetching}
            className='flex h-[40px] min-w-[150px] items-center justify-center gap-[8px] rounded-[48px] bg-[#2E6CFF] px-4 py-3 text-white hover:bg-[#2E6CFF]/90'
          >
            {!isFetching ? 'Load More' : <Loader className='animate-spin' />}
          </Button>
        </div>
      )}

      {dialogInfo?.landingPageId && landingDialogs[dialogInfo.type] &&
        landingDialogs[dialogInfo.type](closeDialog, actions[dialogInfo.type], dialogInfo, landings)}

      {isCreateModalOpen && <ModalCreateLanding handleSubmit={handleCreateLandingPage} onClose={handleCreateModalClose} />}
    </div>
  )
}
