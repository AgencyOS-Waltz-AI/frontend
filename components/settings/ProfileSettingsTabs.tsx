'use client'

import { useEffect, useState } from 'react'
import ProfileAccountSettings from './ProfileAccountSettings'
import { useUpdateEmailSuccessToast } from '@/hooks/auth/useUpdateEmailSuccessToast'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { useSearchParams } from 'next/navigation'

export type TabValue = 'account_settings'

interface Tab {
  label: string
  value: TabValue
}

const tabs: Tab[] = [
  {
    label: 'Account Settings',
    value: 'account_settings'
  }
]

const ProfileSettingsTabs = () => {
  useUpdateEmailSuccessToast()
  const { settingsState } = useSettings()
  const { user } = settingsState
  const searchParams = useSearchParams()

  useEffect(() => {
    const tabParam = searchParams.get('tab')
    if (tabParam === 'account_settings') {
      setActiveTab('account_settings')
    }
  }, [searchParams])

  const [activeTab, setActiveTab] = useState<TabValue>('account_settings')

  const handleTabChange = (tabValue: TabValue) => {
    setActiveTab(tabValue)
  }

  const renderTabContent = () => {
    const tabContent = {
      account_settings: <ProfileAccountSettings />
    }

    return <div className='mt-6'>{tabContent[activeTab]}</div>
  }

  const filteredTabs =
    user.data?.roleName === 'AGENCY_OWNER' ? tabs : tabs.slice(0, 1)

  return (
    <div>
      <div className='mt-4'>
        <div className='flex max-w-full items-center overflow-x-auto overflow-y-hidden border-b border-gray-200'>
          {filteredTabs.map(tab => (
            <div
              key={tab.value}
              onClick={() => handleTabChange(tab.value)}
              className='font-regular relative top-[1px] cursor-pointer whitespace-nowrap p-4 text-sm text-gray-500 transition-colors hover:text-gray-900 data-[state=active]:border-b-[3px] data-[state=active]:border-ui-orange data-[state=active]:text-[14px] data-[state=active]:font-medium data-[state=active]:font-semibold data-[state=active]:text-gray-900'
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

export default ProfileSettingsTabs
