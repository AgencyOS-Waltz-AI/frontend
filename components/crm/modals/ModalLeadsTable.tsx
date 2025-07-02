'use client'

import React, { useState, useEffect } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { useLeads } from '@/hooks/business-logic-hooks/useLeads'
import LeadsTableCore from '../table/leadsTable'
import { Loader } from 'lucide-react'
import { SelectedLead } from './ModalBulkTag'
import { useIsMobile } from '@/hooks/use-mobile'
import { useCRM } from '@/context/crm-context/CRMContext'

interface ModalLeadsTableProps {
  onClose: () => void
  onApply: (selectedLeads: SelectedLead[]) => void
  initialSelectedLeads?: SelectedLead[]
}

export default function ModalLeadsTable({
  onClose,
  onApply,
  initialSelectedLeads = []
}: ModalLeadsTableProps) {
  const {
    leads,
    isLoading,
    fetchLeads,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalPages,
    setSortOrder,
    sortOrder,
    totalResults
  } = useLeads()
  const isMobile = useIsMobile()
  const { crmDispatch, crmState } = useCRM()

  const [selectedEmails, setSelectedEmails] = useState<string[]>([])
  const [loadingAll, setLoadingAll] = useState(false)
  const [allLeads, setAllLeads] = useState<typeof leads>([])
  const [fetchAllLeads, setFetchAllLeads] = useState<boolean>(true)
  // const fetchAllLeads = true
  
  useEffect(() => {
    if (fetchAllLeads) {
      setLoadingAll(true)
      fetchLeads(false,false,{filters:[],page:1, pageSize:5}).then(() => {
        setAllLeads([...leads])
        setLoadingAll(false)
        setFetchAllLeads(false)
      })
    }
  }, [fetchAllLeads, leads])

  useEffect(()=>{
     fetchLeads(true)
  },[currentPage, pageSize])

  useEffect(() => {
    const initialEmails = initialSelectedLeads.map(lead => lead.email)
    setSelectedEmails(initialEmails)
  }, [initialSelectedLeads])

  // Add this useEffect to load previously selected emails from localStorage when the component mounts
  useEffect(() => {
    // Get initial emails from props
    const initialEmails = initialSelectedLeads.map(lead => lead.email);
    
    // Try to get saved emails from localStorage
    try {
      const savedEmails = localStorage.getItem('selectedEmails');
      if (savedEmails) {
        const parsedEmails = JSON.parse(savedEmails);
        if (Array.isArray(parsedEmails)) {
          // Combine both sources without duplicates
          setSelectedEmails([...new Set([...initialEmails, ...parsedEmails])]);
        } else {
          setSelectedEmails(initialEmails);
        }
      } else {
        setSelectedEmails(initialEmails);
      }
    } catch (error) {
      console.error('Error loading selected emails from localStorage:', error);
      setSelectedEmails(initialEmails);
    }
  }, []);

   // Replace the existing handleSelectionChange function with this updated version
   const handleSelectionChange = (emails: string[]) => {
    // Save to localStorage immediately
    localStorage.setItem('selectedEmails', JSON.stringify(emails));
    setSelectedEmails(emails);
  };

  const handleApply = () => {
    // Get leads from the current page that match selectedEmails
    const currentPageLeads = leads
      .filter(lead => selectedEmails.includes(lead.userEmail))
      .map(lead => ({ id: lead.LeadsId ?? lead.userEmail, email: lead.userEmail }));
    
    // Create a map of unique leads from the current page (by email)
    const leadsMap = new Map();
    currentPageLeads.forEach(lead => {
      leadsMap.set(lead.email, lead);
    });

     // For any selected emails not found in current page data, create basic lead objects
     const allSelectedLeads = selectedEmails.map(email => {
      if (leadsMap.has(email)) {
        return leadsMap.get(email);
      }
      return { id: email, email: email };
    });
    
    onApply(allSelectedLeads);
    localStorage.removeItem('selectedEmails');
    onClose();
  };

  return (
    <Modal
      title='Select your Leads'
      onClose={() => {
        localStorage.removeItem('selectedEmails');
        onClose();
      }}
      headerClassName='mb-4'
      className={`${isMobile ? 'h-full max-w-full px-0 py-0' : 'max-w-[1100px]'} px-6 py-4`}
      hideHeaderMargin={true}
    >
      <div className='flex flex-col rounded-2xl bg-white'>
        <p className='text-sm font-medium leading-tight text-[#646363]'>
          You can select leads from the table below.
        </p>

        {isLoading || loadingAll ? (
          <div className='flex items-center justify-center py-4'>
            <Loader className='h-5 w-5 animate-spin text-gray-500' />
            <span className='ml-2 text-gray-500'>Loading leads...</span>
          </div>
        ) : (
          <LeadsTableCore
            totalResults={totalResults}
            leads={fetchAllLeads ? allLeads : leads}
            hidePagination={fetchAllLeads}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            pageSize={pageSize}
            setPageSize={setPageSize}
            totalPages={totalPages}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            onSelectionChange={handleSelectionChange}
            className='mt-2'
            tableClassName='mt-0'
            initialSelectedEmails={initialSelectedLeads.map(lead => lead.email)}
          />
        )}

        <Button
          variant='cta'
          size='cta'
          className='ml-auto mt-4 bg-[#FE6434] text-white duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:bg-ui-blue'
          onClick={handleApply}
          disabled={selectedEmails.length === 0}
        >
          {selectedEmails.length === 0
            ? 'Apply'
            : `Apply (${selectedEmails.length})`}
        </Button>
      </div>
    </Modal>
  )
}
