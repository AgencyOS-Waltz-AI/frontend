import { ImportContacts } from "@/components/crm/ImportContacts"

export default function ImportContactsPage() {
  return (
    <div className="container mx-auto py-6">
      <div className="flex items-center text-sm text-gray-600 mb-4">
        <span className="text-[#5C6167]">CRM</span>
        <span className="mx-2">|</span>
        <span className="text-[#FE6434]">Import Contacts</span>
      </div>
     

      <ImportContacts  />
    </div>
  )
}