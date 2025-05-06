"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Calendar, ChevronDown, Edit, Eye, MoreHorizontal, Plus, Search, Trash2, Trophy } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function TournamentManagementPage() {
  const [searchQuery, setSearchQuery] = useState("")

  // Mock tournaments data
  const tournaments = [
    {
      id: 1,
      name: "ICC Cricket World Cup 2025",
      type: "ODI",
      startDate: "Feb 15, 2025",
      endDate: "Apr 10, 2025",
      location: "India",
      teams: 10,
      status: "Active",
      matches: 48,
      matchesCompleted: 24,
    },
    {
      id: 2,
      name: "Indian Premier League 2025",
      type: "T20",
      startDate: "Mar 10, 2025",
      endDate: "May 25, 2025",
      location: "India",
      teams: 10,
      status: "Active",
      matches: 74,
      matchesCompleted: 32,
    },
    {
      id: 3,
      name: "The Ashes 2025",
      type: "Test",
      startDate: "Jan 5, 2025",
      endDate: "Mar 5, 2025",
      location: "Australia",
      teams: 2,
      status: "Active",
      matches: 5,
      matchesCompleted: 3,
    },
    {
      id: 4,
      name: "ICC T20 World Cup 2026",
      type: "T20",
      startDate: "Oct 15, 2026",
      endDate: "Nov 20, 2026",
      location: "South Africa & Zimbabwe",
      teams: 16,
      status: "Upcoming",
      matches: 45,
      matchesCompleted: 0,
    },
    {
      id: 5,
      name: "Asia Cup 2025",
      type: "ODI",
      startDate: "Sep 10, 2025",
      endDate: "Sep 30, 2025",
      location: "Sri Lanka",
      teams: 6,
      status: "Upcoming",
      matches: 13,
      matchesCompleted: 0,
    },
    {
      id: 6,
      name: "World Test Championship 2023-25",
      type: "Test",
      startDate: "Jun 2023",
      endDate: "Jan 2025",
      location: "Multiple Venues",
      teams: 9,
      status: "Completed",
      matches: 72,
      matchesCompleted: 72,
    },
    {
      id: 7,
      name: "ICC T20 World Cup 2024",
      type: "T20",
      startDate: "Jun 1, 2024",
      endDate: "Jun 29, 2024",
      location: "West Indies & USA",
      teams: 20,
      status: "Completed",
      matches: 55,
      matchesCompleted: 55,
    },
  ]

  // Filter tournaments based on search query
  const filteredTournaments = tournaments.filter(
    (tournament) =>
      tournament.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tournament.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tournament.location.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Tournament Management</h1>
        <Button className="bg-cricket-green-600 hover:bg-cricket-green-700" asChild>
          <Link href="/admin/tournaments/create">
            <Plus className="mr-2 h-4 w-4" /> Create Tournament
          </Link>
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search tournaments..."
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
            <DropdownMenuItem>All Tournaments</DropdownMenuItem>
            <DropdownMenuItem>Active Tournaments</DropdownMenuItem>
            <DropdownMenuItem>Upcoming Tournaments</DropdownMenuItem>
            <DropdownMenuItem>Completed Tournaments</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Tournament Type</DropdownMenuLabel>
            <DropdownMenuItem>ODI</DropdownMenuItem>
            <DropdownMenuItem>T20</DropdownMenuItem>
            <DropdownMenuItem>Test</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="all">All Tournaments</TabsTrigger>
          <TabsTrigger value="active">
            Active
            <Badge className="ml-2 bg-green-500">{tournaments.filter((t) => t.status === "Active").length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="upcoming">
            Upcoming
            <Badge className="ml-2">{tournaments.filter((t) => t.status === "Upcoming").length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed
            <Badge className="ml-2 bg-gray-500">{tournaments.filter((t) => t.status === "Completed").length}</Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card>
            <CardHeader>
              <CardTitle>All Tournaments</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Dates</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Teams</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTournaments.map((tournament) => (
                    <TableRow key={tournament.id}>
                      <TableCell className="font-medium">{tournament.name}</TableCell>
                      <TableCell>{tournament.type}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>
                            {tournament.startDate} - {tournament.endDate}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>{tournament.location}</TableCell>
                      <TableCell>{tournament.teams}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            tournament.status === "Active"
                              ? "bg-green-500"
                              : tournament.status === "Upcoming"
                                ? "bg-blue-500"
                                : "bg-gray-500"
                          }
                        >
                          {tournament.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-secondary rounded-full h-2.5">
                            <div
                              className="bg-cricket-green-600 h-2.5 rounded-full"
                              style={{
                                width: `${Math.round((tournament.matchesCompleted / tournament.matches) * 100)}%`,
                              }}
                            ></div>
                          </div>
                          <span className="text-xs whitespace-nowrap">
                            {tournament.matchesCompleted}/{tournament.matches}
                          </span>
                        </div>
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
                              <Link href={`/tournaments/${tournament.id}`}>
                                <Eye className="mr-2 h-4 w-4" /> View
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/admin/tournaments/${tournament.id}/edit`}>
                                <Edit className="mr-2 h-4 w-4" /> Edit
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/admin/tournaments/${tournament.id}/matches`}>
                                <Trophy className="mr-2 h-4 w-4" /> Manage Matches
                              </Link>
                            </DropdownMenuItem>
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
        </TabsContent>

        <TabsContent value="active">
          <Card>
            <CardHeader>
              <CardTitle>Active Tournaments</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Dates</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Teams</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTournaments
                    .filter((t) => t.status === "Active")
                    .map((tournament) => (
                      <TableRow key={tournament.id}>
                        <TableCell className="font-medium">{tournament.name}</TableCell>
                        <TableCell>{tournament.type}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            <span>
                              {tournament.startDate} - {tournament.endDate}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>{tournament.location}</TableCell>
                        <TableCell>{tournament.teams}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-full bg-secondary rounded-full h-2.5">
                              <div
                                className="bg-cricket-green-600 h-2.5 rounded-full"
                                style={{
                                  width: `${Math.round((tournament.matchesCompleted / tournament.matches) * 100)}%`,
                                }}
                              ></div>
                            </div>
                            <span className="text-xs whitespace-nowrap">
                              {tournament.matchesCompleted}/{tournament.matches}
                            </span>
                          </div>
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
                                <Link href={`/tournaments/${tournament.id}`}>
                                  <Eye className="mr-2 h-4 w-4" /> View
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                                <Link href={`/admin/tournaments/${tournament.id}/edit`}>
                                  <Edit className="mr-2 h-4 w-4" /> Edit
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                                <Link href={`/admin/tournaments/${tournament.id}/matches`}>
                                  <Trophy className="mr-2 h-4 w-4" /> Manage Matches
                                </Link>
                              </DropdownMenuItem>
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
        </TabsContent>

        <TabsContent value="upcoming">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Tournaments</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Dates</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Teams</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTournaments
                    .filter((t) => t.status === "Upcoming")
                    .map((tournament) => (
                      <TableRow key={tournament.id}>
                        <TableCell className="font-medium">{tournament.name}</TableCell>
                        <TableCell>{tournament.type}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            <span>
                              {tournament.startDate} - {tournament.endDate}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>{tournament.location}</TableCell>
                        <TableCell>{tournament.teams}</TableCell>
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
                                <Link href={`/tournaments/${tournament.id}`}>
                                  <Eye className="mr-2 h-4 w-4" /> View
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                                <Link href={`/admin/tournaments/${tournament.id}/edit`}>
                                  <Edit className="mr-2 h-4 w-4" /> Edit
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                                <Link href={`/admin/tournaments/${tournament.id}/matches`}>
                                  <Trophy className="mr-2 h-4 w-4" /> Manage Matches
                                </Link>
                              </DropdownMenuItem>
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
        </TabsContent>

        <TabsContent value="completed">
          <Card>
            <CardHeader>
              <CardTitle>Completed Tournaments</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Dates</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Teams</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTournaments
                    .filter((t) => t.status === "Completed")
                    .map((tournament) => (
                      <TableRow key={tournament.id}>
                        <TableCell className="font-medium">{tournament.name}</TableCell>
                        <TableCell>{tournament.type}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            <span>
                              {tournament.startDate} - {tournament.endDate}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>{tournament.location}</TableCell>
                        <TableCell>{tournament.teams}</TableCell>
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
                                <Link href={`/tournaments/${tournament.id}`}>
                                  <Eye className="mr-2 h-4 w-4" /> View
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                                <Link href={`/admin/tournaments/${tournament.id}/edit`}>
                                  <Edit className="mr-2 h-4 w-4" /> Edit
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                                <Link href={`/admin/tournaments/${tournament.id}/matches`}>
                                  <Trophy className="mr-2 h-4 w-4" /> View Matches
                                </Link>
                              </DropdownMenuItem>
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
        </TabsContent>
      </Tabs>
    </div>
  )
}
