import { ImportProvider } from "@/context/crm-context/importContactsContext"
import { ImportContactsContent, ImportContactsProps } from "@/components/crm/ImportContactContent"
export function ImportContacts({ onComplete }: ImportContactsProps) {
  return (
    <ImportProvider>
      <ImportContactsContent onComplete={onComplete} />
    </ImportProvider>
  )
}