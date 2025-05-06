import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, Clock, Edit, MapPin, Plus, Shield } from "lucide-react"

export default function TournamentDetails({ params }: { params: { id: string } }) {
  // In a real app, you would fetch tournament data based on the ID
  const tournamentId = params.id

  // For demo purposes, we'll use hardcoded data for tournament ID 1
  const tournamentData = {
    id: 1,
    name: "ICC Cricket World Cup 2025",
    type: "ODI",
    startDate: "Feb 15, 2025",
    endDate: "Apr 10, 2025",
    location: "India",
    teams: 10,
    status: "Group Stage",
    description:
      "The ICC Cricket World Cup is the international championship of One Day International cricket. The event is organized by the International Cricket Council (ICC), with preliminary qualification rounds leading up to a finals tournament.",
    matches: [
      {
        id: 1,
        team1: "India",
        team1Code: "IND",
        team2: "Australia",
        team2Code: "AUS",
        date: "Today",
        time: "14:30 IST",
        venue: "Melbourne Cricket Ground",
        status: "Live",
        score1: "245/6",
        score2: "Yet to bat",
        overs: "32.4",
      },
      {
        id: 12,
        team1: "England",
        team1Code: "ENG",
        team2: "South Africa",
        team2Code: "SA",
        date: "Tomorrow",
        time: "19:00 IST",
        venue: "The Oval, London",
        status: "Upcoming",
      },
      {
        id: 8,
        team1: "Pakistan",
        team1Code: "PAK",
        team2: "New Zealand",
        team2Code: "NZ",
        date: "Mar 21, 2025",
        time: "14:30 IST",
        venue: "Gaddafi Stadium, Lahore",
        status: "Upcoming",
      },
      {
        id: 5,
        team1: "West Indies",
        team1Code: "WI",
        team2: "Sri Lanka",
        team2Code: "SL",
        date: "Yesterday",
        time: "Final",
        venue: "Kensington Oval, Barbados",
        status: "Completed",
        score1: "302/8",
        score2: "289/10",
        result: "West Indies won by 13 runs",
      },
    ],
    standings: [
      { position: 1, team: "India", teamCode: "IND", played: 3, won: 3, lost: 0, points: 6, nrr: "+1.258" },
      { position: 2, team: "Australia", teamCode: "AUS", played: 3, won: 2, lost: 1, points: 4, nrr: "+0.986" },
      { position: 3, team: "England", teamCode: "ENG", played: 2, won: 2, lost: 0, points: 4, nrr: "+0.752" },
      { position: 4, team: "New Zealand", teamCode: "NZ", played: 3, won: 2, lost: 1, points: 4, nrr: "+0.325" },
      { position: 5, team: "South Africa", teamCode: "SA", played: 2, won: 1, lost: 1, points: 2, nrr: "+0.124" },
      { position: 6, team: "West Indies", teamCode: "WI", played: 3, won: 1, lost: 2, points: 2, nrr: "-0.156" },
      { position: 7, team: "Pakistan", teamCode: "PAK", played: 2, won: 1, lost: 1, points: 2, nrr: "-0.258" },
      { position: 8, team: "Sri Lanka", teamCode: "SL", played: 3, won: 0, lost: 3, points: 0, nrr: "-0.986" },
      { position: 9, team: "Bangladesh", teamCode: "BAN", played: 2, won: 0, lost: 2, points: 0, nrr: "-1.125" },
      { position: 10, team: "Afghanistan", teamCode: "AFG", played: 3, won: 0, lost: 3, points: 0, nrr: "-1.458" },
    ],
  }

  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" asChild>
          <Link href="/tournaments" className="flex items-center gap-2">
            <ArrowLeft size={16} />
            Back to Tournaments
          </Link>
        </Button>
      </div>

      {/* Tournament Header */}
      <div className="relative h-48 md:h-64 rounded-lg overflow-hidden">
        <Image src="/placeholder.svg?height=500&width=1200" alt={tournamentData.name} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <Badge className="mb-2 bg-cricket-green-600">{tournamentData.type}</Badge>
              <h1 className="text-2xl md:text-3xl font-bold text-white">{tournamentData.name}</h1>
              <div className="flex flex-wrap gap-4 mt-2 text-gray-300 text-sm">
                <div className="flex items-center gap-1">
                  <Calendar size={16} />
                  <span>
                    {tournamentData.startDate} - {tournamentData.endDate}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={16} />
                  <span>{tournamentData.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Shield size={16} />
                  <span>{tournamentData.teams} Teams</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button className="bg-cricket-green-600 hover:bg-cricket-green-700" asChild>
                <Link href={`/tournaments/${tournamentId}/matches/create`}>
                  <Plus className="mr-2 h-4 w-4" /> Create Match
                </Link>
              </Button>
              <Button variant="outline">
                <Edit className="mr-2 h-4 w-4" /> Edit Tournament
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Tournament Description */}
          <Card>
            <CardHeader>
              <CardTitle>About Tournament</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{tournamentData.description}</p>
            </CardContent>
          </Card>

          {/* Tournament Matches */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Matches</CardTitle>
              <div className="flex gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/tournaments/${tournamentId}/matches`}>View All Matches</Link>
                </Button>
                <Button asChild size="sm" className="bg-cricket-green-600 hover:bg-cricket-green-700">
                  <Link href={`/tournaments/${tournamentId}/matches/create`}>
                    <Plus className="mr-1 h-4 w-4" /> Add Match
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {tournamentData.matches.map((match) => (
                  <Link href={`/matches/${match.id}`} key={match.id} className="block">
                    <div className="border rounded-lg overflow-hidden hover:border-primary transition-colors">
                      <div className="bg-secondary/30 p-3 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          <span className="text-sm">{match.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={16} />
                          <span className="text-sm">{match.time}</span>
                        </div>
                        {match.status === "Live" && <Badge className="bg-red-500">LIVE</Badge>}
                        {match.status === "Upcoming" && <Badge variant="outline">Upcoming</Badge>}
                        {match.status === "Completed" && (
                          <Badge variant="outline" className="bg-gray-500">
                            Completed
                          </Badge>
                        )}
                      </div>
                      <div className="p-4">
                        <div className="flex flex-col gap-4">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                                <span className="font-bold">{match.team1Code}</span>
                              </div>
                              <span className="font-medium">{match.team1}</span>
                            </div>

                            {match.score1 && (
                              <div className="flex items-center">
                                <span className="text-lg font-bold">{match.score1}</span>
                              </div>
                            )}
                          </div>

                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                                <span className="font-bold">{match.team2Code}</span>
                              </div>
                              <span className="font-medium">{match.team2}</span>
                            </div>

                            {match.score2 && (
                              <div className="flex items-center">
                                <span className="text-lg font-bold">{match.score2}</span>
                              </div>
                            )}
                          </div>

                          {match.result && (
                            <div className="text-sm text-muted-foreground">
                              <p>{match.result}</p>
                            </div>
                          )}

                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <MapPin size={14} />
                            <span>{match.venue}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Tournament Status */}
          <Card>
            <CardHeader>
              <CardTitle>Tournament Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Current Stage:</span>
                  <Badge>{tournamentData.status}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Matches Played:</span>
                  <span>24 of 48</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Current Leaders:</span>
                  <span>India, Australia</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Next Match:</span>
                  <span>Tomorrow, 19:00 IST</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tournament Standings */}
          <Card>
            <CardHeader>
              <CardTitle>Standings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 px-2">#</th>
                      <th className="text-left py-2 px-2">Team</th>
                      <th className="text-center py-2 px-2">P</th>
                      <th className="text-center py-2 px-2">W</th>
                      <th className="text-center py-2 px-2">L</th>
                      <th className="text-center py-2 px-2">Pts</th>
                      <th className="text-center py-2 px-2">NRR</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {tournamentData.standings.map((team) => (
                      <tr key={team.teamCode} className={team.position <= 4 ? "bg-secondary/20" : ""}>
                        <td className="py-2 px-2">{team.position}</td>
                        <td className="py-2 px-2">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-xs">
                              {team.teamCode}
                            </div>
                            <span>{team.team}</span>
                          </div>
                        </td>
                        <td className="text-center py-2 px-2">{team.played}</td>
                        <td className="text-center py-2 px-2">{team.won}</td>
                        <td className="text-center py-2 px-2">{team.lost}</td>
                        <td className="text-center py-2 px-2 font-bold">{team.points}</td>
                        <td className="text-center py-2 px-2">{team.nrr}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 text-xs text-muted-foreground">
                <p>Top 4 teams qualify for semi-finals</p>
              </div>
            </CardContent>
          </Card>

          {/* Tournament Teams */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Teams</CardTitle>
              <Button asChild variant="outline" size="sm">
                <Link href={`/tournaments/${tournamentId}/teams`}>View All Teams</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {tournamentData.standings.slice(0, 6).map((team) => (
                  <Link href={`/teams/${team.teamCode.toLowerCase()}`} key={team.teamCode} className="block">
                    <div className="border rounded-md p-3 hover:border-primary transition-colors">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                          <span className="text-xs font-bold">{team.teamCode}</span>
                        </div>
                        <span className="text-sm font-medium">{team.team}</span>
                      </div>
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
