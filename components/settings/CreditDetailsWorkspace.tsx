'use client'

import React from 'react'
import CreditDetailsBars from './CreditDetailsBars'
import CreditDetailsTable from './CreditDetailsTable'

const CreditDetailsWorkspace = () => {
  return (
    <div className='w-full'>
        <CreditDetailsBars    />
        <CreditDetailsTable />
    </div>
  )
}

export default CreditDetailsWorkspace