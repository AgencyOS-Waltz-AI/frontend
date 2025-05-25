"use client"

import { useImport } from "@/context/crm-context/importContactsContext"

export function MapColumnsStep() {
  const { file, columnMappings } = useImport()

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium">Map your CSV columns to contact fields</h3>
      <p className="text-gray-600">This is a placeholder for the column mapping step.</p>
      {file && (
        <div className="bg-gray-50 p-4 rounded-lg">
        <p>Table for Contacts Mapping...</p>
        </div>
      )}
      {/* Column mapping UI would go here */}
    </div>
  )
}
