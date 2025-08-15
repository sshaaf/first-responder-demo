'use client'

import { AlertTriangle, Clock, CheckCircle, XCircle } from 'lucide-react'
import type { IncidentStatus as IncidentStatusType } from '@/types'

interface IncidentStatusProps {
  status: IncidentStatusType
}

export function IncidentStatus({ status }: IncidentStatusProps) {
  const statusItems = [
    {
      label: 'Reported',
      value: status.requested,
      icon: AlertTriangle,
      color: 'text-emergency-red',
      bgColor: 'bg-red-50'
    },
    {
      label: 'Assigned',
      value: status.assigned,
      icon: Clock,
      color: 'text-emergency-yellow',
      bgColor: 'bg-yellow-50'
    },
    {
      label: 'In Progress',
      value: status.inProgress,
      icon: Clock,
      color: 'text-emergency-blue',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Resolved',
      value: status.resolved,
      icon: CheckCircle,
      color: 'text-emergency-green',
      bgColor: 'bg-green-50'
    }
  ]

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Incident Status</h3>
      <div className="space-y-3">
        {statusItems.map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className={`p-1 rounded-full ${item.bgColor}`}>
                <item.icon className={`h-4 w-4 ${item.color}`} />
              </div>
              <span className="text-sm text-gray-600">{item.label}</span>
            </div>
            <span className="text-lg font-semibold text-gray-900">{item.value}</span>
          </div>
        ))}
        <div className="border-t pt-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">Total</span>
            <span className="text-xl font-bold text-primary-600">{status.total}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
