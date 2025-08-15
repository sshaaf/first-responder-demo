'use client'

import { Building2, Users, MapPin } from 'lucide-react'
import type { Shelter } from '@/types'

interface SheltersProps {
  shelters: Shelter[]
}

export function Shelters({ shelters }: SheltersProps) {
  if (shelters.length === 0) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Shelters</h3>
        <p className="text-gray-500 text-sm">No shelters available</p>
      </div>
    )
  }

  const getShelterIcon = (type: string) => {
    switch (type) {
      case 'HOSPITAL':
        return '🏥'
      case 'SHELTER':
        return '🏠'
      case 'COMMAND_CENTER':
        return '🏢'
      default:
        return '🏢'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OPEN':
        return 'text-emergency-green'
      case 'FULL':
        return 'text-emergency-yellow'
      case 'CLOSED':
        return 'text-emergency-red'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Shelters</h3>
      <div className="space-y-3">
        {shelters.map((shelter) => (
          <div key={shelter.id} className="p-3 bg-gray-50 rounded-lg">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-lg">{getShelterIcon(shelter.type)}</span>
                <div>
                  <p className="text-sm font-medium text-gray-900">{shelter.name}</p>
                  <p className="text-xs text-gray-500 capitalize">{shelter.type.toLowerCase().replace('_', ' ')}</p>
                </div>
              </div>
              <span className={`text-xs font-medium ${getStatusColor(shelter.status)}`}>
                {shelter.status}
              </span>
            </div>
            
            <div className="mt-2 flex items-center justify-between text-xs text-gray-600">
              <div className="flex items-center space-x-1">
                <Users className="h-3 w-3" />
                <span>{shelter.currentOccupancy}/{shelter.capacity}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="h-3 w-3" />
                <span>{shelter.address.split(',')[0]}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
