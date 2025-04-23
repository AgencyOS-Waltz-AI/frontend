import { CloudUpload } from 'lucide-react'
import React from 'react'
import { useDropzone } from 'react-dropzone'
type Props = {
  onReceiveFile: (file: File) => void;
}

const DragAndImport = ({ onReceiveFile }: Props) => {
  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      onReceiveFile(file)
    }
  }

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': [
        '.xlsx'
      ],
      'application/vnd.ms-excel': ['.xls']
    },
    multiple: true // Allow multiple file uploads
  })

  return (
    <div className='flex flex-col items-center justify-center rounded-md border-2 border-dashed border-gray-300 p-4 bg-[#F6F6F6]'>
      <div {...getRootProps()} className='cursor-pointer text-center py-8'>
        <input {...getInputProps()} />
        <div className='w-full flex justify-center mb-6'>
          <div className='w-14 h-14 bg-[#EAF0FF] rounded-full flex items-center justify-center'><CloudUpload color='#2E6CFF' /></div>
        </div>
        <p className='text-[#475367]'>Drop a file or click to browse</p>
        <p className='text-[#98A2B3] text-sm'>Max file size: 200 MB (CSV)</p>
      </div>
    </div>
  )
}

export default DragAndImport
