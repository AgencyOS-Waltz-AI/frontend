import { useEffect, useState, useCallback } from 'react'
import { useWebSocket } from '@/context/websocket-context/WebSocketContext'
import { WebSocketMessage } from '@/context/websocket-context/WebSocketContext'

interface DomainStatusPayload {
  status: 'pending' | 'verified' | 'failed'
  message?: string
}

interface SendGridStatusPayload {
  status: 'pending' | 'verified' | 'failed'
  message?: string
}

interface SettingsWebSocketMessage extends WebSocketMessage {
  type: 'domain_status' | 'sendgrid_status' | 'error'
  payload: DomainStatusPayload | SendGridStatusPayload
}

export const useSettingsWebSocket = () => {
  const { isConnected, addMessageHandler, removeMessageHandler } = useWebSocket()
  const [domainStatus, setDomainStatus] = useState<'pending' | 'verified' | 'failed'>('pending')
  const [sendgridStatus, setSendgridStatus] = useState<'pending' | 'verified' | 'failed'>('pending')
  const [error, setError] = useState<string | null>(null)

  const handleMessage = useCallback((message: WebSocketMessage) => {
    if (message.type !== 'domain_status' && message.type !== 'sendgrid_status' && message.type !== 'error') {
      return
    }

    const settingsMessage = message as SettingsWebSocketMessage

    switch (settingsMessage.type) {
      case 'domain_status':
        const domainPayload = settingsMessage.payload as DomainStatusPayload
        setDomainStatus(domainPayload.status)
        if (domainPayload.message) {
          setError(domainPayload.message)
        }
        break
      case 'sendgrid_status':
        const sendgridPayload = settingsMessage.payload as SendGridStatusPayload
        setSendgridStatus(sendgridPayload.status)
        if (sendgridPayload.message) {
          setError(sendgridPayload.message)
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
    sendgridStatus,
    error,
    isConnected,
    handleMessage
  }
} 
