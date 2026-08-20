import { createContext, useContext, useEffect, useRef, useState } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem('studyforge_token') || null)
  const [isLoading, setIsLoading] = useState(true)
  const skipNextLoadRef = useRef(false)

  useEffect(() => {
    // Skip session restoration if login/register already set the user directly
    if (skipNextLoadRef.current) {
      skipNextLoadRef.current = false
      return
    }

    async function loadUser() {
      if (!token) {
        setUser(null)
        setIsLoading(false)
        return
      }

      try {
        const response = await api.get('/auth/me')
        if (response.data.success) {
          setUser(response.data.user)
        } else {
          logout()
        }
      } catch (error) {
        console.error('Session restoration failed:', error)
        logout()
      } finally {
        setIsLoading(false)
      }
    }

    loadUser()
  }, [token])

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password })
      if (response.data.success) {
        const newToken = response.data.token
        const newUser = response.data.user
        localStorage.setItem('studyforge_token', newToken)
        skipNextLoadRef.current = true
        setUser(newUser)
        setToken(newToken)
        setIsLoading(false)
        return newUser
      } else {
        throw new Error(response.data.message || 'Login failed.')
      }
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Login failed.'
      throw new Error(message)
    }
  }

  const register = async (name, email, password) => {
    try {
      const response = await api.post('/auth/register', { name, email, password })
      if (response.data.success) {
        const newToken = response.data.token
        const newUser = response.data.user
        if (newToken) {
          localStorage.setItem('studyforge_token', newToken)
          skipNextLoadRef.current = true
          setUser(newUser)
          setToken(newToken)
          setIsLoading(false)
        }
        return newUser
      } else {
        throw new Error(response.data.message || 'Registration failed.')
      }
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Registration failed.'
      throw new Error(message)
    }
  }

  const logout = () => {
    localStorage.removeItem('studyforge_token')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
