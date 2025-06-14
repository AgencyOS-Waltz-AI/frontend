'use client'

import React, { createContext, useContext, useEffect, useRef, useCallback } from 'react'
import { createClient } from '@/utils/supabase/client'
import { getUserAccessToken } from '@/app/(main)/agency/(auth)/helper'

export interface WebSocketMessage {
  type: 'auth' | 'auth_status' | 'error' | 'ping' | 'pong' | 'subscribe' | 'domain_status' | 'credit_alert' | 'credit_usage' | 'credit_log' | 'credit_warning'
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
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

const MAX_RETRY_ATTEMPTS = 5
const RETRY_DELAY = 3000

export const WebSocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const wsRef = useRef<WebSocket | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pingIntervalRef = useRef<any>(null)
  const [isConnected, setIsConnected] = React.useState(false)
  const reconnectAttemptsRef = useRef(0)
  const messageHandlersRef = useRef<Set<MessageHandler>>(new Set())
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const retryTimeoutRef = useRef<any>()

  const connect = useCallback(async () => {
    try {
      const accessToken = getUserAccessToken()
      
      if (!accessToken) {
        console.warn('No access token found')
        if (reconnectAttemptsRef.current < MAX_RETRY_ATTEMPTS) {
          reconnectAttemptsRef.current += 1
          console.log(`Retrying connection in ${RETRY_DELAY}ms (Attempt ${reconnectAttemptsRef.current}/${MAX_RETRY_ATTEMPTS})`)
          retryTimeoutRef.current = setTimeout(connect, RETRY_DELAY)
        }
        return
      }

      const wsUrl = process.env.NEXT_PUBLIC_WEBSOCKET_URL || 'ws://localhost:8000/ws'

      if (!wsUrl) {
        console.error('WebSocket URL not configured. Please set NEXT_PUBLIC_WEBSOCKET_URL environment variable.')
        return
      }

      if (wsRef.current) {
        wsRef.current.close()
        wsRef.current = null
      }

      try {
        const ws = new WebSocket(wsUrl)
        
        // Add immediate error handler
        ws.onerror = (error) => {
          console.error('Initial WebSocket error:', {
            error: error instanceof Error ? error.message : error,
            url: wsUrl,
            readyState: ws.readyState
          })
        }

        const connectionTimeout = setTimeout(() => {
          if (ws.readyState !== WebSocket.OPEN) {
            console.error('WebSocket connection timeout after 5 seconds')
            ws.close()
          }
        }, 5000)

        const setupWebSocketHandlers = (websocket: WebSocket) => {
          websocket.onopen = () => {
            clearTimeout(connectionTimeout)
            const authMessage: WebSocketMessage = {
              type: 'auth',
              payload: {
                token: accessToken
              },
              timestamp: new Date().toISOString()
            }
            try {
              websocket.send(JSON.stringify(authMessage))
            } catch (error) {
              console.error('Error sending auth message:', error)
            }
          }

          websocket.onerror = (error) => {
            clearTimeout(connectionTimeout)
            console.error('WebSocket error details:', {
              error: error instanceof Error ? error.message : error,
              errorType: error instanceof Error ? error.constructor.name : typeof error,
              errorStack: error instanceof Error ? error.stack : undefined,
              readyState: websocket.readyState,
              url: websocket.url,
              protocol: websocket.protocol,
              extensions: websocket.extensions,
              timestamp: new Date().toISOString()
            })
            setIsConnected(false)
          }

          websocket.onclose = (event) => {
            clearTimeout(connectionTimeout)
            console.log('WebSocket disconnected:', {
              code: event.code,
              reason: event.reason,
              wasClean: event.wasClean,
              readyState: websocket.readyState,
              timestamp: new Date().toISOString()
            })
            setIsConnected(false)
            clearInterval(pingIntervalRef.current)
            
            if (reconnectAttemptsRef.current < MAX_RETRY_ATTEMPTS) {
              reconnectAttemptsRef.current += 1
              console.log(`Retrying connection in ${RETRY_DELAY}ms (Attempt ${reconnectAttemptsRef.current}/${MAX_RETRY_ATTEMPTS})`)
              retryTimeoutRef.current = setTimeout(connect, RETRY_DELAY)
            }
          }

          websocket.onmessage = (event) => {
            try {
              const message = JSON.parse(event.data) as WebSocketMessage
              
              switch (message.type) {
                case 'auth_status':
                  if (message.payload.is_authenticated) {
                    setIsConnected(true)
                    reconnectAttemptsRef.current = 0
                    
                    if (pingIntervalRef.current) {
                      clearInterval(pingIntervalRef.current)
                    }
                    
                    pingIntervalRef.current = setInterval(() => {
                      if (websocket.readyState === WebSocket.OPEN) {
                        websocket.send(JSON.stringify({
                          type: 'ping',
                          payload: {},
                          timestamp: new Date().toISOString()
                        }))
                      }
                    }, 25000)
                  } else {
                    console.error('WebSocket authentication failed:', message.payload)
                    websocket.close()
                  }
                  break
                  
                case 'error':
                  console.error('WebSocket error:', message.error, message.payload)
                  if (message.payload === 'auth_failed') {
                    websocket.close()
                  }
                  break
                  
                case 'pong':
                  console.log('Received handshake message from websocket server')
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
              console.error('Error parsing WebSocket message:', error, event.data)
            }
          }
        }

        setupWebSocketHandlers(ws)
        wsRef.current = ws
      } catch (error) {
        console.error('Error establishing WebSocket connection:', error)
        setIsConnected(false)
      }
    } catch (error) {
      console.error('Error establishing WebSocket connection:', error)
      setIsConnected(false)
    }
  }, [])

  useEffect(() => {
    connect()

    return () => {
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current)
      }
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
