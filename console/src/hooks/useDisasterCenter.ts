'use client'

import { useState, useEffect } from 'react'
import type { DisasterCenter } from '@/types'

export function useDisasterCenter() {
  const [disasterCenter, setDisasterCenter] = useState<DisasterCenter | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchDisasterCenter = async () => {
    try {
      setLoading(true)
      // TODO: Replace with actual API call
      const mockDisasterCenter: DisasterCenter = {
        id: 'center1',
        name: 'New York Emergency Operations Center',
        latitude: 40.7128,
        longitude: -74.0060,
        address: '1 Police Plaza, New York, NY 10038'
      }
      
      setDisasterCenter(mockDisasterCenter)
    } catch (error) {
      console.error('Failed to fetch disaster center:', error)
    } finally {
      setLoading(false)
    }
  }

  const refreshDisasterCenter = () => fetchDisasterCenter()

  useEffect(() => {
    fetchDisasterCenter()
  }, [])

  return {
    disasterCenter,
    loading,
    refreshDisasterCenter
  }
}
