'use client'

import { useState, useEffect, useCallback } from 'react'
import { loginWithMiniKit, initMiniKit, isMiniKitAvailable } from '@/lib/minikit'
import type { User } from '@/lib/types'

export function useUser() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Initialize MiniKit on mount
  useEffect(() => {
    if (isMiniKitAvailable()) {
      initMiniKit()
    }
    setIsLoading(false)
  }, [])

  // Login function
  const login = useCallback(async () => {
    if (!isMiniKitAvailable()) {
      console.error('MiniKit is not available')
      return null
    }

    setIsLoading(true)
    try {
      const authData = await loginWithMiniKit()

      if (authData) {
        // Create or get user from API
        const response = await fetch('/api/users', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(authData),
        })

        if (response.ok) {
          const userData = await response.json()
          setUser(userData)
          setIsAuthenticated(true)
          return userData
        }
      }
    } catch (error) {
      console.error('Login failed:', error)
    } finally {
      setIsLoading(false)
    }

    return null
  }, [])

  // Logout function
  const logout = useCallback(() => {
    setUser(null)
    setIsAuthenticated(false)
  }, [])

  // Update user preferences
  const updatePreferences = useCallback(async (preferences: any) => {
    if (!user) return

    try {
      const response = await fetch(`/api/users/${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ preferences }),
      })

      if (response.ok) {
        const updatedUser = await response.json()
        setUser(updatedUser)
      }
    } catch (error) {
      console.error('Failed to update preferences:', error)
    }
  }, [user])

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    updatePreferences,
    isMiniKitAvailable: isMiniKitAvailable(),
  }
}

