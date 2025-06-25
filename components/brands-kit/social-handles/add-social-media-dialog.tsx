'use client'

import { ChangeEvent, SetStateAction, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import Button from '@/components/ui/Button'
import Label from '@/components/ui/Label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { SocialIconUploader } from './social-icon-uploader'
import type { SocialMedia } from './social-handles-section'
import { cn } from '@/lib/classMerge'
import { Loader2 } from 'lucide-react'

interface AddSocialMediaDialogProps {
  open: boolean
  setOpen: React.Dispatch<SetStateAction<boolean>>
  onOpenChange: (open: boolean) => void
  onAdd: (socialMedia: SocialMedia, icon: File | null) => Promise<boolean>
  loading: boolean
}

const SOCIAL_PLATFORMS = [
  'Twitter',
  'Facebook',
  'Instagram',
  'LinkedIn',
  'YouTube',
  'TikTok',
  'Pinterest',
  'Other'
]

export function AddSocialMediaDialog({
  open,
  setOpen,
  onOpenChange,
  onAdd,
  loading
}: AddSocialMediaDialogProps) {
  const [platform, setPlatform] = useState<string>('')
  const [url, setUrl] = useState<string>('')
  const [urlError, setUrlError] = useState<string>('')
  const [icon, setIcon] = useState<File | null>(null)
  const [customIcon, setCustomIcon] = useState<boolean>(false)
  const [iconUrl, setIconUrl] = useState<string>('')

  const handleIconUpload = (uploadedIcon: File | null) => {
    setIcon(uploadedIcon)
    setCustomIcon(true)
  }

  const validateUrl = (value: string) => {
    try {
      new URL(value)
      setUrlError('')
      return true
    } catch {
      setUrlError('Please enter a valid URL')
      return false
    }
  }

  const handleSubmit = async () => {
    try {
      if (!platform || !url || !validateUrl(url) || !icon) return

      const newSocialMedia: SocialMedia = {
        platform,
        accountUrl: url
      }

      await onAdd(newSocialMedia, icon)
      resetForm()
      setOpen(false)
    } catch (err) {
      console.error(err)
    }
  }

  const resetForm = () => {
    setPlatform('')
    setUrl('')
    setUrlError('')
    setCustomIcon(false)
    setIconUrl('')
    setIcon(null)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={newOpen => {
        if (!newOpen) resetForm()
        onOpenChange(newOpen)
      }}
    >
      <DialogContent className='max-h-[90vh] w-[calc(100%-2rem)] max-w-[560px] overflow-y-auto rounded-2xl p-4 sm:mx-0 sm:w-full sm:p-6'>
        <DialogHeader>
          <DialogTitle>Add Social Media</DialogTitle>
        </DialogHeader>

        <div className='space-y-6 py-4'>
          <div className='space-y-2'>
            <Label
              text='Select Social Media'
              className='text-sm font-semibold text-[#1D2126]'
            />
            <Select
              value={platform}
              onValueChange={setPlatform}
              disabled={loading}
            >
              <SelectTrigger id='social-platform'>
                <SelectValue placeholder='Select from list' />
              </SelectTrigger>
              <SelectContent className='z-[9999999999999]'>
                {SOCIAL_PLATFORMS.map(platform => (
                  <SelectItem key={platform} value={platform}>
                    {platform}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className='space-y-2'>
            <Label
              text='Enter your Account URL'
              className='text-sm font-semibold text-[#1D2126]'
            />
            <input
              disabled={loading}
              placeholder='Put your Link here'
              className={cn(
                'w-full rounded-xl border',
                urlError ? 'border-red-500' : 'border-[#EAECF2]',
                'bg-white py-3 pl-2.5 pr-4 text-sm font-normal text-[#1D2126] outline-none focus:border-primary-500'
              )}
              value={url}
              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                setUrl(e.target.value)
                validateUrl(e.target.value)
              }}
              type='url'
              name='social-url'
            />
            {urlError && <p className='text-sm text-red-500'>{urlError}</p>}
          </div>

          <div className='space-y-2'>
            <Label
              text='Upload Social Media Icon'
              className='text-sm font-semibold text-[#1D2126]'
            />
            <SocialIconUploader
              onIconUpload={handleIconUpload}
              loading={loading}
            />
          </div>

          <div className='flex justify-end'>
            <Button
              onClick={handleSubmit}
              disabled={!platform || !url || !!urlError || !icon || loading}
              className='mt-6 rounded-full bg-primary-500 px-6 py-2 text-sm font-medium text-white shadow-md transition hover:bg-primary-600'
            >
              {loading ? (
                <Loader2 className='h-4 w-4 animate-spin' />
              ) : (
                'Add Social Media'
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
