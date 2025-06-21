'use client'

import { useEffect, useRef, useState } from 'react'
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
import { useToast } from '@/hooks/use-toast'

export function LogotypesSection() {
  const [logo, setLogo] = useState<Logo>()
  const [logoToDelete, setLogoToDelete] = useState<Logo | null>(null)
  const [logoToRename, setLogoToRename] = useState<Logo | null>(null)
  const [renameDialogOpen, setRenameDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const { repository, brandKitId } = useBrandKit()

  useEffect(() => {
    if (repository?.styleAssets?.logo) {
      setLogo(repository?.styleAssets?.logo)
    }
  }, [repository])

  const handleLogoUpload = async (newLogo: File) => {
    setLoading(true)

    try {
      const response = await updateBrandRepository(
        brandKitId ?? '',
        {},
        newLogo
      )
      setLogo(response?.styleAssets?.logo)
      toast({
        title: 'Brand kit',
        description: 'Brand kit logo added successfully!',
        variant: 'success'
      })
    } catch (error) {
      console.error(error)
      if (error) {
        toast({
          title: 'Brand kit',
          description: 'Unable to add logo!',
          variant: 'destructive'
        })
      }
    } finally {
      setLoading(false)
    }
  }

  const handleLogoDelete = async () => {
    try {
      setLoading(true)
      if (logoToDelete) {
        const response = await updateBrandRepository(brandKitId ?? '', {
          logo: {
            id: '',
            url: '',
            name: '',
            size: null
          }
        })
        setLogo(response?.styleAssets?.logo)
        toast({
          title: 'Brand kit',
          description: 'Brand kit logo deleted successfully!',
          variant: 'success'
        })
      }
      setDeleteDialogOpen(false)
      setLogoToDelete(null)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogoRename = async (logo: Logo, newName: string) => {
    try {
      setLoading(true)

      const response = await updateBrandRepository(brandKitId ?? '', {
        logo: { ...logo, name: `${newName}.${logo.name.split('.')[1]}` }
      })
      setLogo(response?.styleAssets?.logo)
      setRenameDialogOpen(false)
      toast({
        title: 'Brand kit',
        description: 'Brand kit logo renamed successfully!',
        variant: 'success'
      })
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const openRenameDialog = (logo: Logo) => {
    setLogoToRename(logo)
    setRenameDialogOpen(true)
  }

  const openDeleteDialog = (logo: Logo) => {
    setLogoToDelete(logo)
    setDeleteDialogOpen(true)
  }

  const handleAddNewClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click() // Trigger file input click
    }
  }

  return (
    <div className='w-full overflow-hidden rounded-xl border border-gray-100 bg-white'>
      <div className='flex items-center justify-between p-4'>
        <h1 className='font-inter text-lg font-bold text-gray-900'>
          Logotypes
        </h1>
        {!logo?.id && (
          <Button
            variant='default'
            onClick={handleAddNewClick}
            className='flex items-center gap-2 rounded-full border border-gray-100 bg-white px-5 py-2 text-[13px] font-medium text-gray-500 shadow-none hover:border-orange-100 hover:bg-orange-100 hover:text-orange-500'
          >
            <Plus className='h-5 w-5' />
            Add New
          </Button>
        )}
      </div>

      <div className='p-4'>
        {!logo?.id ? (
          <LogoUploader
            onLogoUpload={handleLogoUpload}
            loading={loading}
            fileInputRef={fileInputRef}
          />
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
        onRename={handleLogoRename}
      />

      {deleteDialogOpen && logoToDelete && (
        <ActionModal
          onClose={() => setDeleteDialogOpen(false)}
          handleSubmit={handleLogoDelete}
          title='Delete this asset?'
          description={
            <>
              You&apos;re about to delete
              <span className='font-medium text-gray-800'>your logo</span>. This
              is permanent and can not be undone.
            </>
          }
          actionLabel='Delete'
          variant='delete'
        />
      )}
    </div>
  )
}
