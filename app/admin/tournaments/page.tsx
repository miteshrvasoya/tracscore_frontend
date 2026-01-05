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
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black tracking-tight mb-2 uppercase italic">Tournaments</h1>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-[10px]">Registry and scheduling</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-2xl px-6 py-6 shadow-lg shadow-primary/20 transition-all hover:scale-105" asChild>
          <Link href="/admin/tournaments/create">
            <Plus className="mr-2 h-5 w-5" /> Create New League
          </Link>
        </Button>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4 bg-card/30 backdrop-blur-md p-4 rounded-3xl border border-border/50">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            type="search"
            placeholder="Quick search tournaments..."
            className="pl-12 bg-secondary/50 border-border/50 rounded-2xl h-12 focus:ring-1 focus:ring-primary/20 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="h-12 px-6 rounded-2xl border-border/50 font-bold hover:bg-secondary">
              Filter Options <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="rounded-2xl p-2 min-w-[200px]">
            <DropdownMenuLabel className="font-bold text-[10px] uppercase tracking-widest px-3 py-2">Status</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="rounded-xl px-3 py-2">All Tournaments</DropdownMenuItem>
            <DropdownMenuItem className="rounded-xl px-3 py-2">Active</DropdownMenuItem>
            <DropdownMenuItem className="rounded-xl px-3 py-2">Upcoming</DropdownMenuItem>
            <DropdownMenuItem className="rounded-xl px-3 py-2">Completed</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-secondary/50 p-1 rounded-2xl mb-8 flex-wrap h-auto">
          <TabsTrigger value="all" className="rounded-xl px-6 py-2.5 font-bold data-[state=active]:bg-card data-[state=active]:shadow-sm">All Leagues</TabsTrigger>
          <TabsTrigger value="active" className="rounded-xl px-6 py-2.5 font-bold data-[state=active]:bg-card data-[state=active]:shadow-sm">
            Active
            <Badge className="ml-2 bg-emerald-500/20 text-emerald-500 border-emerald-500/20">{tournaments.filter((t) => t.status === "Active").length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="upcoming" className="rounded-xl px-6 py-2.5 font-bold data-[state=active]:bg-card data-[state=active]:shadow-sm">
            Upcoming
            <Badge className="ml-2 bg-blue-500/20 text-blue-500 border-blue-500/20">{tournaments.filter((t) => t.status === "Upcoming").length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="completed" className="rounded-xl px-6 py-2.5 font-bold data-[state=active]:bg-card data-[state=active]:shadow-sm">
            Historical
            <Badge className="ml-2 bg-slate-500/20 text-slate-500 border-slate-500/20">{tournaments.filter((t) => t.status === "Completed").length}</Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="focus-visible:outline-none">
          <Card className="border-border/50 bg-card/30 backdrop-blur-md rounded-3xl overflow-hidden shadow-xl shadow-black/5">
            <CardHeader className="p-8 pb-0">
              <CardTitle className="text-xl font-black italic tracking-tighter uppercase">Comprehensive Registry</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <Table>
                <TableHeader>
                  <TableRow className="border-border/50 hover:bg-transparent">
                    <TableHead className="uppercase font-bold text-[10px] tracking-widest text-muted-foreground h-12">Name</TableHead>
                    <TableHead className="uppercase font-bold text-[10px] tracking-widest text-muted-foreground h-12">Format</TableHead>
                    <TableHead className="uppercase font-bold text-[10px] tracking-widest text-muted-foreground h-12">Timeline</TableHead>
                    <TableHead className="uppercase font-bold text-[10px] tracking-widest text-muted-foreground h-12">Status</TableHead>
                    <TableHead className="uppercase font-bold text-[10px] tracking-widest text-muted-foreground h-12">Progress</TableHead>
                    <TableHead className="uppercase font-bold text-[10px] tracking-widest text-muted-foreground h-12 text-right">Actions</TableHead>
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
