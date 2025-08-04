'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Home, Users, FileText, PlusCircle, User } from 'lucide-react'

const navigation = [
  { name: '홈', href: '/', icon: Home },
  { name: '게시판', href: '/posts', icon: FileText },
  { name: '글쓰기', href: '/posts/create', icon: PlusCircle },
  { name: '회원 목록', href: '/users', icon: Users, requireAuth: true },
]

interface SidebarProps {
  isAuthenticated?: boolean
}

export default function Sidebar({ isAuthenticated = false }: SidebarProps) {
  const pathname = usePathname()

  const filteredNavigation = navigation.filter(item => 
    !item.requireAuth || (item.requireAuth && isAuthenticated)
  )

  return (
    <div className="w-64 bg-gray-50 min-h-screen border-r">
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">메뉴</h2>
        <nav className="space-y-2">
          {filteredNavigation.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                )}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      {isAuthenticated && (
        <div className="border-t p-4 mt-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">마이페이지</h3>
          <Link
            href="/profile"
            className={cn(
              'flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
              pathname === '/profile'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            )}
          >
            <User size={20} />
            <span>내 정보</span>
          </Link>
        </div>
      )}
    </div>
  )
}