'use client'

import { useState, useEffect } from 'react'
import { Map } from '@/components/Map'
import { useMissions } from '@/hooks/useMissions'
import { useResponders } from '@/hooks/useResponders'
import { formatDate } from '@/lib/utils'
import { getStatusColor } from '@/lib/utils'
import { 
  Navigation, 
  User, 
  Clock, 
  MapPin, 
  CheckCircle, 
  XCircle,
  Play,
  Pause,
  Square
} from 'lucide-react'
import type { Mission } from '@/types'

export function Mission() {
  const { missions, refreshMissions } = useMissions()
  const { responders } = useResponders()
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null)

  const getResponderName = (responderId: string) => {
    const responder = responders.find(r => r.id === responderId)
    return responder?.name || 'Unknown'
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING':
        return <Clock className="h-4 w-4 text-emergency-yellow" />
      case 'IN_PROGRESS':
        return <Play className="h-4 w-4 text-emergency-blue" />
      case 'COMPLETED':
        return <CheckCircle className="h-4 w-4 text-emergency-green" />
      case 'CANCELLED':
        return <XCircle className="h-4 w-4 text-emergency-red" />
      default:
        return <Clock className="h-4 w-4 text-gray-400" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Mission Management</h1>
        <button
          onClick={refreshMissions}
          className="btn btn-secondary"
        >
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card p-0 overflow-hidden">
            <Map
              incidents={[]}
              responders={responders}
              missions={missions}
              shelters={[]}
              priorityZones={[]}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Missions</h3>
            <div className="space-y-3">
              {missions
                .filter(mission => mission.status !== 'COMPLETED' && mission.status !== 'CANCELLED')
                .map(mission => (
                  <div
                    key={mission.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedMission?.id === mission.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedMission(mission)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(mission.status)}
                        <span className={`text-sm font-medium ${getStatusColor(mission.status)}`}>
                          {mission.status}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">
                        {formatDate(mission.assignedAt)}
                      </span>
                    </div>
                    
                    <h4 className="font-medium text-gray-900 mb-1">{mission.type}</h4>
                    <p className="text-sm text-gray-600 mb-2">{mission.description}</p>
                    
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <User className="h-3 w-3" />
                      <span>{getResponderName(mission.responderId)}</span>
                    </div>
                  </div>
                ))}
              
              {missions.filter(m => m.status !== 'COMPLETED' && m.status !== 'CANCELLED').length === 0 && (
                <p className="text-gray-500 text-sm text-center py-4">
                  No active missions
                </p>
              )}
            </div>
          </div>

          {selectedMission && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Mission Details</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">Type</label>
                  <p className="text-sm text-gray-900">{selectedMission.type}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700">Description</label>
                  <p className="text-sm text-gray-900">{selectedMission.description}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700">Status</label>
                  <p className={`text-sm font-medium ${getStatusColor(selectedMission.status)}`}>
                    {selectedMission.status}
                  </p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700">Assigned To</label>
                  <p className="text-sm text-gray-900">
                    {getResponderName(selectedMission.responderId)}
                  </p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700">Assigned At</label>
                  <p className="text-sm text-gray-900">
                    {formatDate(selectedMission.assignedAt)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
