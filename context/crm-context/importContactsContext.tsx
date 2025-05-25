"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Step = "upload" | "map" | "preview"

interface ImportContextType {
  // State
  currentStep: Step
  file: File | null
  importOption: "new" | "existing"
  error: string | null
  columnMappings: any[]

  // Actions
  setCurrentStep: (step: Step) => void
  setFile: (file: File | null) => void
  setImportOption: (option: "new" | "existing") => void
  setError: (error: string | null) => void
  setColumnMappings: (mappings: any[]) => void

  // Helper functions
  validateFile: (file: File) => boolean
  handleStepClick: (step: Step) => void
  handleNext: () => void
  handleRemoveFile: () => void
}

const ImportContext = createContext<ImportContextType | undefined>(undefined)

export function ImportProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState<Step>("upload")
  const [file, setFile] = useState<File | null>(null)
  const [importOption, setImportOption] = useState<"new" | "existing">("new")
  const [error, setError] = useState<string | null>(null)
  const [columnMappings, setColumnMappings] = useState<any[]>([])

  const validateFile = (file: File): boolean => {
    const fileExtension = file.name.split(".").pop()?.toLowerCase()

    if (fileExtension !== "csv") {
      setError("Only CSV files are allowed. Please upload a file with .csv extension.")
      return false
    }

    setError(null)
    return true
  }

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

    // Actions
    setCurrentStep,
    setFile,
    setImportOption,
    setError,
    setColumnMappings,

    // Helper functions
    validateFile,
    handleStepClick,
    handleNext,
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
