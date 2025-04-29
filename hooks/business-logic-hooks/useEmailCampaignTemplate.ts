import { getAgencyUser } from '@/app/(main)/agency/(auth)/actions'
import {
  deleteTemplate,
  getEmailCampaignTemplates,
  updateTemplate
} from '@/lib/crm-services'
import { SortingState } from '@tanstack/react-table'
import { useCallback, useEffect, useState } from 'react'
import { useToast } from '@/hooks/use-toast'
import { useCRM } from '@/context/crm-context/CRMContext'
import useDebounce from '../useDebounce'

export const useEmailCampaignTemplates = () => {
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)
  const [totalPages, setTotalPages] = useState<number>(1)
  const [templateType, setTemplateType] = useState<string>("all")
  const [searchString, setSearchString] = useState<string>("")
  const debouncedSearchString = useDebounce(searchString, 500)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [templates, setTemplates] = useState<any[]>([])
  const [isTemplatesLoaded, setIsTemplatesLoaded] = useState(false)
  const { toast } = useToast()
  const { crmDispatch } = useCRM()
  const [sortOrder, setSortOrder] = useState<SortingState>([
    {
      desc: true,
      id: 'createdAt'
    }
  ])

  const fetchEmailCampaignTemplates = useCallback(async (page?: number) => {
    setIsTemplatesLoaded(true)

    const currentUser = await getAgencyUser()
    try {
      const payload = {
        agency_user_id:
          currentUser?.agencyUserId?.id ||
          '3d0b971c-fcf9-49a1-b90a-66cf092ac189',
        page: page ?? currentPage,
        items_per_page: pageSize,
        template_type: templateType,
        search: debouncedSearchString
      }
      const response = await getEmailCampaignTemplates(payload)
      // console.log('getEmailCampaignTemplates', response, 'response')
      setIsTemplatesLoaded(false)
      if (response?.page === 1) {
        // console.log('No more templates to load')
        setTemplates([...response.templates])
      } else {
        setTemplates([...templates, ...response.templates])
      }
      setTotalPages(response?.total_pages || 1)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setIsTemplatesLoaded(false)
      console.error(`Error fetching leads: ${error.message}`)
    }
  }, [pageSize, currentPage, sortOrder[0]?.desc, templateType, debouncedSearchString])

  useEffect(() => {
    fetchEmailCampaignTemplates()
  }, [currentPage, pageSize, sortOrder[0]?.desc, templateType])

  useEffect(() => {
    fetchEmailCampaignTemplates(1)
    setCurrentPage(1)
  }, [debouncedSearchString])
  

  const onDeleteTemplate = async (
    id: number | string | undefined
  ): Promise<void> => {
    if (!id) {
      console.error('Invalid template ID')
      return
    }
    try {
      const payload: { template_id: number | string } = { template_id: id }
      const response = await deleteTemplate(payload)

      if (response) {
        toast({
          variant: 'default',
          description: 'Template deleted successfully',
          duration: 5000
        })
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setTemplates((prevTemplates: any) =>
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          prevTemplates.filter((template: any) => template?.id !== id)
        )

        crmDispatch({
          type: 'SET_IS_SHOWING_TEMPLATE_DELETE_MODAL',
          payload: false
        })
      }
    } catch (error) {
      console.error('Error deleting campaign:', error)
    }
  }

  interface UpdateTemplatePayload {
    agencyUserId: string
    name?: string
    subject?: string
    variables?: Record<string, unknown>
    content?: string | Record<string, unknown>
    type?: 'SCRATCH'
  }

  const onRenameTemplate = async (
    id: number | string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    formData: UpdateTemplatePayload
  ): Promise<void> => {
    try {
      const response = await updateTemplate(id, formData)

      if (response) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setTemplates((prevTemplates: any) =>
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          prevTemplates.map((template: any) => {
            if (template.id === id) {
              return {
                ...template,
                name: formData?.name
              }
            }
            return template
          })
        )
        toast({
          variant: 'default',
          description: 'Template renamed successfully',
          duration: 5000
        })
        crmDispatch({
          type: 'SET_IS_SHOWING_TEMPLATE_RENAME_MODAL',
          payload: false
        })
        // console.log('Templaten renamed successfully')
      }
    } catch (error) {
      console.error('Error renamed campaign:', error)
    }
  }

  return {
    onRenameTemplate,
    onDeleteTemplate,
    isTemplatesLoaded,
    templates,
    setTemplates,
    searchString,
    setSearchString,
    currentPage,
    setCurrentPage,
    templateType,
    setTemplateType,
    pageSize,
    setPageSize,
    totalPages,
    setSortOrder,
    sortOrder
  }
}
