'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useKeycloak } from '@/hooks/useKeycloak'

export default function AuthPage() {
  const router = useRouter()
  const { keycloak, initialized } = useKeycloak()

  useEffect(() => {
    if (initialized && keycloak?.authenticated) {
      router.push('/home/dashboard')
    }
  }, [keycloak, initialized, router])

  const handleLogin = () => {
    if (keycloak) {
      keycloak.login()
    }
  }

  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Emergency Console
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Sign in to access the emergency response system
          </p>
        </div>
        <div className="mt-8 space-y-6">
          <button
            onClick={handleLogin}
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            Sign in
          </button>
        </div>
      </div>
    </div>
  )
}
