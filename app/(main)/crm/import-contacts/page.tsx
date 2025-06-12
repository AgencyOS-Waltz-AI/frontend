import { ImportContacts } from "@/components/crm/ImportContacts"

export default function ImportContactsPage() {
  return (
    <div className="container mx-auto py-6">
      <div className="flex items-center text-sm text-gray-600 mb-3">
        <span>CRM</span>
        <span className="mx-2">|</span>
        <span className="text-primary-500">Import Contacts</span>
      </div>
     

      <ImportContacts  />
    </div>
  )
}