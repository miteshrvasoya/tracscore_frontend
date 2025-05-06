"use client"

import { useAuth } from "@/components/auth-provider"
import { PageContainer } from "@/components/page-container"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Calendar, Trophy, Users } from "lucide-react"

export default function Dashboard() {
  const { user, isAdmin, isPlayer } = useAuth()

  return (
    <PageContainer>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            {isPlayer
              ? "Track your cricket statistics and performance."
              : "Overview of cricket statistics and activities."}
          </p>
        </div>

        {/* Welcome Card */}
        <Card className="bg-gradient-to-r from-cricket-green-900 to-slate-900">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-2">Welcome back, {user?.name || "Cricket Fan"}!</h2>
            <p className="text-muted-foreground">
              {isAdmin
                ? "You have admin access to manage tournaments, teams, and matches."
                : isPlayer
                  ? "Track your performance and upcoming matches."
                  : "Stay updated with the latest cricket matches and statistics."}
            </p>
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
              <CardTitle className="text-sm font-medium">Top Teams</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">India</div>
              <p className="text-xs text-muted-foreground">Australia, England following</p>
            </CardContent>
          </Card>
        </div>

        {/* Player-specific content */}
        {isPlayer && (
          <Card>
            <CardHeader>
              <CardTitle>Your Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium">Batting</h3>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-sm">Matches</span>
                      <span className="text-sm font-medium">24</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Runs</span>
                      <span className="text-sm font-medium">860</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Average</span>
                      <span className="text-sm font-medium">42.5</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Strike Rate</span>
                      <span className="text-sm font-medium">128.4</span>
                    </div>
                  </div>
                </div>

                <div className="border rounded-lg p-4">
                  <h3 className="font-medium">Bowling</h3>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-sm">Wickets</span>
                      <span className="text-sm font-medium">18</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Economy</span>
                      <span className="text-sm font-medium">6.2</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Average</span>
                      <span className="text-sm font-medium">24.8</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Best</span>
                      <span className="text-sm font-medium">3/28</span>
                    </div>
                  </div>
                </div>

                <div className="border rounded-lg p-4">
                  <h3 className="font-medium">Fielding</h3>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-sm">Catches</span>
                      <span className="text-sm font-medium">12</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Run Outs</span>
                      <span className="text-sm font-medium">5</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Stumpings</span>
                      <span className="text-sm font-medium">0</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Live Matches */}
        <Card>
          <CardHeader>
            <CardTitle>Live Matches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">India vs Australia</h3>
                  <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">LIVE</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm">India: 245/6 (32.4 overs)</p>
                    <p className="text-sm">Australia: Yet to bat</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">ODI Series 2025</p>
                    <p className="text-xs text-muted-foreground">Melbourne Cricket Ground</p>
                  </div>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">England vs South Africa</h3>
                  <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">LIVE</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm">England: 187/4</p>
                    <p className="text-sm">South Africa: 92/2 (18.2 overs)</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">T20 Series</p>
                    <p className="text-xs text-muted-foreground">The Oval, London</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Matches */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Matches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">Pakistan vs New Zealand</h3>
                  <span className="text-xs bg-gray-500 text-white px-2 py-0.5 rounded-full">TOMORROW</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm">Test Series 2025</p>
                    <p className="text-xs text-muted-foreground">14:30 IST</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Gaddafi Stadium, Lahore</p>
                  </div>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">Mumbai Indians vs Chennai Super Kings</h3>
                  <span className="text-xs bg-gray-500 text-white px-2 py-0.5 rounded-full">THIS WEEK</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm">IPL 2025</p>
                    <p className="text-xs text-muted-foreground">19:00 IST, Mar 21</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Wankhede Stadium, Mumbai</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  )
}
