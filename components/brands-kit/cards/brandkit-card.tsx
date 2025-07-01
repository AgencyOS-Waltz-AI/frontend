'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Edit, ExternalLink, MoreVertical, Palette, Trash } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import Link from 'next/link'
import { useState } from 'react'
import ActionModal from '@/components/brands-kit/modals/action-brandkit-modal'
import CreateBrandkitModal from '@/components/brands-kit/modals/create-brandkit-modal'
import {
  deleteBrandRepository,
  updateBrandRepositoryName
} from '@/lib/brand-repo-services'
import { BrandKit, useBrandKits } from '@/hooks/brands-repo/use-brandkits'
import { useToast } from '@/hooks/use-toast'
import { checkIfBrandRepoNameAlreadyExist } from '@/utils/brandkit'

interface BrandKitCardProps {
  id: string
  name: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  styleAssets?: Record<string, any> | null
  colors: string[]
  onEdit?: (id: string, newName: string) => void
  onDelete?: (id: string) => void
  brandKitList: BrandKit[]
  handleDeleteBrandKit: (id: string) => void
}

export default function BrandKitCard({
  id,
  name,
  styleAssets,
  colors,
  onEdit,
  brandKitList,
  handleDeleteBrandKit,
}: BrandKitCardProps) {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [isRenameModalOpen, setIsRenameModalOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const { toast } = useToast()

  // Use styleAssets.brandName if it exists, otherwise use the original name
  const displayName = styleAssets?.brandName || name

  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true)
  }

  const handleRenameClick = () => {
    setIsRenameModalOpen(true)
  }

  const handleDeleteConfirm = async () => {
    setIsDeleting(true)
    try {
      await handleDeleteBrandKit(id)
      toast({
        title: 'Brand kit',
        description: 'Brand kit deleted successfully',
        variant: 'success'
      })
      window.location.reload()
    } catch (error) {
      console.error('Error deleting brand kit:', error)
    } finally {
      setIsDeleting(false)
      setIsDeleteModalOpen(false)
    }
  }

  const handleRenameSubmit = async (newName: string) => {
    try {
      const nameExists = checkIfBrandRepoNameAlreadyExist(newName, brandKitList)
      if (nameExists) {
        console.error('A brand kit with this name already exists')
        toast({
          title: 'Name already exist.',
          description:
            'Brand repo with this name aleady exist. please try with another name',
          variant: 'destructive'
        })
        setIsRenameModalOpen(false)
        return
      }
      const result = await updateBrandRepositoryName(id, newName)
      if (result) {
        toast({
          title: 'Brand kit',
          description:
            'Brand kit renamed successfully!',
          variant: 'success'
        })
        // If there's an onEdit callback, call it with the id and new name
        if (onEdit) {
          onEdit(id, newName)
        }
        // Otherwise, we could refresh the page or show a message
        else {
          window.location.reload()
        }
      }
    } catch (error) {
      console.error('Error updating brand kit:', error)
    }
  }

  return (
    <>
      <div className='w-full space-y-2 sm:max-w-xs'>
        <Card className='w-full overflow-hidden rounded-md border-4 border-[#EFF2F9]'>
          <CardContent className='relative p-6'>
            <div className='absolute right-2 top-2'>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className='flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F4F5] p-1 shadow-sm hover:bg-[#E4E4E7]'>
                    <MoreVertical className='h-4 w-4 text-gray-600' />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end' className='w-40'>
                  <Link href={`/brand-kits/${id}`}>
                    <DropdownMenuItem>
                      <ExternalLink className='mr-2 h-4 w-4' />
                      View/Edit
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuItem onClick={handleRenameClick}>
                    <Edit className='mr-2 h-4 w-4' />
                    Rename
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className='text-red-500 focus:text-red-500'
                    onClick={handleDeleteClick}
                  >
                    <Trash className='mr-2 h-4 w-4' />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className='flex items-center justify-center gap-4 py-10'>
              {colors && colors.length > 0 ? (
                colors
                  .slice(0, 3)
                  .map((color, index) => (
                    <div
                      key={index}
                      className='h-12 w-12 rounded-full'
                      style={{ backgroundColor: color }}
                      aria-label={`Brand color ${index + 1}`}
                    />
                  ))
              ) : (
                <div className='flex h-12 flex-col items-center text-center text-gray-400'>
                  <Palette className='mb-1 h-6 w-6' />
                  <span className='text-xs'>Add info to repo</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
        <h3
          title={displayName}
          className='truncate text-base font-semibold text-gray-900'
        >
          {displayName}
        </h3>
      </div>

      {isDeleteModalOpen && (
        <ActionModal
          onClose={() => setIsDeleteModalOpen(false)}
          handleSubmit={handleDeleteConfirm}
          title='Delete this Brand Kit?'
          description={
            <>
              You&apos;re about to delete{' '}
              <span className='font-medium text-gray-800'>{displayName}</span>.
              This is permanent and cannot be undone.
            </>
          }
          actionLabel='Delete'
          variant='delete'
        />
      )}

      {isRenameModalOpen && (
        <CreateBrandkitModal
          onClose={() => setIsRenameModalOpen(false)}
          handleSubmit={handleRenameSubmit}
          mode='edit'
          initialValue={displayName}
          brandId={id}
        />
      )}
    </>
  )
}
