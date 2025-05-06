"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save, Upload, UserPlus } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useRouter } from "next/navigation"

export default function CreatePlayerPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")
  const [playerData, setPlayerData] = useState({
    name: "",
    fullName: "",
    dob: "",
    country: "",
    role: "",
    battingStyle: "",
    bowlingStyle: "",
    team: "",
    bio: "",
    height: "",
    weight: "",
    debutYear: "",
    jerseyNumber: "",
    stats: {
      matches: "",
      runs: "",
      wickets: "",
      average: "",
      strikeRate: "",
      economy: "",
      centuries: "",
      halfCenturies: "",
      highestScore: "",
      bestBowling: "",
    },
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    if (name.includes(".")) {
      const [parent, child] = name.split(".")
      setPlayerData({
        ...playerData,
        [parent]: {
          ...(playerData[parent as keyof typeof playerData] as Record<string, unknown>),
          [child]: value,
        },
      })
    } else {
      setPlayerData({
        ...playerData,
        [name]: value,
      })
    }
  }

  const handleSelectChange = (name: string, value: string) => {
    setPlayerData({
      ...playerData,
      [name]: value,
    })
  }

  const handleCreatePlayer = async () => {
    try {
      setIsSubmitting(true)

      // In a real app, you would submit the player data to your API
      // Simulating API call with a timeout
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log("Player data:", playerData)

      // Show success message
      setSuccessMessage("Player created successfully!")

      // Reset form or redirect after a delay
      setTimeout(() => {
        router.push("/admin/players")
      }, 2000)
    } catch (error) {
      console.error("Error creating player:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link href="/admin/players" className="flex items-center gap-2">
              <ArrowLeft size={16} />
              Back to Players
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Create Player</h1>
        </div>

        <Button
          onClick={handleCreatePlayer}
          className="bg-cricket-green-600 hover:bg-cricket-green-700"
          disabled={isSubmitting}
        >
          <UserPlus className="mr-2 h-4 w-4" />
          {isSubmitting ? "Creating..." : "Create Player"}
        </Button>
      </div>

      {successMessage && (
        <Alert className="bg-green-500/20 border-green-500">
          <AlertTitle>Success</AlertTitle>
          <AlertDescription>{successMessage}</AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="basic">Basic Information</TabsTrigger>
          <TabsTrigger value="career">Career & Stats</TabsTrigger>
          <TabsTrigger value="personal">Personal Details</TabsTrigger>
        </TabsList>

        <TabsContent value="basic">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Enter the player's basic information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-center mb-6">
                <div className="relative w-32 h-32 rounded-full bg-secondary flex items-center justify-center border-2 border-dashed border-muted-foreground cursor-pointer hover:bg-secondary/80 transition-colors">
                  <Upload className="h-6 w-6 text-muted-foreground" />
                  <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
                  <span className="sr-only">Upload player photo</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Player Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="e.g. Virat Kohli"
                    value={playerData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fullName">
                    Full Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    placeholder="e.g. Virat Kohli"
                    value={playerData.fullName}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dob">
                    Date of Birth <span className="text-red-500">*</span>
                  </Label>
                  <Input id="dob" name="dob" type="date" value={playerData.dob} onChange={handleInputChange} required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country">
                    Country <span className="text-red-500">*</span>
                  </Label>
                  <Select value={playerData.country} onValueChange={(value) => handleSelectChange("country", value)}>
                    <SelectTrigger id="country">
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="india">India</SelectItem>
                      <SelectItem value="australia">Australia</SelectItem>
                      <SelectItem value="england">England</SelectItem>
                      <SelectItem value="new-zealand">New Zealand</SelectItem>
                      <SelectItem value="south-africa">South Africa</SelectItem>
                      <SelectItem value="pakistan">Pakistan</SelectItem>
                      <SelectItem value="west-indies">West Indies</SelectItem>
                      <SelectItem value="sri-lanka">Sri Lanka</SelectItem>
                      <SelectItem value="bangladesh">Bangladesh</SelectItem>
                      <SelectItem value="afghanistan">Afghanistan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">
                    Player Role <span className="text-red-500">*</span>
                  </Label>
                  <Select value={playerData.role} onValueChange={(value) => handleSelectChange("role", value)}>
                    <SelectTrigger id="role">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="batsman">Batsman</SelectItem>
                      <SelectItem value="bowler">Bowler</SelectItem>
                      <SelectItem value="all-rounder">All-rounder</SelectItem>
                      <SelectItem value="wicketkeeper">Wicketkeeper</SelectItem>
                      <SelectItem value="wicketkeeper-batsman">Wicketkeeper-Batsman</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="team">Current Team</Label>
                  <Select value={playerData.team} onValueChange={(value) => handleSelectChange("team", value)}>
                    <SelectTrigger id="team">
                      <SelectValue placeholder="Select team" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="india">India</SelectItem>
                      <SelectItem value="australia">Australia</SelectItem>
                      <SelectItem value="england">England</SelectItem>
                      <SelectItem value="new-zealand">New Zealand</SelectItem>
                      <SelectItem value="south-africa">South Africa</SelectItem>
                      <SelectItem value="pakistan">Pakistan</SelectItem>
                      <SelectItem value="west-indies">West Indies</SelectItem>
                      <SelectItem value="sri-lanka">Sri Lanka</SelectItem>
                      <SelectItem value="bangladesh">Bangladesh</SelectItem>
                      <SelectItem value="afghanistan">Afghanistan</SelectItem>
                      <SelectItem value="mi">Mumbai Indians</SelectItem>
                      <SelectItem value="csk">Chennai Super Kings</SelectItem>
                      <SelectItem value="rcb">Royal Challengers Bangalore</SelectItem>
                      <SelectItem value="kkr">Kolkata Knight Riders</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="battingStyle">
                    Batting Style <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={playerData.battingStyle}
                    onValueChange={(value) => handleSelectChange("battingStyle", value)}
                  >
                    <SelectTrigger id="battingStyle">
                      <SelectValue placeholder="Select batting style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="right-handed">Right-handed</SelectItem>
                      <SelectItem value="left-handed">Left-handed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bowlingStyle">Bowling Style</Label>
                  <Select
                    value={playerData.bowlingStyle}
                    onValueChange={(value) => handleSelectChange("bowlingStyle", value)}
                  >
                    <SelectTrigger id="bowlingStyle">
                      <SelectValue placeholder="Select bowling style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="right-arm-fast">Right-arm Fast</SelectItem>
                      <SelectItem value="right-arm-medium">Right-arm Medium</SelectItem>
                      <SelectItem value="right-arm-off-break">Right-arm Off Break</SelectItem>
                      <SelectItem value="right-arm-leg-break">Right-arm Leg Break</SelectItem>
                      <SelectItem value="left-arm-fast">Left-arm Fast</SelectItem>
                      <SelectItem value="left-arm-medium">Left-arm Medium</SelectItem>
                      <SelectItem value="left-arm-orthodox">Left-arm Orthodox</SelectItem>
                      <SelectItem value="left-arm-chinaman">Left-arm Chinaman</SelectItem>
                      <SelectItem value="none">None</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Player Bio</Label>
                <Textarea
                  id="bio"
                  name="bio"
                  placeholder="Enter player biography"
                  rows={4}
                  value={playerData.bio}
                  onChange={handleInputChange}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="career">
          <Card>
            <CardHeader>
              <CardTitle>Career & Stats</CardTitle>
              <CardDescription>Enter the player's career statistics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="debutYear">Debut Year</Label>
                  <Input
                    id="debutYear"
                    name="debutYear"
                    type="number"
                    placeholder="e.g. 2008"
                    value={playerData.debutYear}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="jerseyNumber">Jersey Number</Label>
                  <Input
                    id="jerseyNumber"
                    name="jerseyNumber"
                    type="number"
                    placeholder="e.g. 18"
                    value={playerData.jerseyNumber}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="border-t pt-4 mt-4">
                <h3 className="text-lg font-medium mb-4">Career Statistics</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="stats.matches">Matches Played</Label>
                    <Input
                      id="stats.matches"
                      name="stats.matches"
                      type="number"
                      placeholder="e.g. 100"
                      value={playerData.stats.matches}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stats.runs">Total Runs</Label>
                    <Input
                      id="stats.runs"
                      name="stats.runs"
                      type="number"
                      placeholder="e.g. 5000"
                      value={playerData.stats.runs}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stats.wickets">Total Wickets</Label>
                    <Input
                      id="stats.wickets"
                      name="stats.wickets"
                      type="number"
                      placeholder="e.g. 200"
                      value={playerData.stats.wickets}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stats.average">Batting Average</Label>
                    <Input
                      id="stats.average"
                      name="stats.average"
                      type="number"
                      step="0.01"
                      placeholder="e.g. 45.5"
                      value={playerData.stats.average}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stats.strikeRate">Strike Rate</Label>
                    <Input
                      id="stats.strikeRate"
                      name="stats.strikeRate"
                      type="number"
                      step="0.01"
                      placeholder="e.g. 85.7"
                      value={playerData.stats.strikeRate}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stats.economy">Economy Rate</Label>
                    <Input
                      id="stats.economy"
                      name="stats.economy"
                      type="number"
                      step="0.01"
                      placeholder="e.g. 4.5"
                      value={playerData.stats.economy}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stats.centuries">Centuries</Label>
                    <Input
                      id="stats.centuries"
                      name="stats.centuries"
                      type="number"
                      placeholder="e.g. 10"
                      value={playerData.stats.centuries}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stats.halfCenturies">Half Centuries</Label>
                    <Input
                      id="stats.halfCenturies"
                      name="stats.halfCenturies"
                      type="number"
                      placeholder="e.g. 25"
                      value={playerData.stats.halfCenturies}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stats.highestScore">Highest Score</Label>
                    <Input
                      id="stats.highestScore"
                      name="stats.highestScore"
                      placeholder="e.g. 183*"
                      value={playerData.stats.highestScore}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="stats.bestBowling">Best Bowling</Label>
                    <Input
                      id="stats.bestBowling"
                      name="stats.bestBowling"
                      placeholder="e.g. 6/25"
                      value={playerData.stats.bestBowling}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="personal">
          <Card>
            <CardHeader>
              <CardTitle>Personal Details</CardTitle>
              <CardDescription>Enter the player's personal information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input
                    id="height"
                    name="height"
                    type="number"
                    placeholder="e.g. 175"
                    value={playerData.height}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    name="weight"
                    type="number"
                    placeholder="e.g. 75"
                    value={playerData.weight}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-2">
        <Button variant="outline" asChild>
          <Link href="/admin/players">Cancel</Link>
        </Button>
        <Button
          onClick={handleCreatePlayer}
          className="bg-cricket-green-600 hover:bg-cricket-green-700"
          disabled={isSubmitting}
        >
          <Save className="mr-2 h-4 w-4" />
          {isSubmitting ? "Saving..." : "Save Player"}
        </Button>
      </div>
    </div>
  )
}
