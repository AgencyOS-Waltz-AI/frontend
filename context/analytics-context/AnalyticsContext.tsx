'use client'

import {
  createContext,
  type Dispatch,
  type ReactNode,
  useContext,
  useReducer
} from 'react'
import {
  type AnalyticsAction,
  type AnalyticsState,
  initialAnalyticsState
} from './types'
import { analyticsReducer } from './reducer'

const AnalyticsStateContext = createContext<{
  analyticsState: AnalyticsState
  analyticsDispatch: Dispatch<AnalyticsAction>
} | null>(null)

export const AnalyticsProvider = ({ children }: { children: ReactNode }) => {
  const [analyticsState, analyticsDispatch] = useReducer(
    analyticsReducer,
    initialAnalyticsState
  )

  return (
    <AnalyticsStateContext.Provider
      value={{ analyticsState, analyticsDispatch }}
    >
      {children}
    </AnalyticsStateContext.Provider>
  )
}

export const useAnalytics = (): {
  analyticsState: AnalyticsState
  analyticsDispatch: Dispatch<AnalyticsAction>
} => {
  const context = useContext(AnalyticsStateContext)
  return (
    context ||
    ({ analyticsState: initialAnalyticsState, analyticsDispatch: () => {} } as {
      analyticsState: AnalyticsState
      analyticsDispatch: Dispatch<AnalyticsAction>
    })
  )
}
