'use client'
import * as React from 'react'
import { cn } from '@/lib/classMerge'
import Title from '@/components/ui/Title'
import Button from '@/components/ui/Button'
import SearchInput from '@/components/shared/SearchInput'
import LandingList from '@/components/pages/landings/LandingList'
import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import useDebounce from '@/hooks/useDebounce'
import {
  EmailCredits1,
  getEmailsMyUsage,
  topUpEmailCredits
} from '@/lib/email-services'
import { useToast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'

export default function LandingsOverview() {
  const [isModalVisible, setModalVisibility] = useState<boolean>(false)
  const [search, setSearch] = useState<string>('')

  const searchQuery = useDebounce(search, 500)

  const handleOpenModal = () => {
    setModalVisibility(true)
  }
  const handleCloseModal = () => {
    setModalVisibility(false)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
  }

  {
    /* <div className='border-b border-gray-200 pb-5'>
        <Title tag='h2' text='Settings' className='text-2xl leading-[56px]' />
        <h3 className='mt-1 text-sm text-ui-plainGrey'>
          Control your profile setup and integrations
        </h3>
      </div> */
  }

  const [loading, setLoading] = useState(true)
  const [emailCredits, setEmailCredits] = useState<EmailCredits1 | null>(null)
  const [showComingSoonModal, setShowComingSoonModal] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  // useEffect(() => {
  const getTopupDetails = async (plan: string) => {
    try {
      const response = await topUpEmailCredits(plan)

      router.push(response?.url as string)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    const fetchEmailCredits = async () => {
      setLoading(true)
      try {
        const credits = await getEmailsMyUsage()
        if (credits) {
          setEmailCredits(credits as unknown as EmailCredits1)
        } else {
          toast({
            title: 'Error',
            description: 'Failed to load email usage data',
            variant: 'destructive'
          })
        }
      } catch (error) {
        console.error('Error fetching email credits:', error)
        toast({
          title: 'Error',
          description: 'Failed to load email usage data',
          variant: 'destructive'
        })
      } finally {
        setLoading(false)
      }
    }

    fetchEmailCredits()
  }, [toast])

  console.log('Email credits', emailCredits?.quotas)

  return (
    <>
      <div className='w-full px-[30px] py-8'>
        <div className='flex items-center justify-between border-b border-gray-200 pb-5'>
          <div>
            <Title
              tag='h2'
              text='Web Pages'
              className='text-2xl leading-[56px]'
            />
            <h3 className='mt-1 text-sm text-ui-plainGrey'>
              Design and manage websites, landing pages, and multi-page layouts.
            </h3>
          </div>
          <Button
            variant={'cta'}
            size={'cta'}
            className={cn(
              'flex items-center gap-2 whitespace-nowrap rounded-full bg-[#2E6CFF] px-6 py-3 text-white',
              'text-sm sm:text-base',
              'transition duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
            )}
            onClick={handleOpenModal}
          >
            <Plus className='h-4 w-4 sm:h-5 sm:w-5' />
            Create Web Page
          </Button>
        </div>
        <div className='mt-6 flex w-full flex-col items-center gap-3 pb-5 sm:flex-row sm:items-start'>
          <div>
            <p className='my-1 text-sm font-medium text-[#646363]'>
              Search by:
            </p>
            <SearchInput
              iconPosition='end'
              placeholder='Search web pages'
              onChange={handleChange}
              wrapperClassName={cn(
                'w-full max-w-[300px] rounded-xl bg-white border border-[#EAECF2]',
                'xl:max-w-[400px]'
              )}
            />
          </div>
          {emailCredits && (
            <div
              className={`ml-auto mt-8 flex rounded-lg p-2 text-sm ${
                emailCredits?.quotas.landingPages.used ===
                emailCredits?.quotas.landingPages.total
                  ? 'bg-[#FFEFEB] text-[#B54128]'
                  : 'bg-gray-100'
              }`}
            >
              <div className='mr-2'>
                {emailCredits?.quotas.landingPages.used}/
                {emailCredits?.quotas.landingPages.total} Pages Used
              </div>

              {emailCredits &&
                emailCredits?.quotas.landingPages.used !==
                  emailCredits?.quotas.landingPages.total && (
                  <div className='group relative inline-block'>
                    <svg
                      width='20'
                      height='20'
                      viewBox='0 0 20 20'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                      className='mr-1'
                    >
                      <path
                        d='M10.7185 6.56638C10.7271 6.16411 10.4034 5.83335 10.001 5.83335C9.59883 5.83335 9.27517 6.16382 9.28354 6.56591L9.3768 11.0447C9.38386 11.3836 9.66059 11.6546 9.99955 11.6546C10.3383 11.6546 10.615 11.3838 10.6223 11.0451L10.7185 6.56638Z'
                        fill='#5C6167'
                      />
                      <path
                        d='M9.40844 13.909C9.57258 14.0808 9.76955 14.1667 9.99935 14.1667C10.1509 14.1667 10.2885 14.1278 10.4122 14.0499C10.5385 13.9694 10.6395 13.8621 10.7153 13.7279C10.7935 13.5937 10.8327 13.4447 10.8327 13.281C10.8327 13.0395 10.7493 12.8328 10.5827 12.6611C10.4185 12.4893 10.2241 12.4034 9.99935 12.4034C9.76955 12.4034 9.57258 12.4893 9.40844 12.6611C9.24682 12.8328 9.16602 13.0395 9.16602 13.281C9.16602 13.5279 9.24682 13.7373 9.40844 13.909Z'
                        fill='#5C6167'
                      />
                      <path
                        fillRule='evenodd'
                        clipRule='evenodd'
                        d='M18.3327 10C18.3327 14.6024 14.6017 18.3334 9.99935 18.3334C5.39698 18.3334 1.66602 14.6024 1.66602 10C1.66602 5.39765 5.39698 1.66669 9.99935 1.66669C14.6017 1.66669 18.3327 5.39765 18.3327 10ZM17.0827 10C17.0827 13.912 13.9114 17.0834 9.99935 17.0834C6.08733 17.0834 2.91602 13.912 2.91602 10C2.91602 6.088 6.08733 2.91669 9.99935 2.91669C13.9114 2.91669 17.0827 6.088 17.0827 10Z'
                        fill='#5C6167'
                      />
                    </svg>
                    <div className='left-1/9 absolute mt-2 w-max -translate-x-1/2 rounded bg-gray-800 px-2 py-1 text-sm text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100'>
                      You can create pages.
                    </div>
                  </div>
                )}
            </div>
          )}
        </div>
        {emailCredits &&
          emailCredits?.quotas.landingPages.used ===
            emailCredits?.quotas.landingPages.total && (
            <div className='flex rounded-lg bg-[#FFFAE6] p-2'>
              <div className='mt-1'>
                <svg
                  width='20'
                  height='18'
                  viewBox='0 0 20 18'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <path
                    fillRule='evenodd'
                    clipRule='evenodd'
                    d='M8.44392 1.01802L0.639427 14.8677C-0.111863 16.2009 0.851489 17.8496 2.38182 17.8496H17.6165C19.1285 17.8496 20.0937 16.2365 19.3789 14.9041L11.9487 1.05438C11.2033 -0.335117 9.21804 -0.355714 8.44392 1.01802ZM10.8618 6.37951C10.8722 5.89679 10.4837 5.49988 10.0009 5.49988C9.51828 5.49988 9.12989 5.89644 9.13993 6.37895L9.25184 11.7535C9.26031 12.1601 9.59239 12.4854 9.99914 12.4854C10.4057 12.4854 10.7377 12.1604 10.7464 11.754L10.8618 6.37951ZM9.28981 15.1907C9.48678 15.3968 9.72314 15.4999 9.9989 15.4999C10.1807 15.4999 10.3459 15.4532 10.4944 15.3598C10.6459 15.2632 10.7671 15.1343 10.858 14.9733C10.9519 14.8123 10.9989 14.6335 10.9989 14.4371C10.9989 14.1472 10.8989 13.8992 10.6989 13.6931C10.5019 13.487 10.2686 13.3839 9.9989 13.3839C9.72314 13.3839 9.48678 13.487 9.28981 13.6931C9.09587 13.8992 8.9989 14.1472 8.9989 14.4371C8.9989 14.7334 9.09587 14.9846 9.28981 15.1907Z'
                    fill='#824D07'
                  />
                </svg>
              </div>
              <div className='ml-2 mt-1 text-sm'>
                You&apos;ve reached your page limit for this month! Don&apos;t
                worry, it will reset at the beginning of your next billing
                cycle.
              </div>
            </div>
          )}

        <LandingList
          handleOpenModal={handleOpenModal}
          handleCreateModalClose={handleCloseModal}
          isCreateModalOpen={isModalVisible}
          searchQuery={searchQuery}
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
