"use client"

import { useImport } from "@/context/crm-context/importContactsContext"

export function PreviewStep() {
  const { file, importOption, columnMappings } = useImport()

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium">Preview your import</h3>
      <p className="text-gray-600">This is a placeholder for the preview step.</p>

      {file && (
        <div className="bg-gray-50 p-4 rounded-lg space-y-2">
          <p>Preview Table for Contacts will go here...</p>
        </div>
      )}
      {/* Preview UI would go here */}
    </div>
  )
}
