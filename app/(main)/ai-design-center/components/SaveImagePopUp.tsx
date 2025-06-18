'use client'
import React, { useState } from 'react'
import ImagesModal from '@/components/pages/image-assets/ImagesModal'
import { toast } from '@/hooks/use-toast'
import Image from 'next/image'
import { Loader } from 'lucide-react'

interface Folder {
    assetId: string
    assetName: string
}

interface SaveImageModalProps {
    selectedFile: File | string | null
    type?: 'base64' | 'url'
    assetFolders: Folder[]
    isAssetFilesLoading: boolean
    handleCreateFolder: (folderName: string) => Promise<void>
    onUpload: (file: File | string, imageName: string, folderId: string) => Promise<void>
    onClose: () => void
}

const SaveImagePopUp: React.FC<SaveImageModalProps> = ({
    selectedFile,
    // type,
    assetFolders,
    isAssetFilesLoading,
    handleCreateFolder,
    onUpload,
    onClose
}) => {
    const [imageName, setImageName] = useState('')
    const [selectedAssetId, setSelectedAssetId] = useState('')
    const [isSaving, setIsSaving] = useState(false)
    const [isCreateFolderModalOpen, setIsCreateFolderModalOpen] = useState(false)

    const handleFolderSelect = (assetId: string) => setSelectedAssetId(assetId)

    const handleSave = async () => {
        if (!selectedFile || !selectedAssetId || !imageName) {
            toast({
                title: 'Error',
                description: 'Please select a file, a folder, and enter an image name',
                variant: 'destructive',
                duration: 3000
            })
            return
        }
        const sanitizedImageName = imageName.trim().replace(/\s+/g, '-')
        const validNameRegex = /^[A-Za-z0-9_-]+$/
        
        if (!validNameRegex.test(sanitizedImageName)) {
            toast({
                title: 'Invalid Name',
                description: 'Image name must not contain special characters. Use letters, numbers, hyphens or underscores.',
                variant: 'destructive',
                duration: 3000
            })
            return
        }

        try {
            setIsSaving(true)
            await onUpload(selectedFile, sanitizedImageName, selectedAssetId)
            onClose()
        } catch (error) {
            console.error('Upload error', error)
            throw error
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <div>
            {/* Input Fields */}
            <div className='w-full space-y-4'>
                <div>
                    <label className='mb-1 text-sm font-medium text-white'>
                        Image Name <span className='text-[#EB0004]'>*</span>
                    </label>
                    <input
                        type='text'
                        placeholder='Enter your image name'
                        value={imageName}
                        onChange={e => setImageName(e.target.value)}
                        className='w-full rounded-[8px] bg-[#1D2126] px-2 py-2 text-sm focus:border-[#1D2126] focus:outline-none text-white'
                    />
                </div>
                <div>
                    <label className='mb-1 text-sm font-medium text-white'>
                        Save in
                    </label>
                    <div className='relative w-full'>
                        <Image
                            src='/images/image-editor-save-icon.svg'
                            alt='AI Design Center Logo'
                            width={20}
                            height={20}
                            className='absolute left-2 top-1/2 -translate-y-1/2 transform text-gray-400'
                        />
                        <select
                            value={selectedAssetId}
                            onChange={e => handleFolderSelect(e.target.value)}
                            className='flex h-[48px] w-full appearance-none items-center rounded-[8px] bg-[#1D2126] pl-8 text-sm focus:border-[#1D2126] focus:outline-none text-white'
                        >
                            <>
                                <option value='' disabled>
                                    AI Generated Assets
                                </option>
                                {isAssetFilesLoading && (
                                    <option value='' disabled>
                                        Loading…
                                    </option>
                                )}

                                {!isAssetFilesLoading && assetFolders.length > 0 && assetFolders.map((folder, idx) => (
                                    <option
                                        key={idx}
                                        value={folder.assetId}
                                        className='hover:!bg-[red]'
                                    >
                                        {folder.assetName.length > 25
                                            ? `${folder.assetName.slice(0, 25)}…`
                                            : folder.assetName}
                                    </option>
                                ))}

                                {!isAssetFilesLoading && assetFolders.length === 0 && (
                                    <option value='' disabled>
                                        No folders found
                                    </option>
                                )}
                            </>
                        </select>
                        <Image
                            src='/images/manage-assests-dropdown-icon.svg'
                            alt='AI Design Center Logo'
                            width={20}
                            height={20}
                            className='absolute right-4 top-1/2 -translate-y-1/2 transform text-gray-400'
                        />
                    </div>
                </div>
                <button
                    className='flex items-center py-2'
                    onClick={() => setIsCreateFolderModalOpen(true)}
                >
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path fillRule="evenodd" clipRule="evenodd" d="M8.00065 2.83337C8.27679 2.83337 8.50065 3.05723 8.50065 3.33337V7.50004H12.6673C12.9435 7.50004 13.1673 7.7239 13.1673 8.00004C13.1673 8.27618 12.9435 8.50004 12.6673 8.50004H8.50065V12.6667C8.50065 12.9429 8.27679 13.1667 8.00065 13.1667C7.72451 13.1667 7.50065 12.9429 7.50065 12.6667V8.50004H3.33398C3.05784 8.50004 2.83398 8.27618 2.83398 8.00004C2.83398 7.7239 3.05784 7.50004 3.33398 7.50004H7.50065V3.33337C7.50065 3.05723 7.72451 2.83337 8.00065 2.83337Z" fill="#E3E5E8" />
                        </svg>
                    </span>{' '}
                    <p className='text-[13px] font-semibold text-white'>
                        Create new Folder
                    </p>
                </button>
            </div>

            {/* Save button */}
            <div className='flex justify-end'>
                <button
                    onClick={() => handleSave()}
                    disabled={isSaving}
                    className={`flex items-center justify-center gap-2 rounded-[48px] bg-[#FE6434] px-5 py-2 text-base font-medium leading-6 text-[#EDEDED] hover:bg-[#FE6434]/90 disabled:opacity-50`}
                >
                    {isSaving ? (
                        <Loader className='h-5 w-5 animate-spin text-white' />
                    ) : (
                        <Image
                            src='/images/SaveImage.svg'
                            alt='Save'
                            width={20}
                            height={17}
                        />
                    )}
                    <span>{isSaving ? 'Saving...' : 'Save'}</span>
                </button>
            </div>
            {isCreateFolderModalOpen && (
                <ImagesModal
                    onClose={() => setIsCreateFolderModalOpen(false)}
                    title='Add new folder'
                    label='Folder Name'
                    placeholder='Eg. brand asset'
                    onSubmit={folderName => {
                        handleCreateFolder(folderName)
                    }}
                    submitLabel='Add folder'
                    cancelLabel='Cancel'
                />
            )}
        </div>
    )
}

export default SaveImagePopUp
