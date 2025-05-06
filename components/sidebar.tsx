"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import { Home, LayoutDashboard, ListChecks, Settings, Trophy } from "lucide-react"

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Matches", href: "/matches", icon: ListChecks },
  { name: "Tournaments", href: "/tournaments", icon: Trophy },
  { name: "Settings", href: "/settings", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const isMobile = useMobile()

  return (
    <aside className="border-r w-64 hidden md:block">
      <div className="p-4">
        <nav className="flex flex-col space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "nav-item flex items-center space-x-2 rounded-md p-2 text-sm font-medium transition-colors hover:bg-secondary",
                pathname === item.href ? "active bg-secondary" : "",
              )}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  )
}
