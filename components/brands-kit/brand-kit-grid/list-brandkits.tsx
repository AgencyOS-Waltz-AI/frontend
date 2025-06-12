import React from 'react'
import { BrandKit } from '../types'
import BrandKitCard from '../cards/brandkit-card'

type Props = {
  brandKits: BrandKit[]
}

const ListBrandkits = ({ brandKits }: Props) => {
  return (
    <div className='flex gap-3 flex-wrap'>
      {brandKits.map(brandKit => (
        <BrandKitCard
          id={brandKit.id}
          key={brandKit.id}
          name={brandKit.name}
          colors={brandKit.colors}
          brandKitList={brandKits}
        />
      ))}
    </div>
  )
}

export default ListBrandkits
