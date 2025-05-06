import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, Edit, MapPin, Trophy } from "lucide-react"

export default function TeamDetails({ params }: { params: { id: string } }) {
  const teamId = params.id

  // Mock team data - in a real app, you would fetch this based on the ID
  const teamData = {
    id: "ind",
    name: "India",
    code: "IND",
    description:
      "The India men's national cricket team, also known as Team India or the Men in Blue, represents India in men's international cricket. It is governed by the Board of Control for Cricket in India (BCCI) and is a Full Member of the International Cricket Council (ICC) with Test, One Day International (ODI) and Twenty20 International (T20I) status.",
    captain: "Rohit Sharma",
    coach: "Rahul Dravid",
    homeGround: "Multiple venues across India",
    founded: "1932",
    rank: {
      test: 1,
      odi: 1,
      t20: 2,
    },
    achievements: [
      "ICC Cricket World Cup Champions (1983, 2011)",
      "ICC T20 World Cup Champions (2007, 2024)",
      "ICC Champions Trophy Champions (2013)",
      "ICC World Test Championship Runners-up (2021, 2023)",
    ],
    players: [
      {
        id: "rohit",
        name: "Rohit Sharma",
        role: "Batsman (Captain)",
        matches: 492,
        runs: 18750,
        wickets: 0,
        image: "/placeholder.svg?height=100&width=100",
      },
      {
        id: "virat",
        name: "Virat Kohli",
        role: "Batsman",
        matches: 508,
        runs: 25834,
        wickets: 0,
        image: "/placeholder.svg?height=100&width=100",
      },
      {
        id: "bumrah",
        name: "Jasprit Bumrah",
        role: "Bowler",
        matches: 186,
        runs: 352,
        wickets: 342,
        image: "/placeholder.svg?height=100&width=100",
      },
      {
        id: "rahul",
        name: "KL Rahul",
        role: "Batsman/Wicketkeeper",
        matches: 178,
        runs: 6842,
        wickets: 0,
        image: "/placeholder.svg?height=100&width=100",
      },
      {
        id: "jadeja",
        name: "Ravindra Jadeja",
        role: "All-rounder",
        matches: 312,
        runs: 5842,
        wickets: 482,
        image: "/placeholder.svg?height=100&width=100",
      },
      {
        id: "ashwin",
        name: "Ravichandran Ashwin",
        role: "All-rounder",
        matches: 286,
        runs: 3428,
        wickets: 712,
        image: "/placeholder.svg?height=100&width=100",
      },
      {
        id: "pant",
        name: "Rishabh Pant",
        role: "Wicketkeeper/Batsman",
        matches: 142,
        runs: 4832,
        wickets: 0,
        image: "/placeholder.svg?height=100&width=100",
      },
      {
        id: "shami",
        name: "Mohammed Shami",
        role: "Bowler",
        matches: 176,
        runs: 842,
        wickets: 384,
        image: "/placeholder.svg?height=100&width=100",
      },
      {
        id: "gill",
        name: "Shubman Gill",
        role: "Batsman",
        matches: 86,
        runs: 3428,
        wickets: 0,
        image: "/placeholder.svg?height=100&width=100",
      },
      {
        id: "siraj",
        name: "Mohammed Siraj",
        role: "Bowler",
        matches: 78,
        runs: 246,
        wickets: 158,
        image: "/placeholder.svg?height=100&width=100",
      },
      {
        id: "iyer",
        name: "Shreyas Iyer",
        role: "Batsman",
        matches: 98,
        runs: 3842,
        wickets: 0,
        image: "/placeholder.svg?height=100&width=100",
      },
    ],
    recentMatches: [
      {
        id: 1,
        opponent: "Australia",
        date: "Today",
        result: "In Progress",
        score: "245/6",
        opponentScore: "Yet to bat",
        venue: "Melbourne Cricket Ground",
      },
      {
        id: 7,
        opponent: "Australia",
        date: "3 days ago",
        result: "Won by 36 runs",
        score: "352/5",
        opponentScore: "316/10",
        venue: "Sydney Cricket Ground",
      },
      {
        id: 8,
        opponent: "Australia",
        date: "6 days ago",
        result: "Lost by 5 wickets",
        score: "276/10",
        opponentScore: "277/5",
        venue: "Brisbane Cricket Ground",
      },
      {
        id: 9,
        opponent: "England",
        date: "2 weeks ago",
        result: "Won by 8 wickets",
        score: "342/2",
        opponentScore: "338/7",
        venue: "Lord's, London",
      },
      {
        id: 10,
        opponent: "England",
        date: "3 weeks ago",
        result: "Won by 125 runs",
        score: "387/5",
        opponentScore: "262/10",
        venue: "The Oval, London",
      },
    ],
    upcomingMatches: [
      {
        id: 12,
        opponent: "South Africa",
        date: "Mar 25, 2025",
        venue: "Newlands, Cape Town",
        tournament: "ODI Series",
      },
      {
        id: 13,
        opponent: "South Africa",
        date: "Mar 28, 2025",
        venue: "Wanderers, Johannesburg",
        tournament: "ODI Series",
      },
      {
        id: 14,
        opponent: "South Africa",
        date: "Mar 31, 2025",
        venue: "Centurion, Pretoria",
        tournament: "ODI Series",
      },
    ],
    tournaments: [
      { id: 1, name: "ICC Cricket World Cup 2025", type: "ODI", status: "Ongoing" },
      { id: 3, name: "The Ashes 2025", type: "Test", status: "Ongoing" },
      { id: 5, name: "Asia Cup 2025", type: "ODI", status: "Upcoming" },
    ],
  }

  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" asChild>
          <Link href="/teams" className="flex items-center gap-2">
            <ArrowLeft size={16} />
            Back to Teams
          </Link>
        </Button>
      </div>

      {/* Team Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-cricket-green-900 to-slate-900 rounded-lg p-6">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center">
            <span className="text-3xl font-bold">{teamData.code}</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold">{teamData.name}</h1>
            <div className="flex flex-wrap gap-2 mt-2">
              <Badge className="bg-cricket-green-600">Test Rank #{teamData.rank.test}</Badge>
              <Badge className="bg-cricket-green-600">ODI Rank #{teamData.rank.odi}</Badge>
              <Badge className="bg-cricket-green-600">T20 Rank #{teamData.rank.t20}</Badge>
            </div>
          </div>
        </div>
        <Button className="bg-cricket-green-600 hover:bg-cricket-green-700">
          <Edit className="mr-2 h-4 w-4" /> Edit Team
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Team Description */}
          <Card>
            <CardHeader>
              <CardTitle>About Team</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{teamData.description}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Captain</h3>
                  <p>{teamData.captain}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Coach</h3>
                  <p>{teamData.coach}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Home Ground</h3>
                  <p>{teamData.homeGround}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Founded</h3>
                  <p>{teamData.founded}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Team Players */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Players</CardTitle>
              <Button asChild variant="outline" size="sm">
                <Link href={`/teams/${teamId}/players`}>View All Players</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {teamData.players.slice(0, 6).map((player) => (
                  <Link href={`/players/${player.id}`} key={player.id} className="block">
                    <div className="border rounded-md p-4 hover:border-primary transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden">
                          <Image
                            src={player.image || "/placeholder.svg"}
                            alt={player.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="font-medium">{player.name}</h3>
                          <p className="text-sm text-muted-foreground">{player.role}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 mt-3 text-sm">
                        <div>
                          <span className="text-muted-foreground">Matches:</span> {player.matches}
                        </div>
                        <div>
                          <span className="text-muted-foreground">Runs:</span> {player.runs}
                        </div>
                        <div>
                          <span className="text-muted-foreground">Wickets:</span> {player.wickets}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Team Matches */}
          <Card>
            <CardHeader>
              <CardTitle>Matches</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="recent" className="w-full">
                <TabsList className="mb-4">
                  <TabsTrigger value="recent">Recent</TabsTrigger>
                  <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                </TabsList>

                <TabsContent value="recent" className="space-y-4">
                  {teamData.recentMatches.map((match) => (
                    <Link href={`/matches/${match.id}`} key={match.id} className="block">
                      <div className="border rounded-lg overflow-hidden hover:border-primary transition-colors">
                        <div className="bg-secondary/30 p-3 flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            <span className="text-sm">{match.date}</span>
                          </div>
                          <Badge
                            className={
                              match.result === "In Progress"
                                ? "bg-red-500"
                                : match.result.includes("Won")
                                  ? "bg-cricket-green-600"
                                  : "bg-gray-500"
                            }
                          >
                            {match.result === "In Progress" ? "LIVE" : match.result}
                          </Badge>
                        </div>
                        <div className="p-4">
                          <div className="flex flex-col gap-3">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                                  <span className="text-xs font-bold">{teamData.code}</span>
                                </div>
                                <span className="font-medium">{teamData.name}</span>
                              </div>
                              <span className="font-medium">{match.score}</span>
                            </div>

                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                                  <span className="text-xs font-bold">
                                    {match.opponent.substring(0, 3).toUpperCase()}
                                  </span>
                                </div>
                                <span className="font-medium">{match.opponent}</span>
                              </div>
                              <span className="font-medium">{match.opponentScore}</span>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <MapPin size={14} />
                              <span>{match.venue}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </TabsContent>

                <TabsContent value="upcoming" className="space-y-4">
                  {teamData.upcomingMatches.map((match) => (
                    <Link href={`/matches/${match.id}`} key={match.id} className="block">
                      <div className="border rounded-lg overflow-hidden hover:border-primary transition-colors">
                        <div className="bg-secondary/30 p-3 flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            <span className="text-sm">{match.date}</span>
                          </div>
                          <Badge variant="outline">Upcoming</Badge>
                        </div>
                        <div className="p-4">
                          <div className="flex flex-col gap-3">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                                  <span className="text-xs font-bold">{teamData.code}</span>
                                </div>
                                <span className="font-medium">{teamData.name}</span>
                              </div>
                            </div>

                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                                  <span className="text-xs font-bold">
                                    {match.opponent.substring(0, 3).toUpperCase()}
                                  </span>
                                </div>
                                <span className="font-medium">{match.opponent}</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <MapPin size={14} />
                              <span>{match.venue}</span>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Trophy size={14} />
                              <span>{match.tournament}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Team Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Team Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-secondary rounded p-3 text-center">
                    <div className="text-sm text-muted-foreground">Test</div>
                    <div className="text-xl font-bold">#{teamData.rank.test}</div>
                  </div>
                  <div className="bg-secondary rounded p-3 text-center">
                    <div className="text-sm text-muted-foreground">ODI</div>
                    <div className="text-xl font-bold">#{teamData.rank.odi}</div>
                  </div>
                  <div className="bg-secondary rounded p-3 text-center">
                    <div className="text-sm text-muted-foreground">T20</div>
                    <div className="text-xl font-bold">#{teamData.rank.t20}</div>
                  </div>
                </div>

                <div className="h-[200px] w-full bg-secondary/30 rounded-md flex items-center justify-center">
                  <p className="text-muted-foreground">Performance chart will be displayed here</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Team Achievements */}
          <Card>
            <CardHeader>
              <CardTitle>Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {teamData.achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Trophy size={16} className="text-cricket-green-600 mt-1 shrink-0" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Team Tournaments */}
          <Card>
            <CardHeader>
              <CardTitle>Tournaments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {teamData.tournaments.map((tournament) => (
                  <Link href={`/tournaments/${tournament.id}`} key={tournament.id} className="block">
                    <div className="border rounded-md p-3 hover:border-primary transition-colors">
                      <div className="flex justify-between items-center">
                        <h3 className="font-medium">{tournament.name}</h3>
                        <Badge className={tournament.status === "Ongoing" ? "bg-cricket-green-600" : "bg-gray-500"}>
                          {tournament.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">{tournament.type} Tournament</div>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
