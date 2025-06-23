import React, { useCallback, useEffect, useState } from 'react'
import LimitExhausted from './LimitExhausted'
import { Info, Mail, PenLine, Plus, Trash } from 'lucide-react'
import ModalCreateEmail from './modals/ModalCreateNewEmail'
import ModalDeleteEmail from './modals/ModalDeleteEmail'
import ModalEditEmail from './modals/ModalEditEmail'
import ModalEditDomain from './modals/ModalEditDomain'
import ModalDeleteDomain from './modals/ModalDeleteDomain'
import {
  getSenderEmails,
  SenderEmail
  // deleteSenderEmail
} from '@/lib/email-services'
import { useToast } from '@/hooks/use-toast'
import { getDomainOperationStatus } from '@/lib/crm-services'
import { useCredits } from '@/context/credits-context/Credits-context'


const SubdomainAssignment = ({
  loadingSubDomains,
  emailCredits,
  status,
  subDomain,
  fetchEmailCredits,
  fetchDomainConfig
}: {
  loadingSubDomains: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  emailCredits: any
  status: string
  subDomain: string
  fetchEmailCredits: () => void
  fetchDomainConfig: () => void
}) => {
  const [showCreateModal, setCreateShowModal] = React.useState(false)
  const [showEditModal, setEditShowModal] = React.useState(false)
  const [showDeleteModal, setDeleteShowModal] = React.useState(false)
  const [showEditDomainModal, setShowEditDomainModal] = React.useState(false)
  const [showDeleteDomainModal, setShowDeleteDomainModal] = React.useState(false)
  const [emails, setEmails] = useState<SenderEmail[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedEmail, setSelectedEmail] = useState<SenderEmail | null>(null)
  const [operationStatus, setOperationStatus] = useState<string | null>(null)
  const [taskId, setTaskId] = useState<string | null>(null)
  const { toast } = useToast()

  const { creditsSummary } = useCredits()

  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null

    const checkStatus = async () => {
      if (!taskId) return

      const response = await getDomainOperationStatus(taskId)
      if (!response) {
        toast({
          title: 'Error',
          description: 'Failed to check operation status',
          variant: 'destructive'
        })
        if (intervalId) clearInterval(intervalId)
        return
      }

      setOperationStatus(response.status || 'IN_PROGRESS')

      if (response.status === 'COMPLETED') {
        if (intervalId) clearInterval(intervalId)
        toast({
          title: 'Success',
          description: 'Domain operation completed successfully',
          variant: 'default'
        })
        if (fetchDomainConfig) fetchDomainConfig()
        if (fetchEmailCredits) fetchEmailCredits()
        setTaskId(null)
        setOperationStatus(null)
      } else if (response.status === 'FAILED') {
        if (intervalId) clearInterval(intervalId)
        toast({
          title: 'Error',
          description: response.error || 'Domain operation failed',
          variant: 'destructive'
        })
        setTaskId(null)
        setOperationStatus(null)
      }
    }

    if (taskId) {
      intervalId = setInterval(checkStatus, 5000)
    }

    return () => {
      if (intervalId) clearInterval(intervalId)
    }
  }, [taskId, toast, fetchEmailCredits, fetchDomainConfig])

  const fetchEmails = useCallback(async () => {
    setLoading(true)
    try {
      const response = await getSenderEmails()

      if ('error' in response) {
        console.error(response.error)
        setEmails([])
      } else {
        setEmails(response)
      }
    } catch (error) {
      console.error('Error fetching emails:', error)
      toast({
        title: 'Error',
        description: 'Failed to load emails',
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }, [toast])

  useEffect(() => {
    fetchEmails()
  }, [fetchEmails])

  const handleEdit = (email: SenderEmail) => {
    setSelectedEmail(email)
    setEditShowModal(true)
  }

  const handleDelete = (email: SenderEmail) => {
    setSelectedEmail(email)
    setDeleteShowModal(true)
  }

  const handleEmailCreated = () => {
    fetchEmails()
  }

  const handleEditDomainSuccess = (newTaskId: string) => {
    setTaskId(newTaskId)
    setOperationStatus('IN_PROGRESS')
  }

  const handleDeleteDomainSuccess = (newTaskId: string) => {
    setTaskId(newTaskId)
    setOperationStatus('IN_PROGRESS')
  }

  // const emailLimitReached = emailCredits?.senderRemaining <= 0
  const emailLimitReached = !creditsSummary || creditsSummary.remaining <= 0
  const isSubdomainProvisioned = status === 'VERIFIED'

  return (
    <div className='w-full rounded-lg border border-gray-40 p-6'>
      {loadingSubDomains ? (
        <div className='flex justify-center py-12'>
          <div className='flex flex-col items-center space-y-2'>
            <div className='h-8 w-8 animate-spin rounded-full border-b-2 border-t-2 border-[#2E6CFF]'></div>
            <div className='text-sm text-gray-500'>Verifying subdomain...</div>
          </div>
        </div>
      ) : (
        <>
          <div className='flex items-center justify-between'>
            <div className='flex items-center space-x-2'>
              <div className='text-base font-semibold text-gray-900'>
                Subdomain Assignment
              </div>
              <div title='Subdomain Assignment'>
                <Info className='text-xs text-[#646363]' size={16} />
              </div>
            </div>
            <button
              className={`rounded-2xl ${isSubdomainProvisioned ? 'bg-[#E3F5B8] text-[#455D0B]' : 'bg-[#FDF3B0] text-[#AF5F01]'} px-4 py-1 text-xs md:text-sm lg:text-base`}
            >
              {isSubdomainProvisioned ? 'Assigned' : 'Pending'}
            </button>
          </div>

          <div className='item-center mt-2 flex space-x-2'>
            <div className='text-xs text-gray-500 lg:text-sm'>
              Assigned Subdomain
            </div>
            <div className='flex items-center space-x-2'>
              <div className='rounded-sm bg-[#F6F6F6] px-2 py-0.5 text-xs text-black lg:text-sm'>
                {subDomain}.wz.tc
              </div>
              <PenLine
                className={`${!isSubdomainProvisioned ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} text-[#2E6CFF]`}
                size={14}
                onClick={() => isSubdomainProvisioned && setShowEditDomainModal(true)}
              />
              <Trash
                className={`${!isSubdomainProvisioned ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} text-[#FF5C39]`}
                size={14}
                onClick={() => isSubdomainProvisioned && setShowDeleteDomainModal(true)}
              />
            </div>
          </div>

          {operationStatus && (
            <div className="mt-2 text-sm text-gray-500">
              Status: {operationStatus}
            </div>
          )}

          {isSubdomainProvisioned ? (
            <>
              {status === 'VERIFIED' && (
                <div
                  className={`item-center mt-3 flex space-x-2 text-xs ${status !== 'VERIFIED' ? 'text-green-500' : 'text-[#3C7912]'} lg:text-sm`}
                >
                  Your subdomain &nbsp; <b>{subDomain}.wz.tc</b> &nbsp; has been successfully assigned and is ready for use.
                </div>
              )}

              <div className='mt-5 border-b border-gray-200' />
              <div className='mt-6'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center space-x-2'>
                    <div className='text-base font-semibold'>Professional Emails</div>
                    <div title='Professional Emails'>
                      <Info className='text-xs text-[#646363]' size={16} />
                    </div>
                  </div>
                  <button
                    className='flex items-center space-x-2 text-xs text-[#2E6CFF] md:text-sm lg:text-base'
                    onClick={() => setCreateShowModal(true)}
                    disabled={emailLimitReached}
                  >
                    <Plus size={14} /> <div>Create email</div>
                  </button>
                </div>

                <div
                  className={`text-xs text-[#646363] lg:text-sm mt-2`}
                >
                  Start creating custom email addresses using your subdomain <b className="text-black">{subDomain}.wz.tc</b> to communicate professionally.
                </div>

                <div className='mt-4'>
                  <div className='mb-3 space-y-3'>
                    {loading ? (
                      <div className='py-4 text-center'>Loading emails...</div>
                    ) : emails.length === 0 ? (
                      <div className='py-4 text-center text-gray-500'>
                        No emails created yet
                      </div>
                    ) : (
                      emails
                        ?.filter(email => email && email?.id)
                        .map(email => (
                          <div
                            key={email?.id}
                            className='flex items-center space-x-2'
                          >
                            <div className='flex items-center space-x-2 rounded-sm bg-[#F6F6F6] px-4 py-0.5 text-xs text-black lg:text-sm'>
                              <Mail size={16} />
                              <div>{email?.email}</div>
                            </div>
                            <div>
                              <PenLine
                                className='cursor-pointer text-[#2E6CFF]'
                                size={14}
                                onClick={() => handleEdit(email)}
                              />
                            </div>
                            <div>
                              <Trash
                                className='cursor-pointer text-[#FF5C39]'
                                size={14}
                                onClick={() => handleDelete(email)}
                              />
                            </div>
                          </div>
                        ))
                    )}
                  </div>
                  {emailLimitReached && (
                    <LimitExhausted
                      title='The limit is exhausted'
                      description='For create new email you should delete or update one of the current.'
                    />
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className='mt-4 space-y-3'>
              <div className='text-xs text-[#AF5F01] lg:text-sm'>
                We&apos;re setting up you subdomain. This typically completes within a few minutes but may take up to 48 hours.
              </div>
            </div>
          )}
        </>
      )}

      {showCreateModal && (
        <ModalCreateEmail
          onClose={() => setCreateShowModal(false)}
          initialValue={''}
          onSuccess={handleEmailCreated}
          subdomain={subDomain}
          fetchEmailCredits={fetchEmailCredits}
        />
      )}

      {showEditModal && selectedEmail && (
        <ModalEditEmail
          onClose={() => {
            setEditShowModal(false)
            setSelectedEmail(null)
          }}
          initialValue={selectedEmail.email.split('@')[0]}
          emailId={selectedEmail.id}
          onSuccess={handleEmailCreated}
          subdomain={subDomain}
        />
      )}

      {showDeleteModal && selectedEmail && (
        <ModalDeleteEmail
          onClose={() => {
            setDeleteShowModal(false)
            setSelectedEmail(null)
          }}
          initialValue={selectedEmail.email}
          emailId={selectedEmail.id}
          onSuccess={handleEmailCreated}
          fetchEmailCredits={fetchEmailCredits}
        />
      )}

      {showEditDomainModal && (
        <ModalEditDomain
          onClose={() => setShowEditDomainModal(false)}
          initialValue={subDomain}
          onSuccess={handleEditDomainSuccess}
        />
      )}

      {showDeleteDomainModal && (
        <ModalDeleteDomain
          onClose={() => setShowDeleteDomainModal(false)}
          onSuccess={handleDeleteDomainSuccess}
        />
      )}
    </div>
  )
}

export default SubdomainAssignment
