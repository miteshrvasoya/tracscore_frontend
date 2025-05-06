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
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  Clock,
  Edit,
  Eye,
  MapPin,
  MoreHorizontal,
  Plus,
  Search,
  Trash2,
} from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function TournamentMatchesPage({ params }: { params: { id: string } }) {
  const tournamentId = params.id
  const [searchQuery, setSearchQuery] = useState("")

  // Mock tournament data
  const tournamentData = {
    id: tournamentId,
    name: "ICC Cricket World Cup 2025",
    type: "ODI",
  }

  // Mock matches data
  const matches = [
    {
      id: 1,
      team1: "India",
      team1Code: "IND",
      team2: "Australia",
      team2Code: "AUS",
      date: "2025-03-18",
      time: "14:30 IST",
      venue: "Melbourne Cricket Ground",
      status: "Live",
      score1: "245/6",
      score2: "Yet to bat",
      overs: "32.4",
      matchType: "Group Stage",
    },
    {
      id: 12,
      team1: "England",
      team1Code: "ENG",
      team2: "South Africa",
      team2Code: "SA",
      date: "2025-03-19",
      time: "19:00 IST",
      venue: "The Oval, London",
      status: "Upcoming",
      matchType: "Group Stage",
    },
    {
      id: 8,
      team1: "Pakistan",
      team1Code: "PAK",
      team2: "New Zealand",
      team2Code: "NZ",
      date: "2025-03-21",
      time: "14:30 IST",
      venue: "Gaddafi Stadium, Lahore",
      status: "Upcoming",
      matchType: "Group Stage",
    },
    {
      id: 5,
      team1: "West Indies",
      team1Code: "WI",
      team2: "Sri Lanka",
      team2Code: "SL",
      date: "2025-03-17",
      time: "10:30 IST",
      venue: "Kensington Oval, Barbados",
      status: "Completed",
      score1: "302/8",
      score2: "289/10",
      result: "West Indies won by 13 runs",
      matchType: "Group Stage",
    },
    {
      id: 20,
      team1: "Bangladesh",
      team1Code: "BAN",
      team2: "Afghanistan",
      team2Code: "AFG",
      date: "2025-03-22",
      time: "14:30 IST",
      venue: "Shere Bangla Stadium, Dhaka",
      status: "Upcoming",
      matchType: "Group Stage",
    },
    {
      id: 25,
      team1: "India",
      team1Code: "IND",
      team2: "England",
      team2Code: "ENG",
      date: "2025-03-25",
      time: "14:30 IST",
      venue: "Eden Gardens, Kolkata",
      status: "Upcoming",
      matchType: "Group Stage",
    },
  ]

  // Filter matches based on search query
  const filteredMatches = matches.filter(
    (match) =>
      match.team1.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.team2.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.matchType.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link href={`/admin/tournaments/${tournamentId}/edit`} className="flex items-center gap-2">
              <ArrowLeft size={16} />
              Back to Tournament
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Tournament Matches</h1>
          <Badge className="bg-cricket-green-600">{tournamentData.name}</Badge>
        </div>
        <Button className="bg-cricket-green-600 hover:bg-cricket-green-700" asChild>
          <Link href={`/tournaments/${tournamentId}/matches/create`}>
            <Plus className="mr-2 h-4 w-4" /> Create Match
          </Link>
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search matches..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Filter <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Filter By</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>All Matches</DropdownMenuItem>
            <DropdownMenuItem>Live Matches</DropdownMenuItem>
            <DropdownMenuItem>Upcoming Matches</DropdownMenuItem>
            <DropdownMenuItem>Completed Matches</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Match Type</DropdownMenuLabel>
            <DropdownMenuItem>Group Stage</DropdownMenuItem>
            <DropdownMenuItem>Quarter Finals</DropdownMenuItem>
            <DropdownMenuItem>Semi Finals</DropdownMenuItem>
            <DropdownMenuItem>Final</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Matches</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Teams</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Venue</TableHead>
                <TableHead>Match Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Score</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMatches.map((match) => (
                <TableRow key={match.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-xs">
                          {match.team1Code}
                        </div>
                        <span>{match.team1}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-xs">
                          {match.team2Code}
                        </div>
                        <span>{match.team2}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span className="text-sm">{match.date}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <Clock size={14} />
                        <span className="text-sm">{match.time}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      <span className="text-sm">{match.venue}</span>
                    </div>
                  </TableCell>
                  <TableCell>{match.matchType}</TableCell>
                  <TableCell>
                    <Badge
                      className={
                        match.status === "Live"
                          ? "bg-red-500"
                          : match.status === "Upcoming"
                            ? "bg-blue-500"
                            : "bg-gray-500"
                      }
                    >
                      {match.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {match.status === "Live" || match.status === "Completed" ? (
                      <div className="flex flex-col">
                        <span className="text-sm">{match.score1}</span>
                        <span className="text-sm">{match.score2}</span>
                        {match.result && <span className="text-xs text-muted-foreground mt-1">{match.result}</span>}
                      </div>
                    ) : (
                      <span className="text-sm text-muted-foreground">-</span>
                    )}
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
                          <Link href={`/matches/${match.id}`}>
                            <Eye className="mr-2 h-4 w-4" /> View
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/admin/matches/${match.id}/edit`}>
                            <Edit className="mr-2 h-4 w-4" /> Edit
                          </Link>
                        </DropdownMenuItem>
                        {match.status === "Live" && (
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/matches/score-update/${match.id}`}>
                              <Clock className="mr-2 h-4 w-4" /> Update Score
                            </Link>
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" /> Delete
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
