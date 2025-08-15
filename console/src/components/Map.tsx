'use client'

import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polygon, Circle } from 'react-leaflet'
import { Icon } from 'leaflet'
import { cn } from '@/lib/utils'
import type { 
  Incident, 
  Responder, 
  Mission, 
  Shelter, 
  PriorityZone,
  DisasterCenter 
} from '@/types'

// Fix for default markers in react-leaflet
const customIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
  shadowSize: [41, 41]
})

const incidentIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDkuNzRMMTIgMTZMMTAuOTEgOS43NEw0IDlMMTAuOTEgOC4yNkwxMiAyWiIgZmlsbD0iI2RjMjYyNiIvPgo8L3N2Zz4K',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12]
})

const responderIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDkuNzRMMTIgMTZMMTAuOTEgOS43NEw0IDlMMTAuOTEgOC4yNkwxMiAyWiIgZmlsbD0iIzE2YTM0YSIvPgo8L3N2Zz4K',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12]
})

const shelterIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDkuNzRMMTIgMTZMMTAuOTEgOS43NEw0IDlMMTAuOTEgOC4yNkwxMiAyWiIgZmlsbD0iIzI1NjNiZSIvPgo8L3N2Zz4K',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12]
})

interface MapProps {
  incidents: Incident[]
  responders: Responder[]
  missions: Mission[]
  shelters: Shelter[]
  priorityZones: PriorityZone[]
  disasterCenter?: DisasterCenter
}

export function Map({
  incidents = [],
  responders = [],
  missions = [],
  shelters = [],
  priorityZones = [],
  disasterCenter
}: MapProps) {
  const [mapLoaded, setMapLoaded] = useState(false)
  const [mapError, setMapError] = useState<string | null>(null)

  const getIncidentColor = (status: string) => {
    switch (status) {
      case 'REPORTED':
        return '#dc2626'
      case 'ASSIGNED':
        return '#ca8a04'
      case 'IN_PROGRESS':
        return '#2563eb'
      case 'RESOLVED':
        return '#16a34a'
      default:
        return '#6b7280'
    }
  }

  const getResponderColor = (status: string) => {
    switch (status) {
      case 'AVAILABLE':
        return '#16a34a'
      case 'BUSY':
        return '#ca8a04'
      case 'OFFLINE':
        return '#6b7280'
      default:
        return '#6b7280'
    }
  }

  const getShelterColor = (type: string) => {
    switch (type) {
      case 'HOSPITAL':
        return '#dc2626'
      case 'SHELTER':
        return '#16a34a'
      case 'COMMAND_CENTER':
        return '#2563eb'
      default:
        return '#6b7280'
    }
  }

  const center = disasterCenter 
    ? [disasterCenter.latitude, disasterCenter.longitude] 
    : [40.7128, -74.0060]

  return (
    <div className="relative w-full h-96">
      {mapError ? (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="text-center">
            <p className="text-red-600">Map Error: {mapError}</p>
            <button 
              onClick={() => setMapError(null)}
              className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Retry
            </button>
          </div>
        </div>
      ) : (
        <MapContainer
          center={center as [number, number]}
          zoom={10}
          style={{ height: '100%', width: '100%' }}
          whenCreated={() => setMapLoaded(true)}
          whenReady={() => setMapLoaded(true)}
        >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Priority Zones */}
        {priorityZones.map((zone) => (
          <Polygon
            key={zone.id}
            positions={zone.coordinates}
            pathOptions={{
              color: zone.color,
              fillColor: zone.color,
              fillOpacity: 0.3,
              weight: 2
            }}
          >
            <Popup>
              <div>
                <h3 className="font-semibold">{zone.name}</h3>
                <p className="text-sm text-gray-600">{zone.priority} Priority</p>
              </div>
            </Popup>
          </Polygon>
        ))}

        {/* Incidents */}
        {incidents.map((incident) => (
          <Marker
            key={incident.id}
            position={[incident.latitude, incident.longitude]}
            icon={incidentIcon}
          >
            <Popup>
              <div>
                <h3 className="font-semibold">{incident.type}</h3>
                <p className="text-sm text-gray-600">{incident.description}</p>
                <div className="mt-2">
                  <span className={`inline-block px-2 py-1 text-xs rounded ${getIncidentColor(incident.status)}`}>
                    {incident.status}
                  </span>
                  <span className={`inline-block px-2 py-1 text-xs rounded ml-1 ${getIncidentColor(incident.priority)}`}>
                    {incident.priority}
                  </span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Responders */}
        {responders.map((responder) => (
          <Marker
            key={responder.id}
            position={[responder.latitude, responder.longitude]}
            icon={responderIcon}
          >
            <Popup>
              <div>
                <h3 className="font-semibold">{responder.name}</h3>
                <p className="text-sm text-gray-600">{responder.type}</p>
                <div className="mt-2">
                  <span className={`inline-block px-2 py-1 text-xs rounded ${getResponderColor(responder.status)}`}>
                    {responder.status}
                  </span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Shelters */}
        {shelters.map((shelter) => (
          <Marker
            key={shelter.id}
            position={[shelter.latitude, shelter.longitude]}
            icon={shelterIcon}
          >
            <Popup>
              <div>
                <h3 className="font-semibold">{shelter.name}</h3>
                <p className="text-sm text-gray-600">{shelter.type}</p>
                <p className="text-sm text-gray-600">
                  {shelter.currentOccupancy}/{shelter.capacity} occupied
                </p>
                <div className="mt-2">
                  <span className={`inline-block px-2 py-1 text-xs rounded ${
                    shelter.status === 'OPEN' ? 'text-emergency-green' :
                    shelter.status === 'FULL' ? 'text-emergency-yellow' :
                    'text-emergency-red'
                  }`}>
                    {shelter.status}
                  </span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Disaster Center */}
        {disasterCenter && (
          <Marker
            position={[disasterCenter.latitude, disasterCenter.longitude]}
            icon={customIcon}
          >
            <Popup>
              <div>
                <h3 className="font-semibold">{disasterCenter.name}</h3>
                <p className="text-sm text-gray-600">{disasterCenter.address}</p>
              </div>
            </Popup>
          </Marker>
        )}
        </MapContainer>
      )}
      
      {!mapLoaded && !mapError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-2 text-sm text-gray-600">Loading map...</p>
          </div>
        </div>
      )}
    </div>
  )
}
