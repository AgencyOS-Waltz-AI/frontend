'use client'

import Title from '../ui/Title'
import PlanUpdate from './PlanUpdate'
import { useState } from 'react'
import { Plan } from '@/context/settings-context/types'
import { useSettingsActions } from '@/context/settings-context/actions'
import Button from '../ui/Button'
import ProfileSettingsTabs from './ProfileSettingsTabs'

interface SettingsTabsWrapperProps {
  domainStatus?: 'pending' | 'verified' | 'failed'
}

const ProfileSettingsTabsWrapper: React.FC<SettingsTabsWrapperProps> = ({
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

  return (
    <>
      <div className='mb-8 flex min-h-[70px] w-full flex-wrap items-center justify-between gap-4'>
        <div className='flex flex-col'>
          <h2 className='text-[24px] font-[600] text-gray-900'>
            Profile Settings
          </h2>
          <h3 className='text-[14px] text-gray-500'>
            Control your profile setup and integrations
          </h3>
        </div>
      </div>
      <ProfileSettingsTabs />
    </>
  )
}

export default ProfileSettingsTabsWrapper
