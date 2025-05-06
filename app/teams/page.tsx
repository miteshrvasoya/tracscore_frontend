import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, Trophy, Users } from "lucide-react"

export default function TeamsPage() {
  // Mock teams data
  const teams = [
    {
      id: "ind",
      name: "India",
      code: "IND",
      players: 25,
      tournaments: 3,
      rank: 1,
      captain: "Rohit Sharma",
      recentForm: ["W", "W", "W", "L", "W"],
    },
    {
      id: "aus",
      name: "Australia",
      code: "AUS",
      players: 23,
      tournaments: 3,
      rank: 2,
      captain: "Pat Cummins",
      recentForm: ["W", "W", "L", "W", "W"],
    },
    {
      id: "eng",
      name: "England",
      code: "ENG",
      players: 24,
      tournaments: 2,
      rank: 3,
      captain: "Jos Buttler",
      recentForm: ["W", "W", "W", "W", "L"],
    },
    {
      id: "nz",
      name: "New Zealand",
      code: "NZ",
      players: 22,
      tournaments: 2,
      rank: 4,
      captain: "Kane Williamson",
      recentForm: ["L", "W", "W", "L", "W"],
    },
    {
      id: "sa",
      name: "South Africa",
      code: "SA",
      players: 21,
      tournaments: 2,
      rank: 5,
      captain: "Temba Bavuma",
      recentForm: ["W", "L", "W", "W", "L"],
    },
    {
      id: "pak",
      name: "Pakistan",
      code: "PAK",
      players: 23,
      tournaments: 2,
      rank: 6,
      captain: "Babar Azam",
      recentForm: ["L", "W", "L", "W", "W"],
    },
    {
      id: "wi",
      name: "West Indies",
      code: "WI",
      players: 20,
      tournaments: 2,
      rank: 7,
      captain: "Shai Hope",
      recentForm: ["W", "L", "L", "W", "L"],
    },
    {
      id: "sl",
      name: "Sri Lanka",
      code: "SL",
      players: 22,
      tournaments: 2,
      rank: 8,
      captain: "Charith Asalanka",
      recentForm: ["L", "L", "W", "L", "W"],
    },
    {
      id: "ban",
      name: "Bangladesh",
      code: "BAN",
      players: 21,
      tournaments: 2,
      rank: 9,
      captain: "Najmul Hossain Shanto",
      recentForm: ["L", "L", "W", "L", "L"],
    },
    {
      id: "afg",
      name: "Afghanistan",
      code: "AFG",
      players: 20,
      tournaments: 2,
      rank: 10,
      captain: "Hashmatullah Shahidi",
      recentForm: ["W", "L", "L", "W", "L"],
    },
    {
      id: "mi",
      name: "Mumbai Indians",
      code: "MI",
      players: 25,
      tournaments: 1,
      rank: null,
      captain: "Rohit Sharma",
      recentForm: ["W", "W", "L", "W", "W"],
    },
    {
      id: "csk",
      name: "Chennai Super Kings",
      code: "CSK",
      players: 24,
      tournaments: 1,
      rank: null,
      captain: "MS Dhoni",
      recentForm: ["W", "L", "W", "W", "L"],
    },
  ]

  return (
    <div className="container py-6 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Teams</h1>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search teams..." className="w-full sm:w-[250px] pl-8" />
          </div>
          <Button className="bg-cricket-green-600 hover:bg-cricket-green-700">
            <Plus className="mr-2 h-4 w-4" /> Create Team
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {teams.map((team) => (
          <Link href={`/teams/${team.id}`} key={team.id} className="block">
            <Card className="card-hover h-full transition-all">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                      <span className="text-xl font-bold">{team.code}</span>
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">{team.name}</h2>
                      {team.rank && <Badge className="mt-1">Rank #{team.rank}</Badge>}
                    </div>
                  </div>

                  <div className="flex gap-1">
                    {team.recentForm.map((result, index) => (
                      <span
                        key={index}
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                          result === "W" ? "bg-cricket-green-600 text-white" : "bg-red-600 text-white"
                        }`}
                      >
                        {result}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-muted-foreground" />
                    <span className="text-sm">{team.players} Players</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Trophy size={16} className="text-muted-foreground" />
                    <span className="text-sm">{team.tournaments} Tournaments</span>
                  </div>
                </div>

                <div className="mt-4 text-sm">
                  <span className="text-muted-foreground">Captain:</span> {team.captain}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
