'use client'

import { useState } from 'react'
import { LogoUploader } from './logo-uploader'
import { LogoItem } from './logo-item'
import Button from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import { RenameLogoDialog } from './rename-logo-dialog'
import ActionModal from '../modals/action-brandkit-modal'

export type Logo = {
  id: string
  name: string
  url: string
  size: number
}

export function LogotypesSection() {
  const [logos, setLogos] = useState<Logo[]>([])
  const [logoToDelete, setLogoToDelete] = useState<Logo | null>(null)
  const [logoToRename, setLogoToRename] = useState<Logo | null>(null)
  const [renameDialogOpen, setRenameDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  const handleLogoUpload = (newLogo: Logo) => {
    setLogos(prev => [...prev, newLogo])
  }

  const handleLogoDelete = () => {
    if (logoToDelete) {
      setLogos(prev => prev.filter(logo => logo.id !== logoToDelete.id))
    }
    setDeleteDialogOpen(false)
    setLogoToDelete(null)
  }

  const openRenameDialog = (logo: Logo) => {
    setLogoToRename(logo)
    setRenameDialogOpen(true)
  }

  const openDeleteDialog = (logo: Logo) => {
    setLogoToDelete(logo)
    setDeleteDialogOpen(true)
  }

  return (
    <div className='w-full overflow-hidden rounded-xl border border-[#EAECF2] bg-white'>
      <div className='flex items-center justify-between border-b border-[#EAECF2] p-4'>
        <h1 className='font-inter text-[18px] font-bold leading-[32px] text-[#1D2126]'>
          Logotypes
        </h1>
        {logos.length === 0 && (
          <Button
            variant='default'
            className='flex items-center gap-2 rounded-full border bg-white px-5 py-2 text-[13px] font-medium text-[#5C6167] shadow-none hover:bg-[#F5F8FF]'
          >
            <Plus className='h-5 w-5' />
            Add New
          </Button>
        )}
      </div>

      <div className='p-4'>
        {logos.length === 0 ? (
          <LogoUploader onLogoUpload={handleLogoUpload} />
        ) : (
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
            {logos.map(logo => (
              <LogoItem
                key={logo.id}
                logo={logo}
                onDelete={() => openDeleteDialog(logo)}
                onRename={() => openRenameDialog(logo)}
              />
            ))}
          </div>
        )}
      </div>

      <RenameLogoDialog
        open={renameDialogOpen}
        logo={logoToRename}
        onOpenChange={setRenameDialogOpen}
        onRename={(id, newName) => {
          setLogos(prev =>
            prev.map(logo =>
              logo.id === id ? { ...logo, name: newName } : logo
            )
          )
          setRenameDialogOpen(false)
        }}
      />

      {deleteDialogOpen && logoToDelete && (
        <ActionModal
          onClose={() => setDeleteDialogOpen(false)}
          handleSubmit={handleLogoDelete}
          title='Delete this asset?'
          description={
            <>
              You&apos;re about to delete
              <span className='font-medium text-gray-800'>
                {logoToDelete.name}
              </span>
              . This is permanent and can not be undone.
            </>
          }
          actionLabel='Delete'
          isDestructive
        />
      )}
    </div>
  )
}
