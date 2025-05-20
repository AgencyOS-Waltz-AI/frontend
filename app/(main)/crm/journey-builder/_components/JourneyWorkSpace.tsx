'use client'
import React from 'react'
import { ReactFlowProvider } from 'reactflow'
import FlowWorkspace from './workFlow/FlowWorkSpace'

const JourneyWorkSpace = () => {
  return (
    <ReactFlowProvider>
      <div className='h-full flex-[70%] border-l bg-white'>
        <FlowWorkspace />
      </div>
    </ReactFlowProvider>
  )
}

export default JourneyWorkSpace
