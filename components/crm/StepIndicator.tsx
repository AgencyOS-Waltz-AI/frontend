"use client"

import { ChevronRight } from "lucide-react"
import { useImport } from "@/context/crm-context/importContactsContext"

export function StepIndicator() {
  const { currentStep, file, handleStepClick } = useImport()

  return (
    <div className="flex items-center mb-8">
      <button
        onClick={() => handleStepClick("upload")}
        className={`flex items-center cursor-pointer ${currentStep === "upload" ? "" : "hover:text-blue-600"}`}
      >
        <div
          className={`flex items-center justify-center text-sm md:text-md h-7 w-7 md:w-8 md:h-8 rounded-full ${
            currentStep === "upload" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600"
          }`}
        >
          1
        </div>
        <div className="text-sm md:text-md mx-2 text-gray-500">Upload file</div>
      </button>
      <ChevronRight className="mx-2 text-gray-400" size={16} />

      <button
        onClick={() => handleStepClick("map")}
        className={`flex items-center ${file ? "cursor-pointer" : "cursor-not-allowed opacity-70"} ${
          currentStep === "map" ? "" : file ? "hover:text-blue-600" : ""
        }`}
        disabled={!file}
      >
        <div
          className={`flex items-center justify-center text-sm md:text-md h-7 w-7 md:w-8 md:h-8 rounded-full ${
            currentStep === "map" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600"
          }`}
        >
          2
        </div>
        <div className="text-sm md:text-md mx-2 text-gray-500">Map Columns</div>
      </button>
      <ChevronRight className="mx-2 text-gray-400" size={16} />

      <button
        onClick={() => handleStepClick("preview")}
        className={`flex items-center ${currentStep === "preview" ? "" : "cursor-not-allowed opacity-70"}`}
        disabled={currentStep !== "preview"}
      >
        <div
          className={`flex items-center justify-center text-sm md:text-md h-7 w-7 md:w-8 md:h-8 rounded-full ${
            currentStep === "preview" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600"
          }`}
        >
          3
        </div>
        <div className="text-sm md:text-md mx-2 text-gray-500">Preview Import</div>
      </button>
    </div>
  )
}