'use client'
import React, { createContext, useContext, useReducer } from 'react'
import { CRMContextProps } from './types'
import { crmReducer, initialCRMState } from './reducer'

const CRMStateContext = createContext<CRMContextProps | null>(null)

interface CRMProviderProps {
  children: React.ReactNode
}

export const CRMProvider = ({ children }: CRMProviderProps) => {
  const [crmState, crmDispatch] = useReducer(crmReducer, initialCRMState, () => {
    // Restore state from localStorage when app loads
    if (typeof window !== "undefined") {
        const savedState = localStorage.getItem('crmState');
        return savedState ?
         { ...initialCRMState,
          createCampaignTemplateType: JSON.parse(savedState).createCampaignTemplateType,
          isShowingCopilotSidebar : JSON.parse(savedState).isShowingCopilotSidebar, 
          templateName : JSON.parse(savedState).templateName ,
          campaignIncludedTags: JSON.parse(savedState)?.campaignIncludedTags || [],
          campaignExcludedTags: JSON.parse(savedState)?.campaignExcludedTags || []
        
        } : initialCRMState;
    }
    return initialCRMState;
});

  return (
    <CRMStateContext.Provider value={{ crmState, crmDispatch }}>
      {children}
    </CRMStateContext.Provider>
  )
}

export const useCRM = (): CRMContextProps => {
  const context = useContext(CRMStateContext)
  if (!context) {
    throw new Error('useCRM must be used within a CRMProvider')
  }
  return context
}
