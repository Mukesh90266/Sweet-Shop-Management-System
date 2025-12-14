import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      // You could verify the token here
      setUser({ token })
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      const response = await axios.post('/api/auth/login', { email, password })
      
      if (response.data.success) {
        const { token, user: userData } = response.data
        
        localStorage.setItem('token', token)
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
        setUser({ ...userData, token })
        
        return { success: true }
      }
    } catch (error) {
      const errorData = error.response?.data
      
      // Handle unverified account
      if (errorData?.requiresVerification) {
        return {
          success: false,
          requiresVerification: true,
          userId: errorData.userId,
          emailVerified: errorData.emailVerified,
          phoneVerified: errorData.phoneVerified,
          error: errorData.error
        }
      }
      
      return { 
        success: false, 
        error: errorData?.error || 'Login failed' 
      }
    }
  }

  const register = async (name, email, phone, password) => {
    try {
      const response = await axios.post('/api/auth/register', { name, email, phone, password })
      
      if (response.data.success) {
        return {
          success: true,
          userId: response.data.userId,
          requiresVerification: response.data.requiresVerification
        }
      }
      
      return { success: false, error: 'Registration failed' }
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.error || 'Registration failed' 
      }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    delete axios.defaults.headers.common['Authorization']
    setUser(null)
  }

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin'
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}