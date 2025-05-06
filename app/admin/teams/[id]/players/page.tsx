"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Plus, Search, Trash2, UserPlus } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function ManageTeamPlayersPage({ params }: { params: { id: string } }) {
  const teamId = params.id
  const { isAdmin } = useAuth()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  // Mock team data
  const teamData = {
    id: teamId,
    name: teamId === "ind" ? "India" : teamId === "aus" ? "Australia" : "England",
    code: teamId === "ind" ? "IND" : teamId === "aus" ? "AUS" : "ENG",
    type: "International",
  }

  // Mock players data - already in team
  const teamPlayers = [
    {
      id: "virat",
      name: "Virat Kohli",
      role: "Batsman",
      battingStyle: "Right-handed",
      bowlingStyle: "Right-arm medium",
      image: "/placeholder.svg?height=200&width=200",
      isSelected: true,
    },
    {
      id: "rohit",
      name: "Rohit Sharma",
      role: "Batsman",
      battingStyle: "Right-handed",
      bowlingStyle: "Right-arm off break",
      image: "/placeholder.svg?height=200&width=200",
      isSelected: true,
    },
    {
      id: "bumrah",
      name: "Jasprit Bumrah",
      role: "Bowler",
      battingStyle: "Right-handed",
      bowlingStyle: "Right-arm fast",
      image: "/placeholder.svg?height=200&width=200",
      isSelected: true,
    },
  ]

  // Mock available players - not in team
  const availablePlayers = [
    {
      id: "pant",
      name: "Rishabh Pant",
      role: "Wicketkeeper",
      battingStyle: "Left-handed",
      bowlingStyle: "None",
      image: "/placeholder.svg?height=200&width=200",
      isSelected: false,
    },
    {
      id: "rahul",
      name: "KL Rahul",
      role: "Batsman",
      battingStyle: "Right-handed",
      bowlingStyle: "None",
      image: "/placeholder.svg?height=200&width=200",
      isSelected: false,
    },
    {
      id: "jadeja",
      name: "Ravindra Jadeja",
      role: "All-rounder",
      battingStyle: "Left-handed",
      bowlingStyle: "Left-arm orthodox",
      image: "/placeholder.svg?height=200&width=200",
      isSelected: false,
    },
    {
      id: "ashwin",
      name: "Ravichandran Ashwin",
      role: "All-rounder",
      battingStyle: "Right-handed",
      bowlingStyle: "Right-arm off break",
      image: "/placeholder.svg?height=200&width=200",
      isSelected: false,
    },
  ]

  // Combine and filter players based on search query
  const allPlayers = [...teamPlayers, ...availablePlayers].filter(
    (player) =>
      player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.role.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const [players, setPlayers] = useState(allPlayers)

  const togglePlayerSelection = (playerId: string) => {
    setPlayers(
      players.map((player) => (player.id === playerId ? { ...player, isSelected: !player.isSelected } : player)),
    )
  }

  const handleSaveChanges = () => {
    // In a real app, you would submit the updated player list to your API
    console.log("Updated players:", players)

    // Show success message
    setSuccessMessage("Team players updated successfully!")

    // Clear message after a delay
    setTimeout(() => {
      setSuccessMessage("")
    }, 3000)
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
            <Link href="/admin/teams" className="flex items-center gap-2">
              <ArrowLeft size={16} />
              Back to Teams
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Manage Team Players</h1>
        </div>

        <Button onClick={handleSaveChanges} className="bg-cricket-green-600 hover:bg-cricket-green-700">
          Save Changes
        </Button>
      </div>

      {successMessage && (
        <Alert className="bg-green-500/20 border-green-500">
          <AlertTitle>Success</AlertTitle>
          <AlertDescription>{successMessage}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Team: {teamData.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
              <span className="text-lg font-bold">{teamData.code}</span>
            </div>
            <div>
              <h2 className="text-xl font-bold">{teamData.name}</h2>
              <p className="text-sm text-muted-foreground">{teamData.type}</p>
            </div>
          </div>

          <div className="flex items-center justify-between mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search players..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button asChild>
              <Link href="/admin/players/create">
                <UserPlus className="mr-2 h-4 w-4" /> Add New Player
              </Link>
            </Button>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-4">Team Players ({players.filter((p) => p.isSelected).length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {players
                  .filter((player) => player.isSelected)
                  .map((player) => (
                    <div
                      key={player.id}
                      className="border rounded-md p-4 flex items-center justify-between hover:border-red-500 cursor-pointer"
                      onClick={() => togglePlayerSelection(player.id)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden">
                          <Image
                            src={player.image || "/placeholder.svg"}
                            alt={player.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium">{player.name}</p>
                          <p className="text-xs text-muted-foreground">{player.role}</p>
                        </div>
                      </div>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </div>
                  ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-4">Available Players</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {players
                  .filter((player) => !player.isSelected)
                  .map((player) => (
                    <div
                      key={player.id}
                      className="border rounded-md p-4 flex items-center justify-between hover:border-green-500 cursor-pointer"
                      onClick={() => togglePlayerSelection(player.id)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden">
                          <Image
                            src={player.image || "/placeholder.svg"}
                            alt={player.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium">{player.name}</p>
                          <p className="text-xs text-muted-foreground">{player.role}</p>
                        </div>
                      </div>
                      <Plus className="h-4 w-4 text-green-500" />
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
