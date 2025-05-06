"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight, Calendar, Clock, MapPin, Trophy } from "lucide-react"
import { MatchPredictions } from "@/components/home/match-predictions"
import { useEffect, useState } from "react"
import { fetchData } from "@/services/apiService"
import { MatchCard } from "@/components/match/match-card"

type TeamInfo = {
  shortName: string
  fullName: string
  score: string
}

type Match = {
  id: string
  date: string
  overs: string
  teamA: TeamInfo
  teamB: TeamInfo
  battingSummary: string
  bowlingSummary: string
  location: string
  tournament: string
}

export default function Home() {
  // Mock data for match predictions
  // const upcomingMatches = [
  //   {
  //     id: "mi-vs-csk",
  //     team1: {
  //       name: "Mumbai Indians",
  //       code: "MI",
  //       logo: "/placeholder.svg?height=100&width=100",
  //     },
  //     team2: {
  //       name: "Chennai Super Kings",
  //       code: "CSK",
  //       logo: "/placeholder.svg?height=100&width=100",
  //     },
  //     date: "April 18, 2025",
  //     time: "19:30 IST",
  //     venue: "Wankhede Stadium, Mumbai",
  //     tournament: "IPL 2025",
  //   },
  //   {
  //     id: "rcb-vs-dc",
  //     team1: {
  //       name: "Royal Challengers Bangalore",
  //       code: "RCB",
  //       logo: "/placeholder.svg?height=100&width=100",
  //     },
  //     team2: {
  //       name: "Delhi Capitals",
  //       code: "DC",
  //       logo: "/placeholder.svg?height=100&width=100",
  //     },
  //     date: "April 21, 2025",
  //     time: "15:30 IST",
  //     venue: "M. Chinnaswamy Stadium, Bangalore",
  //     tournament: "IPL 2025",
  //   },
  // ];

  const [matches, setMatches] = useState<Match[]>([])
  const [loading, setLoading] = useState(true)
  const [matchStatus, setMatchStatus] = useState("live") // Default to live matches

  const getMatches = async (match_status: string) => {
      try {
        const response = await fetchData(`/matches/list/status?status=${match_status}`);
        console.log("Live matches response:", response);

        if (!response.error) {
          setMatches(response.data) // assuming response = { matches: [...] }
        } else {
          console.error("Error fetching live matches:", response.message)
        }
      } catch (err) {
        console.error("Failed to load live matches", err)
      } finally {
        setLoading(false)
      }
    }

  useEffect(() => {
    getMatches(matchStatus)
  }, []);

  useEffect(() => {
    console.log("Matches state updated:", matchStatus);
    getMatches(matchStatus);
  }, [matchStatus]);

  return (
    <div className="container py-6 space-y-8">
      {/* Live & Upcoming Matches - Now at the top */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Live & Upcoming Matches</h2>
          <Link href="/matches" className="text-primary hover:underline flex items-center gap-1">
            View All <ArrowRight size={16} />
          </Link>
        </div>


        <Tabs defaultValue="live" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="live" onClick={() => setMatchStatus("live")}>
              Live <Badge className="ml-2 bg-red-500 text-white">2</Badge>
            </TabsTrigger>
            <TabsTrigger value="upcoming" onClick={() => setMatchStatus("upcoming")}>Upcoming</TabsTrigger>
            <TabsTrigger value="completed" onClick={() => setMatchStatus("completed")}>Recent</TabsTrigger>
          </TabsList>

          {["live", "upcoming", "completed"].map((status) => (
            <TabsContent key={status} value={status} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matches
                  .filter((match: any) => match.status === status)
                  .map((match: any) => (
                    <Link key={match.id} href={`/matches/${match.id}`} className="block">
            <Card className="card-hover h-full overflow-hidden transition-all">
                <CardHeader
                    className={`p-4 ${match.status === "live"
                            ? "bg-gradient-to-r from-cricket-green-800 to-cricket-green-900"
                            : "bg-gradient-to-r from-slate-800 to-slate-900"
                        }`}
                >
                    <Badge
                        className={`w-fit ${match.status === "live"
                                ? "bg-red-500 text-white animate-pulse"
                                : "bg-gray-500"
                            }`}
                    >
                        {match.status === "live" ? "LIVE" : "Completed"}
                    </Badge>

                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            <span className="text-xs">{match.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock size={16} />
                            <span className="text-xs">
                                {match.team1?.overs || match.team2?.overs || match.stage || "--"}{" "}
                                Overs
                            </span>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="p-4">
                    <div className="flex flex-col gap-4">
                        {[match.team1, match.team2].map((team, index) => (
                            <div
                                className="flex justify-between items-center"
                                key={team?.code || index}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                                        <span className="font-bold">{team?.code}</span>
                                    </div>
                                    <span className="font-medium">{team?.name}</span>
                                </div>

                                <div className="flex items-center">
                                    <span
                                        className={`text-xl font-bold ${index === 1 && match.status === "live"
                                                ? "neon-green-glow animate-score-update"
                                                : ""
                                            }`}
                                    >
                                        {team?.score || (match.status === "live" ? "Yet to bat" : "--")}
                                    </span>
                                </div>
                            </div>
                        ))}

                        <div className="text-sm text-muted-foreground">
                            <p>{match.battingSummary || "de Kock 47(39), Markram 31(26)"}</p>
                            <p>{match.bowlingSummary || "Archer 1/23, Woakes 1/18"}</p>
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
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

      </section>

      {/* NEW SECTION: Match Predictions Engagement Block */}
      {/* <section className="space-y-4">
        <MatchPredictions matches={upcomingMatches} />
      </section> */}

      {/* Cricket News Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Cricket News</h2>
          <Link href="/news" className="text-primary hover:underline flex items-center gap-1">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* News Card 1 */}
          <Link href="/news/1" className="block group">
            <Card className="card-hover overflow-hidden transition-all">
              <div className="relative h-48">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="News image"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-4">
                <Badge className="mb-2 bg-cricket-green-600">Tournament</Badge>
                <h3 className="text-lg font-bold mb-2 group-hover:text-cricket-green-500 transition-colors">
                  ICC Announces T20 World Cup 2026 Schedule
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  The International Cricket Council has released the schedule for the upcoming T20 World Cup to be held
                  in 2026.
                </p>
                <div className="flex justify-between items-center text-xs text-muted-foreground">
                  <span>March 15, 2025</span>
                  <span className="text-primary group-hover:underline flex items-center">
                    Read More <ArrowRight size={12} className="ml-1" />
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* News Card 2 */}
          <Link href="/news/2" className="block group">
            <Card className="card-hover overflow-hidden transition-all">
              <div className="relative h-48">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="News image"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-4">
                <Badge className="mb-2 bg-cricket-orange-600">Player</Badge>
                <h3 className="text-lg font-bold mb-2 group-hover:text-cricket-orange-500 transition-colors">
                  Virat Kohli Breaks Another Record
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Indian batsman Virat Kohli surpasses Sachin Tendulkar's record for fastest to 50 ODI centuries.
                </p>
                <div className="flex justify-between items-center text-xs text-muted-foreground">
                  <span>March 12, 2025</span>
                  <span className="text-primary group-hover:underline flex items-center">
                    Read More <ArrowRight size={12} className="ml-1" />
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* News Card 3 */}
          <Link href="/news/3" className="block group">
            <Card className="card-hover overflow-hidden transition-all">
              <div className="relative h-48">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="News image"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-4">
                <Badge className="mb-2">Interview</Badge>
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                  England Coach Reveals New Strategy
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  In an exclusive interview, England's head coach discusses the team's new approach for the upcoming
                  series.
                </p>
                <div className="flex justify-between items-center text-xs text-muted-foreground">
                  <span>March 10, 2025</span>
                  <span className="text-primary group-hover:underline flex items-center">
                    Read More <ArrowRight size={12} className="ml-1" />
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      {/* Top Players Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Top Players of the Season</h2>
          <Link href="/players" className="text-primary hover:underline flex items-center gap-1">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Player Card 1 - Batsman */}
          <Card className="card-hover">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className="relative w-24 h-24 rounded-full overflow-hidden mb-4">
                <Image src="/placeholder.svg?height=200&width=200" alt="Player avatar" fill className="object-cover" />
              </div>
              <Badge className="mb-2 bg-cricket-orange-600">Top Batsman</Badge>
              <h3 className="text-lg font-bold mb-1 neon-orange-glow">Rohit Sharma</h3>
              <p className="text-sm text-muted-foreground mb-3">India | Opening Batsman</p>
              <div className="grid grid-cols-3 gap-2 w-full">
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">1250</div>
                  <div className="text-xs text-muted-foreground">Runs</div>
                </div>
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">5</div>
                  <div className="text-xs text-muted-foreground">Centuries</div>
                </div>
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">58.5</div>
                  <div className="text-xs text-muted-foreground">Average</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Player Card 2 - Bowler */}
          <Card className="card-hover">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className="relative w-24 h-24 rounded-full overflow-hidden mb-4">
                <Image src="/placeholder.svg?height=200&width=200" alt="Player avatar" fill className="object-cover" />
              </div>
              <Badge className="mb-2 bg-cricket-green-600">Top Bowler</Badge>
              <h3 className="text-lg font-bold mb-1 neon-green-glow">Jasprit Bumrah</h3>
              <p className="text-sm text-muted-foreground mb-3">India | Fast Bowler</p>
              <div className="grid grid-cols-3 gap-2 w-full">
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">42</div>
                  <div className="text-xs text-muted-foreground">Wickets</div>
                </div>
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">5.2</div>
                  <div className="text-xs text-muted-foreground">Economy</div>
                </div>
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">18.3</div>
                  <div className="text-xs text-muted-foreground">Average</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Player Card 3 - All-rounder */}
          <Card className="card-hover">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className="relative w-24 h-24 rounded-full overflow-hidden mb-4">
                <Image src="/placeholder.svg?height=200&width=200" alt="Player avatar" fill className="object-cover" />
              </div>
              <Badge className="mb-2 bg-white text-black">Top All-rounder</Badge>
              <h3 className="text-lg font-bold mb-1 neon-white-glow">Ben Stokes</h3>
              <p className="text-sm text-muted-foreground mb-3">England | All-rounder</p>
              <div className="grid grid-cols-3 gap-2 w-full">
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">780</div>
                  <div className="text-xs text-muted-foreground">Runs</div>
                </div>
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">28</div>
                  <div className="text-xs text-muted-foreground">Wickets</div>
                </div>
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">12</div>
                  <div className="text-xs text-muted-foreground">Catches</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Player Card 4 - Wicketkeeper */}
          <Card className="card-hover">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className="relative w-24 h-24 rounded-full overflow-hidden mb-4">
                <Image src="/placeholder.svg?height=200&width=200" alt="Player avatar" fill className="object-cover" />
              </div>
              <Badge className="mb-2">Top Wicketkeeper</Badge>
              <h3 className="text-lg font-bold mb-1">Jos Buttler</h3>
              <p className="text-sm text-muted-foreground mb-3">England | Wicketkeeper</p>
              <div className="grid grid-cols-3 gap-2 w-full">
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">850</div>
                  <div className="text-xs text-muted-foreground">Runs</div>
                </div>
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">32</div>
                  <div className="text-xs text-muted-foreground">Dismissals</div>
                </div>
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">145.8</div>
                  <div className="text-xs text-muted-foreground">Strike Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Popular Tournaments & Teams */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Popular Tournaments & Teams</h2>
          <Link href="/tournaments" className="text-primary hover:underline flex items-center gap-1">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tournament Card */}
          <Card className="card-hover col-span-1 md:col-span-3 overflow-hidden">
            <div className="relative h-40 md:h-64">
              <Image
                src="/placeholder.svg?height=500&width=1200"
                alt="Tournament banner"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                <Badge className="w-fit mb-2 bg-cricket-green-600">Featured Tournament</Badge>
                <h3 className="text-2xl font-bold mb-2 text-white">ICC Cricket World Cup 2025</h3>
                <p className="text-sm text-gray-300 max-w-2xl">
                  The premier international cricket tournament featuring 10 teams competing for the ultimate trophy.
                </p>
              </div>
            </div>
          </Card>

          {/* Team Cards */}
          <Card className="card-hover">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
                <span className="text-2xl font-bold">IND</span>
              </div>
              <h3 className="text-lg font-bold mb-1">India</h3>
              <p className="text-sm text-muted-foreground mb-3">World Champions</p>
              <div className="grid grid-cols-3 gap-2 w-full">
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">24</div>
                  <div className="text-xs text-muted-foreground">Wins</div>
                </div>
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">4</div>
                  <div className="text-xs text-muted-foreground">Draws</div>
                </div>
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">2</div>
                  <div className="text-xs text-muted-foreground">Losses</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
                <span className="text-2xl font-bold">AUS</span>
              </div>
              <h3 className="text-lg font-bold mb-1">Australia</h3>
              <p className="text-sm text-muted-foreground mb-3">Test Champions</p>
              <div className="grid grid-cols-3 gap-2 w-full">
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">20</div>
                  <div className="text-xs text-muted-foreground">Wins</div>
                </div>
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">6</div>
                  <div className="text-xs text-muted-foreground">Draws</div>
                </div>
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">4</div>
                  <div className="text-xs text-muted-foreground">Losses</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
                <span className="text-2xl font-bold">ENG</span>
              </div>
              <h3 className="text-lg font-bold mb-1">England</h3>
              <p className="text-sm text-muted-foreground mb-3">T20 Champions</p>
              <div className="grid grid-cols-3 gap-2 w-full">
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">18</div>
                  <div className="text-xs text-muted-foreground">Wins</div>
                </div>
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">3</div>
                  <div className="text-xs text-muted-foreground">Draws</div>
                </div>
                <div className="bg-secondary rounded p-2 text-center">
                  <div className="text-lg font-bold">9</div>
                  <div className="text-xs text-muted-foreground">Losses</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
