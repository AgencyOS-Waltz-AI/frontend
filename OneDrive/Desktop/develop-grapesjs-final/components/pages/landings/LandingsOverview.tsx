'use client'

import { cn } from '@/lib/classMerge'
import Title from '@/components/ui/Title'
import Button from '@/components/ui/Button'
import SortFilter from './SortFilter'
import SearchInput from '@/components/shared/SearchInput'
import AddFolder from './AddFolder'
import LandingList from './LandingList'
import { useState } from 'react'
import ModalCreateLanding from './ModalCreateLanding'

export default function LandingsOverview() {
  const [isModalVisible, setModalVisibility] = useState<boolean>(false)

  const handleOpenModal = () => {
    setModalVisibility(true)
  }
  const handleCloseModal = () => {
    setModalVisibility(false)
  }

  return (
    <>
      <div className='w-full px-[60px] py-8'>
        <div className='items-cetner flex justify-between border-b border-ui-semiGray pb-8'>
          <Title tag='h1' text='Landing Pages' />
          <Button
            variant={'cta'}
            size={'cta'}
            className='duration-100 ease-in-out hover:bg-ui-darkGray hover:text-white'
            onClick={handleOpenModal}
          >
            Create Landing
          </Button>
        </div>
        <div className='mt-6 flex items-center justify-between'>
          <SearchInput
            placeholder='Search sites'
            wrapperClassName={cn('w-full max-w-[300px]', 'xl:max-w-[400px]')}
          />
          <div className='flex items-center gap-4'>
            <SortFilter />
            <AddFolder />
          </div>
        </div>
        <LandingList />
      </div>
      {isModalVisible && <ModalCreateLanding onClose={handleCloseModal} />}
    </>
  )
}
