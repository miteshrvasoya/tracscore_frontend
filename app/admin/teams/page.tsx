"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ArrowLeft, Edit, Eye, MoreHorizontal, Plus, Search, Trash2, Users } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"

// Mock teams data
const teamsData = [
  {
    id: "ind",
    name: "India",
    code: "IND",
    players: 24,
    captain: "Rohit Sharma",
    coach: "Rahul Dravid",
    tournaments: 5,
    wins: 24,
    draws: 4,
    losses: 2,
    type: "International",
  },
  {
    id: "aus",
    name: "Australia",
    code: "AUS",
    players: 22,
    captain: "Pat Cummins",
    coach: "Andrew McDonald",
    tournaments: 4,
    wins: 20,
    draws: 6,
    losses: 4,
    type: "International",
  },
  {
    id: "eng",
    name: "England",
    code: "ENG",
    players: 21,
    captain: "Jos Buttler",
    coach: "Brendon McCullum",
    tournaments: 4,
    wins: 18,
    draws: 3,
    losses: 9,
    type: "International",
  },
  {
    id: "nz",
    name: "New Zealand",
    code: "NZ",
    players: 20,
    captain: "Kane Williamson",
    coach: "Gary Stead",
    tournaments: 3,
    wins: 15,
    draws: 5,
    losses: 10,
    type: "International",
  },
  {
    id: "sa",
    name: "South Africa",
    code: "SA",
    players: 19,
    captain: "Temba Bavuma",
    coach: "Rob Walter",
    tournaments: 3,
    wins: 14,
    draws: 4,
    losses: 12,
    type: "International",
  },
  {
    id: "mi",
    name: "Mumbai Indians",
    code: "MI",
    players: 25,
    captain: "Rohit Sharma",
    coach: "Mark Boucher",
    tournaments: 1,
    wins: 10,
    draws: 0,
    losses: 4,
    type: "Franchise",
  },
  {
    id: "csk",
    name: "Chennai Super Kings",
    code: "CSK",
    players: 24,
    captain: "MS Dhoni",
    coach: "Stephen Fleming",
    tournaments: 1,
    wins: 9,
    draws: 0,
    losses: 5,
    type: "Franchise",
  },
  {
    id: "rcb",
    name: "Royal Challengers Bangalore",
    code: "RCB",
    players: 23,
    captain: "Faf du Plessis",
    coach: "Andy Flower",
    tournaments: 1,
    wins: 7,
    draws: 0,
    losses: 7,
    type: "Franchise",
  },
]

export default function ManageTeamsPage() {
  const { isAdmin } = useAuth()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [teamType, setTeamType] = useState<string | null>(null)

  // Filter teams based on search query and team type
  const filteredTeams = teamsData.filter(
    (team) =>
      (team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        team.code.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (teamType === null || team.type === teamType),
  )

  if (!isAdmin) {
    router.push("/dashboard")
    return null
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link href="/admin/dashboard" className="flex items-center gap-2">
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Manage Teams</h1>
        </div>

        <Button className="bg-cricket-green-600 hover:bg-cricket-green-700" asChild>
          <Link href="/admin/teams/create">
            <Plus className="mr-2 h-4 w-4" /> Create Team
          </Link>
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search teams..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={teamType === null ? "default" : "outline"}
            size="sm"
            onClick={() => setTeamType(null)}
            className={teamType === null ? "bg-cricket-green-600 hover:bg-cricket-green-700" : ""}
          >
            All
          </Button>
          <Button
            variant={teamType === "International" ? "default" : "outline"}
            size="sm"
            onClick={() => setTeamType("International")}
            className={teamType === "International" ? "bg-cricket-green-600 hover:bg-cricket-green-700" : ""}
          >
            International
          </Button>
          <Button
            variant={teamType === "Franchise" ? "default" : "outline"}
            size="sm"
            onClick={() => setTeamType("Franchise")}
            className={teamType === "Franchise" ? "bg-cricket-green-600 hover:bg-cricket-green-700" : ""}
          >
            Franchise
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Teams</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Team</TableHead>
                <TableHead>Players</TableHead>
                <TableHead>Captain</TableHead>
                <TableHead>Coach</TableHead>
                <TableHead>Tournaments</TableHead>
                <TableHead>Record (W-D-L)</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTeams.map((team) => (
                <TableRow key={team.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                        <span className="text-xs font-bold">{team.code}</span>
                      </div>
                      <span>{team.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{team.players}</TableCell>
                  <TableCell>{team.captain}</TableCell>
                  <TableCell>{team.coach}</TableCell>
                  <TableCell>{team.tournaments}</TableCell>
                  <TableCell>{`${team.wins}-${team.draws}-${team.losses}`}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{team.type}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/teams/${team.id}`}>
                            <Eye className="mr-2 h-4 w-4" /> View Team
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/admin/teams/${team.id}/edit`}>
                            <Edit className="mr-2 h-4 w-4" /> Edit Team
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/admin/teams/${team.id}/players`}>
                            <Users className="mr-2 h-4 w-4" /> Manage Players
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" /> Delete Team
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
