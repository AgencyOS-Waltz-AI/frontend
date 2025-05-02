'use client'
import Loading from '@/components/ui/loading'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { useSettingsActions } from '@/context/settings-context/actions'
import { useEffect } from 'react'
import { SettingsProvider } from '@/context/settings-context/SettingsContext'

export default function HealthPage() {
  return (
    <SettingsProvider>
      <YourComponent />
    </SettingsProvider>
  )
}

const YourComponent = () => {
  const { settingsState } = useSettings()
  const { fetchUserUsage } = useSettingsActions()

  useEffect(() => {
    fetchUserUsage()
  }, [])

  const { data, isFetching, error } = settingsState.userUsage

  if (isFetching) return <Loading />
  if (error) return <div>Error: {error}</div>
  if (!data) return <div>No data available</div>

  return (
    <div>
      <h2>Your Plan: {data.plan.name}</h2>
      <h3>Usage:</h3>
      {Object.entries(data.quotas).map(([key, quota]) => (
        <div key={key}>
          <h4>{key}</h4>
          <p>
            Used: {quota.used} / {quota.total}
          </p>
          <p>Remaining: {quota.remaining}</p>
        </div>
      ))}
    </div>
  )
}
