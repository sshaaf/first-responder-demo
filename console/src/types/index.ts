export interface Alert {
  id: string
  type: string
  message: string
  timestamp: string
  severity: 'low' | 'medium' | 'high' | 'critical'
}

export interface Breadcrumb {
  label: string
  path: string
  active?: boolean
}

export interface DisasterCenter {
  id: string
  name: string
  latitude: number
  longitude: number
  address: string
}

export interface Incident {
  id: string
  status: 'REPORTED' | 'ASSIGNED' | 'IN_PROGRESS' | 'RESOLVED'
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  type: string
  description: string
  latitude: number
  longitude: number
  reportedAt: string
  assignedAt?: string
  resolvedAt?: string
  responderId?: string
}

export interface IncidentStatus {
  requested: number
  assigned: number
  inProgress: number
  resolved: number
  total: number
}

export interface InclusionZone {
  id: string
  name: string
  coordinates: [number, number][]
  color: string
}

export interface MessageItem {
  id: string
  sender: string
  content: string
  timestamp: string
  type: 'text' | 'alert' | 'status'
}

export interface Mission {
  id: string
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  type: string
  description: string
  responderId: string
  startLocation: [number, number]
  endLocation: [number, number]
  assignedAt: string
  startedAt?: string
  completedAt?: string
}

export interface MissionRoute {
  id: string
  missionId: string
  coordinates: [number, number][]
  distance: number
  estimatedTime: number
}

export interface PriorityZone {
  id: string
  name: string
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  coordinates: [number, number][]
  color: string
}

export interface Responder {
  id: string
  name: string
  type: 'PERSON' | 'VEHICLE' | 'BOAT'
  status: 'AVAILABLE' | 'BUSY' | 'OFFLINE'
  latitude: number
  longitude: number
  assignedMissionId?: string
  lastSeen: string
}

export interface ResponderStatus {
  total: number
  available: number
  busy: number
  offline: number
}

export interface ResponderTotalStatus {
  total: number
}

export interface ResponderLocationStatus {
  total: number
  inZone: number
  outOfZone: number
}

export interface Shelter {
  id: string
  name: string
  type: 'HOSPITAL' | 'SHELTER' | 'COMMAND_CENTER'
  capacity: number
  currentOccupancy: number
  latitude: number
  longitude: number
  address: string
  status: 'OPEN' | 'FULL' | 'CLOSED'
}

export interface Topic {
  id: string
  name: string
  description: string
  subscribers: string[]
}
