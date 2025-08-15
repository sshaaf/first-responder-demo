'use client'

import { MapPin, AlertTriangle } from 'lucide-react'
import type { PriorityZone } from '@/types'
import { getPriorityColor } from '@/lib/utils'

interface PriorityZonesProps {
  zones: PriorityZone[]
}

export function PriorityZones({ zones }: PriorityZonesProps) {
  if (zones.length === 0) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Priority Zones</h3>
        <p className="text-gray-500 text-sm">No priority zones defined</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Priority Zones</h3>
      <div className="space-y-3">
        {zones.map((zone) => (
          <div key={zone.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">{zone.name}</p>
                <p className={`text-xs font-medium ${getPriorityColor(zone.priority)}`}>
                  {zone.priority} Priority
                </p>
              </div>
            </div>
            <div 
              className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
              style={{ backgroundColor: zone.color }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
