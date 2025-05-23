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
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, MapPin, Plus, Trophy } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { useRouter } from "next/navigation"
import { TeamFormModal } from "@/components/team/team-form-modal"
import { toast } from "@/hooks/use-toast"
import { mockGrounds } from "@/mock/ground-data"
import { PlayerFormModal } from "@/components/player/player-form-modal"
import { BreadcrumbNavigation } from "@/components/breadcrumb-navigation"
import { ProgressTracker } from "@/components/progress-tracker"
import { createTournament } from "@/services/tournamentService"

export default function CreateTournamentPage() {
  // const router = useRouter()
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [modalState, setModalState] = useState({
    isTeamModalOpen: false,
    isPlayerModalOpen: false,
    currentTeamId: null,
    returnToTeamModal: false,
    playerMobileNumber: "",
  })
  const [tournamentData, setTournamentData] = useState({
    name: "",
    type: "",
    startDate: "",
    endDate: "",
    location: "",
    description: "",
    format: "",
    pointsForWin: "2",
    pointsForDraw: "1",
    pointsForLoss: "0",
    pointsForNoResult: "1",
    teams: [],
    matches: [],
    rules: "",
    prizes: "",
    maxTeams: "10",
    registrationOpen: true,
    publicRegistration: false,
    requireApproval: true,
    matchesPerDay: "2",
    restDays: "1",
  })

  /**
   * Prepare the payload for createTournament API.
   * This includes all tournament details, selected teams, fixtures, and settings.
   */

  // Mock data for teams
  const [availableTeams, setAvailableTeams] = useState([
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
  ])

  const [selectedTeams, setSelectedTeams] = useState<string[]>([])
  const [generatedFixtures, setGeneratedFixtures] = useState<any[]>([])
  const [isGeneratingFixtures, setIsGeneratingFixtures] = useState(false)
  
  const buildTournamentPayload = {
      name: tournamentData.name,
      type: tournamentData.type,
      start_date: tournamentData.startDate,
      end_date: tournamentData.endDate,
      location: tournamentData.location,
      description: tournamentData.description,
      format: tournamentData.format,
      points_for_win: tournamentData.pointsForWin,
      points_for_draw: tournamentData.pointsForDraw,
      points_for_loss: tournamentData.pointsForLoss,
      points_for_no_result: tournamentData.pointsForNoResult,
      teams: selectedTeams.map((id) => availableTeams.find((team) => team.id === id)),
      matches: generatedFixtures,
      rules: tournamentData.rules,
      prizes: tournamentData.prizes,
      max_teams: tournamentData.maxTeams,
      registration_open: tournamentData.registrationOpen,
      public_registration: tournamentData.publicRegistration,
      require_approval: tournamentData.requireApproval,
      matches_per_day: tournamentData.matchesPerDay,
      rest_days: tournamentData.restDays,
      status: "Upcoming",
      organizer_name: "", // Set if you have organizer info
    }

  // Mock data for venues
  const venues = mockGrounds.map((ground) => ({
    id: ground.id,
    name: ground.name,
    location: ground.location,
  }))

  const handleNext = () => {
    if (step === 3 && !generatedFixtures.length) {
      generateFixtures()
    }
    setStep(step + 1)
  }

  const handlePrevious = () => {
    setStep(step - 1)
  }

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

  const toggleTeamSelection = (teamId: string) => {
    if (selectedTeams.includes(teamId)) {
      setSelectedTeams(selectedTeams.filter((id) => id !== teamId))
    } else {
      setSelectedTeams([...selectedTeams, teamId])
    }
  }

  // Function to generate fixtures based on selected teams and tournament format
  const generateFixtures = () => {
    setIsGeneratingFixtures(true)

    // Simulate API call with a timeout
    setTimeout(() => {
      const fixtures = []
      const selectedTeamObjects = availableTeams.filter((team) => selectedTeams.includes(team.id))
      const startDate = tournamentData.startDate ? new Date(tournamentData.startDate) : new Date()
      const matchesPerDay = Number.parseInt(tournamentData.matchesPerDay)
      const restDays = Number.parseInt(tournamentData.restDays)

      // Generate round-robin fixtures
      if (tournamentData.format === "round-robin" || tournamentData.format === "") {
        for (let i = 0; i < selectedTeamObjects.length; i++) {
          for (let j = i + 1; j < selectedTeamObjects.length; j++) {
            const team1 = selectedTeamObjects[i]
            const team2 = selectedTeamObjects[j]

            // Calculate match date
            const matchDate = new Date(startDate)
            matchDate.setDate(matchDate.getDate() + Math.floor(fixtures.length / matchesPerDay) * (1 + restDays))

            // Randomly select a venue
            const venue = venues[Math.floor(Math.random() * venues.length)]

            fixtures.push({
              id: `match-${fixtures.length + 1}`,
              team1: team1,
              team2: team2,
              date: matchDate.toISOString().split("T")[0],
              time: Math.random() > 0.5 ? "14:30 IST" : "19:00 IST",
              venue: venue,
              stage: "Group Stage",
            })
          }
        }
      } else if (tournamentData.format === "knockout") {
        // Generate knockout fixtures
        const numTeams = selectedTeamObjects.length
        const numMatches = numTeams - 1

        for (let i = 0; i < numMatches; i++) {
          // For simplicity, just pair teams sequentially for knockout
          const team1Index = (i * 2) % numTeams
          const team2Index = (i * 2 + 1) % numTeams

          const team1 = selectedTeamObjects[team1Index]
          const team2 = selectedTeamObjects[team2Index]

          // Calculate match date
          const matchDate = new Date(startDate)
          matchDate.setDate(matchDate.getDate() + Math.floor(i / matchesPerDay) * (1 + restDays))

          // Randomly select a venue
          const venue = venues[Math.floor(Math.random() * venues.length)]

          // Determine stage
          let stage = "Final"
          if (numMatches > 1) {
            if (i < numMatches - 2) {
              stage = "Quarter Final"
            } else if (i < numMatches - 1) {
              stage = "Semi Final"
            }
          }

          fixtures.push({
            id: `match-${fixtures.length + 1}`,
            team1: team1,
            team2: team2,
            date: matchDate.toISOString().split("T")[0],
            time: Math.random() > 0.5 ? "14:30 IST" : "19:00 IST",
            venue: venue,
            stage: stage,
          })
        }
      } else if (tournamentData.format === "groups") {
        // Generate group stage fixtures
        const numTeams = selectedTeamObjects.length
        const groupA = selectedTeamObjects.slice(0, Math.ceil(numTeams / 2))
        const groupB = selectedTeamObjects.slice(Math.ceil(numTeams / 2))

        // Group stage matches
        for (let i = 0; i < groupA.length; i++) {
          for (let j = i + 1; j < groupA.length; j++) {
            const matchDate = new Date(startDate)
            matchDate.setDate(matchDate.getDate() + Math.floor(fixtures.length / matchesPerDay) * (1 + restDays))
            const venue = venues[Math.floor(Math.random() * venues.length)]

            fixtures.push({
              id: `match-${fixtures.length + 1}`,
              team1: groupA[i],
              team2: groupA[j],
              date: matchDate.toISOString().split("T")[0],
              time: Math.random() > 0.5 ? "14:30 IST" : "19:00 IST",
              venue: venue,
              stage: "Group A",
            })
          }
        }

        for (let i = 0; i < groupB.length; i++) {
          for (let j = i + 1; j < groupB.length; j++) {
            const matchDate = new Date(startDate)

            matchDate.setDate(matchDate.getDate() + Math.floor(fixtures.length / matchesPerDay) * (1 + restDays))
            const venue = venues[Math.floor(Math.random() * venues.length)]

            fixtures.push({
              id: `match-${fixtures.length + 1}`,
              team1: groupB[i],
              team2: groupB[j],
              date: matchDate.toISOString().split("T")[0],
              time: Math.random() > 0.5 ? "14:30 IST" : "19:00 IST",
              venue: venue,
              stage: "Group B",
            })
          }
        }

        // Semi-finals and final
        const semiFinal1Date = new Date(startDate)
        semiFinal1Date.setDate(
          semiFinal1Date.getDate() + Math.floor((fixtures.length + 1) / matchesPerDay) * (1 + restDays),
        )
        const semiFinal2Date = new Date(semiFinal1Date)

        const finalDate = new Date(semiFinal1Date)
        finalDate.setDate(finalDate.getDate() + (1 + restDays))

        fixtures.push({
          id: `match-${fixtures.length + 1}`,
          team1: { id: "winner-groupA", name: "Winner Group A", code: "WGA" },
          team2: { id: "runner-groupB", name: "Runner-up Group B", code: "RGB" },
          date: semiFinal1Date.toISOString().split("T")[0],
          time: "14:30 IST",
          venue: venues[Math.floor(Math.random() * venues.length)],
          stage: "Semi Final",
        })

        fixtures.push({
          id: `match-${fixtures.length + 1}`,
          team1: { id: "winner-groupB", name: "Winner Group B", code: "WGB" },
          team2: { id: "runner-up Group A", name: "Runner-up Group A", code: "RGA" },
          date: semiFinal2Date.toISOString().split("T")[0],
          time: "19:00 IST",
          venue: venues[Math.floor(Math.random() * venues.length)],
          stage: "Semi Final",
        })

        fixtures.push({
          id: `match-${fixtures.length + 1}`,
          team1: { id: "winner-sf1", name: "Winner SF1", code: "WSF1" },
          team2: { id: "winner-sf2", name: "Winner SF2", code: "WSF2" },
          date: finalDate.toISOString().split("T")[0],
          time: "19:00 IST",
          venue: venues[Math.floor(Math.random() * venues.length)],
          stage: "Final",
        })
      }

      setGeneratedFixtures(fixtures)
      setIsGeneratingFixtures(false)
    }, 1500)
  }

  const handleCreateTournament = async () => {
    try {
      setIsSubmitting(true)

      // Prepare the tournament data for API
      // const payload = {
      //   ...tournamentData,
      //   teams: selectedTeams.map((id) => availableTeams.find((team) => team.id === id)),
      //   matches: generatedFixtures,
      // }

      // Call the API to create the tournament
      console.log('buildTournamentPayload: ', buildTournamentPayload);
      await createTournament({ ...buildTournamentPayload } as any)

      // Show success toast
      toast({
        title: "Tournament Created",
        description: `${tournamentData.name} has been created successfully.`,
        variant: "default",
      })

      // Redirect to tournaments page
      // router.push("/admin/tournaments")
    } catch (error) {
      console.error("Error creating tournament:", error)

      // Show error toast
      toast({
        title: "Error",
        description: "Failed to create tournament. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleTeamCreated = (newTeam: any) => {
    // Add the new team to available teams
    const teamToAdd = {
      id: newTeam.id || `team-${Date.now()}`,
      name: newTeam.name,
      code: newTeam.code,
    }

    setAvailableTeams((prev) => [...prev, teamToAdd])

    // Automatically select the newly created team
    setSelectedTeams((prev) => [...prev, teamToAdd.id])

    // Close the modal
    setModalState((prev) => ({
      ...prev,
      isTeamModalOpen: false,
      currentTeamId: null,
    }))

    // Show success toast
    toast({
      title: "Team Added",
      description: `${newTeam.name} has been added to the tournament.`,
      variant: "default",
    })
  }

  const openTeamModal = () => {
    setModalState((prev) => ({
      ...prev,
      isTeamModalOpen: true,
      returnToTeamModal: false,
    }))
  }

  const handleAddPlayerFromTeam = (mobileNumber: string, teamId: string) => {
    setModalState({
      isTeamModalOpen: false,
      isPlayerModalOpen: true,
      currentTeamId: teamId as any,
      returnToTeamModal: true,
      playerMobileNumber: mobileNumber,
    })
  }

  const handlePlayerCreated = (player: any) => {
    toast({
      title: "Player Added",
      description: `${player.name} has been added successfully.`,
      variant: "default",
    })

    // If we need to return to the team modal, reopen it
    if (modalState.returnToTeamModal) {
      setModalState((prev) => ({
        ...prev,
        isPlayerModalOpen: false,
        isTeamModalOpen: true,
        playerMobileNumber: "",
      }))
    } else {
      setModalState((prev) => ({
        ...prev,
        isPlayerModalOpen: false,
        playerMobileNumber: "",
      }))
    }
  }

  return (
    <div className="container py-6 space-y-6">
      <BreadcrumbNavigation
        items={[
          { label: "Admin", href: "/admin" },
          { label: "Tournaments", href: "/admin/tournaments" },
          {
            label: modalState.isTeamModalOpen
              ? "Create Team"
              : modalState.isPlayerModalOpen
                ? "Create Player"
                : "Create Tournament",
            active: true,
          },
        ]}
      />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link href="/admin/tournaments" className="flex items-center gap-2">
              <ArrowLeft size={16} />
              Back to Tournaments
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Create Tournament</h1>
        </div>

        {/* Replace this section */}
        {/* <div className="flex items-center gap-2">
          <Badge variant={step >= 1 ? "default" : "outline"} className="bg-cricket-green-600">
            Step 1
          </Badge>
          <Badge variant={step >= 2 ? "default" : "outline"} className="bg-cricket-green-600">
            Step 2
          </Badge>
          <Badge variant={step >= 3 ? "default" : "outline"} className="bg-cricket-green-600">
            Step 3
          </Badge>
          <Badge variant={step >= 4 ? "default" : "outline"} className="bg-cricket-green-600">
            Step 4
          </Badge>
          <Badge variant={step >= 5 ? "default" : "outline"} className="bg-cricket-green-600">
            Step 5
          </Badge>
        </div> */}

        {/* With this */}
        <ProgressTracker
          steps={[
            { label: "Details", completed: step > 1, current: step === 1 },
            { label: "Rules", completed: step > 2, current: step === 2 },
            { label: "Teams", completed: step > 3, current: step === 3 },
            { label: "Fixtures", completed: step > 4, current: step === 4 },
            { label: "Review", completed: step > 5, current: step === 5 },
          ]}
        />
      </div>

      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Tournament Details</CardTitle>
            <CardDescription>Enter the basic information about the tournament</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Tournament Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="e.g. ICC Cricket World Cup 2025"
                  value={tournamentData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">
                  Tournament Type <span className="text-red-500">*</span>
                </Label>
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
                <Label htmlFor="startDate">
                  Start Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="startDate"
                  name="startDate"
                  type="date"
                  value={tournamentData.startDate}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endDate">
                  End Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="endDate"
                  name="endDate"
                  type="date"
                  value={tournamentData.endDate}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">
                  Location <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="location"
                  name="location"
                  placeholder="e.g. India"
                  value={tournamentData.location}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="format">
                  Tournament Format <span className="text-red-500">*</span>
                </Label>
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
                placeholder="Enter tournament description"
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

            <div className="flex justify-end gap-2 mt-6">
              <Button onClick={handleNext} className="bg-cricket-green-600 hover:bg-cricket-green-700">
                Next Step <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Tournament Rules & Points System</CardTitle>
            <CardDescription>Define the rules and points system for the tournament</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Tabs defaultValue="points" className="w-full">
              <TabsList className="mb-4">
                <TabsTrigger value="points">Points System</TabsTrigger>
                <TabsTrigger value="rules">Tournament Rules</TabsTrigger>
                <TabsTrigger value="prizes">Prizes & Awards</TabsTrigger>
              </TabsList>

              <TabsContent value="points" className="space-y-4">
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

                <div className="space-y-2 border-t pt-4 mt-4">
                  <h3 className="text-md font-medium">Tiebreaker Rules</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="nrr">Net Run Rate</Label>
                      <Switch id="nrr" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="headToHead">Head-to-Head Results</Label>
                      <Switch id="headToHead" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="mostWins">Most Wins</Label>
                      <Switch id="mostWins" defaultChecked />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="rules" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="rules">Tournament Rules</Label>
                  <Textarea
                    id="rules"
                    name="rules"
                    placeholder="Enter tournament rules and regulations"
                    rows={8}
                    value={tournamentData.rules}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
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
              </TabsContent>

              <TabsContent value="prizes" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="prizes">Prizes & Awards</Label>
                  <Textarea
                    id="prizes"
                    name="prizes"
                    placeholder="Enter details about tournament prizes, awards, and recognition"
                    rows={8}
                    value={tournamentData.prizes}
                    onChange={handleInputChange}
                  />
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-between gap-2 mt-6">
              <Button variant="outline" onClick={handlePrevious}>
                <ArrowLeft size={16} className="mr-2" /> Previous
              </Button>
              <Button onClick={handleNext} className="bg-cricket-green-600 hover:bg-cricket-green-700">
                Next Step <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Add Teams</CardTitle>
            <CardDescription>Select teams participating in the tournament</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {availableTeams.map((team) => (
                <div
                  key={team.id}
                  className={`border rounded-md p-3 cursor-pointer transition-colors ${
                    selectedTeams.includes(team.id)
                      ? "border-cricket-green-600 bg-cricket-green-600/10"
                      : "hover:border-muted-foreground"
                  }`}
                  onClick={() => toggleTeamSelection(team.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                      <span className="font-bold">{team.code}</span>
                    </div>
                    <span className="font-medium">{team.name}</span>
                    {selectedTeams.includes(team.id) && <Check size={18} className="ml-auto text-cricket-green-600" />}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-dashed pt-4 mt-4">
              <div className="text-sm">
                <span className="font-medium">Selected Teams:</span> {selectedTeams.length}
              </div>
              <Button variant="outline" size="sm" onClick={openTeamModal}>
                <Plus size={16} className="mr-2" /> Add New Team
              </Button>
            </div>

            <div className="flex justify-between gap-2 mt-6">
              <Button variant="outline" onClick={handlePrevious}>
                <ArrowLeft size={16} className="mr-2" /> Previous
              </Button>
              <Button
                onClick={handleNext}
                className="bg-cricket-green-600 hover:bg-cricket-green-700"
                disabled={selectedTeams.length < 2}
              >
                Next Step <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 4 && (
        <Card>
          <CardHeader>
            <CardTitle>Generate Fixtures</CardTitle>
            <CardDescription>Configure and generate match fixtures for the tournament</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="space-y-2">
                <Label htmlFor="format">Tournament Format</Label>
                <Select
                  value={tournamentData.format}
                  onValueChange={(value) => handleSelectChange("format", value)}
                  disabled={isGeneratingFixtures}
                >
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
                <Select
                  value={tournamentData.matchesPerDay}
                  onValueChange={(value) => handleSelectChange("matchesPerDay", value)}
                  disabled={isGeneratingFixtures}
                >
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
                <Select
                  value={tournamentData.restDays}
                  onValueChange={(value) => handleSelectChange("restDays", value)}
                  disabled={isGeneratingFixtures}
                >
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

            <Button
              className="bg-cricket-green-600 hover:bg-cricket-green-700 mb-6"
              onClick={generateFixtures}
              disabled={isGeneratingFixtures || generatedFixtures.length > 0}
            >
              {isGeneratingFixtures
                ? "Generating..."
                : generatedFixtures.length > 0
                  ? "Fixtures Generated"
                  : "Generate Fixtures"}
            </Button>

            {isGeneratingFixtures && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Generating fixtures based on selected teams and format...</p>
                <div className="mt-4 h-2 w-full bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-cricket-green-600 animate-pulse rounded-full"></div>
                </div>
              </div>
            )}

            {generatedFixtures.length > 0 && (
              <div className="border rounded-md p-4">
                <h3 className="text-lg font-medium mb-4">Generated Fixtures</h3>
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                  {generatedFixtures.map((fixture) => (
                    <div
                      key={fixture.id}
                      className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-md"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge>{fixture.stage}</Badge>
                          <span className="text-sm">
                            {fixture.team1.name} vs {fixture.team2.name}
                          </span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar size={14} />
                            <span>{fixture.date}</span>
                            <Clock size={14} className="ml-2" />
                            <span>{fixture.time}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin size={14} />
                        <span>{fixture.venue.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-between gap-2 mt-6">
              <Button variant="outline" onClick={handlePrevious}>
                <ArrowLeft size={16} className="mr-2" /> Previous
              </Button>
              <Button
                onClick={handleNext}
                className="bg-cricket-green-600 hover:bg-cricket-green-700"
                disabled={generatedFixtures.length === 0}
              >
                Next Step <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 5 && (
        <Card>
          <CardHeader>
            <CardTitle>Review & Confirm</CardTitle>
            <CardDescription>Review tournament details before creating</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-muted-foreground mb-1">Tournament Details</h3>
                  <div className="border rounded-md p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Name:</span>
                      <span className="font-medium">{tournamentData.name || "ICC Cricket World Cup 2025"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Type:</span>
                      <span className="font-medium">{tournamentData.type || "ODI"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Dates:</span>
                      <span className="font-medium">
                        {tournamentData.startDate || "2025-02-15"} to {tournamentData.endDate || "2025-04-10"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location:</span>
                      <span className="font-medium">{tournamentData.location || "India"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Format:</span>
                      <span className="font-medium">{tournamentData.format || "Round Robin"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Max Teams:</span>
                      <span className="font-medium">{tournamentData.maxTeams}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-muted-foreground mb-1">Points System</h3>
                  <div className="border rounded-md p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Win:</span>
                      <span className="font-medium">{tournamentData.pointsForWin} points</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Draw/Tie:</span>
                      <span className="font-medium">{tournamentData.pointsForDraw} points</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Loss:</span>
                      <span className="font-medium">{tournamentData.pointsForLoss} points</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">No Result:</span>
                      <span className="font-medium">{tournamentData.pointsForNoResult} points</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-muted-foreground mb-1">Selected Teams</h3>
                  <div className="border rounded-md p-4">
                    <div className="grid grid-cols-2 gap-2">
                      {selectedTeams.length > 0 ? (
                        availableTeams
                          .filter((team) => selectedTeams.includes(team.id))
                          .map((team) => (
                            <div key={team.id} className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
                                <span className="text-xs font-bold">{team.code}</span>
                              </div>
                              <span className="text-sm">{team.name}</span>
                            </div>
                          ))
                      ) : (
                        <div className="col-span-2 text-sm text-muted-foreground">No teams selected</div>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-muted-foreground mb-1">Fixtures Summary</h3>
                  <div className="border rounded-md p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Matches:</span>
                      <span className="font-medium">{generatedFixtures.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">First Match:</span>
                      <span className="font-medium">
                        {generatedFixtures.length > 0 ? generatedFixtures[0].date : "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Match:</span>
                      <span className="font-medium">
                        {generatedFixtures.length > 0 ? generatedFixtures[generatedFixtures.length - 1].date : "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-6 mt-6">
              <div className="flex justify-between gap-2">
                <Button variant="outline" onClick={handlePrevious}>
                  <ArrowLeft size={16} className="mr-2" /> Previous
                </Button>
                <Button
                  onClick={handleCreateTournament}
                  className="bg-cricket-green-600 hover:bg-cricket-green-700"
                  disabled={isSubmitting}
                >
                  <Trophy size={16} className="mr-2" /> {isSubmitting ? "Creating..." : "Create Tournament"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Team Form Modal */}
      {modalState.isTeamModalOpen && (
        <TeamFormModal
          isOpen={modalState.isTeamModalOpen}
          onClose={() => setModalState((prev) => ({ ...prev, isTeamModalOpen: false }))}
          mode="create"
          onSuccess={handleTeamCreated}
          onAddPlayer={handleAddPlayerFromTeam}
        />
      )}

      {/* Player Form Modal */}
      {modalState.isPlayerModalOpen && (
        <PlayerFormModal
          isOpen={modalState.isPlayerModalOpen}
          onClose={() => {
            if (modalState.returnToTeamModal) {
              setModalState((prev) => ({
                ...prev,
                isPlayerModalOpen: false,
                isTeamModalOpen: true,
              }))
            } else {
              setModalState((prev) => ({ ...prev, isPlayerModalOpen: false }))
            }
          }}
          mobileNumber={modalState.playerMobileNumber}
          onSuccess={handlePlayerCreated}
        />
      )}
    </div>
  )
}
