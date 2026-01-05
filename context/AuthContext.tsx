"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useRouter } from 'next/navigation'

interface Worker {
  id: number
  worker_code: string
  first_name: string
  last_name: string
  email: string
  phone: string
  photo_url: string | null
  status: string
  is_available?: boolean
}

interface AuthContextType {
  worker: Worker | null
  isLoading: boolean
  isAuthenticated: boolean
  isAvailable: boolean
  login: (workerData: Worker) => void
  logout: () => void
  updateWorker: (data: Partial<Worker>) => void
  toggleAvailability: () => Promise<void>
  getInitials: () => string
  getFullName: () => string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [worker, setWorker] = useState<Worker | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isAvailable, setIsAvailable] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check for stored worker data on mount
    const storedWorker = localStorage.getItem('workerData')
    const isLogged = localStorage.getItem('partnerLogged')

    if (storedWorker && isLogged) {
      try {
        const workerData = JSON.parse(storedWorker)
        setWorker(workerData)
        // Set initial availability from stored data
        setIsAvailable(workerData.is_available !== false)
      } catch (error) {
        console.error('Error parsing worker data:', error)
        localStorage.removeItem('workerData')
        localStorage.removeItem('partnerLogged')
      }
    }
    setIsLoading(false)
  }, [])

  // Fetch availability status from database when worker loads
  useEffect(() => {
    if (!worker?.id) return

    const fetchAvailability = async () => {
      try {
        const res = await fetch(`/api/dashboard/availability?workerId=${worker.id}`)
        const data = await res.json()
        if (res.ok) {
          setIsAvailable(data.isAvailable)
          // Update local storage
          const updatedWorker = { ...worker, is_available: data.isAvailable }
          localStorage.setItem('workerData', JSON.stringify(updatedWorker))
        }
      } catch (error) {
        console.error('Error fetching availability:', error)
      }
    }

    fetchAvailability()
  }, [worker?.id])

  const login = (workerData: Worker) => {
    setWorker(workerData)
    localStorage.setItem('workerData', JSON.stringify(workerData))
    localStorage.setItem('partnerLogged', 'true')
  }

  const logout = () => {
    setWorker(null)
    localStorage.removeItem('workerData')
    localStorage.removeItem('partnerLogged')
    router.push('/partner/signin')
  }

  const updateWorker = (data: Partial<Worker>) => {
    if (worker) {
      const updatedWorker = { ...worker, ...data }
      setWorker(updatedWorker)
      localStorage.setItem('workerData', JSON.stringify(updatedWorker))
    }
  }

  const toggleAvailability = async () => {
    if (!worker?.id) return

    const newAvailability = !isAvailable

    try {
      const res = await fetch('/api/dashboard/availability', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workerId: worker.id, isAvailable: newAvailability })
      })

      if (res.ok) {
        setIsAvailable(newAvailability)
        // Update local storage
        const updatedWorker = { ...worker, is_available: newAvailability }
        setWorker(updatedWorker)
        localStorage.setItem('workerData', JSON.stringify(updatedWorker))
      } else {
        console.error('Failed to update availability')
      }
    } catch (error) {
      console.error('Error toggling availability:', error)
    }
  }

  const getInitials = () => {
    if (!worker) return '?'
    const firstInitial = worker.first_name?.[0] || ''
    const lastInitial = worker.last_name?.[0] || ''
    return (firstInitial + lastInitial).toUpperCase() || '?'
  }

  const getFullName = () => {
    if (!worker) return 'Guest'
    return `${worker.first_name || ''} ${worker.last_name || ''}`.trim() || 'Partner'
  }

  return (
    <AuthContext.Provider
      value={{
        worker,
        isLoading,
        isAuthenticated: !!worker,
        isAvailable,
        login,
        logout,
        updateWorker,
        toggleAvailability,
        getInitials,
        getFullName,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
