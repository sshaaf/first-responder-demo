'use client'

import { useState, useEffect } from 'react'
import type { Mission } from '@/types'

export function useMissions() {
  const [missions, setMissions] = useState<Mission[]>([])
  const [loading, setLoading] = useState(true)

  const fetchMissions = async () => {
    try {
      setLoading(true)
      // TODO: Replace with actual API call
      const mockMissions: Mission[] = [
        {
          id: 'mission1',
          status: 'IN_PROGRESS',
          type: 'Medical Response',
          description: 'Respond to medical emergency at downtown location',
          responderId: 'resp1',
          startLocation: [40.7128, -74.0060],
          endLocation: [40.7589, -73.9851],
          assignedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          startedAt: new Date(Date.now() - 1000 * 60 * 15).toISOString()
        },
        {
          id: 'mission2',
          status: 'PENDING',
          type: 'Traffic Control',
          description: 'Manage traffic flow at accident scene',
          responderId: 'resp2',
          startLocation: [40.7589, -73.9851],
          endLocation: [40.7505, -73.9934],
          assignedAt: new Date().toISOString()
        }
      ]
      
      setMissions(mockMissions)
    } catch (error) {
      console.error('Failed to fetch missions:', error)
    } finally {
      setLoading(false)
    }
  }

  const refreshMissions = () => fetchMissions()

  useEffect(() => {
    fetchMissions()
  }, [])

  return {
    missions,
    loading,
    refreshMissions
  }
}
