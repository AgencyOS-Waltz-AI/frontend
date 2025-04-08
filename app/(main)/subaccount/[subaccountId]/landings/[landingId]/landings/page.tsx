'use client'
import * as React from 'react'
import { cn } from '@/lib/classMerge'
import Title from '@/components/ui/Title'
import Button from '@/components/ui/Button'
import SearchInput from '@/components/shared/SearchInput'
import LandingList from '@/components/pages/landings/LandingList'
import { useEffect, useState, useCallback } from 'react'
import { Plus } from 'lucide-react'
import useDebounce from '@/hooks/useDebounce'
import { getUserPlan } from '@/lib/services'
import { getAllLandings } from '@/lib/queries'
import useFetchUser from '@/hooks/useFetchUser'
import { useToast } from '@/hooks/use-toast'




export default function LandingsOverview() {
  const [isModalVisible, setModalVisibility] = useState<boolean>(false)
  const [search, setSearch] = useState<string>('')
  const [userPlan, setUserPlan] = useState<'basic' | 'pro' | null>(null)
  const [landingCount, setLandingCount] = useState(0)
  const [hasPlanError, setHasPlanError] = useState(false)
  const { toast } = useToast()
  const { getUser } = useFetchUser()

  const searchQuery = useDebounce(search, 500)

  const LANDING_LIMITS: Record<string, number> = {
    basic: 10,
    pro: 15
  }

  const fetchLandingCount = useCallback(async () => {
    try {
      const user = await getUser()
      if (!user) return
      const landings = await getAllLandings(user.email || '', true, 1, 100)
      setLandingCount(landings?.landings?.length || 0)
    } catch (error) {
      console.error('Landing fetch error:', error)
      toast({ title: 'Error', description: 'Failed to fetch landing pages', variant: 'destructive' })
    }
  }, [getUser, toast])

  const fetchUserPlan = useCallback(async () => {
    if (hasPlanError) return 
    try {
      const user = await getUser()
      if (!user) return
      const planRes = await getUserPlan(user.id)
  
      if ('plan' in planRes.data) {
        const planName = planRes.data.plan.toLowerCase()
        if (planName.includes('pro')) setUserPlan('pro')
        else if (planName.includes('basic')) setUserPlan('basic')
        else {
          setHasPlanError(true)
          toast({
            title: 'Error',
            description: 'You need to subscribe to a plan to create landing pages',
            variant: 'destructive'
          })
        }
      } else {
        setHasPlanError(true)
        toast({
          title: 'Error',
          description: 'No plan data available',
          variant: 'destructive'
        })
      }
    } catch (error) {
      setHasPlanError(true)
      console.error('Error fetching user plan:', error)

    }
  }, [getUser, toast, hasPlanError])
  

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
  }

  useEffect(() => {
    if (!hasPlanError) {
      fetchUserPlan()
    }
    fetchLandingCount()
  }, [fetchUserPlan, fetchLandingCount, hasPlanError])
  

  const isLoadingPlan = userPlan === null && !hasPlanError
  const limit = userPlan ? LANDING_LIMITS[userPlan] : 0

  const handleValidatedOpenModal = () => {
    if (isLoadingPlan || hasPlanError) {
      toast({
        title: 'Error',
        description: 'Cannot create landing page without valid plan subscription',
        variant: 'destructive',
        duration: 3000
      })
      return
    }
    if (landingCount >= limit) {
      toast({
        title: 'Limit Reached',
        description: `You’ve reached the maximum landing pages limit for your current plan`,
        variant: 'destructive',
        duration: 3000
      })
      return
    }
    setModalVisibility(true)
  }

  const handleLandingCreatedOrDeleted = () => {
    fetchLandingCount()
  }

  return (
    <>
      <div className='w-full px-[30px] py-8'>
        <div className='items-cetner flex justify-between border-b border-ui-semiGray pb-8'>
          <Title tag='h1' text='Landing Pages' />

          <div className='flex items-center gap-3'>
            <Button
              variant={'cta'}
              size={'cta'}
              className='flex items-center gap-2 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
              onClick={handleValidatedOpenModal}
            >
              <Plus />
              Create Landing
            </Button>
          </div>
        </div>
        <div className='mt-6 flex items-center gap-3'>
          <div className=''>
            <p className='my-1 text-sm font-medium text-[#646363]'>Search by:</p>
            <SearchInput
              iconPosition='end'
              placeholder='Search sites'
              onChange={handleChange}
              wrapperClassName={cn(
                'w-full max-w-[300px] rounded-xl bg-white border border-[#EAECF2]',
                'xl:max-w-[400px]'
              )}
            />
          </div>
        </div>
        <LandingList
          handleOpenModal={handleValidatedOpenModal}
          handleCreateModalClose={() => {
            setModalVisibility(false)
            handleLandingCreatedOrDeleted()
          }}
          isCreateModalOpen={isModalVisible}
          searchQuery={searchQuery}
          onLandingCreatedOrDeleted={handleLandingCreatedOrDeleted}
        />
      </div>
    </>
  )
}

