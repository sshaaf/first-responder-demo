'use client'

import { useState, useEffect } from 'react'
import type { Incident, IncidentStatus } from '@/types'

export function useIncidents() {
  const [incidents, setIncidents] = useState<Incident[]>([])
  const [incidentStatus, setIncidentStatus] = useState<IncidentStatus>({
    requested: 0,
    assigned: 0,
    inProgress: 0,
    resolved: 0,
    total: 0
  })
  const [loading, setLoading] = useState(true)

  const calculateStatus = (incidents: Incident[]): IncidentStatus => {
    const status = {
      requested: 0,
      assigned: 0,
      inProgress: 0,
      resolved: 0,
      total: incidents.length
    }

    incidents.forEach(incident => {
      switch (incident.status) {
        case 'REPORTED':
          status.requested++
          break
        case 'ASSIGNED':
          status.assigned++
          break
        case 'IN_PROGRESS':
          status.inProgress++
          break
        case 'RESOLVED':
          status.resolved++
          break
      }
    })

    return status
  }

  const fetchIncidents = async () => {
    try {
      setLoading(true)
      // TODO: Replace with actual API call
      const mockIncidents: Incident[] = [
        {
          id: '1',
          status: 'REPORTED',
          priority: 'HIGH',
          type: 'Medical Emergency',
          description: 'Patient experiencing chest pain',
          latitude: 40.7128,
          longitude: -74.0060,
          reportedAt: new Date().toISOString(),
        },
        {
          id: '2',
          status: 'ASSIGNED',
          priority: 'MEDIUM',
          type: 'Traffic Accident',
          description: 'Two vehicle collision on main street',
          latitude: 40.7589,
          longitude: -73.9851,
          reportedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          assignedAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
          responderId: 'resp1'
        }
      ]
      
      setIncidents(mockIncidents)
      setIncidentStatus(calculateStatus(mockIncidents))
    } catch (error) {
      console.error('Failed to fetch incidents:', error)
    } finally {
      setLoading(false)
    }
  }

  const refreshIncidents = () => fetchIncidents()

  useEffect(() => {
    fetchIncidents()
  }, [])

  return {
    incidents,
    incidentStatus,
    loading,
    refreshIncidents
  }
}
