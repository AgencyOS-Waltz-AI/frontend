import React, { createContext, useContext, useState, useEffect } from 'react'

interface Session {
  access_token: string
  user: {
    id: string
    email: string
    agency_id: string
  }
}

interface AuthContextType {
  session: Session | null
  setSession: (session: Session | null) => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initialize session from localStorage or other storage
    const storedSession = localStorage.getItem('session')
    if (storedSession) {
      try {
        setSession(JSON.parse(storedSession))
      } catch (error) {
        console.error('Error parsing stored session:', error)
      }
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    // Update localStorage when session changes
    if (session) {
      localStorage.setItem('session', JSON.stringify(session))
    } else {
      localStorage.removeItem('session')
    }
  }, [session])

  return (
    <AuthContext.Provider value={{ session, setSession, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
} 
