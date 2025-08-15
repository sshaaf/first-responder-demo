'use client'

import { useState, useEffect } from 'react'
import { Map } from '@/components/Map'
import { useShelters } from '@/hooks/useShelters'
import { usePriorityZones } from '@/hooks/usePriorityZones'
import { useDisasterCenter } from '@/hooks/useDisasterCenter'
import { 
  MapPin, 
  Building2, 
  AlertTriangle, 
  Users,
  Navigation,
  Shield
} from 'lucide-react'

export function DisasterLocation() {
  const { shelters, refreshShelters } = useShelters()
  const { priorityZones, refreshPriorityZones } = usePriorityZones()
  const { disasterCenter, refreshDisasterCenter } = useDisasterCenter()

  const handleRefresh = async () => {
    await Promise.all([
      refreshShelters(),
      refreshPriorityZones(),
      refreshDisasterCenter()
    ])
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Disaster Location Management</h1>
        <button
          onClick={handleRefresh}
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
              responders={[]}
              missions={[]}
              shelters={shelters}
              priorityZones={priorityZones}
              disasterCenter={disasterCenter}
            />
          </div>
        </div>

        <div className="space-y-6">
          {/* Disaster Center */}
          {disasterCenter && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <Shield className="h-5 w-5 text-primary-600" />
                <span>Disaster Center</span>
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">Name</label>
                  <p className="text-sm text-gray-900">{disasterCenter.name}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700">Address</label>
                  <p className="text-sm text-gray-900">{disasterCenter.address}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700">Coordinates</label>
                  <p className="text-sm text-gray-900">
                    {disasterCenter.latitude.toFixed(6)}, {disasterCenter.longitude.toFixed(6)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Priority Zones Summary */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-emergency-yellow" />
              <span>Priority Zones</span>
            </h3>
            <div className="space-y-3">
              {priorityZones.map(zone => (
                <div key={zone.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm font-medium text-gray-900">{zone.name}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500">{zone.priority}</span>
                    <div 
                      className="w-3 h-3 rounded-full border border-white"
                      style={{ backgroundColor: zone.color }}
                    />
                  </div>
                </div>
              ))}
              
              {priorityZones.length === 0 && (
                <p className="text-gray-500 text-sm text-center py-2">
                  No priority zones defined
                </p>
              )}
            </div>
          </div>

          {/* Shelters Summary */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Building2 className="h-5 w-5 text-emergency-green" />
              <span>Shelters</span>
            </h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-2xl font-bold text-emergency-green">
                    {shelters.filter(s => s.status === 'OPEN').length}
                  </p>
                  <p className="text-xs text-gray-600">Open</p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-2xl font-bold text-emergency-yellow">
                    {shelters.filter(s => s.status === 'FULL').length}
                  </p>
                  <p className="text-xs text-gray-600">Full</p>
                </div>
              </div>
              
              <div className="space-y-2">
                {shelters.slice(0, 3).map(shelter => (
                  <div key={shelter.id} className="flex items-center justify-between text-sm">
                    <span className="text-gray-900 truncate">{shelter.name}</span>
                    <span className={`text-xs font-medium ${
                      shelter.status === 'OPEN' ? 'text-emergency-green' :
                      shelter.status === 'FULL' ? 'text-emergency-yellow' :
                      'text-emergency-red'
                    }`}>
                      {shelter.status}
                    </span>
                  </div>
                ))}
                
                {shelters.length > 3 && (
                  <p className="text-xs text-gray-500 text-center">
                    +{shelters.length - 3} more shelters
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
