"use client"

import { ChevronRight } from "lucide-react"
import { useImport } from "@/context/crm-context/importContactsContext"
import Image from "next/image"

export function StepIndicator() {
  const { currentStep, file, handleStepClick } = useImport()

  return (
    <div className="flex items-center gap-1 sm:gap-2 lg:gap-4 mb-4 lg:mb-8">
      <button
        onClick={() => handleStepClick("upload")}
        className={`flex items-center cursor-pointer  ${currentStep === "upload" ? "" : "hover:text-blue-600"}`}
      >
        <div
          className={`flex items-center justify-center text-sm lg:text-md h-6 w-6 sm:h-7 sm:w-7 lg:w-8 lg:h-8 rounded-full ${
            currentStep === "upload" ? "bg-[#FFF0EB] font-bold  text-primary-500" : "bg-gray-100 text-gray-600"
          }`}
        >
          1
        </div>
        <div className="mx-1 sm:mx-2 text-dark text-sm sm:text-md  lg:text-[16px]">Upload file</div>
      </button>

      <Image 
        src="/images/chevron-right.svg" 
        alt="" 
        width={24} 
        height={24}
        className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6"
      />

      <button
        onClick={() => handleStepClick("map")}
        className={`flex items-center ${file ? "cursor-pointer" : "cursor-not-allowed opacity-70"} ${
          currentStep === "map" ? "" : file ? "hover:text-blue-600" : ""
        }`}
        disabled={!file}
      >
        <div
          className={`flex items-center justify-center text-sm lg:text-md h-6 w-6 sm:h-7 sm:w-7 lg:w-8 lg:h-8 rounded-full ${
            currentStep === "map" ? "bg-[#FFF0EB] font-bold  text-primary-500" : "bg-gray-100 text-gray-600"
          }`}
        >
          2
        </div>
        <div className="mx-1 sm:mx-2 text-gray-800 text-xs sm:text-sm lg:text-[16px]">Map Columns</div>
      </button>

      <Image 
        src="/images/chevron-right.svg" 
        alt="" 
        width={24} 
        height={24}
        className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6"
      />

      <button
        onClick={() => handleStepClick("preview")}
        className={`flex items-center ${currentStep === "preview" ? "" : "cursor-not-allowed opacity-70"}`}
        disabled={currentStep !== "preview"}
      >
        <div
          className={`flex items-center justify-center text-sm lg:text-md h-6 w-6 sm:h-7 sm:w-7 lg:w-8 lg:h-8 rounded-full ${
            currentStep === "preview" ? "bg-[#FFF0EB] font-bold  text-primary-500 " : "bg-gray-100 text-gray-600"
          }`}
        >
          3
        </div>
        <div className="mx-1 sm:mx-2 text-gray-800 text-xs sm:text-sm lg:text-[16px]">Preview Import</div>
      </button>
    </div>
  )
}