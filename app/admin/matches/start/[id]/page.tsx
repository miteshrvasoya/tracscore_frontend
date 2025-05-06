"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Calendar, Clock, MapPin, Play } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

export default function StartMatchPage({ params }: { params: { id: string } }) {
  const matchId = params.id

  // Mock match data
  const matchData = {
    id: matchId,
    team1: "India",
    team1Code: "IND",
    team2: "Australia",
    team2Code: "AUS",
    date: "Today",
    time: "14:30 IST",
    venue: "Melbourne Cricket Ground",
    tournament: "ICC Cricket World Cup 2025",
    status: "Scheduled",
    matchType: "ODI",
    overs: 50,
  }

  // Mock players data
  const team1Players = [
    { id: "rohit", name: "Rohit Sharma", role: "Batsman", selected: true },
    { id: "virat", name: "Virat Kohli", role: "Batsman", selected: true },
    { id: "rahul", name: "KL Rahul", role: "Batsman/Wicketkeeper", selected: true },
    { id: "gill", name: "Shubman Gill", role: "Batsman", selected: true },
    { id: "iyer", name: "Shreyas Iyer", role: "Batsman", selected: true },
    { id: "hardik", name: "Hardik Pandya", role: "All-rounder", selected: true },
    { id: "jadeja", name: "Ravindra Jadeja", role: "All-rounder", selected: true },
    { id: "ashwin", name: "Ravichandran Ashwin", role: "All-rounder", selected: true },
    { id: "bumrah", name: "Jasprit Bumrah", role: "Bowler", selected: true },
    { id: "shami", name: "Mohammed Shami", role: "Bowler", selected: true },
    { id: "siraj", name: "Mohammed Siraj", role: "Bowler", selected: true },
  ]

  const team2Players = [
    { id: "warner", name: "David Warner", role: "Batsman", selected: true },
    { id: "head", name: "Travis Head", role: "Batsman", selected: true },
    { id: "smith", name: "Steve Smith", role: "Batsman", selected: true },
    { id: "labuschagne", name: "Marnus Labuschagne", role: "Batsman", selected: true },
    { id: "maxwell", name: "Glenn Maxwell", role: "All-rounder", selected: true },
    { id: "carey", name: "Alex Carey", role: "Wicketkeeper", selected: true },
    { id: "green", name: "Cameron Green", role: "All-rounder", selected: true },
    { id: "cummins", name: "Pat Cummins", role: "Bowler", selected: true },
    { id: "starc", name: "Mitchell Starc", role: "Bowler", selected: true },
    { id: "hazlewood", name: "Josh Hazlewood", role: "Bowler", selected: true },
    { id: "zampa", name: "Adam Zampa", role: "Bowler", selected: true },
  ]

  const [matchSettings, setMatchSettings] = useState({
    overs: matchData.overs.toString(),
    tossWinner: "",
    tossDecision: "",
    battingTeam: "",
    bowlingTeam: "",
    drsEnabled: true,
    powerPlay1: "1-10",
    powerPlay2: "11-40",
    powerPlay3: "41-50",
    maxOversPerBowler: "10",
    superOver: false,
    rainRule: "DLS",
    minimumOversForResult: "20",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setMatchSettings({
      ...matchSettings,
      [name]: value,
    })
  }

  const handleSelectChange = (name: string, value: string) => {
    setMatchSettings({
      ...matchSettings,
      [name]: value,
    })
  }

  const handleSwitchChange = (name: string, checked: boolean) => {
    setMatchSettings({
      ...matchSettings,
      [name]: checked,
    })
  }

  const handleStartMatch = () => {
    // In a real app, you would submit the match settings to your API
    console.log("Match settings:", matchSettings)

    // Redirect to score update page
    window.location.href = `/admin/matches/score-update/${matchId}`
  }

  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link href={`/matches/${matchId}`} className="flex items-center gap-2">
              <ArrowLeft size={16} />
              Back to Match
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Start Match</h1>
        </div>

        <Button onClick={handleStartMatch} className="bg-cricket-green-600 hover:bg-cricket-green-700">
          <Play className="mr-2 h-4 w-4" /> Start Match
        </Button>
      </div>

      {/* Match Summary */}
      <Card>
        <CardHeader className="bg-gradient-to-r from-cricket-green-800 to-cricket-green-900 p-4">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div>
              <Badge className="mb-2">{matchData.tournament}</Badge>
              <h2 className="text-xl font-bold">
                {matchData.team1} vs {matchData.team2}
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span className="text-sm">{matchData.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span className="text-sm">{matchData.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span className="text-sm">{matchData.venue}</span>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-2">
                <span className="text-xl font-bold">{matchData.team1Code}</span>
              </div>
              <h3 className="text-lg font-bold">{matchData.team1}</h3>
            </div>

            <div className="text-center">
              <Badge className="bg-yellow-500">{matchData.matchType} Match</Badge>
              <div className="text-sm font-medium mt-2">{matchData.overs} Overs</div>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-2">
                <span className="text-xl font-bold">{matchData.team2Code}</span>
              </div>
              <h3 className="text-lg font-bold">{matchData.team2}</h3>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="toss" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="toss">Toss & Teams</TabsTrigger>
          <TabsTrigger value="settings">Match Settings</TabsTrigger>
          <TabsTrigger value="playing11">Playing XI</TabsTrigger>
        </TabsList>

        <TabsContent value="toss">
          <Card>
            <CardHeader>
              <CardTitle>Toss Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tossWinner">Toss Winner</Label>
                  <Select
                    value={matchSettings.tossWinner}
                    onValueChange={(value) => handleSelectChange("tossWinner", value)}
                  >
                    <SelectTrigger id="tossWinner">
                      <SelectValue placeholder="Select team" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={matchData.team1}>{matchData.team1}</SelectItem>
                      <SelectItem value={matchData.team2}>{matchData.team2}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tossDecision">Toss Decision</Label>
                  <Select
                    value={matchSettings.tossDecision}
                    onValueChange={(value) => handleSelectChange("tossDecision", value)}
                  >
                    <SelectTrigger id="tossDecision">
                      <SelectValue placeholder="Select decision" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bat">Bat</SelectItem>
                      <SelectItem value="bowl">Bowl</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="battingTeam">Batting Team</Label>
                  <Select
                    value={matchSettings.battingTeam}
                    onValueChange={(value) => handleSelectChange("battingTeam", value)}
                  >
                    <SelectTrigger id="battingTeam">
                      <SelectValue placeholder="Select team" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={matchData.team1}>{matchData.team1}</SelectItem>
                      <SelectItem value={matchData.team2}>{matchData.team2}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bowlingTeam">Bowling Team</Label>
                  <Select
                    value={matchSettings.bowlingTeam}
                    onValueChange={(value) => handleSelectChange("bowlingTeam", value)}
                  >
                    <SelectTrigger id="bowlingTeam">
                      <SelectValue placeholder="Select team" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={matchData.team1}>{matchData.team1}</SelectItem>
                      <SelectItem value={matchData.team2}>{matchData.team2}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Match Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="overs">Total Overs</Label>
                  <Input
                    id="overs"
                    name="overs"
                    type="number"
                    value={matchSettings.overs}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="maxOversPerBowler">Max Overs Per Bowler</Label>
                  <Input
                    id="maxOversPerBowler"
                    name="maxOversPerBowler"
                    type="number"
                    value={matchSettings.maxOversPerBowler}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="powerPlay1">Power Play 1 (Overs)</Label>
                  <Input
                    id="powerPlay1"
                    name="powerPlay1"
                    value={matchSettings.powerPlay1}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="powerPlay2">Power Play 2 (Overs)</Label>
                  <Input
                    id="powerPlay2"
                    name="powerPlay2"
                    value={matchSettings.powerPlay2}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="powerPlay3">Power Play 3 (Overs)</Label>
                  <Input
                    id="powerPlay3"
                    name="powerPlay3"
                    value={matchSettings.powerPlay3}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="minimumOversForResult">Minimum Overs for Result</Label>
                  <Input
                    id="minimumOversForResult"
                    name="minimumOversForResult"
                    type="number"
                    value={matchSettings.minimumOversForResult}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rainRule">Rain Rule Method</Label>
                  <Select
                    value={matchSettings.rainRule}
                    onValueChange={(value) => handleSelectChange("rainRule", value)}
                  >
                    <SelectTrigger id="rainRule">
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DLS">Duckworth-Lewis-Stern (DLS)</SelectItem>
                      <SelectItem value="VJD">VJD Method</SelectItem>
                      <SelectItem value="none">None</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="border-t pt-4 mt-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="drsEnabled">DRS Enabled</Label>
                    <Switch
                      id="drsEnabled"
                      checked={matchSettings.drsEnabled}
                      onCheckedChange={(checked) => handleSwitchChange("drsEnabled", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="superOver">Super Over (if tied)</Label>
                    <Switch
                      id="superOver"
                      checked={matchSettings.superOver}
                      onCheckedChange={(checked) => handleSwitchChange("superOver", checked)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="playing11">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>{matchData.team1} Playing XI</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {team1Players.map((player, index) => (
                    <div key={player.id} className="flex items-center gap-3 p-2 border-b last:border-0">
                      <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
                        <span className="text-xs font-bold">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{player.name}</div>
                        <div className="text-xs text-muted-foreground">{player.role}</div>
                      </div>
                      <Switch checked={player.selected} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{matchData.team2} Playing XI</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {team2Players.map((player, index) => (
                    <div key={player.id} className="flex items-center gap-3 p-2 border-b last:border-0">
                      <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
                        <span className="text-xs font-bold">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{player.name}</div>
                        <div className="text-xs text-muted-foreground">{player.role}</div>
                      </div>
                      <Switch checked={player.selected} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-2">
        <Button variant="outline" asChild>
          <Link href={`/matches/${matchId}`}>Cancel</Link>
        </Button>
        <Button onClick={handleStartMatch} className="bg-cricket-green-600 hover:bg-cricket-green-700">
          <Play className="mr-2 h-4 w-4" /> Start Match
        </Button>
      </div>
    </div>
  )
}
