'use client'

import SettingsTabs from './SettingsTabs'
import Title from '../ui/Title'
import PlanUpdate from './PlanUpdate'
import { useState } from 'react'
import { Plan } from '@/context/settings-context/types'
import { useSettingsActions } from '@/context/settings-context/actions'
import Button from '../ui/Button'

interface SettingsTabsWrapperProps {
  domainStatus?: 'pending' | 'verified' | 'failed'
}

const SettingsTabsWrapper: React.FC<SettingsTabsWrapperProps> = ({
  domainStatus
}) => {
  const { selectSubscriptionPlan, clearSelectedSubscriptionPlan } =
    useSettingsActions()
  const [isUpdatePlanPage, setIsUpdatePlanPage] = useState<boolean>(false)

  const handleReturn = () => {
    setIsUpdatePlanPage(false)
    clearSelectedSubscriptionPlan()
  }

  const handleOpenUpdatePlanPage = (selectedPlan: Plan) => {
    setIsUpdatePlanPage(true)
    selectSubscriptionPlan(selectedPlan)
  }

  return !isUpdatePlanPage ? (
    <>
      <div className='w-full h-[70px] flex items-center justify-between mb-8'>
        <div className='flex flex-col'>
          <h2 className='text-[29px] font-[600] text-[#000000]'>Workspace Settings</h2>
          <h3 className='text-[14px] text-ui-plainGrey'>
            Control your profile setup and integrations
          </h3>
        </div>
        <Button className='h-[50px] bg-ui-orange hover:bg-ui-orange rounded-3xl px-6 py-3'>
          <p className='text-white text-[16px] font-[600]'>Upgrade Plan</p>
        </Button>
      </div>
      <SettingsTabs 
        handleOpenUpdatePlanPage={handleOpenUpdatePlanPage}
        domainStatus={domainStatus}
      />
    </>
  ) : (
    <PlanUpdate onReturn={handleReturn} />
  )
}

export default SettingsTabsWrapper
