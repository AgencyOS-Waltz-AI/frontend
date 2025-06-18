"use client"

import { X } from "lucide-react"
import { useFilter } from "@/context/crm-context/UniFiedFilterContext"
import { useCRM } from "@/context/crm-context/CRMContext"
import { getUniFiedFilters, setUniFiedFilters } from "@/lib/crm-services"
import { useLeads } from "@/hooks/business-logic-hooks/useLeads"
import { useState } from "react"

interface FilterTagProps {
    filterId: string
    label: string
    operator: "equals" | "not" | "contains" | "not_contains" | "startsWith" | "endsWith" | "is_blank"
    value: string
  }


export function FilterTag({ filterId, label, operator, value }: FilterTagProps) {
  const { removeFilter, activeFilters } = useFilter()
  const { crmDispatch } = useCRM()
  const [isRemoving, setIsRemoving] = useState(false)


  const getOperatorText = (op: string) => {
    switch (op) {
      case "equal":
        return "Equal"
      case "not_equal":
        return "Not Equal"
      case "contain":
        return "Contain"
      default:
        return "Equal"
    }
  }

  const handleRemoveFilter = async () => {

    try {
      
      crmDispatch({
        type: 'SET_FILTER_LOADING',
        payload: true
      });
      // First remove from UI
      removeFilter(filterId)

      // Get remaining filters excluding the one being removed
      const remainingFilters = activeFilters
        .filter(filter => filter.id !== filterId)
        .map(filter => ({
          column: filter.id,
          operator: filter.operator,
          value: filter.value
        }))

      // Update filters in database
      await setUniFiedFilters({
        filters: remainingFilters
      })

      // Fetch leads with updated filters
      const response = await getUniFiedFilters({ filters: remainingFilters })

      // Update leads in CRM context
      if (response) {
        crmDispatch({
          type: 'SET_LEADS',
          payload: response.leads || []
        })


      }

    } catch (error) {
      console.error('Error removing filter:', error)

    } finally {
      crmDispatch({
        type: 'SET_FILTER_LOADING',
        payload: false
      });
    }
  }

  if (!value.trim()) return null

  return (
    <div className="inline-flex items-center gap-2 bg-primary-50 text-gray-700 px-3 py-1 rounded-lg text-sm">
      <span>
        {label}: <span className="text-primary-500"> {value}</span>
      </span>
      <button onClick={handleRemoveFilter} className="hover:bg-gray-200 text-primary-500 rounded-full p-0.5 transition-colors">
        <X className="w-3 h-3" />
      </button>
    </div>
  )
}
