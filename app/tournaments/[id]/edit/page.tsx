"use client"

import { Calendar } from "@/components/ui/calendar"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"

export default function EditTournamentPage({ params }: { params: { id: string } }) {
  const tournamentId = params.id

  // In a real app, you would fetch tournament data based on the ID
  const [tournamentData, setTournamentData] = useState({
    id: tournamentId,
    name: "ICC Cricket World Cup 2025",
    type: "odi",
    startDate: "2025-02-15",
    endDate: "2025-04-10",
    location: "India",
    description:
      "The ICC Cricket World Cup is the international championship of One Day International cricket. The event is organized by the International Cricket Council (ICC), with preliminary qualification rounds leading up to a finals tournament.",
    format: "round-robin",
    pointsForWin: "2",
    pointsForDraw: "1",
    pointsForLoss: "0",
    pointsForNoResult: "1",
    rules:
      "1. Each team will play against all other teams once in the group stage.\n2. Top 4 teams will qualify for the semi-finals.\n3. In case of a tie in points, Net Run Rate will be used as the tiebreaker.\n4. Each match will be 50 overs per side.\n5. DRS will be available for all matches.",
    prizes:
      "Winner: $4 million\nRunner-up: $2 million\nSemi-finalists: $800,000 each\nPlayer of the Tournament: $100,000",
    maxTeams: "10",
    registrationOpen: true,
    publicRegistration: false,
    requireApproval: true,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setTournamentData({
      ...tournamentData,
      [name]: value,
    })
  }

  const handleSelectChange = (name: string, value: string) => {
    setTournamentData({
      ...tournamentData,
      [name]: value,
    })
  }

  const handleSwitchChange = (name: string, checked: boolean) => {
    setTournamentData({
      ...tournamentData,
      [name]: checked,
    })
  }

  const handleSaveTournament = () => {
    // In a real app, you would submit the tournament data to your API
    console.log("Updated tournament data:", tournamentData)

    // Redirect to tournaments page or show success message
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
          <h1 className="text-2xl font-bold">Edit Tournament</h1>
        </div>

        <Button onClick={handleSaveTournament} className="bg-cricket-green-600 hover:bg-cricket-green-700">
          <Save className="mr-2 h-4 w-4" /> Save Changes
        </Button>
      </div>

      <Tabs defaultValue="details" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="details">Basic Details</TabsTrigger>
          <TabsTrigger value="rules">Rules & Points</TabsTrigger>
          <TabsTrigger value="teams">Teams</TabsTrigger>
          <TabsTrigger value="fixtures">Fixtures</TabsTrigger>
        </TabsList>

        <TabsContent value="details">
          <Card>
            <CardHeader>
              <CardTitle>Tournament Details</CardTitle>
              <CardDescription>Edit the basic information about the tournament</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Tournament Name</Label>
                  <Input id="name" name="name" value={tournamentData.name} onChange={handleInputChange} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Tournament Type</Label>
                  <Select value={tournamentData.type} onValueChange={(value) => handleSelectChange("type", value)}>
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Select tournament type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="test">Test</SelectItem>
                      <SelectItem value="odi">ODI</SelectItem>
                      <SelectItem value="t20">T20</SelectItem>
                      <SelectItem value="league">League</SelectItem>
                      <SelectItem value="knockout">Knockout</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    name="startDate"
                    type="date"
                    value={tournamentData.startDate}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    name="endDate"
                    type="date"
                    value={tournamentData.endDate}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" name="location" value={tournamentData.location} onChange={handleInputChange} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="format">Tournament Format</Label>
                  <Select value={tournamentData.format} onValueChange={(value) => handleSelectChange("format", value)}>
                    <SelectTrigger id="format">
                      <SelectValue placeholder="Select tournament format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="round-robin">Round Robin</SelectItem>
                      <SelectItem value="groups">Group Stage + Knockout</SelectItem>
                      <SelectItem value="knockout">Knockout</SelectItem>
                      <SelectItem value="league">League</SelectItem>
                      <SelectItem value="swiss">Swiss System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  rows={4}
                  value={tournamentData.description}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxTeams">Maximum Number of Teams</Label>
                <Input
                  id="maxTeams"
                  name="maxTeams"
                  type="number"
                  min="2"
                  value={tournamentData.maxTeams}
                  onChange={handleInputChange}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rules">
          <Card>
            <CardHeader>
              <CardTitle>Tournament Rules & Points System</CardTitle>
              <CardDescription>Edit the rules and points system for the tournament</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pointsForWin">Points for Win</Label>
                  <Input
                    id="pointsForWin"
                    name="pointsForWin"
                    type="number"
                    value={tournamentData.pointsForWin}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pointsForDraw">Points for Draw/Tie</Label>
                  <Input
                    id="pointsForDraw"
                    name="pointsForDraw"
                    type="number"
                    value={tournamentData.pointsForDraw}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pointsForLoss">Points for Loss</Label>
                  <Input
                    id="pointsForLoss"
                    name="pointsForLoss"
                    type="number"
                    value={tournamentData.pointsForLoss}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pointsForNoResult">Points for No Result</Label>
                  <Input
                    id="pointsForNoResult"
                    name="pointsForNoResult"
                    type="number"
                    value={tournamentData.pointsForNoResult}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="rules">Tournament Rules</Label>
                <Textarea id="rules" name="rules" rows={8} value={tournamentData.rules} onChange={handleInputChange} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="prizes">Prizes & Awards</Label>
                <Textarea
                  id="prizes"
                  name="prizes"
                  rows={6}
                  value={tournamentData.prizes}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-2 border-t pt-4 mt-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="registrationOpen">Registration Open</Label>
                  <Switch
                    id="registrationOpen"
                    checked={tournamentData.registrationOpen}
                    onCheckedChange={(checked) => handleSwitchChange("registrationOpen", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="publicRegistration">Allow Public Registration</Label>
                  <Switch
                    id="publicRegistration"
                    checked={tournamentData.publicRegistration}
                    onCheckedChange={(checked) => handleSwitchChange("publicRegistration", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="requireApproval">Require Approval for Teams</Label>
                  <Switch
                    id="requireApproval"
                    checked={tournamentData.requireApproval}
                    onCheckedChange={(checked) => handleSwitchChange("requireApproval", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="teams">
          <Card>
            <CardHeader>
              <CardTitle>Manage Teams</CardTitle>
              <CardDescription>Add or remove teams from the tournament</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <p className="text-muted-foreground">Team management interface will be displayed here.</p>
                <p className="text-muted-foreground">
                  You can add, remove, or edit teams participating in the tournament.
                </p>
                <Button className="mt-4" asChild>
                  <Link href={`/admin/tournaments/${tournamentId}/teams`}>Manage Teams</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fixtures">
          <Card>
            <CardHeader>
              <CardTitle>Tournament Fixtures</CardTitle>
              <CardDescription>Manage match fixtures for the tournament</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">Generate Fixtures</h3>
                  <Button className="bg-cricket-green-600 hover:bg-cricket-green-700" asChild>
                    <Link href={`/tournaments/${tournamentId}/matches/create`}>Create Match</Link>
                  </Button>
                </div>

                <div className="border rounded-md p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="space-y-2">
                      <Label htmlFor="format">Tournament Format</Label>
                      <Select defaultValue="round-robin">
                        <SelectTrigger id="format">
                          <SelectValue placeholder="Select format" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="round-robin">Round Robin</SelectItem>
                          <SelectItem value="groups">Group Stage + Knockout</SelectItem>
                          <SelectItem value="knockout">Knockout</SelectItem>
                          <SelectItem value="league">League</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="matchesPerDay">Matches Per Day</Label>
                      <Select defaultValue="2">
                        <SelectTrigger id="matchesPerDay">
                          <SelectValue placeholder="Select number" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 Match</SelectItem>
                          <SelectItem value="2">2 Matches</SelectItem>
                          <SelectItem value="3">3 Matches</SelectItem>
                          <SelectItem value="4">4 Matches</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="restDays">Rest Days Between Matches</Label>
                      <Select defaultValue="1">
                        <SelectTrigger id="restDays">
                          <SelectValue placeholder="Select days" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">0 Days</SelectItem>
                          <SelectItem value="1">1 Day</SelectItem>
                          <SelectItem value="2">2 Days</SelectItem>
                          <SelectItem value="3">3 Days</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button className="bg-cricket-green-600 hover:bg-cricket-green-700">Generate Fixtures</Button>
                </div>

                <div className="border rounded-md p-4">
                  <h3 className="text-lg font-medium mb-4">Current Fixtures</h3>
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-md">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge>Group Stage</Badge>
                          <span className="text-sm">India vs Australia</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar size={14} />
                            <span>Mar 18, 2025</span>
                          </div>
                        </div>
                      </div>

                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-md">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge>Group Stage</Badge>
                          <span className="text-sm">England vs South Africa</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar size={14} />
                            <span>Mar 19, 2025</span>
                          </div>
                        </div>
                      </div>

                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-md">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge>Group Stage</Badge>
                          <span className="text-sm">Pakistan vs New Zealand</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar size={14} />
                            <span>Mar 21, 2025</span>
                          </div>
                        </div>
                      </div>

                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
