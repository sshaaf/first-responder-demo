'use client'

import { Header } from '@/components/Header'
import { Sidebar } from '@/components/Sidebar'
import { Breadcrumb } from '@/components/Breadcrumb'

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 ml-64">
          <Breadcrumb />
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
