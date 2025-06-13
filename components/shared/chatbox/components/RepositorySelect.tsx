import { BrandRepositoryResponse } from '@/lib/brand-repo-services'
import React from 'react'

type Props = {
  repo: { id: string; name: string }
  onSelect: (repo: { id: string; name: string }) => void
  isSelected?: boolean
}

const RepositorySelect = ({ repo, onSelect }: Props) => {
  return (
    <div className='cursor-pointer' onClick={() => onSelect(repo)}>
      <div className='flex h-32 w-full max-w-sm items-center justify-center gap-4 rounded-sm bg-white hover:border hover:border-blue-300'>
        <div className='h-10 w-10 rounded-full bg-[#fcba03]' />
        <div className='h-10 w-10 rounded-full bg-[#fcba03]' />
        <div className='h-10 w-10 rounded-full bg-[#fcba03]' />
      </div>
      <p>{repo.name}</p>
    </div>
  )
}

export default RepositorySelect
