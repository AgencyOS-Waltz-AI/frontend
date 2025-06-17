'use client'
import React from 'react'
import { ReactFlowProvider } from 'reactflow'
import FlowWorkspace from './workFlow/FlowWorkSpace'
const JourneyWorkSpace = () => {
  return (
    <ReactFlowProvider>
      <div className='hidden h-full border-l bg-white sm:flex sm:flex-[70%]'>
        <FlowWorkspace />
      </div>
    </ReactFlowProvider>
  )
}
export default JourneyWorkSpace
