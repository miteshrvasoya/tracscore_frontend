"use client"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Trophy, ArrowLeft, Lock } from "lucide-react"
import { useAuth } from "@/components/auth-provider"

export default function PlayerProfile({ params }: { params: { id: string } }) {
  const { user, isAuthenticated, isOwnProfile } = useAuth()
  const playerId = params.id
  const isOwner = isOwnProfile(playerId)

  // Mock player data - in a real app, you would fetch this based on the ID
  const playerData = {
    id: playerId,
    name: "Virat Kohli",
    role: "Batsman",
    country: "India",
    battingStyle: "Right-handed Batsman",
    age: 36,
    matches: 492,
    runs: 25834,
    wickets: 0,
    average: 53.4,
    strikeRate: 94.7,
    centuries: 74,
    fifties: 129,
    teams: ["India", "Royal Challengers", "Delhi"],
    image: "/placeholder.svg?height=300&width=300",
    recentMatches: [
      {
        id: 1,
        opponent: "Australia",
        date: "Today",
        score: "86* (72)",
        boundaries: "8 fours, 3 sixes",
      },
      {
        id: 7,
        opponent: "Australia",
        date: "3 days ago",
        score: "42 (38)",
        boundaries: "5 fours, 1 six",
      },
      {
        id: 8,
        opponent: "Australia",
        date: "6 days ago",
        score: "12 (15)",
        boundaries: "1 four, 0 sixes",
      },
    ],
    stats: {
      test: {
        matches: 108,
        innings: 183,
        runs: 8676,
        average: 49.3,
        strikeRate: 57.4,
        hundreds: 29,
        fifties: 28,
        best: "254*",
      },
      odi: {
        matches: 284,
        innings: 275,
        runs: 13848,
        average: 58.7,
        strikeRate: 93.8,
        hundreds: 50,
        fifties: 72,
        best: "183",
      },
      t20i: {
        matches: 115,
        innings: 107,
        runs: 4008,
        average: 52.7,
        strikeRate: 137.9,
        hundreds: 1,
        fifties: 37,
        best: "122*",
      },
      ipl: {
        matches: 237,
        innings: 229,
        runs: 7263,
        average: 37.2,
        strikeRate: 130.1,
        hundreds: 7,
        fifties: 50,
        best: "113",
      },
    },
    achievements: [
      {
        title: "ICC Cricketer of the Year",
        years: "2017, 2018, 2023",
      },
      {
        title: "ICC ODI Player of the Year",
        years: "2012, 2017, 2018",
      },
      {
        title: "Rajiv Gandhi Khel Ratna Award",
        years: "2018",
      },
      {
        title: "Padma Shri",
        years: "2017",
      },
      {
        title: "Arjuna Award",
        years: "2013",
      },
      {
        title: "ICC Test Player of the Year",
        years: "2018",
      },
    ],
    upcomingMatches: [
      {
        id: 9,
        opponent: "Australia",
        date: "Mar 22, 2025",
        venue: "Sydney Cricket Ground",
      },
      {
        id: 10,
        opponent: "Australia",
        date: "Mar 25, 2025",
        venue: "Adelaide Oval",
      },
      {
        id: 11,
        opponent: "England",
        date: "Apr 5, 2025",
        venue: "Lord's, London",
      },
    ],
    // Private data only visible to the player
    privateData: {
      personalBests: {
        highestScore: 254,
        fastestCentury: 52,
        mostSixes: 11,
        longestInnings: 289,
      },
      weaknesses: {
        bowlingTypes: ["Off-spin", "Left-arm pace"],
        dismissals: {
          caught: 62,
          bowled: 18,
          lbw: 14,
          stumped: 3,
          runOut: 7,
        },
      },
      performanceByVenue: [
        { venue: "MCG", average: 58.2, innings: 12 },
        { venue: "Eden Gardens", average: 62.7, innings: 15 },
        { venue: "Wankhede", average: 47.3, innings: 18 },
      ],
      fitnessData: {
        currentFitness: "Excellent",
        recentInjuries: "None",
        recoveryPlan: "Regular strength training",
      },
    },
  }

  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" asChild>
          <Link href="/players" className="flex items-center gap-2">
            <ArrowLeft size={16} />
            Back to Players
          </Link>
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Player Info Card */}
        <Card className="md:w-1/3">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="relative w-32 h-32 rounded-full overflow-hidden mb-4">
              <Image src={playerData.image || "/placeholder.svg"} alt="Player avatar" fill className="object-cover" />
            </div>
            <Badge className="mb-2 bg-cricket-green-600">{playerData.role}</Badge>
            <h1 className="text-2xl font-bold mb-1 neon-green-glow">{playerData.name}</h1>
            <p className="text-sm text-muted-foreground mb-4">
              {playerData.country} | {playerData.battingStyle}
            </p>

            {isOwner && (
              <Badge className="mb-4 bg-blue-600">
                <Lock className="h-3 w-3 mr-1" /> Your Profile
              </Badge>
            )}

            <div className="w-full grid grid-cols-2 gap-4 mt-4">
              <div className="bg-secondary rounded p-3 text-center">
                <div className="text-sm text-muted-foreground">Age</div>
                <div className="text-xl font-bold">{playerData.age}</div>
              </div>
              <div className="bg-secondary rounded p-3 text-center">
                <div className="text-sm text-muted-foreground">Matches</div>
                <div className="text-xl font-bold">{playerData.matches}</div>
              </div>
              <div className="bg-secondary rounded p-3 text-center">
                <div className="text-sm text-muted-foreground">Runs</div>
                <div className="text-xl font-bold">{playerData.runs}</div>
              </div>
              <div className="bg-secondary rounded p-3 text-center">
                <div className="text-sm text-muted-foreground">Average</div>
                <div className="text-xl font-bold">{playerData.average}</div>
              </div>
              <div className="bg-secondary rounded p-3 text-center">
                <div className="text-sm text-muted-foreground">100s</div>
                <div className="text-xl font-bold">{playerData.centuries}</div>
              </div>
              <div className="bg-secondary rounded p-3 text-center">
                <div className="text-sm text-muted-foreground">50s</div>
                <div className="text-xl font-bold">{playerData.fifties}</div>
              </div>
            </div>

            <div className="w-full mt-6 space-y-2">
              <h3 className="text-lg font-medium">Teams</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {playerData.teams.map((team) => (
                  <Badge key={team} variant="outline">
                    {team}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats & Recent Matches */}
        <div className="md:w-2/3 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] w-full bg-secondary/30 rounded-md flex items-center justify-center">
                <p className="text-muted-foreground">Performance chart will be displayed here</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-secondary/30 rounded-md p-4 text-center">
                  <h3 className="text-lg font-medium mb-2">Batting Form</h3>
                  <div className="flex justify-center gap-1">
                    <span className="w-6 h-6 rounded-full bg-cricket-green-600 flex items-center justify-center text-xs">
                      86
                    </span>
                    <span className="w-6 h-6 rounded-full bg-cricket-green-600 flex items-center justify-center text-xs">
                      42
                    </span>
                    <span className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center text-xs">12</span>
                    <span className="w-6 h-6 rounded-full bg-cricket-green-600 flex items-center justify-center text-xs">
                      67
                    </span>
                    <span className="w-6 h-6 rounded-full bg-cricket-green-600 flex items-center justify-center text-xs">
                      103
                    </span>
                  </div>
                </div>

                <div className="bg-secondary/30 rounded-md p-4 text-center">
                  <h3 className="text-lg font-medium mb-2">Strike Rate</h3>
                  <div className="text-2xl font-bold">94.7</div>
                  <div className="text-xs text-muted-foreground">Last 10 matches</div>
                </div>

                <div className="bg-secondary/30 rounded-md p-4 text-center">
                  <h3 className="text-lg font-medium mb-2">Boundaries</h3>
                  <div className="flex justify-center gap-6">
                    <div>
                      <div className="text-2xl font-bold">42</div>
                      <div className="text-xs text-muted-foreground">Fours</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">18</div>
                      <div className="text-xs text-muted-foreground">Sixes</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Matches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {playerData.recentMatches.map((match) => (
                  <div
                    key={match.id}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-md"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className="bg-cricket-green-600">ODI</Badge>
                        <span className="text-sm">vs {match.opponent}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} />
                          <span>{match.date}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="text-xl font-bold">{match.score}</div>
                      <div className="text-xs text-muted-foreground">{match.boundaries}</div>
                    </div>

                    <Button size="sm" asChild>
                      <Link href={`/matches/${match.id}`}>View Match</Link>
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Tabs defaultValue="stats" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="stats">Career Stats</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming Matches</TabsTrigger>
          {isOwner && <TabsTrigger value="private">Personal Analytics</TabsTrigger>}
        </TabsList>

        <TabsContent value="stats" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Format-wise Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2">Format</th>
                      <th className="text-center py-3 px-2">Matches</th>
                      <th className="text-center py-3 px-2">Innings</th>
                      <th className="text-center py-3 px-2">Runs</th>
                      <th className="text-center py-3 px-2">Average</th>
                      <th className="text-center py-3 px-2">Strike Rate</th>
                      <th className="text-center py-3 px-2">100s</th>
                      <th className="text-center py-3 px-2">50s</th>
                      <th className="text-center py-3 px-2">Best</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="py-3 px-2 font-medium">Test</td>
                      <td className="text-center py-3 px-2">{playerData.stats.test.matches}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.test.innings}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.test.runs}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.test.average}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.test.strikeRate}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.test.hundreds}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.test.fifties}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.test.best}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-2 font-medium">ODI</td>
                      <td className="text-center py-3 px-2">{playerData.stats.odi.matches}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.odi.innings}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.odi.runs}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.odi.average}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.odi.strikeRate}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.odi.hundreds}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.odi.fifties}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.odi.best}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-2 font-medium">T20I</td>
                      <td className="text-center py-3 px-2">{playerData.stats.t20i.matches}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.t20i.innings}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.t20i.runs}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.t20i.average}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.t20i.strikeRate}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.t20i.hundreds}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.t20i.fifties}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.t20i.best}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-2 font-medium">IPL</td>
                      <td className="text-center py-3 px-2">{playerData.stats.ipl.matches}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.ipl.innings}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.ipl.runs}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.ipl.average}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.ipl.strikeRate}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.ipl.hundreds}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.ipl.fifties}</td>
                      <td className="text-center py-3 px-2">{playerData.stats.ipl.best}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Awards & Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {playerData.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 border rounded-md">
                    <div className="rounded-full bg-cricket-orange-600/20 p-3">
                      <Trophy className="h-6 w-6 text-cricket-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">{achievement.title}</h3>
                      <p className="text-sm text-muted-foreground">{achievement.years}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Matches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {playerData.upcomingMatches.map((match) => (
                  <div
                    key={match.id}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-md"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className="bg-cricket-green-600">ODI</Badge>
                        <span className="text-sm">India vs {match.opponent}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} />
                          <span>{match.date}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin size={14} />
                      <span>{match.venue}</span>
                    </div>

                    <Button size="sm" asChild>
                      <Link href={`/matches/${match.id}`}>View Match</Link>
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {isOwner ? (
          <TabsContent value="private" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Personal Performance Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-medium mb-3">Personal Bests</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-2 border rounded-md">
                        <span>Highest Score</span>
                        <span className="font-medium">{playerData.privateData.personalBests.highestScore}</span>
                      </div>
                      <div className="flex justify-between items-center p-2 border rounded-md">
                        <span>Fastest Century (balls)</span>
                        <span className="font-medium">{playerData.privateData.personalBests.fastestCentury}</span>
                      </div>
                      <div className="flex justify-between items-center p-2 border rounded-md">
                        <span>Most Sixes in an Innings</span>
                        <span className="font-medium">{playerData.privateData.personalBests.mostSixes}</span>
                      </div>
                      <div className="flex justify-between items-center p-2 border rounded-md">
                        <span>Longest Innings (minutes)</span>
                        <span className="font-medium">{playerData.privateData.personalBests.longestInnings}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-3">Areas for Improvement</h3>
                    <div className="space-y-3">
                      <div className="p-3 border rounded-md">
                        <h4 className="font-medium mb-2">Challenging Bowling Types</h4>
                        <div className="flex flex-wrap gap-2">
                          {playerData.privateData.weaknesses.bowlingTypes.map((type, index) => (
                            <Badge key={index} variant="outline">
                              {type}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="p-3 border rounded-md">
                        <h4 className="font-medium mb-2">Dismissal Analysis</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex justify-between">
                            <span>Caught:</span>
                            <span>{playerData.privateData.weaknesses.dismissals.caught}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Bowled:</span>
                            <span>{playerData.privateData.weaknesses.dismissals.bowled}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>LBW:</span>
                            <span>{playerData.privateData.weaknesses.dismissals.lbw}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Stumped:</span>
                            <span>{playerData.privateData.weaknesses.dismissals.stumped}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Run Out:</span>
                            <span>{playerData.privateData.weaknesses.dismissals.runOut}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-medium mb-3">Performance by Venue</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2 px-2">Venue</th>
                          <th className="text-center py-2 px-2">Innings</th>
                          <th className="text-center py-2 px-2">Average</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {playerData.privateData.performanceByVenue.map((venue, index) => (
                          <tr key={index}>
                            <td className="py-2 px-2">{venue.venue}</td>
                            <td className="text-center py-2 px-2">{venue.innings}</td>
                            <td className="text-center py-2 px-2">{venue.average}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-medium mb-3">Fitness Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-3 border rounded-md">
                      <h4 className="text-sm text-muted-foreground">Current Fitness</h4>
                      <p className="font-medium">{playerData.privateData.fitnessData.currentFitness}</p>
                    </div>
                    <div className="p-3 border rounded-md">
                      <h4 className="text-sm text-muted-foreground">Recent Injuries</h4>
                      <p className="font-medium">{playerData.privateData.fitnessData.recentInjuries}</p>
                    </div>
                    <div className="p-3 border rounded-md">
                      <h4 className="text-sm text-muted-foreground">Recovery Plan</h4>
                      <p className="font-medium">{playerData.privateData.fitnessData.recoveryPlan}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ) : (
          <TabsContent value="private" className="space-y-4">
            <Card>
              <CardContent className="p-8">
                <div className="flex flex-col items-center justify-center text-center space-y-4">
                  <div className="rounded-full bg-secondary p-3">
                    <Lock className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-medium">Private Player Analytics</h3>
                  <p className="text-muted-foreground max-w-md">
                    This section contains detailed performance analytics that are only visible to the player.
                  </p>
                  <Button asChild className="mt-2">
                    <Link href="/login">Login to View</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}
