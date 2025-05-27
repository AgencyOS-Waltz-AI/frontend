import React from 'react'
import { Logo } from './types'
import { LogoItem } from './logo-item'

type Props = {
  logo: string
  onDelete: (logo: string) => void
  onRename: (logo: string) => void
}

const ListLogos = ({ logo, onDelete, onRename }: Props) => {
  return (
    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
        <LogoItem
          logo={logo}
          onDelete={() => onDelete(logo)}
          onRename={() => onRename(logo)}
        />
    </div>
  )
}

export default ListLogos
