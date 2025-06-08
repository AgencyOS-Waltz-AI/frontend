'use client'

import { useEffect, useState, useMemo } from 'react'
import AccountSettings from './AccountSettings'
import PlansAndBillings from './PlansAndBillings'
import MyUsage from './MyUsage'
import UpgradePlan from './UpgradePlan'
import { useUpdateEmailSuccessToast } from '@/hooks/auth/useUpdateEmailSuccessToast'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { Plan } from '@/context/settings-context/types'
import EmailConfiguration from './EmailConfiguration'
import { useSearchParams } from 'next/navigation'
import CreditDetailsWorkspace from './CreditDetailsWorkspace'

export type TabValue =
  | 'account_settings'
  | 'workspace_usage'
  | 'plans_and_billings'
  | 'upgrade_plan'
  | 'email_configuration'
  | 'my_usage'

interface Tab {
  label: string
  value: TabValue
}

const tabs: Tab[] = [
  {
    label: 'Account Settings',
    value: 'account_settings'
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
    label: 'Upgrade Plan',
    value: 'upgrade_plan'
  },
  {
    label: 'Email Configuration',
    value: 'email_configuration'
  },
  {
    label: 'My Usage',
    value: 'my_usage'
  }
]

interface ISettingsTabsProps {
  handleOpenUpdatePlanPage: (selectedPlan: Plan) => void
  domainStatus?: 'pending' | 'verified' | 'failed'
}

const SettingsTabs: React.FC<ISettingsTabsProps> = ({
  handleOpenUpdatePlanPage,
  domainStatus
}: ISettingsTabsProps) => {
  useUpdateEmailSuccessToast()
  const { settingsState } = useSettings()
  const { user } = settingsState
  const searchParams = useSearchParams()

  useEffect(() => {
    const tabParam = searchParams.get('tab')
    if (tabParam === 'email_configuration') {
      setActiveTab('email_configuration')
    } else if (tabParam === 'upgrade_plan') {
      setActiveTab('upgrade_plan')
    } else if (tabParam === 'workspace') {
      setActiveTab('workspace_usage')
    } else {
      setActiveTab('account_settings')
    }
  }, [searchParams])

  const [activeTab, setActiveTab] = useState<TabValue>('account_settings')

  const handleTabChange = (tabValue: TabValue) => {
    setActiveTab(tabValue)
  }
  const isEmailFeatureAvailable = useMemo(() => {
    return user?.data?.subscriptionStatus === 'ACTIVE'
  }, [user?.data?.subscriptionStatus])

  const handleEmailUpgradeClick = () => {
    handleTabChange('upgrade_plan')
  }

  const renderTabContent = () => {
    const tabContent = {
      account_settings: <AccountSettings />,
      plans_and_billings: (
        <PlansAndBillings handleTabChange={handleTabChange} />
      ),
      workspace_usage: <CreditDetailsWorkspace />,
      upgrade_plan: (
        <UpgradePlan handleOpenUpdatePlanPage={handleOpenUpdatePlanPage} />
      ),
      email_configuration: (
        <EmailConfiguration
          handleUpgradeClick={handleEmailUpgradeClick}
          isFeatureAvailable={isEmailFeatureAvailable}
          domainStatus={domainStatus}
        />
      ),
      my_usage: <MyUsage />
    }

    return <div className='mt-6'>{tabContent[activeTab]}</div>
  }

  const filteredTabs =
    user.data.roleName === 'AGENCY_OWNER' ? tabs : tabs.slice(0, 1)

  console.log('Tabs are', filteredTabs, tabs)

  return (
    <div>
      <div className='mt-4'>
        <div className='flex items-center border-b border-gray-200 max-w-full overflow-x-auto overflow-y-hidden'>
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

export default SettingsTabs
