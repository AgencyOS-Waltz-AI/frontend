'use client'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import Button from '@/components/ui/Button'
import ActionModal from '@/components/brands-kit/modals/action-brandkit-modal'
import { Share2Icon, Tally1Icon, Plus, Copy } from 'lucide-react'
import { useState, useCallback } from 'react'
import BrandKitHeaderTitleBlock from './BrandKitHeaderTitleBlock'
import BrandKitHeaderActions from './BrandKitHeaderActions'

interface BrandKitHeaderProps {
  id?: string
  showButtons?: boolean
  onCreate?: () => void
  onDeleteConfirm?: () => void
  onShareConfirm?: () => void
}

function DeleteModal({ open, onClose, onConfirm, id }: { open: boolean, onClose: () => void, onConfirm?: () => void, id?: string }) {
  return open ? (
    <ActionModal
      onClose={onClose}
      handleSubmit={() => { onConfirm?.(); onClose(); }}
      title='Delete this Brand Kit?'
      description={<>You&apos;re about to delete <span className='font-medium text-gray-800'>{id}</span>. This is permanent and can not be undone.</>}
      actionLabel='Delete'
      variant='delete'
    />
  ) : null
}

function ShareModal({ open, onClose, onConfirm }: { open: boolean, onClose: () => void, onConfirm?: () => void }) {
  return open ? (
    <ActionModal
      onClose={onClose}
      handleSubmit={() => { onConfirm?.(); onClose(); }}
      title='Share your Brand Kit'
      description='Anyone in agency can use it.'
      actionLabel={<span className='flex items-center gap-2'><Copy className='h-4 w-4' />Copy Link</span>}
    />
  ) : null
}

export default function BrandKitHeader({
  id,
  showButtons = false,
  onCreate,
  onDeleteConfirm,
  onShareConfirm
}: BrandKitHeaderProps) {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [isShareOpen, setIsShareOpen] = useState(false)
  const openDelete = useCallback(() => setIsDeleteOpen(true), [])
  const closeDelete = useCallback(() => setIsDeleteOpen(false), [])
  const openShare = useCallback(() => setIsShareOpen(true), [])
  const closeShare = useCallback(() => setIsShareOpen(false), [])

  return (
    <>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href='/brand-kits'>Brands Kit</BreadcrumbLink>
          </BreadcrumbItem>
          {id && (
            <>
              <BreadcrumbSeparator>
                <Tally1Icon />
              </BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage className='text-ui-plainBlue'>{id}</BreadcrumbPage>
              </BreadcrumbItem>
            </>
          )}
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex flex-col gap-4 border-b border-gray-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <BrandKitHeaderTitleBlock id={id} />
        </div>
        {showButtons && (
          <div className="flex justify-start sm:justify-end">
            <BrandKitHeaderActions
              onShareConfirm={onShareConfirm}
              onDeleteConfirm={onDeleteConfirm}
              onCreate={onCreate}
              openShare={openShare}
              openDelete={openDelete}
            />
          </div>
        )}
      </div>
      <DeleteModal open={isDeleteOpen} onClose={closeDelete} onConfirm={onDeleteConfirm} id={id} />
      <ShareModal open={isShareOpen} onClose={closeShare} onConfirm={onShareConfirm} />
    </>
  )
}
