"use client"

import Button from "@/components/ui/Button"
import {useImport } from "@/context/crm-context/importContactsContext"
import { StepIndicator } from "@/components/crm/StepIndicator"
import { UploadStep } from "@/components/crm/UploadStep"
import { PreviewStep } from "./PreviewStep"
import { MapColumnsStep } from "./MapColumns"


export interface ImportContactsProps {
  onComplete?: (data: Record<string, unknown>) => void
}

export function ImportContactsContent({ onComplete }: ImportContactsProps) {
  const { currentStep, file, handleNext } = useImport()

  const handleComplete = () => {
    if (onComplete) {
      onComplete({ message: "Import completed successfully" })
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Import Contacts</h1>
        <p className="text-gray-600">
          Make sure your file is properly formatted to help avoid errors and speed up the import process.
        </p>
      </div>

      <StepIndicator />

      {currentStep === "upload" && <UploadStep />}
      {currentStep === "map" && <MapColumnsStep />}
      {currentStep === "preview" && <PreviewStep />}

      <div className="mt-8 flex justify-end">
        {currentStep === "preview" ? (
          <Button onClick={handleComplete} className="bg-blue-600 hover:bg-blue-700 text-white px-8">
            Complete Import
          </Button>
        ) : (
          <Button
            onClick={handleNext}
            disabled={currentStep === "upload" && !file}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8"
          >
            Next
          </Button>
        )}
      </div>
    </div>
  )
}