"use client"

import type React from "react"

import { createContext, useContext, useReducer, type ReactNode, useEffect } from "react"
import { crmReducer, initialCRMState } from "@/context/crm-context/reducer"
import type { CRMAction, CRMState } from "@/context/crm-context/types"

interface CRMContextProps {
  crmState: CRMState
  crmDispatch: React.Dispatch<CRMAction>
}

const CRMContext = createContext<CRMContextProps | undefined>(undefined)

export function CRMProvider({ children }: { children: ReactNode }) {
  const [crmState, crmDispatch] = useReducer(crmReducer, initialCRMState)

  useEffect(() => {
    const storedState = localStorage.getItem("crmState")
    if (storedState) {
      try {
        const parsedState = JSON.parse(storedState)
        // Dispatch each stored value individually to trigger the reducer and update the state
        if (parsedState.templateName) {
          crmDispatch({ type: "SET_IS_TEMPLATE_NAME", payload: parsedState.templateName })
        }
        if (parsedState.campaignIncludedTags) {
          crmDispatch({
            type: "SET_CAMPAIGN_INCLUDED_TAGS",
            payload: { campaignIncludedTags: parsedState.campaignIncludedTags },
          })
        }
        if (parsedState.campaignExcludedTags) {
          crmDispatch({
            type: "SET_CAMPAIGN_EXCLUDED_TAGS",
            payload: { campaignExcludedTags: parsedState.campaignExcludedTags },
          })
        }
        if (parsedState.isShowingCopilotSidebar !== undefined) {
          crmDispatch({ type: "SET_IS_SHOWING_COPILOT_SIDEBAR", payload: parsedState.isShowingCopilotSidebar })
        }
        if (parsedState.createCampaignTemplateType) {
          crmDispatch({ type: "SET_CAMPAIGN_TEMPLATE_TYPE", payload: parsedState.createCampaignTemplateType })
        }
      } catch (error) {
        console.error("Error parsing stored CRM state:", error)
        // Optionally, handle the error (e.g., by resetting the state)
      }
    }
  }, [])

  return <CRMContext.Provider value={{ crmState, crmDispatch }}>{children}</CRMContext.Provider>
}

export function useCRM(): CRMContextProps {
  const context = useContext(CRMContext)
  if (!context) {
    throw new Error("useCRM must be used within a CRMProvider")
  }
  return context
}
