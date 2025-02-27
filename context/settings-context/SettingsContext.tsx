'use client'

import {
  createContext,
  type Dispatch,
  type ReactNode,
  useContext,
  useReducer
} from 'react'
import {
  type SettingsAction,
  type SettingsState,
  initialSettingsState
} from './types'
import { settingsReducer } from './reducer'

interface SettingsContextProps {
  settingsState: SettingsState
  settingsDispatch: Dispatch<SettingsAction>
}

const SettingsStateContext = createContext<SettingsContextProps | null>(null)

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settingsState, settingsDispatch] = useReducer(
    settingsReducer,
    initialSettingsState
  )

  return (
    <SettingsStateContext.Provider value={{ settingsState, settingsDispatch }}>
      {children}
    </SettingsStateContext.Provider>
  )
}

export const useSettings = (): SettingsContextProps => {
  const context = useContext(SettingsStateContext)
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider')
  }
  return context
}
