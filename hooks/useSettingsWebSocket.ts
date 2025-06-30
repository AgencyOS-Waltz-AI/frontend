import { useEffect, useState, useCallback } from 'react'
import { useWebSocket } from '@/context/websocket-context/WebSocketContext'
import { WebSocketMessage } from '@/context/websocket-context/WebSocketContext'

interface DomainStatusPayload {
  status: 'pending' | 'verified' | 'failed'
  message?: string
}

interface SettingsWebSocketMessage extends WebSocketMessage {
  type: 'domain_status' | 'error'
  payload: DomainStatusPayload
}

export const useSettingsWebSocket = () => {
  const { isConnected, addMessageHandler, removeMessageHandler } = useWebSocket()
  const [domainStatus, setDomainStatus] = useState<'pending' | 'verified' | 'failed'>('pending')
  const [error, setError] = useState<string | null>(null)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  const handleMessage = useCallback((message: WebSocketMessage) => {
    if (message.type !== 'domain_status' && message.type !== 'error') {
      return
    }

    const settingsMessage = message as SettingsWebSocketMessage

    switch (settingsMessage.type) {
      case 'domain_status':
        const domainPayload = settingsMessage.payload as DomainStatusPayload
        setDomainStatus(domainPayload.status)

        if (domainPayload.message) {
          if (domainPayload.status === 'failed') {
            setError(domainPayload.message)
          } else {
            setStatusMessage(domainPayload.message)
          }
        }
        break
      case 'error':
        setError(settingsMessage.error || 'An error occurred')
        break
    }
  }, [])

  useEffect(() => {
    if (isConnected) {
      addMessageHandler(handleMessage)
      return () => {
        removeMessageHandler(handleMessage)
      }
    }
  }, [isConnected, addMessageHandler, removeMessageHandler, handleMessage])

  return {
    domainStatus,
    error,
    statusMessage,
    isConnected,
    handleMessage
  }
} 
