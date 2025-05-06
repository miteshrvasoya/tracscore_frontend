"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Calendar, Clock, Save } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function CreateMatchPage({ params }: { params: { id: string } }) {
  const tournamentId = params.id

  // In a real app, you would fetch tournament data based on the ID
  const tournamentData = {
    id: tournamentId,
    name: "ICC Cricket World Cup 2025",
    type: "ODI",
    teams: [
      { id: "ind", name: "India", code: "IND" },
      { id: "aus", name: "Australia", code: "AUS" },
      { id: "eng", name: "England", code: "ENG" },
      { id: "nz", name: "New Zealand", code: "NZ" },
      { id: "sa", name: "South Africa", code: "SA" },
      { id: "pak", name: "Pakistan", code: "PAK" },
      { id: "wi", name: "West Indies", code: "WI" },
      { id: "sl", name: "Sri Lanka", code: "SL" },
      { id: "ban", name: "Bangladesh", code: "BAN" },
      { id: "afg", name: "Afghanistan", code: "AFG" },
    ],
  }

  // Mock venues data
  const venues = [
    { id: "mcg", name: "Melbourne Cricket Ground", location: "Melbourne, Australia" },
    { id: "lords", name: "Lord's", location: "London, England" },
    { id: "eden", name: "Eden Gardens", location: "Kolkata, India" },
    { id: "wankhede", name: "Wankhede Stadium", location: "Mumbai, India" },
    { id: "scg", name: "Sydney Cricket Ground", location: "Sydney, Australia" },
    { id: "oval", name: "The Oval", location: "London, England" },
    { id: "wanderers", name: "The Wanderers", location: "Johannesburg, South Africa" },
  ]

  const [matchData, setMatchData] = useState({
    team1: "",
    team2: "",
    date: "",
    time: "",
    venue: "",
    matchType: "group",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setMatchData({
      ...matchData,
      [name]: value,
    })
  }

  const handleSelectChange = (name: string, value: string) => {
    setMatchData({
      ...matchData,
      [name]: value,
    })
  }

  const handleCreateMatch = () => {
    // In a real app, you would submit the match data to your API
    console.log("Match data:", {
      ...matchData,
      tournamentId,
    })

    // Redirect to tournament page
    window.location.href = `/tournaments/${tournamentId}`
  }

  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link href={`/tournaments/${tournamentId}`} className="flex items-center gap-2">
              <ArrowLeft size={16} />
              Back to Tournament
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Create Match</h1>
        </div>

        <Badge className="bg-cricket-green-600">{tournamentData.name}</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Match Details</CardTitle>
          <CardDescription>Enter the details for the new match in {tournamentData.name}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="team1">Team 1</Label>
                <Select value={matchData.team1} onValueChange={(value) => handleSelectChange("team1", value)}>
                  <SelectTrigger id="team1">
                    <SelectValue placeholder="Select team" />
                  </SelectTrigger>
                  <SelectContent>
                    {tournamentData.teams.map((team) => (
                      <SelectItem key={team.id} value={team.id}>
                        <div className="flex items-center gap-2">
                          <span>{team.name}</span>
                          <Badge variant="outline">{team.code}</Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="team2">Team 2</Label>
                <Select value={matchData.team2} onValueChange={(value) => handleSelectChange("team2", value)}>
                  <SelectTrigger id="team2">
                    <SelectValue placeholder="Select team" />
                  </SelectTrigger>
                  <SelectContent>
                    {tournamentData.teams
                      .filter((team) => team.id !== matchData.team1)
                      .map((team) => (
                        <SelectItem key={team.id} value={team.id}>
                          <div className="flex items-center gap-2">
                            <span>{team.name}</span>
                            <Badge variant="outline">{team.code}</Badge>
                          </div>
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="venue">Venue</Label>
                <Select value={matchData.venue} onValueChange={(value) => handleSelectChange("venue", value)}>
                  <SelectTrigger id="venue">
                    <SelectValue placeholder="Select venue" />
                  </SelectTrigger>
                  <SelectContent>
                    {venues.map((venue) => (
                      <SelectItem key={venue.id} value={venue.id}>
                        <div className="flex flex-col">
                          <span>{venue.name}</span>
                          <span className="text-xs text-muted-foreground">{venue.location}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="date">Match Date</Label>
                <div className="flex items-center">
                  <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                  <Input id="date" name="date" type="date" value={matchData.date} onChange={handleInputChange} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">Match Time</Label>
                <div className="flex items-center">
                  <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                  <Input id="time" name="time" type="time" value={matchData.time} onChange={handleInputChange} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="matchType">Match Type</Label>
                <Select value={matchData.matchType} onValueChange={(value) => handleSelectChange("matchType", value)}>
                  <SelectTrigger id="matchType">
                    <SelectValue placeholder="Select match type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="group">Group Match</SelectItem>
                    <SelectItem value="quarter">Quarter Final</SelectItem>
                    <SelectItem value="semi">Semi Final</SelectItem>
                    <SelectItem value="final">Final</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="border-t pt-6 flex justify-end gap-2">
            <Button variant="outline" asChild>
              <Link href={`/tournaments/${tournamentId}`}>Cancel</Link>
            </Button>
            <Button
              onClick={handleCreateMatch}
              className="bg-cricket-green-600 hover:bg-cricket-green-700"
              disabled={!matchData.team1 || !matchData.team2 || !matchData.date || !matchData.venue}
            >
              <Save className="mr-2 h-4 w-4" /> Create Match
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
