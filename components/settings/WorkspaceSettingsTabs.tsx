'use client'

import { useEffect, useState, useMemo } from 'react'
import WorkspaceAccountSettings from './WorkspaceAccountSettings'
import PlansAndBillings from './PlansAndBillings'
import MyUsage from './MyUsage'
import UpgradePlan from './UpgradePlan'
import { useUpdateEmailSuccessToast } from '@/hooks/auth/useUpdateEmailSuccessToast'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { Plan } from '@/context/settings-context/types'
import EmailConfiguration from './EmailConfiguration'
import { useSearchParams } from 'next/navigation'
import CreditDetailsWorkspace from './CreditDetailsWorkspace'
import { useRouter } from 'next/navigation'
import TeamMemberTable from './TeamMembers'

export type TabValue =
  | 'workspace_account_settings'
  | 'workspace_usage'
  | 'plans_and_billings'
  | 'team_members'
  | 'email_configuration'

interface Tab {
  label: string
  value: TabValue
}

const tabs: Tab[] = [
  {
    label: 'Workspace info',
    value: 'workspace_account_settings'
  },
  {
    label: 'Workspace Usage',
    value: 'workspace_usage'
  },
  {
    label: 'Plans & Billings',
    value: 'plans_and_billings'
  },
  {
    label: 'Email Configuration',
    value: 'email_configuration'
  },
  {
    label: 'Team Members',
    value: 'team_members'
  }
]

interface ISettingsTabsProps {
  handleOpenUpdatePlanPage: (selectedPlan: Plan) => void
  domainStatus?: 'pending' | 'verified' | 'failed'
}

const WorkspaceSettingsTabs: React.FC<ISettingsTabsProps> = ({
  handleOpenUpdatePlanPage,
  domainStatus
}: ISettingsTabsProps) => {
  useUpdateEmailSuccessToast()
  const { settingsState } = useSettings()
  const router = useRouter()
  const { user } = settingsState
  const searchParams = useSearchParams()

  useEffect(() => {
    const tabParam = searchParams.get('tab')
    if (tabParam === 'email_configuration') {
      setActiveTab('email_configuration')
    } else if (tabParam === 'workspace') {
      setActiveTab('workspace_usage')
    } else if (tabParam === 'plans_and_billings') {
      setActiveTab('plans_and_billings')
    } else {
      setActiveTab('workspace_account_settings')
    }
  }, [searchParams])

  const [activeTab, setActiveTab] = useState<TabValue>('workspace_account_settings')

  const handleTabChange = (tabValue: TabValue) => {
    setActiveTab(tabValue)
  }
  const isEmailFeatureAvailable = useMemo(() => {
    return user?.data?.subscriptionStatus === 'ACTIVE'
  }, [user?.data?.subscriptionStatus])

  const handleEmailUpgradeClick = () => {
    router.push('/settings/workspace/update-pricing')
  }

  const renderTabContent = () => {
    const tabContent = {
      workspace_account_settings: <WorkspaceAccountSettings />,
      plans_and_billings: (
        <PlansAndBillings handleTabChange={handleTabChange} />
      ),
      workspace_usage: <CreditDetailsWorkspace />,
      upgrade_plan: (
        <UpgradePlan />
      ),
      email_configuration: (
        <EmailConfiguration
          handleUpgradeClick={handleEmailUpgradeClick}
          isFeatureAvailable={isEmailFeatureAvailable}
          domainStatus={domainStatus}
        />
      ),
      team_members: <TeamMemberTable />
    }

    return <div className='mt-6'>{tabContent[activeTab]}</div>
  }

  const filteredTabs =
    user.data?.roleName === 'AGENCY_OWNER' ? tabs : tabs.slice(0, 1)

  return (
    <div>
      <div className='mt-4'>
        <div className='flex items-center border-b border-gray-40 max-w-full overflow-x-auto overflow-y-hidden'>
          {filteredTabs.map(tab => (
            <div
              key={tab.value}
              onClick={() => handleTabChange(tab.value)}
              className='text-gray-500 whitespace-nowrap hover:text-gray-900 data-[state=active]:border-ui-orange data-[state=active]:text-gray-900 relative top-[1px] cursor-pointer p-4 text-sm font-regular transition-colors data-[state=active]:font-medium data-[state=active]:border-b-[3px] data-[state=active]:text-[14px] data-[state=active]:font-semibold'
              data-state={activeTab === tab.value ? 'active' : 'inactive'}
            >
              {tab.label}
            </div>
          ))}
        </div>

        <div className='pt-3'>{renderTabContent()}</div>
      </div>
    </div>
  )
}

export default WorkspaceSettingsTabs
