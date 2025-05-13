'use client'

import React, { createContext, useContext, useEffect, useRef, useCallback } from 'react'
import { createClient } from '@/utils/supabase/client'

export interface WebSocketMessage {
  type: 'auth' | 'auth_status' | 'error' | 'ping' | 'pong' | 'subscribe' | 'domain_status' | 'sendgrid_status'
  payload: any
  timestamp?: string
  error?: string
}

type MessageHandler = (message: WebSocketMessage) => void

interface WebSocketContextType {
  sendMessage: (message: WebSocketMessage) => void
  isConnected: boolean
  addMessageHandler: (handler: MessageHandler) => void
  removeMessageHandler: (handler: MessageHandler) => void
}

const WebSocketContext = createContext<WebSocketContextType | undefined>(undefined)

export const WebSocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const wsRef = useRef<WebSocket | null>(null)
  const pingIntervalRef = useRef<any>(null)
  const [isConnected, setIsConnected] = React.useState(false)
  const reconnectAttemptsRef = useRef(0)
  const messageHandlersRef = useRef<Set<MessageHandler>>(new Set())
  const MAX_RECONNECT_ATTEMPTS = 5

  const connect = useCallback(async () => {
    try {
      const supabase = createClient()
      const { data: { session } } = await supabase.auth.getSession()
      if (!session?.access_token) {
        console.warn('No active session found')
        return
      }

      const wsUrl = new URL(process.env.NEXT_PUBLIC_WEBSOCKET_URL || 'ws://localhost:8000/ws')
      const ws = new WebSocket(wsUrl.toString())

      ws.onopen = () => {
        console.log('WebSocket connected, sending authentication')
        ws.send(JSON.stringify({
          type: 'auth',
          payload: {
            token: session.access_token
          },
          timestamp: new Date().toISOString()
        }))
      }

      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data) as WebSocketMessage
          
          switch (message.type) {
            case 'auth_status':
              if (message.payload.is_authenticated) {
                console.log('WebSocket authenticated')
                setIsConnected(true)
                reconnectAttemptsRef.current = 0
                
                pingIntervalRef.current = setInterval(() => {
                  if (ws.readyState === WebSocket.OPEN) {
                    ws.send(JSON.stringify({
                      type: 'ping',
                      payload: {},
                      timestamp: new Date().toISOString()
                    }))
                  }
                }, 25000)
              } else {
                console.error('WebSocket authentication failed')
                ws.close()
              }
              break
              
            case 'error':
              console.error('WebSocket error:', message.error)
              if (message.payload === 'auth_failed') {
                ws.close()
              }
              break
              
            case 'pong':
              break

            default:
              messageHandlersRef.current.forEach(handler => {
                try {
                  handler(message)
                } catch (error) {
                  console.error('Error in message handler:', error)
                }
              })
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error)
        }
      }

      ws.onerror = (error) => {
        console.error('WebSocket error:', error)
        setIsConnected(false)
      }

      ws.onclose = () => {
        console.log('WebSocket disconnected')
        setIsConnected(false)
        clearInterval(pingIntervalRef.current)
        
        if (reconnectAttemptsRef.current < MAX_RECONNECT_ATTEMPTS) {
          reconnectAttemptsRef.current += 1
          const delay = Math.min(1000 * Math.pow(2, reconnectAttemptsRef.current), 30000)
          console.log(`Attempting to reconnect in ${delay}ms (attempt ${reconnectAttemptsRef.current})`)
          setTimeout(() => {
            connect()
          }, delay)
        } else {
          console.error('Max reconnection attempts reached')
        }
      }

      wsRef.current = ws
    } catch (error) {
      console.error('Error establishing WebSocket connection:', error)
      setIsConnected(false)
    }
  }, [])

  useEffect(() => {
    connect()

    return () => {
      if (wsRef.current) {
        wsRef.current.close()
      }
      clearInterval(pingIntervalRef.current)
    }
  }, [connect])

  const sendMessage = useCallback((message: WebSocketMessage) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        ...message,
        timestamp: new Date().toISOString()
      }))
    }
  }, [])

  const addMessageHandler = useCallback((handler: MessageHandler) => {
    messageHandlersRef.current.add(handler)
  }, [])

  const removeMessageHandler = useCallback((handler: MessageHandler) => {
    messageHandlersRef.current.delete(handler)
  }, [])

  return (
    <WebSocketContext.Provider value={{ sendMessage, isConnected, addMessageHandler, removeMessageHandler }}>
      {children}
    </WebSocketContext.Provider>
  )
}

export const useWebSocket = () => {
  const context = useContext(WebSocketContext)
  if (context === undefined) {
    throw new Error('useWebSocket must be used within a WebSocketProvider')
  }
  return context
} 

