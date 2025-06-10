"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { CustomField } from "@/context/crm-context/types"


type Step = "upload" | "map" | "preview"

interface ImportContextType {
  // State
  currentStep: Step
  file: File | null
  importOption: "new" | "existing"
  error: string | null
  columnMappings: any[]
  customFields: CustomField[]
  isLoading: boolean
  countContacts: number

  // Actions
  setCurrentStep: (step: Step) => void
  setFile: (file: File | null) => void
  setImportOption: (option: "new" | "existing") => void
  setError: (error: string | null) => void
  setColumnMappings: (mappings: any[]) => void
  setCustomFields: (fields: CustomField[]) => void 
  setIsLoading: (loading: boolean) => void
  setCountContacts: (count: number) => void

  // Helper functions
  validateFile: (file: File) => boolean
  handleStepClick: (step: Step) => void
  handleNext: () => void
  handleBack: () => void
  handleRemoveFile: () => void
}



const ImportContext = createContext<ImportContextType | undefined>(undefined)

export function ImportProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState<Step>("upload")
  const [file, setFile] = useState<File | null>(null)
  const [importOption, setImportOption] = useState<"new" | "existing">("new")
  const [error, setError] = useState<string | null>(null)
  const [columnMappings, setColumnMappings] = useState<any[]>([])
  const [customFields, setCustomFields] = useState<CustomField[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [countContacts, setCountContacts] = useState<number>(0)


  const validateFile = (file: File): boolean => {
    const fileExtension = file.name.split(".").pop()?.toLowerCase();
    const maxSize = 5 * 1024 * 1024; // 5MB in bytes
  
    // Check file extension
    if (fileExtension !== "csv") {
      setError("Only CSV files are allowed. Please upload a file with .csv extension.");
      return false;
    }
  
    // Check file size
    if (file.size > maxSize) {
      const fileSizeInMB = (file.size / (1024 * 1024)).toFixed(2);
      setError(`File size exceeds 5MB limit. Your file is ${fileSizeInMB}MB`);
      return false;
    }
  
    setError(null);
    return true;
  };






  const handleStepClick = (step: Step) => {
    if (
      step === "upload" ||
      (step === "map" && (currentStep === "map" || currentStep === "preview")) ||
      (step === "preview" && currentStep === "preview")
    ) {
      setCurrentStep(step)
    }
  }

  

  const handleNext = () => {
    if (currentStep === "upload" && file) {
      setCurrentStep("map")
    } else if (currentStep === "map") {
      setCurrentStep("preview")
    }
  }
  const handleBack = () => {
    if (currentStep === "preview") {
      setCurrentStep("map")
    } else if (currentStep === "map") {
      setCurrentStep("upload")
    }
  }

  const handleRemoveFile = () => {
    setFile(null)
    setError(null)
  }


  const value: ImportContextType = {
    // State
    currentStep,
    file,
    importOption,
    error,
    columnMappings,
    customFields,
    isLoading,
    countContacts,

    // Actions
    setCurrentStep,
    setFile,
    setImportOption,
    setError,
    setColumnMappings,
    setCustomFields,
    setIsLoading,
    setCountContacts,

    // Helper functions
    validateFile,
    handleStepClick,
    handleNext,
    handleBack,
    handleRemoveFile,
  }

  return <ImportContext.Provider value={value}>{children}</ImportContext.Provider>
}

export function useImport() {
  const context = useContext(ImportContext)
  if (context === undefined) {
    throw new Error("useImport must be used within an ImportProvider")
  }
  return context
}
