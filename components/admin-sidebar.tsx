"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Trophy,
  Users,
  Calendar,
  Settings,
  Shield,
  LogOut,
  ChevronRight,
  ClipboardList
} from "lucide-react"

const adminNavigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Tournaments", href: "/admin/tournaments", icon: Trophy },
  { name: "Teams", href: "/admin/teams", icon: Users },
  { name: "Players", href: "/admin/players", icon: ClipboardList },
  { name: "Matches", href: "/admin/matches", icon: Calendar },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <div className="flex flex-col w-64 border-r bg-card/50 backdrop-blur-xl h-full shadow-lg">
      <div className="p-6 flex items-center gap-3 border-b border-border/50">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
          <Shield className="text-primary-foreground h-6 w-6" />
        </div>
        <div className="flex flex-col">
          <span className="font-bold tracking-tight text-lg">TracScore</span>
          <span className="text-[10px] uppercase font-black text-primary tracking-[0.2em]">Admin Portal</span>
        </div>
      </div>

      <div className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
        {adminNavigation.map((item) => {
          const isActive = pathname.startsWith(item.href)
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300",
                isActive
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className={cn("h-5 w-5 transition-transform", isActive ? "scale-110" : "group-hover:scale-110")} />
                <span>{item.name}</span>
              </div>
              {isActive && <ChevronRight className="h-4 w-4 opacity-70" />}
            </Link>
          )
        })}
      </div>

      <div className="p-4 mt-auto border-t border-border/50">
        <div className="bg-secondary/50 rounded-2xl p-4 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
              <span className="font-bold text-primary text-xs">AD</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold truncate w-24">Admin User</span>
              <span className="text-[10px] text-muted-foreground">Admin Access</span>
            </div>
          </div>
          <button className="flex items-center gap-2 text-xs font-bold text-red-500 hover:text-red-600 transition-colors w-full px-2 py-1">
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  )
}
