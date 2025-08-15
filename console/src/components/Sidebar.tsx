'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  Home, 
  BarChart3, 
  MapPin, 
  AlertTriangle, 
  Navigation,
  Shield
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/home/dashboard', icon: BarChart3 },
  { name: 'Mission', href: '/home/mission', icon: Navigation },
  { name: 'Incidents', href: '/home/incidents', icon: AlertTriangle },
  { name: 'Disaster Location', href: '/home/disaster-location', icon: MapPin },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="fixed left-0 top-16 h-full w-64 bg-white shadow-lg border-r border-gray-200">
      <nav className="mt-8">
        <div className="px-4 space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors',
                  isActive
                    ? 'bg-primary-100 text-primary-700 border-r-2 border-primary-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.name}
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
