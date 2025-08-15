'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, Home } from 'lucide-react'

export function Breadcrumb() {
  const pathname = usePathname()
  
  const generateBreadcrumbs = () => {
    const segments = pathname.split('/').filter(Boolean)
    const breadcrumbs = []
    
    let currentPath = ''
    
    for (let i = 0; i < segments.length; i++) {
      const segment = segments[i]
      currentPath += `/${segment}`
      
      if (segment === 'home') {
        breadcrumbs.push({ label: 'Home', path: currentPath })
      } else if (segment === 'dashboard') {
        breadcrumbs.push({ label: 'Dashboard', path: currentPath })
      } else if (segment === 'mission') {
        breadcrumbs.push({ label: 'Mission', path: currentPath })
      } else if (segment === 'incidents') {
        breadcrumbs.push({ label: 'Incidents', path: currentPath })
      } else if (segment === 'disaster-location') {
        breadcrumbs.push({ label: 'Disaster Location', path: currentPath })
      }
    }
    
    return breadcrumbs
  }
  
  const breadcrumbs = generateBreadcrumbs()
  
  if (breadcrumbs.length <= 1) return null
  
  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-500 bg-white px-6 py-3 border-b border-gray-200">
      <Link href="/" className="flex items-center hover:text-gray-700">
        <Home className="h-4 w-4" />
      </Link>
      
      {breadcrumbs.map((breadcrumb, index) => (
        <div key={breadcrumb.path} className="flex items-center space-x-2">
          <ChevronRight className="h-4 w-4" />
          {index === breadcrumbs.length - 1 ? (
            <span className="text-gray-900 font-medium">{breadcrumb.label}</span>
          ) : (
            <Link
              href={breadcrumb.path}
              className="hover:text-gray-700 transition-colors"
            >
              {breadcrumb.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  )
}
