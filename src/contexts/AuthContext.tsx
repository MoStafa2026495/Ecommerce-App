'use client'
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react'

export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  phone?: string
  address?: string
  city?: string
  zipCode?: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string, rememberMe?: boolean) => Promise<boolean>
  register: (userData: Omit<User, 'id'> & { password: string }, rememberMe?: boolean) => Promise<boolean>
  logout: () => void
  updateProfile: (userData: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Load user from storage on mount and create demo user
  useEffect(() => {
    // Create demo user if it doesn't exist
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const demoUser = users.find((u: any) => u.email === 'demo@example.com')
    
    if (!demoUser) {
      const newDemoUser = {
        id: 1,
        firstName: 'Demo',
        lastName: 'User',
        email: 'demo@example.com',
        phone: '+1 234 567 8900',
        address: '123 Demo Street',
        city: 'Demo City',
        zipCode: '12345',
        password: 'demo123'
      }
      users.push(newDemoUser)
      localStorage.setItem('users', JSON.stringify(users))
    }

    // Check both localStorage and sessionStorage for existing session
    const loadUserSession = () => {
      // First try localStorage (remembered sessions)
      const savedUser = localStorage.getItem('user')
      if (savedUser) {
        try {
          const userData = JSON.parse(savedUser)
          setUser(userData)
          setIsAuthenticated(true)
          return true
        } catch (e) {
          console.error('Error parsing user data from localStorage:', e)
          localStorage.removeItem('user')
        }
      }
      
      // Then try sessionStorage (temporary sessions)
      const sessionUser = sessionStorage.getItem('user')
      if (sessionUser) {
        try {
          const userData = JSON.parse(sessionUser)
          setUser(userData)
          setIsAuthenticated(true)
          return true
        } catch (e) {
          console.error('Error parsing user data from sessionStorage:', e)
          sessionStorage.removeItem('user')
        }
      }
      
      return false
    }
    
    loadUserSession()
  }, [])

  const login = async (email: string, password: string, rememberMe: boolean = false): Promise<boolean> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        // Check if user exists in localStorage (for demo purposes)
        const users = JSON.parse(localStorage.getItem('users') || '[]')
        const foundUser = users.find((u: any) => u.email === email && u.password === password)
        
        if (foundUser) {
          const { password: _, ...userWithoutPassword } = foundUser
          setUser(userWithoutPassword)
          setIsAuthenticated(true)
          
          // Save user session based on rememberMe
          if (rememberMe) {
            localStorage.setItem('user', JSON.stringify(userWithoutPassword))
          } else {
            // Use sessionStorage for non-remembered sessions
            sessionStorage.setItem('user', JSON.stringify(userWithoutPassword))
          }
          
          resolve(true)
        } else {
          resolve(false)
        }
      }, 1000)
    })
  }

  const register = async (userData: Omit<User, 'id'> & { password: string }, rememberMe: boolean = false): Promise<boolean> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('users') || '[]')
        
        // Check if user already exists
        const existingUser = users.find((u: any) => u.email === userData.email)
        if (existingUser) {
          resolve(false)
          return
        }

        // Create new user
        const newUser = {
          ...userData,
          id: Date.now()
        }
        
        users.push(newUser)
        localStorage.setItem('users', JSON.stringify(users))
        
        // Auto login after registration
        const { password: _, ...userWithoutPassword } = newUser
        setUser(userWithoutPassword)
        setIsAuthenticated(true)
        
        // Save user session based on rememberMe
        if (rememberMe) {
          localStorage.setItem('user', JSON.stringify(userWithoutPassword))
        } else {
          sessionStorage.setItem('user', JSON.stringify(userWithoutPassword))
        }
        
        resolve(true)
      }, 1000)
    })
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    // Clear both storage mechanisms on logout
    localStorage.removeItem('user')
    sessionStorage.removeItem('user')
  }

  const updateProfile = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData }
      setUser(updatedUser)
      
      // Update in both storage mechanisms
      const userJson = JSON.stringify(updatedUser)
      
      // Check which storage has the user and update it
      if (localStorage.getItem('user')) {
        localStorage.setItem('user', userJson)
      }
      if (sessionStorage.getItem('user')) {
        sessionStorage.setItem('user', userJson)
      }
      
      // Update in users array as well
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const updatedUsers = users.map((u: any) => 
        u.id === user.id ? { ...u, ...userData } : u
      )
      localStorage.setItem('users', JSON.stringify(updatedUsers))
    }
  }

  const value: AuthContextType = {
    user,
    isAuthenticated,
    login,
    register,
    logout,
    updateProfile
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