// 'use client'
// import * as React from 'react'
// import { cn } from '@/lib/classMerge'
// import Title from '@/components/ui/Title'
// import Button from '@/components/ui/Button'
// import SortFilter from './SortFilter'
// import SearchInput from '@/components/shared/SearchInput'
// import LandingList from './LandingList'
// import { useState } from 'react'
// import { Plus } from 'lucide-react'
// import useDebounce from '@/hooks/useDebounce'

// export default function LandingsOverview() {
//   const [isModalVisible, setModalVisibility] = useState<boolean>(false)
//   const [search, setSearch] = useState<string>('')

//   const searchQuery = useDebounce(search, 500)

//   const handleOpenModal = () => {
//     setModalVisibility(true)
//   }
//   const handleCloseModal = () => {
//     setModalVisibility(false)
//   }

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setSearch(e.target.value)
//   }

//   return (
//     <>
//       <div className='w-full px-[30px] py-8'>
//         <div className='items-cetner flex justify-between border-b border-ui-semiGray pb-8'>
//           <Title tag='h1' text='Landing Pages' />

//           <div className='flex items-center gap-3'>
//             {/* <Button
//               variant={'cta'}
//               size={'cta'}
//               className='flex items-center gap-2 bg-[#EAF0FF] text-[#2E6CFF] duration-100 ease-in-out'
//               onClick={handleOpenModal}
//             >
//               <FolderPlus className='text-[#2E6CFF]' />
//               Create Folder
//             </Button> */}
//             <Button
//               variant={'cta'}
//               size={'cta'}
//               className='flex items-center gap-2 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
//               onClick={handleOpenModal}
//             >
//               <Plus />
//               Create Landing
//             </Button>
//           </div>
//         </div>
//         <div className='mt-6 flex items-center gap-3'>
//           <div className=''>
//             <p className='my-1 text-sm font-medium text-[#646363]'>
//               Search by:
//             </p>
//             <SearchInput
//               iconPosition='end'
//               placeholder='Search sites'
//               onChange={handleChange}
//               wrapperClassName={cn(
//                 'w-full max-w-[300px] rounded-xl bg-white border border-[#EAECF2]',
//                 'xl:max-w-[400px]'
//               )}
//             />
//           </div>
//           <div className='w-full max-w-[300px]'>
//             <p className='my-1 text-sm font-medium text-[#646363]'>Sort By:</p>
//             <SortFilter />
//           </div>
//           {/* <div className='flex items-center gap-4'>
//             <SortFilter />
//             <AddFolder />
//           </div> */}
//         </div>
//         <LandingList
//           handleCreateModalClose={handleCloseModal}
//           isCreateModalOpen={isModalVisible}
//           searchQuery={searchQuery}
//         />
//       </div>
//     </>
//   )
// }
