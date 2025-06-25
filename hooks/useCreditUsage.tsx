"use client"
import { useEffect, useState, useCallback } from 'react'
import { useWebSocket } from '@/context/websocket-context/WebSocketContext'
import { WebSocketMessage } from '@/context/websocket-context/WebSocketContext'
export interface CreditUsagePayload {
  available: number
  used: number
  total: number
  renewal_days: string
  usage_breakdown: Record<string, any>
}
interface CreditWebSocketMessage extends WebSocketMessage {
  type: 'credit_usage' | 'error'
  payload: CreditUsagePayload
}
export const useCreditUsage = () => {

  const { isConnected, addMessageHandler, removeMessageHandler, sendMessage } = useWebSocket()
  const [creditUsage, setCreditUsage] = useState<CreditUsagePayload | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleMessage = useCallback((message: WebSocketMessage) => {
    if (message.type !== 'credit_usage' && message.type !== 'error') {
      return
    }
    const creditMessage = message as CreditWebSocketMessage
    switch (creditMessage.type) {
      case 'credit_usage':
        setCreditUsage(message.payload as CreditUsagePayload)
        break
      case 'error':
        setError(creditMessage.error || 'An error occurred')
        break
    }
  }, [])
  // Subscribe to credit channel when connected
  useEffect(() => {
    if (isConnected) {
      const userData = localStorage.getItem('user')
      const parsedUserData = userData ? JSON.parse(userData) : null
      const agencyId = parsedUserData?.userInfo?.user?.agencyId
      if (!agencyId) {
        return
      }
      // Subscribe to credit channel
      sendMessage({
        type: 'subscribe',
        payload: {
          channel: `credit:${agencyId}`
        }
      })
      // Request initial credit data

      sendMessage({
        type: 'credit_usage',
        payload: {
          agency_id: agencyId
        }
      })
    }
  }, [isConnected, sendMessage])
  useEffect(() => {
    if (isConnected) {
      addMessageHandler(handleMessage)
      return () => {
        removeMessageHandler(handleMessage)
      }
    }
  }, [isConnected, addMessageHandler, removeMessageHandler, handleMessage])
  return {
    creditUsage,
    error,
    isConnected
  }
}