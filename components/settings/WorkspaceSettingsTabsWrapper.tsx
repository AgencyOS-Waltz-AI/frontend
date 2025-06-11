'use client'

import WorkspaceSettingsTabs from './WorkspaceSettingsTabs'
import Title from '../ui/Title'
import PlanUpdate from './PlanUpdate'
import { useState } from 'react'
import { Plan } from '@/context/settings-context/types'
import { useSettingsActions } from '@/context/settings-context/actions'
import Button from '../ui/Button'
import { useRouter } from 'next/navigation'


interface SettingsTabsWrapperProps {
  domainStatus?: 'pending' | 'verified' | 'failed'
}

const SettingsTabsWrapper: React.FC<SettingsTabsWrapperProps> = ({
  domainStatus
}) => {
  const { selectSubscriptionPlan, clearSelectedSubscriptionPlan } =
    useSettingsActions()
  const [isUpdatePlanPage, setIsUpdatePlanPage] = useState<boolean>(false)
   const router = useRouter()

  const handleReturn = () => {
    setIsUpdatePlanPage(false)
    clearSelectedSubscriptionPlan()
  }

  const handleUpdatePlan = () => {
    router.push('/settings/workspace/update-pricing')
  }

  const handleOpenUpdatePlanPage = (selectedPlan: Plan) => {
    setIsUpdatePlanPage(true)
    selectSubscriptionPlan(selectedPlan)
  }

  return !isUpdatePlanPage ? (
    <>
      <div className='mb-8 flex flex-wrap min-h-[70px] w-full items-center gap-4 justify-between'>
        <div className='flex flex-col '>
          <h2 className='text-[24px] font-[600] text-gray-900'>
            Workspace Settings
          </h2>
          <h3 className='text-[14px] text-gray-500'>
            Control your profile setup and integrations
          </h3>
        </div>
        <Button
          variant='plainOrange'
          size='plain'
          type='submit'
          className='w-full max-w-[150px]'
          onClick={handleUpdatePlan}
        >
          Upgrade Plan
        </Button>
      </div>
      <WorkspaceSettingsTabs
        handleOpenUpdatePlanPage={handleOpenUpdatePlanPage}
        domainStatus={domainStatus}
      />
    </>
  ) : (
    <PlanUpdate onReturn={handleReturn} />
  )
}

export default SettingsTabsWrapper
