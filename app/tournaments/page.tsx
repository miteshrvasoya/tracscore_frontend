"use client";

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, Search, Trophy } from "lucide-react"
import { Input } from "@/components/ui/input"
import { fetchTournamentMatches, fetchTournamentsList } from "@/services/tournamentService";

export default function TournamentsPage() {
  const [selectedTab, setSelectedTab] = useState("ongoing")
  const [tournaments, setTournaments] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchTournaments = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetchTournamentsList(selectedTab)
        console.log("Fetched tournaments:", response);
        // if (!response.ok) {
        //   throw new Error("Failed to fetch tournaments")
        // }
        // const data = await response.json()
        setTournaments(response)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchTournaments()
  }, [selectedTab])

  const renderTournaments = () => {
    if (loading) {
      return <p>Loading tournaments...</p>
    }

    if (error) {
      return <p className="text-red-500">Error: {error}</p>
    }

    if (tournaments.length === 0) {
      return <p>No tournaments found.</p>
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tournaments.map((tournament: any) => (
          <Link href={`/tournaments/${tournament.id}`} key={tournament.id} className="block">
            <Card className="card-hover h-full transition-all">
              <div className="relative h-40">
                <Image
                  src={tournament.image || "/placeholder.svg"}
                  alt={tournament.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                  <Badge className={`w-fit mb-2 ${tournament.badgeColor}`}>{tournament.type}</Badge>
                  <h3 className="text-xl font-bold text-white">{tournament.name}</h3>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar size={16} />
                      <span>{tournament.startDate} - {tournament.endDate}</span>
                    </div>
                    <Badge>{tournament.stage}</Badge>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin size={16} />
                    <span>{tournament.location}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Trophy size={16} />
                    <span>{tournament.teams} Teams</span>
                  </div>

                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium">{tournament.organizer_name}</span>
                    {/* <span>{tournament.additionalInfo}</span> */}
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    )
  }

  return (
    <div className="container py-6 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Tournaments</h1>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search tournaments..." className="w-full sm:w-[250px] pl-8" />
          </div>
          <Button className="bg-cricket-green-600 hover:bg-cricket-green-700" asChild>
            <Link href="/admin/tournaments/create">Create Tournament</Link>
          </Button>
        </div>
      </div>

      <Tabs defaultValue="ongoing" className="w-full" onValueChange={setSelectedTab}>
        <TabsList className="mb-4">
          <TabsTrigger value="ongoing">Ongoing</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTab} className="space-y-4">
          {renderTournaments()}
        </TabsContent>
      </Tabs>
    </div>
  )
}
