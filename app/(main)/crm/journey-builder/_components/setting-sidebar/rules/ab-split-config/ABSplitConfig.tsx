import React, { useState } from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import Body from './Body'

interface ABSplitSettings {
  type: 'ab_split'
  splitRatio: {
    A: number
    B: number
  }
}

interface ABSplitConfigProps {
  nodeId: string
  initialSettings?: ABSplitSettings
  onClose: () => void
}

export const ABSplitConfig: React.FC<ABSplitConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const [settings, setSettings] = useState<ABSplitSettings>(
    initialSettings || {
      type: 'ab_split',
      splitRatio: { A: 50, B: 50 }
    }
  )

  const handleSplitChange = (values: number[]) => {
    const newSettings = {
      ...settings,
      splitRatio: {
        A: values[0],
        B: 100 - values[0]
      }
    }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      ruleType: 'ab_split',
      splitRatio: newSettings.splitRatio
    })
  }

  const handleSaveClick = () => {
    handleSplitChange([settings.splitRatio.A])
    onClose?.()
  }

  const handleCloseClick = () => {
    onClose()
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <Header
        title='A/B Split'
        icon='/images/fork.svg'
        onClose={handleCloseClick}
      />

      {/* Content */}
      <Body settings={settings} handleSplitChange={handleSplitChange} />

      {/* Footer */}
      <Footer onClose={handleCloseClick} onSave={handleSaveClick} />
    </div>
  )
}
