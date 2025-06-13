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
        className={`flex items-center cursor-pointer ${
          currentStep === "upload" ? "hover:text-[#FE6434] font-semibold" : "hover:text-[#FE6434]"
        } ${currentStep !== "upload" ? "hidden sm:flex" : ""}`}
      >
        <div
          className={`flex items-center justify-center text-sm lg:text-md h-6 w-6 sm:h-7 sm:w-7 lg:w-8 lg:h-8 rounded-full ${
            currentStep === "upload" ? "bg-[#FFF0EB] text-[#FE6434]" : "bg-[#F4F5F6] text-[#5C6167]"
          }`}
        >
          1
        </div>
        <div className="mx-1 sm:mx-2 text-[#1D2126] text-sm sm:text-md lg:text-[16px]">Upload file</div>
      </button>

      <Image
        src="/images/chevron-right.svg"
        alt=""
        width={24}
        height={24}
        className={`w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 ${
          currentStep === "upload" || (currentStep !== "map" && currentStep !== "preview") ? "hidden sm:block" : "hidden"
        }`}
      />

      <button
        onClick={() => handleStepClick("map")}
        className={`flex items-center ${
          file ? "cursor-pointer" : "cursor-not-allowed opacity-70"
        } ${currentStep === "map" ? "font-semibold" : file ? "hover:text-[#FE6434]" : ""} ${
          currentStep !== "map" ? "hidden sm:flex" : ""
        }`}
        disabled={!file}
      >
        <div
          className={`flex items-center justify-center text-xs lg:text-md h-6 w-6 sm:h-7 sm:w-7 lg:w-8 lg:h-8 rounded-full ${
            currentStep === "map" ? "bg-[#FFF0EB] text-[#FE6434]" : "bg-[#F4F5F6] text-[#5C6167]"
          }`}
        >
          2
        </div>
        <div className="mx-1 sm:mx-2 text-gray-800 text-sm sm:text-sm lg:text-[16px]">Map Columns</div>
      </button>

      <Image
        src="/images/chevron-right.svg"
        alt=""
        width={24}
        height={24}
        className={`w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 ${
          currentStep === "map" ? "hidden sm:block" : "hidden"
        }`}
      />

      <button
        onClick={() => handleStepClick("preview")}
        className={`flex items-center ${
          currentStep === "preview" ? "font-semibold" : "cursor-not-allowed opacity-70"
        } ${currentStep !== "preview" ? "hidden sm:flex" : ""}`}
        disabled={currentStep !== "preview"}
      >
        <div
          className={`flex items-center justify-center text-xs lg:text-md h-6 w-6 sm:h-7 sm:w-7 lg:w-8 lg:h-8 rounded-full ${
            currentStep === "preview" ? "bg-[#FFF0EB] text-[#FE6434]" : "bg-[#F4F5F6] text-[#5C6167]"
          }`}
        >
          3
        </div>
        <div className="mx-1 sm:mx-2 text-gray-800 text-sm sm:text-sm lg:text-[16px]">Preview Import</div>
      </button>
    </div>
  )
}
