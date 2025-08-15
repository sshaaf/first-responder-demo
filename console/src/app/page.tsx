'use client'

import { useState } from 'react'
import { Dashboard } from '@/components/Dashboard'

export default function HomePage() {
  const [showDashboard, setShowDashboard] = useState(false)

  if (!showDashboard) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Emergency Console</h1>
          <p className="text-gray-600 mb-6">Ready to load the dashboard</p>
          <button
            onClick={() => setShowDashboard(true)}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
          >
            Load Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6">
        <Dashboard />
      </div>
    </div>
  )
}
