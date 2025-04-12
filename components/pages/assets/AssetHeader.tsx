'use client'
import React, { useState } from 'react'
import { FolderPlus, Upload } from 'lucide-react'
import Button from '@/components/ui/Button.tsx'
import { AssetHeader } from '@/types/projectTypes.ts'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { InputShadcnui } from '@/components/ui/InputShadcnui'
import { createClient } from '@/utils/supabase/client'
import { useParams, useRouter } from 'next/navigation'
import { v4 as uid } from 'uuid'

const AssetsHeader = ({ title = 'Asset Files', setaddedData }: AssetHeader) => {
  const [folderName, setfolderName] = useState('')
  const [selectedFile, setselectedFile] = useState<File>()
  const supabase = createClient()
  const { folderId } = useParams()
  const [Open, setOpen] = useState(false)
  const [isLoading, setisLoading] = useState(false)
  const router = useRouter()

  const createFolder = async () => {
    try {
      setisLoading(true)
      const {
        data: { user }
      } = await supabase.auth.getUser()
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { data, error } = await supabase.storage
        .from('Media')
        .upload(
          `public/${user?.id}/${folderName}/.emptyFolderPlaceholder`,
          new Blob(['']),
          {
            upsert: false
          }
        )
      router.refresh()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      // console.log(error?.message)
    } finally {
      setOpen(false)
      setisLoading(false)
    }
  }

  const createFile = async () => {
    if (!selectedFile) return
    try {
      setisLoading(true)
      const date = Date.now()
      const {
        data: { user }
      } = await supabase.auth.getUser()
      await supabase.storage
        .from('Media')
        .upload(
          `public/${user?.id}/${folderId}/${selectedFile?.name}_${date}`,
          selectedFile,
          {
            upsert: false
            // metadata: {
            //   tags: "espresso",
            // }
          }
        )

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { data, error } = await supabase.storage
        .from('Media')
        .list(`public/${user?.id}/${folderId}/${selectedFile?.name}_${date}`, {
          limit: 1,
          offset: 0,
          sortBy: {
            order: 'desc',
            column: 'created_at'
          }
        })

      if (error) {
        return
      }
      // {
      //   name: 'Screenshot 2024-10-23 at 8.58.01 PM.png',
      //   id: '957a72ba-7e9d-4ee4-a055-7b7446a734eb',
      //   updated_at: '2024-10-29T21:25:11.618Z',
      //   created_at: '2024-10-29T21:25:11.618Z',
      //   last_accessed_at: '2024-10-29T21:25:11.618Z',
      //   metadata: {
      //     eTag: '"ddddabef3af41085f60f0068c65f6b17-1"',
      //     size: 671937,
      //     mimetype: 'image/png',
      //     cacheControl: 'max-age=3600',
      //     lastModified: '2024-10-29T21:25:11.000Z',
      //     contentLength: 671937,
      //     httpStatusCode: 200
      //   }
      // }

      // { id: e?.id, name: e?.name, updated_at: e?.updated_at, size: e?.metadata?.size, type: e?.metadata?.mimetype?.split("/")[0], format: e?.metadata?.mimetype?.split("/")[1] }
      setaddedData!(val => {
        return [
          {
            id: uid(),
            name: `${selectedFile?.name}_${date}`,
            updated_at: new Date().toUTCString(),
            metadata: {
              size: selectedFile?.size,
              mimetype: selectedFile?.type
            }
          },
          ...(val ?? [])
        ]
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      // console.log(error?.message)
    } finally {
      setOpen(false)
      setisLoading(false)
    }
  }

  return (
    <div className='flex w-full flex-col gap-5 pb-5'>
      <div className='sm:flex-col sm:items-center flex flex-row items-start justify-between gap-4 align-middle'>
        <h5 className='font-figtree mt-2 font-semibold'>Asset {title}</h5>
        <div className='sm:flex-col sm:items-center flex flex-row items-end gap-3'>
          {!folderId ? (
            <Dialog open={Open} onOpenChange={setOpen}>
              <DialogTrigger className='flex h-10 items-center justify-center gap-2 rounded-full bg-[#EAF0FF] p-4 hover:bg-[#EAF0FF]/90'>
                <FolderPlus className='h-5 w-5 text-[#2E6CFF]' />
                <span className='text-sm font-medium text-[#2E6CFF]'>
                  Create folder
                </span>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create a Folder</DialogTitle>
                  <DialogDescription>
                    <InputShadcnui
                      placeholder='Enter Name'
                      onChange={e => {
                        setfolderName(e?.target?.value)
                      }}
                    />

                    <Button
                      className='mt-3 w-full bg-[#2E6CFF] text-white'
                      onClick={createFolder}
                      disabled={isLoading}
                    >
                      Create
                    </Button>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          ) : (
            <Dialog open={Open} onOpenChange={setOpen}>
              <DialogTrigger className='flex h-10 items-center justify-center gap-2 rounded-full bg-[#2E6CFF] p-4 hover:bg-[#2E6CFF]/90'>
                <Upload className='h-5 w-5 text-white' />
                <span className='text-sm font-medium text-white'>
                  Upload assets
                </span>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Upload an Asset</DialogTitle>
                  <DialogDescription>
                    <InputShadcnui
                      placeholder='Enter Name'
                      type='file'
                      onChange={e => {
                        if (e?.target?.files?.length) {
                          setselectedFile(e?.target?.files[0])
                        }
                      }}
                    />

                    <Button
                      className='mt-3 w-full bg-[#2E6CFF] text-white'
                      onClick={createFile}
                      disabled={isLoading}
                    >
                      Create
                    </Button>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>
      <div className='h-px w-full bg-[#EAECF2]' />
    </div>
  )
}

export default AssetsHeader
