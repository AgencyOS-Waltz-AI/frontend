'use client'

import SettingsTabs from './SettingsTabs'
import Title from '../ui/Title'
import PlanUpdate from './PlanUpdate'
import { useState } from 'react'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { Plan } from '@prisma/client'

const SettingsTabsWrapper: React.FC = () => {
  const { settingsDispatch } = useSettings()
  const [isUpdatePlanPage, setIsUpdatePlanPage] = useState<boolean>(false)

  const handleReturn = () => {
    setIsUpdatePlanPage(false)
    settingsDispatch({
      type: 'CLEAR_SUBSCRIPTION_PLAN'
    })
  }

  const handleOpenUpdatePlanPage = (selectedPlan: Plan) => {
    setIsUpdatePlanPage(true)
    settingsDispatch({
      type: 'SELECT_SUBSCRIPTION_PLAN',
      payload: selectedPlan
    })
  }

  return !isUpdatePlanPage ? (
    <>
      <div className='border-b border-gray-200 pb-5'>
        <Title tag='h2' text='Settings' className='text-2xl leading-[56px]' />
        <h3 className='mt-1 text-sm text-ui-plainGrey'>
          Control your profile setup and integrations
        </h3>
      </div>
      <SettingsTabs handleOpenUpdatePlanPage={handleOpenUpdatePlanPage} />
    </>
  ) : (
    <PlanUpdate onReturn={handleReturn} />
  )
}

export default SettingsTabsWrapper
