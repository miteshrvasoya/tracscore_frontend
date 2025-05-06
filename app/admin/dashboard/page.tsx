"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Calendar, Trophy, Users } from "lucide-react"
import { useAuth } from "@/components/auth-provider"

export default function AdminDashboard() {
  const { user, isAdmin, isAuthenticated } = useAuth()
  const router = useRouter()

  // Redirect if not admin
  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      router.push("/login")
    }
  }, [isAuthenticated, isAdmin, router])

  // If not authenticated or not admin, don't render the page
  if (!isAuthenticated || !isAdmin) {
    return null
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage tournaments, teams, players, and matches.</p>
      </div>

      {/* Welcome Card */}
      <Card className="bg-gradient-to-r from-cricket-green-900 to-slate-900">
        <CardContent className="p-6">
          <h2 className="text-xl font-bold mb-2">Welcome back, {user?.name || "Admin"}!</h2>
          <p className="text-muted-foreground">You have admin access to manage tournaments, teams, and matches.</p>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Live Matches</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">India vs Australia, England vs South Africa</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Matches</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Next match: Tomorrow, 14:30 IST</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Tournaments</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">ICC World Cup, IPL, T20 Series</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Registered Teams</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">8 international, 4 franchise teams</p>
          </CardContent>
        </Card>
      </div>

      {/* Admin Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Tournament Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">Create, edit, and manage cricket tournaments.</p>
            <ul className="space-y-1 text-sm">
              <li>• Create new tournaments</li>
              <li>• Manage tournament schedules</li>
              <li>• Set up points systems</li>
              <li>• Generate fixtures</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Team Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">Manage teams and their players.</p>
            <ul className="space-y-1 text-sm">
              <li>• Add new teams</li>
              <li>• Assign players to teams</li>
              <li>• Update team information</li>
              <li>• Track team statistics</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Match Scoring</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">Manage live match scoring and updates.</p>
            <ul className="space-y-1 text-sm">
              <li>• Ball-by-ball scoring</li>
              <li>• Update match status</li>
              <li>• Record player statistics</li>
              <li>• Generate match reports</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
