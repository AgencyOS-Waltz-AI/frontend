import { ImportProvider } from '@/context/crm-context/importContactsContext'
import { ImportContactsContent } from '@/components/crm/ImportContactContent'

export function ImportContacts() {
  return (
    <ImportProvider>
      <ImportContactsContent />
    </ImportProvider>
  )
}
