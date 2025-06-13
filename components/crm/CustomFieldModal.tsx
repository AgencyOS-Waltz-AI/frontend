"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import Input from "@/components/ui/Input"
import Button from "@/components/ui/Button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { FIELD_TYPE_OPTIONS } from "@/context/crm-context/types"
import { useImport } from "@/context/crm-context/importContactsContext"
import { Loader2, X } from "lucide-react"

interface CustomFieldModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: { type: string; name: string; description: string, isActive: boolean, created_method: string, validation: Record<string, unknown> }) => void
}

export function CustomFieldModal({ isOpen, onClose, onSubmit }: CustomFieldModalProps) {

  const [name, setName] = useState("")
  const { isLoading, setIsLoading } = useImport();
  const [description, setDescription] = useState("")
  const [fieldType, setFieldType] = useState("")
  const [isActive, setIsActive] = useState(true)
  const [createdMethod, setCreatedMethod] = useState("Custom")
  const [validation, SetValidation] = useState({})

  const handleCreate = () => {
    const payload = {
      type: fieldType,
      name: name,
      description: description,
      isActive: isActive,
      created_method: createdMethod,
      validation: validation
    }
    onSubmit(payload)
  }


  return (
    <div className={`fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 ${isOpen ? '' : 'hidden'}`}>
      <div className="w-full md:max-w-[500px] bg-white rounded-t-[20px] md:rounded-[20px] p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium">Add New Custom Field</h2>
          <button
            onClick={onClose}
            className="rounded-full p-1 hover:bg-gray-100"
          >
            <X className="h-4 w-4 text-gray-500" />
          </button>
        </div>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1D2126]">Select from field type</label>
            <Select value={fieldType} onValueChange={setFieldType}>
              <SelectTrigger className="bg-white outline outline-1 outline-gray-300 rounded-md py-[6px] font-normal hover:outline-[#FE6434] focus:outline-[#FE6434] focus:ring-1 focus:ring-[#FE6434] focus-visible:outline-[#FE6434]">
                <SelectValue placeholder="Select field type" />
              </SelectTrigger>
              <SelectContent>
                {FIELD_TYPE_OPTIONS.map((field) => (
                  <SelectItem key={field.value} value={field.value}
                    className="data-[highlighted]:bg-[#FFF0EB] data-[highlighted]:text-[#5C6167]"
                  >
                    <div>
                      <span className="text-[#1D2126]">{field.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1D2126]">Name</label>
            <Input
              type="text"
              value={name}
              onChange={setName}
              name="name"
              id="name"
              placeholder="Mn. Avenue, New York, 45600"
              className="bg-white outline outline-1 outline-gray-50 text-sm text-[#1D2126] rounded-md py-[6px] font-normal hover:outline-[#FE6434] focus:outline-[#FE6434] focus:ring-1 focus:ring-[#FE6434] focus-visible:outline-[#FE6434]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1D2126]">Description (optional)</label>

            <Input
              type="text"
              value={description}
              onChange={setDescription}
              name="description"
              id="description"
              placeholder="Describe your field"
              className="bg-white outline outline-1 outline-gray-50 rounded-md py-[6px] text-sm text-[#9BA2AB] font-normal hover:outline-[#FE6434] focus:outline-[#FE6434] focus:ring-1 focus:ring-[#FE6434] focus-visible:outline-[#FE6434]"
            />
          </div>
        </div>

        <div className="flex justify-between md:justify-end gap-3 mt-6">
          <Button 
            variant="ghost" 
            onClick={onClose} 
            className="outline w-[120px] h-[40px] outline-1 outline-gray-300 rounded-full"
          >
            Cancel
          </Button>
          <Button 
            className="bg-primary-500 w-[120px] h-[40px] hover:bg-primary-600 text-white px-4 rounded-full" 
            onClick={handleCreate}
          >
            {isLoading ? (
              <div className="w-full flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            ) : (
              'Create'
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
