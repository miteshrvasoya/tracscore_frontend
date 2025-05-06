"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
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
import {
  ArrowLeft,
  ArrowUpDown,
  ChevronDown,
  Edit,
  Eye,
  Filter,
  MoreHorizontal,
  Search,
  Trash2,
  UserPlus,
} from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"

export default function PlayerManagementPage() {
  const { isAdmin } = useAuth()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [sortColumn, setSortColumn] = useState("name")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")

  // Mock players data
  const players = [
    {
      id: "virat",
      name: "Virat Kohli",
      fullName: "Virat Kohli",
      dob: "1988-11-05",
      age: 36,
      country: "India",
      countryCode: "IND",
      role: "Batsman",
      battingStyle: "Right-handed",
      bowlingStyle: "Right-arm medium",
      team: "India",
      stats: {
        matches: 508,
        runs: 25834,
        wickets: 0,
        average: 53.4,
        strikeRate: 94.7,
        centuries: 74,
      },
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: "rohit",
      name: "Rohit Sharma",
      fullName: "Rohit Gurunath Sharma",
      dob: "1987-04-30",
      age: 37,
      country: "India",
      countryCode: "IND",
      role: "Batsman",
      battingStyle: "Right-handed",
      bowlingStyle: "Right-arm off break",
      team: "India",
      stats: {
        matches: 492,
        runs: 18750,
        wickets: 0,
        average: 48.2,
        strikeRate: 90.3,
        centuries: 45,
      },
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: "bumrah",
      name: "Jasprit Bumrah",
      fullName: "Jasprit Jasbirsingh Bumrah",
      dob: "1993-12-06",
      age: 31,
      country: "India",
      countryCode: "IND",
      role: "Bowler",
      battingStyle: "Right-handed",
      bowlingStyle: "Right-arm fast",
      team: "India",
      stats: {
        matches: 186,
        runs: 352,
        wickets: 342,
        average: 21.8,
        economy: 4.5,
        fiveWickets: 12,
      },
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: "smith",
      name: "Steve Smith",
      fullName: "Steven Peter Devereux Smith",
      dob: "1989-06-02",
      age: 35,
      country: "Australia",
      countryCode: "AUS",
      role: "Batsman",
      battingStyle: "Right-handed",
      bowlingStyle: "Right-arm leg break",
      team: "Australia",
      stats: {
        matches: 432,
        runs: 18432,
        wickets: 28,
        average: 51.2,
        strikeRate: 86.4,
        centuries: 42,
      },
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: "cummins",
      name: "Pat Cummins",
      fullName: "Patrick James Cummins",
      dob: "1993-05-08",
      age: 31,
      country: "Australia",
      countryCode: "AUS",
      role: "Bowler",
      battingStyle: "Right-handed",
      bowlingStyle: "Right-arm fast",
      team: "Australia",
      stats: {
        matches: 214,
        runs: 1842,
        wickets: 412,
        average: 22.6,
        economy: 4.8,
        fiveWickets: 14,
      },
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: "root",
      name: "Joe Root",
      fullName: "Joseph Edward Root",
      dob: "1990-12-30",
      age: 34,
      country: "England",
      countryCode: "ENG",
      role: "Batsman",
      battingStyle: "Right-handed",
      bowlingStyle: "Right-arm off break",
      team: "England",
      stats: {
        matches: 398,
        runs: 19842,
        wickets: 42,
        average: 49.8,
        strikeRate: 87.2,
        centuries: 38,
      },
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: "stokes",
      name: "Ben Stokes",
      fullName: "Benjamin Andrew Stokes",
      dob: "1991-06-04",
      age: 33,
      country: "England",
      countryCode: "ENG",
      role: "All-rounder",
      battingStyle: "Left-handed",
      bowlingStyle: "Right-arm fast-medium",
      team: "England",
      stats: {
        matches: 312,
        runs: 8432,
        wickets: 248,
        average: 38.4,
        strikeRate: 94.8,
        centuries: 14,
      },
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      id: "williamson",
      name: "Kane Williamson",
      fullName: "Kane Stuart Williamson",
      dob: "1990-08-08",
      age: 34,
      country: "New Zealand",
      countryCode: "NZ",
      role: "Batsman",
      battingStyle: "Right-handed",
      bowlingStyle: "Right-arm off break",
      team: "New Zealand",
      stats: {
        matches: 378,
        runs: 16842,
        wickets: 12,
        average: 47.6,
        strikeRate: 82.4,
        centuries: 32,
      },
      image: "/placeholder.svg?height=200&width=200",
    },
  ]

  // Filter players based on search query
  const filteredPlayers = players.filter(
    (player) =>
      player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.role.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Sort players based on column and direction
  const sortedPlayers = [...filteredPlayers].sort((a, b) => {
    if (sortColumn === "name") {
      return sortDirection === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    } else if (sortColumn === "country") {
      return sortDirection === "asc" ? a.country.localeCompare(b.country) : b.country.localeCompare(a.country)
    } else if (sortColumn === "age") {
      return sortDirection === "asc" ? a.age - b.age : b.age - a.age
    } else if (sortColumn === "matches") {
      return sortDirection === "asc" ? a.stats.matches - b.stats.matches : b.stats.matches - a.stats.matches
    }
    return 0
  })

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortColumn(column)
      setSortDirection("asc")
    }
  }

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
          <h1 className="text-2xl font-bold">Player Management</h1>
        </div>
        <Button className="bg-cricket-green-600 hover:bg-cricket-green-700" asChild>
          <Link href="/admin/players/create">
            <UserPlus className="mr-2 h-4 w-4" /> Create Player
          </Link>
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search players..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" /> Filter <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Filter By</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-xs">By Role</DropdownMenuLabel>
            <DropdownMenuItem>Batsman</DropdownMenuItem>
            <DropdownMenuItem>Bowler</DropdownMenuItem>
            <DropdownMenuItem>All-rounder</DropdownMenuItem>
            <DropdownMenuItem>Wicketkeeper</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-xs">By Country</DropdownMenuLabel>
            <DropdownMenuItem>India</DropdownMenuItem>
            <DropdownMenuItem>Australia</DropdownMenuItem>
            <DropdownMenuItem>England</DropdownMenuItem>
            <DropdownMenuItem>All Countries</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Tabs defaultValue="list" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="grid">Grid View</TabsTrigger>
        </TabsList>

        <TabsContent value="list">
          <Card>
            <CardHeader>
              <CardTitle>All Players</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[250px] cursor-pointer" onClick={() => handleSort("name")}>
                      <div className="flex items-center">
                        Name
                        {sortColumn === "name" && (
                          <ArrowUpDown className={`ml-2 h-4 w-4 ${sortDirection === "desc" ? "rotate-180" : ""}`} />
                        )}
                      </div>
                    </TableHead>
                    <TableHead className="cursor-pointer" onClick={() => handleSort("country")}>
                      <div className="flex items-center">
                        Country
                        {sortColumn === "country" && (
                          <ArrowUpDown className={`ml-2 h-4 w-4 ${sortDirection === "desc" ? "rotate-180" : ""}`} />
                        )}
                      </div>
                    </TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead className="cursor-pointer" onClick={() => handleSort("age")}>
                      <div className="flex items-center">
                        Age
                        {sortColumn === "age" && (
                          <ArrowUpDown className={`ml-2 h-4 w-4 ${sortDirection === "desc" ? "rotate-180" : ""}`} />
                        )}
                      </div>
                    </TableHead>
                    <TableHead>Batting Style</TableHead>
                    <TableHead>Bowling Style</TableHead>
                    <TableHead className="cursor-pointer" onClick={() => handleSort("matches")}>
                      <div className="flex items-center">
                        Matches
                        {sortColumn === "matches" && (
                          <ArrowUpDown className={`ml-2 h-4 w-4 ${sortDirection === "desc" ? "rotate-180" : ""}`} />
                        )}
                      </div>
                    </TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedPlayers.map((player) => (
                    <TableRow key={player.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <div className="relative w-8 h-8 rounded-full overflow-hidden">
                            <Image
                              src={player.image || "/placeholder.svg"}
                              alt={player.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <span>{player.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-xs">
                            {player.countryCode}
                          </div>
                          <span>{player.country}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{player.role}</Badge>
                      </TableCell>
                      <TableCell>{player.age}</TableCell>
                      <TableCell>{player.battingStyle}</TableCell>
                      <TableCell>{player.bowlingStyle}</TableCell>
                      <TableCell>{player.stats.matches}</TableCell>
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
                              <Link href={`/profile`}>
                                <Eye className="mr-2 h-4 w-4" /> View Profile
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/admin/players/${player.id}/edit`}>
                                <Edit className="mr-2 h-4 w-4" /> Edit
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

        <TabsContent value="grid">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {sortedPlayers.map((player) => (
              <Card key={player.id} className="overflow-hidden">
                <div className="relative h-40 bg-gradient-to-r from-cricket-green-900 to-slate-900">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-white">
                      <Image src={player.image || "/placeholder.svg"} alt={player.name} fill className="object-cover" />
                    </div>
                  </div>
                </div>
                <CardContent className="pt-4">
                  <div className="text-center mb-4">
                    <h3 className="text-xl font-bold">{player.name}</h3>
                    <div className="flex items-center justify-center gap-2 mt-1">
                      <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
                        <span className="text-xs font-bold">{player.countryCode}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{player.country}</span>
                    </div>
                    <Badge className="mt-2">{player.role}</Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Age:</span>
                      <span>{player.age}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Matches:</span>
                      <span>{player.stats.matches}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Batting:</span>
                      <span>{player.battingStyle}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bowling:</span>
                      <span>{player.bowlingStyle.split("-")[2] || player.bowlingStyle}</span>
                    </div>
                  </div>

                  <div className="flex justify-between mt-4">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/profile`}>
                        <Eye className="mr-2 h-4 w-4" /> View
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/admin/players/${player.id}/edit`}>
                        <Edit className="mr-2 h-4 w-4" /> Edit
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
