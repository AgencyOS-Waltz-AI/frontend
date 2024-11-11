'use client'
import Sidebar from '@/components/shared/Sidebar'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useEffect, useMemo, useState } from 'react'
import AssetsHeader from './AssetHeader'
import AssetsSearchHeader from './AssetSearchHeader'
import AssetTable from './AssetTable'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function AsstsTableContainer({ data }: { data: any[] | null }) {
  const [tableData, settableData] = useState(data)

  // console.log(tableData)

  return (
    <div className='flex flex-grow'>
      <Sidebar />
      <div className='w-full p-5'>
        <AssetsHeader setaddedData={settableData} title='Files' />
        <AssetsSearchHeader />
        <AssetTable data={tableData} />
      </div>
    </div>
  )
}

export default AsstsTableContainer
