'use client'

import React, { createContext, useContext, useEffect, useRef, useCallback } from 'react'
import { createClient } from '@/utils/supabase/client'

export interface WebSocketMessage {
  type: 'auth' | 'auth_status' | 'error' | 'ping' | 'pong' | 'subscribe' | 'domain_status'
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
        console.log('Attempting to create WebSocket connection with URL:', wsUrl)
        const ws = new WebSocket(wsUrl)
        console.log('WebSocket object created successfully')
        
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

        let retryCount = 0
        const maxRetries = 3
        const retryDelay = 1000

        const tryConnect = () => {
          if (retryCount >= maxRetries) {
            console.error('Max retry attempts reached')
            return
          }

          if (ws.readyState === WebSocket.CLOSED) {
            console.log(`Retrying connection (attempt ${retryCount + 1}/${maxRetries})`)
            retryCount++
            setTimeout(() => {
              console.log('Creating new WebSocket connection...')

              try{
                const newWs = new WebSocket(wsUrl)

                wsRef.current = newWs
                setupWebSocketHandlers(newWs)
              }catch(error){
                console.error('Error creating new WebSocket connection:', error)
                return
              }

            }, retryDelay)
          }
        }

        const setupWebSocketHandlers = (websocket: WebSocket) => {
          websocket.onopen = () => {
            clearTimeout(connectionTimeout)
            console.log('WebSocket connection opened successfully')
            console.log('WebSocket readyState:', websocket.readyState)
            console.log('WebSocket protocol:', websocket.protocol)
            console.log('WebSocket extensions:', websocket.extensions)
            console.log('Sending authentication message...')
            const authMessage: WebSocketMessage = {
              type: 'auth',
              payload: {
                token: session.access_token
              },
              timestamp: new Date().toISOString()
            }
            console.log('Auth message:', JSON.stringify(authMessage, null, 2))
            try {
              websocket.send(JSON.stringify(authMessage))
              console.log('Auth message sent successfully')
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
              timestamp: new Date().toISOString(),
              session: session ? 'present' : 'missing',
              token: session?.access_token ? 'present' : 'missing'
            })
            setIsConnected(false)
            // tryConnect()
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
            // tryConnect()
          }

          websocket.onmessage = (event) => {
            try {
              const message = JSON.parse(event.data) as WebSocketMessage
              console.log('Received WebSocket message:', message.type)
              
              switch (message.type) {
                case 'auth_status':
                  if (message.payload.is_authenticated) {
                    console.log('WebSocket authenticated successfully')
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
                  console.log('Received pong from server')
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

