"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus, Filter, ChevronDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { fetchPlayers, fetchBatsmen, fetchBowlers, fetchAllRounders } from "@/services/playerService"
import { LoaderPage } from "@/components/ui/loader"

export default function PlayersPage() {
  const [players, setPlayers] = useState<any[]>([])
  const [filteredPlayers, setFilteredPlayers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState<string | null>(null)
  const [countryFilter, setCountryFilter] = useState<string | null>(null)

  useEffect(() => {
    const loadPlayers = async () => {
      try {
        setLoading(true)
        let playersData

        // Filter by role if specified
        if (roleFilter === "Batsman") {
          playersData = await fetchBatsmen()
        } else if (roleFilter === "Bowler") {
          playersData = await fetchBowlers()
        } else if (roleFilter === "All-rounder") {
          playersData = await fetchAllRounders()
        } else {
          playersData = await fetchPlayers()
        }

        // Set all players
        setPlayers(playersData)

        // Apply additional filtering (country, search)
        applyFilters(playersData, searchQuery, countryFilter)

        setError(null)
      } catch (err) {
        console.error("Error loading players:", err)
        setError("Failed to load players. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    loadPlayers()
  }, [roleFilter])

  // Apply filters (search, country) to players
  const applyFilters = (playersList: any[], search: string, country: string | null) => {
    let filtered = [...playersList]

    // Apply search filter
    if (search) {
      filtered = filtered.filter(
        (player) =>
          player.name.toLowerCase().includes(search.toLowerCase()) ||
          player.country.toLowerCase().includes(search.toLowerCase()) ||
          player.role.toLowerCase().includes(search.toLowerCase()),
      )
    }

    // Apply country filter
    if (country) {
      filtered = filtered.filter((player) => player.country === country)
    }

    setFilteredPlayers(filtered)
  }

  // Handle search input change
  useEffect(() => {
    applyFilters(players, searchQuery, countryFilter)
  }, [searchQuery, countryFilter, players])

  // Handle country filter change
  const handleCountryFilter = (country: string | null) => {
    setCountryFilter(country)
  }

  // Handle role filter change
  const handleRoleFilter = (role: string | null) => {
    setRoleFilter(role)
  }

  if (loading) {
    return <LoaderPage text="Loading players..." />
  }

  if (error) {
    return (
      <div className="container py-6 text-center">
        <p className="text-red-500 mb-4">{error}</p>
        <button
          className="bg-cricket-green-600 hover:bg-cricket-green-700 text-white px-4 py-2 rounded"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    )
  }

  // Get unique countries for filtering
  const countries = Array.from(new Set(players.map((player) => player.country)))

  return (
    <div className="container py-6 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Players</h1>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search players..."
              className="w-full sm:w-[250px] pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-1">
                <Filter size={16} /> Filter <ChevronDown size={14} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Filter Players</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuLabel className="text-xs">By Role</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => handleRoleFilter("Batsman")}>Batsman</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleRoleFilter("Bowler")}>Bowler</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleRoleFilter("All-rounder")}>All-rounder</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleRoleFilter("Wicketkeeper")}>Wicketkeeper</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleRoleFilter(null)}>All Roles</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuLabel className="text-xs">By Country</DropdownMenuLabel>
                {countries.map((country) => (
                  <DropdownMenuItem key={country} onClick={() => handleCountryFilter(country as string)}>
                    {country}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuItem onClick={() => handleCountryFilter(null)}>All Countries</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button className="bg-cricket-green-600 hover:bg-cricket-green-700" asChild>
            <Link href="/admin/players/create">
              <Plus className="mr-2 h-4 w-4" /> Add Player
            </Link>
          </Button>
        </div>
      </div>

      {filteredPlayers.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-muted-foreground">No players found matching your filters.</p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery("")
              setRoleFilter(null)
              setCountryFilter(null)
            }}
            className="mt-4"
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredPlayers.map((player) => (
            <Link href={`/profile/${player.id}`} key={player.id} className="block">
              <Card className="card-hover h-full transition-all">
                <CardContent className="p-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative w-24 h-24 rounded-full overflow-hidden mb-4">
                      <Image src={player.image || "/placeholder.svg"} alt={player.name} fill className="object-cover" />
                    </div>

                    <Badge className="mb-2">{player.role}</Badge>

                    <h2 className="text-xl font-bold mb-1">{player.name}</h2>

                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
                        <span className="text-xs font-bold">{player.countryCode}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{player.country}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 w-full">
                      {player.role === "Batsman" || player.role === "All-rounder" || player.role === "Wicketkeeper" ? (
                        <>
                          <div className="bg-secondary rounded p-2 text-center">
                            <div className="text-lg font-bold">{player.stats.runs}</div>
                            <div className="text-xs text-muted-foreground">Runs</div>
                          </div>
                          <div className="bg-secondary rounded p-2 text-center">
                            <div className="text-lg font-bold">{player.stats.average}</div>
                            <div className="text-xs text-muted-foreground">Average</div>
                          </div>
                          <div className="bg-secondary rounded p-2 text-center">
                            <div className="text-lg font-bold">{player.stats.centuries}</div>
                            <div className="text-xs text-muted-foreground">100s</div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="bg-secondary rounded p-2 text-center">
                            <div className="text-lg font-bold">{player.stats.wickets}</div>
                            <div className="text-xs text-muted-foreground">Wickets</div>
                          </div>
                          <div className="bg-secondary rounded p-2 text-center">
                            <div className="text-lg font-bold">{player.stats.average}</div>
                            <div className="text-xs text-muted-foreground">Average</div>
                          </div>
                          <div className="bg-secondary rounded p-2 text-center">
                            <div className="text-lg font-bold">{player.stats.economy}</div>
                            <div className="text-xs text-muted-foreground">Economy</div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
