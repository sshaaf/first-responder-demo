'use client'

import { useState, useEffect } from 'react'
import { Map } from '@/components/Map'
import { useIncidents } from '@/hooks/useIncidents'
import { useResponders } from '@/hooks/useResponders'
import { formatDate } from '@/lib/utils'
import { getPriorityColor, getStatusColor } from '@/lib/utils'
import { 
  AlertTriangle, 
  User, 
  Clock, 
  MapPin, 
  CheckCircle,
  Filter,
  Search
} from 'lucide-react'
import type { Incident } from '@/types'

export function IncidentDashboard() {
  const { incidents, incidentStatus, refreshIncidents } = useIncidents()
  const { responders } = useResponders()
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null)
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [filterPriority, setFilterPriority] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const getResponderName = (responderId?: string) => {
    if (!responderId) return 'Unassigned'
    const responder = responders.find(r => r.id === responderId)
    return responder?.name || 'Unknown'
  }

  const getPriorityIcon = (priority: string) => {
    return <AlertTriangle className="h-4 w-4" />
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'REPORTED':
        return <AlertTriangle className="h-4 w-4 text-emergency-red" />
      case 'ASSIGNED':
        return <Clock className="h-4 w-4 text-emergency-yellow" />
      case 'IN_PROGRESS':
        return <Clock className="h-4 w-4 text-emergency-blue" />
      case 'RESOLVED':
        return <CheckCircle className="h-4 w-4 text-emergency-green" />
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-400" />
    }
  }

  const filteredIncidents = incidents.filter(incident => {
    const matchesStatus = filterStatus === 'all' || incident.status === filterStatus
    const matchesPriority = filterPriority === 'all' || incident.priority === filterPriority
    const matchesSearch = incident.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.type.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesStatus && matchesPriority && matchesSearch
  })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Incident Management</h1>
        <button
          onClick={refreshIncidents}
          className="btn btn-secondary"
        >
          Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search incidents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input"
          >
            <option value="all">All Statuses</option>
            <option value="REPORTED">Reported</option>
            <option value="ASSIGNED">Assigned</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
          </select>
          
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="input"
          >
            <option value="all">All Priorities</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="CRITICAL">Critical</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card p-0 overflow-hidden">
            <Map
              incidents={filteredIncidents}
              responders={responders}
              missions={[]}
              shelters={[]}
              priorityZones={[]}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Incidents</h3>
            <div className="space-y-3">
              {filteredIncidents.map(incident => (
                <div
                  key={incident.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedIncident?.id === incident.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedIncident(incident)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(incident.status)}
                      <span className={`text-sm font-medium ${getStatusColor(incident.status)}`}>
                        {incident.status}
                      </span>
                    </div>
                    <span className={`text-xs font-medium ${getPriorityColor(incident.priority)}`}>
                      {incident.priority}
                    </span>
                  </div>
                  
                  <h4 className="font-medium text-gray-900 mb-1">{incident.type}</h4>
                  <p className="text-sm text-gray-600 mb-2">{incident.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-2">
                      <User className="h-3 w-3" />
                      <span>{getResponderName(incident.responderId)}</span>
                    </div>
                    <span>{formatDate(incident.reportedAt)}</span>
                  </div>
                </div>
              ))}
              
              {filteredIncidents.length === 0 && (
                <p className="text-gray-500 text-sm text-center py-4">
                  No incidents found
                </p>
              )}
            </div>
          </div>

          {selectedIncident && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Incident Details</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">Type</label>
                  <p className="text-sm text-gray-900">{selectedIncident.type}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700">Description</label>
                  <p className="text-sm text-gray-900">{selectedIncident.description}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700">Status</label>
                  <p className={`text-sm font-medium ${getStatusColor(selectedIncident.status)}`}>
                    {selectedIncident.status}
                  </p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700">Priority</label>
                  <p className={`text-sm font-medium ${getPriorityColor(selectedIncident.priority)}`}>
                    {selectedIncident.priority}
                  </p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700">Assigned To</label>
                  <p className="text-sm text-gray-900">
                    {getResponderName(selectedIncident.responderId)}
                  </p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700">Reported At</label>
                  <p className="text-sm text-gray-900">
                    {formatDate(selectedIncident.reportedAt)}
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
