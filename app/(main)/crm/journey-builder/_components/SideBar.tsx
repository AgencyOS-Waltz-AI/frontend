'use client'

import React, { useState } from 'react'
import JourneyBuilderSearchBar from './sidebar/SearchBar'
import TabButton from './sidebar/TabButton'
import ItemList from './sidebar/ItemList'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { NodeSettingsSidebar } from './setting-sidebar/NodeSettingsSidebar'

const JourneySideBar = () => {
  const { selectedNode } = useJourney()
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState<'Triggers' | 'Actions' | 'Rules'>(
    'Triggers'
  )

  // If a node is selected, show settings instead of the default sidebar
  if (selectedNode) {
    return <NodeSettingsSidebar />
  }

  // Default sidebar with triggers/actions/rules
  return (
    <div className='flex[100%] sm:flex[30%] flex h-full flex-[30%] flex-col border-r bg-white'>
      <JourneyBuilderSearchBar
        value={search}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setSearch(e.target.value)
        }
        activeTab={activeTab}
      />

      <div className='flex border-b'>
        {(['Triggers', 'Actions', 'Rules'] as const).map(tab => (
          <TabButton
            key={tab}
            label={tab}
            active={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          />
        ))}
      </div>

      <div className='flex-1 overflow-y-auto'>
        <ItemList activeTab={activeTab} search={search} />
      </div>
    </div>
  )
}

export default JourneySideBar
