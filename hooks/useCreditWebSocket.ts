import { useEffect, useState, useCallback } from 'react'
import { useWebSocket } from '@/context/websocket-context/WebSocketContext'
import { WebSocketMessage } from '@/context/websocket-context/WebSocketContext'
import { CreditStatus } from '@/lib/services'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'

export interface CreditUsagePayload {
  available: number
  used: number
  total: number
  renewalDays: number
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  usage_breakdown: any
}

interface CreditUsageLogPayload {
  id: string
  userId: string
  feature: string
  subFeature?: string
  creditsUsed: number
  usedAt: string
  campaignId?: string
}

interface CreditAlertPayload {
  current_balance: number
  threshold: number
  message: string
}

interface CreditWebSocketMessage extends WebSocketMessage {
  type: 'credit_alert' | 'credit_usage' | 'credit_log' | 'credit_warning' | 'error'
  payload: CreditUsagePayload | CreditUsageLogPayload | CreditAlertPayload | { message: string }
}

const MAX_LOGS = 100

export const useCreditWebSocket = () => {
  const { isConnected, addMessageHandler, removeMessageHandler, sendMessage } = useWebSocket()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [user, setUser] = useState<any>(null)
  
  const [creditStatus, setCreditStatus] = useState<CreditStatus | null>(null)
  const [creditUsage, setCreditUsage] = useState<CreditUsagePayload | null>(null)
  const [creditLogs, setCreditLogs] = useState<CreditUsageLogPayload[]>([])
  const [warning, setWarning] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const userData = getUserData()
    if (userData) {
      setUser(userData)
    }
    return () => {
      setUser(null)
    }
  }, [])

  const handleMessage = useCallback((message: WebSocketMessage) => {
    try {
      if (!['credit_alert', 'credit_usage', 'credit_log', 'credit_warning', 'error'].includes(message.type)) {
        return
      }

      const creditMessage = message as CreditWebSocketMessage

      switch (creditMessage.type) {
        case 'credit_alert':
          const creditPayload = creditMessage.payload as CreditAlertPayload
          setCreditStatus({
            isLowCredit: true,
            currentBalance: creditPayload.current_balance,
            threshold: creditPayload.threshold,
            message: creditPayload.message
          })
          break
        case 'credit_usage':
          if (!creditMessage.payload || typeof creditMessage.payload !== 'object') {
            throw new Error('Invalid credit usage payload')
          }
          setCreditUsage(creditMessage.payload as CreditUsagePayload)
          break
        case 'credit_log':
          if (!creditMessage.payload || typeof creditMessage.payload !== 'object') {
            throw new Error('Invalid credit log payload')
          }
          setCreditLogs(prev => {
            const newLogs = [creditMessage.payload as CreditUsageLogPayload, ...prev]
            return newLogs.slice(0, MAX_LOGS)
          })
          break
        case 'credit_warning':
          if (!creditMessage.payload || typeof creditMessage.payload !== 'object' || !('message' in creditMessage.payload)) {
            throw new Error('Invalid warning payload')
          }
          setWarning((creditMessage.payload as { message: string }).message)
          break
        case 'error':
          setError(creditMessage.error || 'An error occurred')
          break
      }
    } catch (err) {
      console.error('Error processing WebSocket message:', err)
      setError(err instanceof Error ? err.message : 'Error processing message')
    }
  }, [])

  useEffect(() => {
    console.log("user", isConnected, user?.agencyId)
    if (isConnected && user?.agencyId) {
      sendMessage({
        type: 'subscribe',
        payload: {
          channel: `credit:${user.agencyId}`
        }
      })
      
      addMessageHandler(handleMessage)
      return () => {
        removeMessageHandler(handleMessage)
        setCreditStatus(null)
        setCreditUsage(null)
        setCreditLogs([])
        setWarning(null)
        setError(null)
      }
    }
  }, [isConnected, user?.agencyId, addMessageHandler, removeMessageHandler, handleMessage, sendMessage])

  return {
    creditStatus,
    creditUsage,
    creditLogs,
    warning,
    error,
    isConnected
  }
} 
