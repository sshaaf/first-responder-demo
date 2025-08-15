'use client'

import { Users, UserCheck, UserX, UserMinus } from 'lucide-react'
import type { ResponderStatus as ResponderStatusType } from '@/types'

interface ResponderStatusProps {
  status: ResponderStatusType
}

export function ResponderStatus({ status }: ResponderStatusProps) {
  const statusItems = [
    {
      label: 'Available',
      value: status.available,
      icon: UserCheck,
      color: 'text-emergency-green',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Busy',
      value: status.busy,
      icon: UserMinus,
      color: 'text-emergency-yellow',
      bgColor: 'bg-yellow-50'
    },
    {
      label: 'Offline',
      value: status.offline,
      icon: UserX,
      color: 'text-gray-500',
      bgColor: 'bg-gray-50'
    }
  ]

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Responder Status</h3>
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
