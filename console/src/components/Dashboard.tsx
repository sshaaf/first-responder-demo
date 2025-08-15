'use client'

import { useState, useEffect } from 'react'
import { Map } from '@/components/Map'
import { IncidentStatus } from '@/components/IncidentStatus'
import { ResponderStatus } from '@/components/ResponderStatus'
import { PriorityZones } from '@/components/PriorityZones'
import { Shelters } from '@/components/Shelters'
import { useIncidents } from '@/hooks/useIncidents'
import { useResponders } from '@/hooks/useResponders'
import { useMissions } from '@/hooks/useMissions'
import { useShelters } from '@/hooks/useShelters'
import { usePriorityZones } from '@/hooks/usePriorityZones'
import { useDisasterCenter } from '@/hooks/useDisasterCenter'
import { RefreshCw, Square } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Dashboard() {
  const [isSimulating, setIsSimulating] = useState(false)
  const [displayKickstart, setDisplayKickstart] = useState(false)
  
  // Use default values to avoid loading issues
  const { incidents = [], incidentStatus = { requested: 0, assigned: 0, inProgress: 0, resolved: 0, total: 0 }, refreshIncidents } = useIncidents()
  const { responders = [], responderStatus = { total: 0, available: 0, busy: 0, offline: 0 }, refreshResponders } = useResponders()
  const { missions = [], refreshMissions } = useMissions()
  const { shelters = [], refreshShelters } = useShelters()
  const { priorityZones = [], refreshPriorityZones } = usePriorityZones()
  const { disasterCenter, refreshDisasterCenter } = useDisasterCenter()

  const handleRefresh = async () => {
    try {
      await Promise.all([
        refreshIncidents(),
        refreshResponders(),
        refreshMissions(),
        refreshShelters(),
        refreshPriorityZones(),
        refreshDisasterCenter()
      ])
    } catch (error) {
      console.error('Error refreshing data:', error)
    }
  }

  const toggleSimulation = () => {
    setIsSimulating(!isSimulating)
    // TODO: Implement simulation toggle
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Emergency Response Dashboard</h1>
        <div className="flex space-x-3">
          <button
            onClick={handleRefresh}
            className="btn btn-secondary flex items-center space-x-2"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Refresh</span>
          </button>
          <button
            onClick={toggleSimulation}
            className={cn(
              "btn flex items-center space-x-2",
              isSimulating ? "btn-danger" : "btn-primary"
            )}
          >
            <Square className="h-4 w-4" />
            <span>{isSimulating ? 'Stop Simulation' : 'Start Simulation'}</span>
          </button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <IncidentStatus status={incidentStatus} />
        <ResponderStatus status={responderStatus} />
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Active Missions</h3>
          <p className="text-3xl font-bold text-primary-600">
            {missions.filter(m => m.status === 'IN_PROGRESS').length}
          </p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Shelters</h3>
          <p className="text-3xl font-bold text-emergency-green">
            {shelters.filter(s => s.status === 'OPEN').length}
          </p>
        </div>
      </div>

      {/* Map and Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card p-0 overflow-hidden">
            <Map
              incidents={incidents}
              responders={responders}
              missions={missions}
              shelters={shelters}
              priorityZones={priorityZones}
              disasterCenter={disasterCenter}
            />
          </div>
        </div>
        
        <div className="space-y-6">
          <PriorityZones zones={priorityZones} />
          <Shelters shelters={shelters} />
        </div>
      </div>
    </div>
  )
}
