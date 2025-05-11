"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Clock, MapPin, Search, Trophy } from "lucide-react"
import { Input } from "@/components/ui/input"
import { fetchMatches, fetchLiveMatches, fetchUpcomingMatches, fetchCompletedMatches } from "@/services/matchService"
import { LoaderPage } from "@/components/ui/loader"

export default function MatchesPage() {
  const [matches, setMatches] = useState<any[]>([])
  const [liveMatches, setLiveMatches] = useState<any[]>([])
  const [upcomingMatches, setUpcomingMatches] = useState<any[]>([])
  const [completedMatches, setCompletedMatches] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState("live")
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadAllData = async () => {
      try {
        setLoading(true)

        // Initial load of all data types
        const [live, upcoming, completed] = await Promise.all([
          // fetchMatches(),
          fetchLiveMatches(),
          fetchUpcomingMatches(),
          fetchCompletedMatches(),
        ])

        console.log("All matches loaded:", live, upcoming, completed)

        // setMatches(allMatches)
        setLiveMatches(live.data)
        setUpcomingMatches(upcoming.data)
        setCompletedMatches(completed.data)
        setError(null)
      } catch (err) {
        console.error("Error loading matches data:", err)
        setError("Failed to load matches. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    loadAllData()
  }, [])

  // Filter matches based on search query
  const filteredLiveMatches = liveMatches.filter(
    (match) =>
      match.team1.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.team2.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.venue.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredUpcomingMatches = upcomingMatches.filter(
    (match) =>
      match.team1.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.team2.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.venue.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredCompletedMatches = completedMatches.filter(
    (match) =>
      match.team1.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.team2.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (match.result && match.result.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  if (loading) {
    return <LoaderPage text="Loading matches..." />
  }

  if (error) {
    return (
      <div className="container py-6 text-center">
        <p className="text-red-500 mb-4">{error}</p>
        <button
          className="bg-cricket-green-600 hover:bg-cricket-green-700 text-white px-4 py-2 rounded"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="container py-6 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Matches</h1>
        <div className="relative w-full sm:w-auto">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search matches..."
            className="w-full sm:w-[250px] pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Tabs defaultValue="live" className="w-full" value={activeTab} onValueChange={(value) => setActiveTab(value)}>
        <TabsList className="mb-4">
          <TabsTrigger value="live" className="relative">
            Live
            <Badge className="ml-2 bg-red-500 text-white">{filteredLiveMatches.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="live" className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {filteredLiveMatches.length > 0 ? (
              filteredLiveMatches.map((match) => (
                <Link href={`/matches/${match.id}`} key={match.id} className="block">
                  <Card className="card-hover overflow-hidden transition-all">
                    <CardHeader className="bg-gradient-to-r from-cricket-green-800 to-cricket-green-900 p-4">
                      <Badge className="w-fit bg-red-500 text-white animate-pulse">LIVE</Badge>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          <span className="text-xs">{match.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={16} />
                          <span className="text-xs">{match.team1.overs} Overs</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                              <span className="font-bold">{match.team1.code}</span>
                            </div>
                            <span className="font-medium">{match.team1.name}</span>
                          </div>

                          <div className="flex items-center">
                            <span className="text-xl font-bold neon-green-glow animate-score-update">
                              {match.team1.score}
                            </span>
                          </div>
                        </div>

                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                              <span className="font-bold">{match.team2.code}</span>
                            </div>
                            <span className="font-medium">{match.team2.name}</span>
                          </div>

                          <div className="flex items-center">
                            <span className="text-xl font-bold">{match.team2.score || "Yet to bat"}</span>
                          </div>
                        </div>

                        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin size={14} />
                            <span>{match.venue}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Trophy size={14} />
                            <span>{match.tournament}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))
            ) : (
              <div className="text-center py-10">
                <p className="text-muted-foreground">No live matches available at the moment.</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {filteredUpcomingMatches.length > 0 ? (
              filteredUpcomingMatches.map((match) => (
                <Link href={`/matches/${match.id}`} key={match.id} className="block">
                  <Card className="card-hover transition-all">
                    <CardHeader className="bg-gradient-to-r from-slate-800 to-slate-900 p-4">
                      <Badge className="w-fit">{match.date === "Tomorrow" ? "Tomorrow" : "Upcoming"}</Badge>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          <span className="text-xs">{match.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={16} />
                          <span className="text-xs">{match.time}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                              <span className="font-bold">{match.team1.code}</span>
                            </div>
                            <span className="font-medium">{match.team1.name}</span>
                          </div>
                        </div>

                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                              <span className="font-bold">{match.team2.code}</span>
                            </div>
                            <span className="font-medium">{match.team2.name}</span>
                          </div>
                        </div>

                        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin size={14} />
                            <span>{match.venue}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Trophy size={14} />
                            <span>{match.tournament}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))
            ) : (
              <div className="text-center py-10">
                <p className="text-muted-foreground">No upcoming matches found.</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {filteredCompletedMatches.length > 0 ? (
              filteredCompletedMatches.map((match) => (
                <Link href={`/matches/${match.id}`} key={match.id} className="block">
                  <Card className="card-hover transition-all">
                    <CardHeader className="bg-gradient-to-r from-slate-800 to-slate-900 p-4">
                      <Badge className="w-fit bg-gray-500">Completed</Badge>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          <span className="text-xs">{match.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={16} />
                          <span className="text-xs">{match.time}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                              <span className="font-bold">{match.team1.code}</span>
                            </div>
                            <span className="font-medium">{match.team1.name}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-xl font-bold">{match.team1.score}</span>
                          </div>
                        </div>

                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                              <span className="font-bold">{match.team2.code}</span>
                            </div>
                            <span className="font-medium">{match.team2.name}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-xl font-bold">{match.team2.score}</span>
                          </div>
                        </div>

                        <div className="text-sm text-muted-foreground">
                          <p>{match.result}</p>
                        </div>

                        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin size={14} />
                            <span>{match.venue}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Trophy size={14} />
                            <span>{match.tournament}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))
            ) : (
              <div className="text-center py-10">
                <p className="text-muted-foreground">No completed matches found.</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
