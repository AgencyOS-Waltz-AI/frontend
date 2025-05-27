'use client'

import { useEffect, useState } from 'react'
import { LogoUploader } from './logo-uploader'
import { LogoItem } from './logo-item'
import Button from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import { RenameLogoDialog } from './rename-logo-dialog'
import ActionModal from '../modals/action-brandkit-modal'
import { Logo } from './types'
import ListLogos from './list-logos'
import { updateBrandRepository } from '@/lib/brand-repo-services'
import { useBrandKit } from '@/context/brands-kit/brandskit-context'

export function LogotypesSection() {
  const [logo, setLogo] = useState<string>()
  const [logoToDelete, setLogoToDelete] = useState<string | null>(null)
  const [logoToRename, setLogoToRename] = useState<string | null>(null)
  const [renameDialogOpen, setRenameDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const { repository, brandKitId } = useBrandKit()

  useEffect(() => {
    if (repository?.styleAssets?.logo) {
      setLogo(repository?.styleAssets?.logo)
    }
  }, [repository])

  const handleLogoUpload = async (newLogo: File) => {
    // setLogos([newLogo])
    setLoading(true)
    
    try {
      // upload logo by passing it as file in update repo api
      

      const response = await updateBrandRepository(brandKitId ?? '', {}, newLogo)
      setLogo(response?.styleAssets?.logo)

    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogoDelete = async () => {
    try {
      setLoading(true)
      if (logoToDelete) {
        const response = await updateBrandRepository(brandKitId ?? '', {
          logo: ""
        })
        setLogo(response?.styleAssets?.logo)
      }
      setDeleteDialogOpen(false)
      setLogoToDelete(null)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const openRenameDialog = (logo: string) => {
    setLogoToRename(logo)
    setRenameDialogOpen(true)
  }

  const openDeleteDialog = (logo: string) => {
    setLogoToDelete(logo)
    setDeleteDialogOpen(true)
  }

  return (
    <div className='w-full overflow-hidden rounded-xl border border-[#EAECF2] bg-white'>
      <div className='flex items-center justify-between border-b border-[#EAECF2] p-4'>
        <h1 className='font-inter text-[18px] font-bold leading-[32px] text-[#1D2126]'>
          Logotypes
        </h1>
        {!logo && (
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
        {!logo ? (
          <LogoUploader onLogoUpload={handleLogoUpload} loading={loading} />
        ) : (
          <ListLogos
            logo={logo}
            onDelete={openDeleteDialog}
            onRename={openRenameDialog}
          />
        )}
      </div>

      <RenameLogoDialog
        open={renameDialogOpen}
        logo={logoToRename}
        onOpenChange={setRenameDialogOpen}
        onRename={(id, newName) => {
          setLogo(newName)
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
                {/* {logoToDelete.slice(0, 10)}... */}
                {" "}your logo
              </span>
              . This is permanent and can not be undone.
            </>
          }
          actionLabel='Delete'
          variant='delete'
        />
      )}
    </div>
  )
}
