'use client'
import * as React from 'react'
import { cn } from '@/lib/classMerge'
import Title from '@/components/ui/Title'
import Button from '@/components/ui/Button'
import SearchInput from '@/components/shared/SearchInput'
import LandingList from '@/components/pages/landings/LandingList'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import useDebounce from '@/hooks/useDebounce'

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

  return (
    <>
      <div className='w-full px-[30px] py-8'>
        <div className='items-cetner flex justify-between border-b border-ui-semiGray pb-8'>
        <Title tag='h1' text='Landing Pages'   className='text-xl sm:text-2xl md:text-3xl font-semibold'/>

          <div className='flex items-center gap-3'>
            {/* <Button
              variant={'cta'}
              size={'cta'}
              className='flex items-center gap-2 bg-[#EAF0FF] text-[#2E6CFF] duration-100 ease-in-out'
              onClick={handleOpenModal}
            >
              <FolderPlus className='text-[#2E6CFF]' />
              Create Folder
            </Button> */}
            <Button
              variant={'cta'}
              size={'cta'}
              className={cn(
                'flex items-center gap-2 bg-[#2E6CFF] text-white',
                'text-sm px-3 py-2',         // mobile size
                'sm:text-base sm:px-4 sm:py-2.5', // tablet and up
                'hover:bg-ui-blue hover:text-white transition duration-100 ease-in-out'
              )}
              onClick={handleOpenModal}
            >
             <Plus className='w-4 h-4 sm:w-5 sm:h-5' />
              Create Landing
            </Button>
          </div>
        </div>
        <div className='mt-6 flex flex-col items-center gap-3 sm:flex-row sm:items-start'>
          <div className=''>
            <p className='my-1 text-sm font-medium text-[#646363]'>
              Search by:
            </p>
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
          {/* <div className='w-full max-w-[300px]'>
            <p className='my-1 text-sm font-medium text-[#646363]'>Sort By:</p>
            <SortFilter />
          </div> */}
          {/* <div className='flex items-center gap-4'>
            <SortFilter />
            <AddFolder />
          </div> */}
        </div>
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
