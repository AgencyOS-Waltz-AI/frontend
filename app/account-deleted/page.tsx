import AccountDeletedContent from '@/components/account-deleted/AccountDeletedContent'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Account Deleted - Waltz AI',
  description: 'Your account has been successfully deleted'
}

const AccountDeleted = () => {
  return <AccountDeletedContent />
}
export default AccountDeleted
