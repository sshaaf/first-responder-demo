'use client'

import { useState, useEffect } from 'react'
import type { PriorityZone } from '@/types'

export function usePriorityZones() {
  const [priorityZones, setPriorityZones] = useState<PriorityZone[]>([])
  const [loading, setLoading] = useState(true)

  const fetchPriorityZones = async () => {
    try {
      setLoading(true)
      // TODO: Replace with actual API call
      const mockPriorityZones: PriorityZone[] = [
        {
          id: 'zone1',
          name: 'Downtown Emergency Zone',
          priority: 'HIGH',
          coordinates: [
            [40.7500, -74.0000],
            [40.7600, -74.0000],
            [40.7600, -73.9900],
            [40.7500, -73.9900],
            [40.7500, -74.0000]
          ],
          color: '#fbbf24'
        },
        {
          id: 'zone2',
          name: 'Critical Response Area',
          priority: 'CRITICAL',
          coordinates: [
            [40.7100, -74.0100],
            [40.7200, -74.0100],
            [40.7200, -74.0000],
            [40.7100, -74.0000],
            [40.7100, -74.0100]
          ],
          color: '#dc2626'
        }
      ]
      
      setPriorityZones(mockPriorityZones)
    } catch (error) {
      console.error('Failed to fetch priority zones:', error)
    } finally {
      setLoading(false)
    }
  }

  const refreshPriorityZones = () => fetchPriorityZones()

  useEffect(() => {
    fetchPriorityZones()
  }, [])

  return {
    priorityZones,
    loading,
    refreshPriorityZones
  }
}
