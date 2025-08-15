'use client'

import { useState, useEffect } from 'react'
import type { Shelter } from '@/types'

export function useShelters() {
  const [shelters, setShelters] = useState<Shelter[]>([])
  const [loading, setLoading] = useState(true)

  const fetchShelters = async () => {
    try {
      setLoading(true)
      // TODO: Replace with actual API call
      const mockShelters: Shelter[] = [
        {
          id: 'shelter1',
          name: 'Central Hospital',
          type: 'HOSPITAL',
          capacity: 200,
          currentOccupancy: 150,
          latitude: 40.7128,
          longitude: -74.0060,
          address: '123 Main St, New York, NY',
          status: 'OPEN'
        },
        {
          id: 'shelter2',
          name: 'Community Shelter',
          type: 'SHELTER',
          capacity: 100,
          currentOccupancy: 75,
          latitude: 40.7589,
          longitude: -73.9851,
          address: '456 Park Ave, New York, NY',
          status: 'OPEN'
        },
        {
          id: 'shelter3',
          name: 'Emergency Command Center',
          type: 'COMMAND_CENTER',
          capacity: 50,
          currentOccupancy: 25,
          latitude: 40.7505,
          longitude: -73.9934,
          address: '789 Broadway, New York, NY',
          status: 'OPEN'
        }
      ]
      
      setShelters(mockShelters)
    } catch (error) {
      console.error('Failed to fetch shelters:', error)
    } finally {
      setLoading(false)
    }
  }

  const refreshShelters = () => fetchShelters()

  useEffect(() => {
    fetchShelters()
  }, [])

  return {
    shelters,
    loading,
    refreshShelters
  }
}
