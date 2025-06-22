"use client"

import Button from "@/components/ui/Button"
import {useImport } from "@/context/crm-context/importContactsContext"
import { StepIndicator } from "@/components/crm/StepIndicator"
import { UploadStep } from "@/components/crm/UploadStep"
import { PreviewStep } from "./PreviewStep"
import { MapColumnsStep } from "./MapColumns"
import { ImportContacts } from "@/lib/crm-services"
import { useState } from "react"
import { Loader2 } from "lucide-react"
import { useRouter } from 'next/navigation';
import { useToast } from "@/hooks/use-toast" 

export interface ImportContactsProps {
  
  onComplete?: (data: Record<string, unknown>) => void
}

export function ImportContactsContent({ onComplete }: ImportContactsProps) {
  const router = useRouter();
  const { toast } = useToast();
  const { currentStep, file, columnMappings, handleNext, handleBack, importOption, setImportOption } = useImport()
  const [loading, setIsLoading] = useState(false);
  const handleFileImport = async () => {
    if (!file || !columnMappings) {
      toast({
        variant: "destructive",
        title: "Import Failed",
        description: "File or column mappings are missing. Please try again.",
      });
      return;
    }
  
    toast({
      title: "Import Started",
      variant: "success",
      description: "Your contacts are being processed. Check back shortly.",
      className: "bg-blue-50 border-blue-200 text-blue-600",
      duration: 10000,
    });
  
    setIsLoading(true);
    
    try {
      const response = await ImportContacts(file, columnMappings, importOption === "existing", setIsLoading);
      
      if (response?.success) {
        toast({
          title: "Success",
          description: importOption === "existing" 
            ? "Contacts updated and imported successfully!" 
            : "Contacts imported successfully!",
          className: "bg-green-50 border-green-200 text-green-600", 
          duration: 3000,
        });
        setTimeout(() => {
          router.push('/crm/main');
        }, 2000);
      } else {
        toast({
          variant: "default",
          title: "Import Issue",
          description: "There was a problem with your import. Please check your contacts list for partial imports.",
          className: "bg-yellow-50 border-yellow-200 text-yellow-600",
        });
      }
    } catch (error) {
      console.error('Import failed:', error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="py-2">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Import Contacts</h1>
        <p className="text-[#5C6167]">
          Make sure your file is properly formatted to help avoid errors and speed up the import process.
        </p>
        <div className="my-4"><hr /></div>
      </div>

      <StepIndicator />

      {currentStep === "upload" && <UploadStep />}
      {currentStep === "map" && <MapColumnsStep />}
      {currentStep === "preview" && <PreviewStep />}

      <div className="mt-8 flex justify-end">
      {currentStep === "preview" ? (
    <div className="flex gap-2">
    <Button onClick={handleBack} className="hover:bg-gray-100 rounded-full border border-gray-30 w-[120px] h-[40px] border border-gray-30 bg-white">
      Back
    </Button>
    <Button 
  onClick={handleFileImport} 
  disabled={loading}
  className="rounded-full w-[120px] h-[38px] bg-primary-500 text-white hover:bg-primary-600"
>
  {loading ? (
    <div className="w-full flex items-center justify-center">
      <Loader2 className="h-6 w-6 animate-spin" />
    </div>
  ) : (
    'Start Import'
  )}
</Button>
  </div>
) : (
  <div className="flex gap-2">
    {currentStep !== "upload" && (
      <Button 
        onClick={handleBack} 
        className="hover:bg-gray-100 rounded-full w-[120px] h-[40px] border border-gray-30 bg-white"
      >
        Back
      </Button>
    )}
    <Button 
      onClick={handleNext} 
      className={`rounded-full w-[120px] h-[40px] hover:bg-primary-600 ${
        !file 
          ? "bg-gray-300" 
          : "bg-primary-500"
      } text-white`}
      disabled={!file}
    >
      Next
    </Button>
  </div>
)}
      </div>
    </div>
  )
}