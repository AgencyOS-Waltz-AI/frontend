"use client"

import type React from "react"
import { useRef, useState, type ChangeEvent } from "react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import Label  from "@/components/ui/Label"
import { FileIcon, X, AlertCircle } from "lucide-react"
import Link from "next/link"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useImport } from "@/context/crm-context/importContactsContext"
import Image from "next/image"

export function UploadStep() {
  const { file, importOption, error,setColumnMappings,setCustomFields, setCurrentStep, setFile, setImportOption, setError, validateFile } = useImport()

  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragOver, setIsDragOver] = useState<boolean>(false)

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0]

      if (validateFile(selectedFile)) {
        setFile(selectedFile)
      } else {
        // Reset the file input
        if (fileInputRef.current) {
          fileInputRef.current.value = ""
        }
      }
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0]

      if (validateFile(droppedFile)) {
        setFile(droppedFile)
      }
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(false)
  }

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    fileInputRef.current?.click()
  }

  const handleRemoveFile = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setFile(null)
    setError(null)
    setColumnMappings([])
    setCustomFields([])
    setCurrentStep("upload")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="space-y-6">
      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="bg-blue-50 p-4 rounded-lg flex items-center gap-2">
        {/* <HelpCircle className="text-blue-500 mt-0.5" size={18} /> */}
        <Image src="/images/help-icon.svg" alt="help" width={20} height={20} className="mt-1" />
        <div>
          <span className="text-sm text-gray-700">Need help?</span>{" "}
          <Link href="#" className="text-sm text-blue-500 hover:underline">
            Download a sample CSV file
          </Link>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium mb-4">During the import we need some additional details</h3>
        <RadioGroup
          value={importOption}
          onValueChange={(value) => setImportOption(value as "new" | "existing")}
          className="space-y-3"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="new" id="new" className="text-blue-600" />
            <Label text="Add new contacts" className="mb-0 text-dark"/>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="existing" id="existing" />
            <Label className="mb-0 text-dark" text="Make adjustments to existing contacts"/>
          </div>
        </RadioGroup>
      </div>

      <div
        className={`border-2 border-dashed border-red-100 rounded-lg h-[280px] cursor-pointer flex flex-col items-center justify-center min-h-[200px] transition-colors ${
          isDragOver
            ? "border-blue-400 bg-blue-50"
            : file
              ? "border-gray-300 bg-gray-50"
              : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
        }`}
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
      >
        {!file ? (
          <>
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              {/* <Upload className="h-8 w-8 text-blue-500" /> */}
              <Image src="/images/upload-icon.png" alt="upload" width={100} height={100} />
            </div>
            <p className="text-gray-700 mb-1 font-medium">
              {isDragOver ? "Drop your file here" : "Drop a file or click to browse"}
            </p>
            <p className="text-gray-500 text-sm">Max file size: 5MB (CSV only)</p>
          </>
        ) : (
          <div className="flex items-center justify-center w-full">
            <div className="bg-white rounded border border-gray-200 p-4 flex items-center max-w-md shadow-sm">
              <FileIcon className="text-blue-500 mr-3 flex-shrink-0" size={24} />
              <div className="flex-1 min-w-0">
                <p className="text-gray-800 font-medium truncate">{file.name}</p>
                <p className="text-gray-500 text-sm">{(file.size / 1024).toFixed(2)} KB • CSV file</p>
              </div>
              <button
                onClick={handleRemoveFile}
                className="text-gray-500 hover:text-gray-700 ml-3 flex-shrink-0 p-1 rounded hover:bg-gray-100"
                type="button"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".csv"
        className="hidden"
        multiple={false}
      />
    </div>
  )
}
