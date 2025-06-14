import { useCallback, useEffect } from 'react'
import { useWebSocket as useWebSocketContext } from '@/context/websocket-context/WebSocketContext'

interface WebSocketMessage {
  type: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: any
  timestamp?: string
  error?: string
}

export const useWebSocket = (onMessage?: (message: WebSocketMessage) => void) => {
  const { sendMessage, isConnected } = useWebSocketContext()

  useEffect(() => {
    if (onMessage) {
      const handleMessage = (event: MessageEvent) => {
      try {
        const message = JSON.parse(event.data)
          onMessage(message)
      } catch (error) {
        console.error('Error parsing WebSocket message:', error)
      }
    }

      window.addEventListener('message', handleMessage)
      return () => window.removeEventListener('message', handleMessage)
    }
  }, [onMessage])

  return { sendMessage, isConnected }
} 
