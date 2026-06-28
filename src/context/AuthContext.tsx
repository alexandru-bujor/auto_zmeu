import { createContext, useContext, useState, type ReactNode } from 'react'
import { DEMO_USER } from '../data/initialData'

type AuthContextType = {
  user: typeof DEMO_USER | null
  login: (email: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<typeof DEMO_USER | null>(() => {
    const stored = sessionStorage.getItem('crm_user')
    return stored ? JSON.parse(stored) : null
  })

  const login = (email: string, password: string) => {
    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      setUser(DEMO_USER)
      sessionStorage.setItem('crm_user', JSON.stringify(DEMO_USER))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    sessionStorage.removeItem('crm_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
