'use client'

import { useState, useEffect } from 'react'
import type { Responder, ResponderStatus } from '@/types'

export function useResponders() {
  const [responders, setResponders] = useState<Responder[]>([])
  const [responderStatus, setResponderStatus] = useState<ResponderStatus>({
    total: 0,
    available: 0,
    busy: 0,
    offline: 0
  })
  const [loading, setLoading] = useState(true)

  const calculateStatus = (responders: Responder[]): ResponderStatus => {
    const status = {
      total: responders.length,
      available: 0,
      busy: 0,
      offline: 0
    }

    responders.forEach(responder => {
      switch (responder.status) {
        case 'AVAILABLE':
          status.available++
          break
        case 'BUSY':
          status.busy++
          break
        case 'OFFLINE':
          status.offline++
          break
      }
    })

    return status
  }

  const fetchResponders = async () => {
    try {
      setLoading(true)
      // TODO: Replace with actual API call
      const mockResponders: Responder[] = [
        {
          id: 'resp1',
          name: 'John Smith',
          type: 'PERSON',
          status: 'BUSY',
          latitude: 40.7128,
          longitude: -74.0060,
          lastSeen: new Date().toISOString(),
          assignedMissionId: 'mission1'
        },
        {
          id: 'resp2',
          name: 'Ambulance 1',
          type: 'VEHICLE',
          status: 'AVAILABLE',
          latitude: 40.7589,
          longitude: -73.9851,
          lastSeen: new Date().toISOString()
        },
        {
          id: 'resp3',
          name: 'Rescue Boat Alpha',
          type: 'BOAT',
          status: 'OFFLINE',
          latitude: 40.7505,
          longitude: -73.9934,
          lastSeen: new Date(Date.now() - 1000 * 60 * 60).toISOString()
        }
      ]
      
      setResponders(mockResponders)
      setResponderStatus(calculateStatus(mockResponders))
    } catch (error) {
      console.error('Failed to fetch responders:', error)
    } finally {
      setLoading(false)
    }
  }

  const refreshResponders = () => fetchResponders()

  useEffect(() => {
    fetchResponders()
  }, [])

  return {
    responders,
    responderStatus,
    loading,
    refreshResponders
  }
}
