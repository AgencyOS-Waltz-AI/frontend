'use client'

import SettingsTabs from './SettingsTabs'
import Title from '../ui/Title'
import PlanUpdate from './PlanUpdate'
import { useState } from 'react'
import { Plan } from '@/context/settings-context/types'
import { useSettingsActions } from '@/context/settings-context/actions'

interface SettingsTabsWrapperProps {
  domainStatus?: 'pending' | 'verified' | 'failed'
  sendgridStatus?: 'pending' | 'verified' | 'failed'
}

const SettingsTabsWrapper: React.FC<SettingsTabsWrapperProps> = ({
  domainStatus,
  sendgridStatus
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
      <div className='border-b border-gray-200 pb-5'>
        <Title tag='h2' text='Settings' className='text-2xl leading-[56px]' />
        <h3 className='mt-1 text-sm text-ui-plainGrey'>
          Control your profile setup and integrations.
        </h3>
      </div>
      <SettingsTabs 
        handleOpenUpdatePlanPage={handleOpenUpdatePlanPage}
        domainStatus={domainStatus}
        sendgridStatus={sendgridStatus}
      />
    </>
  ) : (
    <PlanUpdate onReturn={handleReturn} />
  )
}

export default SettingsTabsWrapper
