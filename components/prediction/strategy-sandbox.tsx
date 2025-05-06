"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Beaker, Users, Shuffle, Waves, RefreshCcw, TrendingUp, TrendingDown, Minus, Plus } from "lucide-react"

interface StrategySandboxProps {
  teamA: any
  teamB: any
  initialProbability: {
    teamA: number
    teamB: number
  }
}

export function StrategySandbox({ teamA, teamB, initialProbability }: StrategySandboxProps) {
  const [selectedTab, setSelectedTab] = useState("player-selection")
  const [winProbability, setWinProbability] = useState(initialProbability)
  const [animateProgress, setAnimateProgress] = useState(false)
  const [battingFirst, setBattingFirst] = useState(true)
  const [pitchType, setPitchType] = useState("balanced")

  // Mock player data
  const mockTeamAPlayers = [
    {
      id: "a1",
      name: "Rohit Sharma",
      role: "Batsman",
      image: "/placeholder.svg?height=80&width=80",
      selected: true,
      impact: 8.5,
    },
    {
      id: "a2",
      name: "Virat Kohli",
      role: "Batsman",
      image: "/placeholder.svg?height=80&width=80",
      selected: true,
      impact: 9.2,
    },
    {
      id: "a3",
      name: "KL Rahul",
      role: "Batsman",
      image: "/placeholder.svg?height=80&width=80",
      selected: true,
      impact: 7.8,
    },
    {
      id: "a4",
      name: "Rishabh Pant",
      role: "Wicketkeeper",
      image: "/placeholder.svg?height=80&width=80",
      selected: true,
      impact: 7.5,
    },
    {
      id: "a5",
      name: "Hardik Pandya",
      role: "All-rounder",
      image: "/placeholder.svg?height=80&width=80",
      selected: true,
      impact: 8.0,
    },
    {
      id: "a6",
      name: "Ravindra Jadeja",
      role: "All-rounder",
      image: "/placeholder.svg?height=80&width=80",
      selected: true,
      impact: 7.9,
    },
    {
      id: "a7",
      name: "Jasprit Bumrah",
      role: "Bowler",
      image: "/placeholder.svg?height=80&width=80",
      selected: true,
      impact: 9.0,
    },
    {
      id: "a8",
      name: "Mohammed Shami",
      role: "Bowler",
      image: "/placeholder.svg?height=80&width=80",
      selected: true,
      impact: 8.2,
    },
    {
      id: "a9",
      name: "Yuzvendra Chahal",
      role: "Bowler",
      image: "/placeholder.svg?height=80&width=80",
      selected: true,
      impact: 7.7,
    },
    {
      id: "a10",
      name: "Kuldeep Yadav",
      role: "Bowler",
      image: "/placeholder.svg?height=80&width=80",
      selected: false,
      impact: 7.6,
    },
    {
      id: "a11",
      name: "Shubman Gill",
      role: "Batsman",
      image: "/placeholder.svg?height=80&width=80",
      selected: false,
      impact: 7.4,
    },
  ]

  const mockTeamBPlayers = [
    {
      id: "b1",
      name: "David Warner",
      role: "Batsman",
      image: "/placeholder.svg?height=80&width=80",
      selected: true,
      impact: 8.3,
    },
    {
      id: "b2",
      name: "Steve Smith",
      role: "Batsman",
      image: "/placeholder.svg?height=80&width=80",
      selected: true,
      impact: 8.7,
    },
    // Add more players as needed
  ]

  const [teamAPlayers, setTeamAPlayers] = useState(mockTeamAPlayers)
  const [teamBPlayers, setTeamBPlayers] = useState(mockTeamBPlayers)

  // Update win probability when selections change
  useEffect(() => {
    // Simulate recalculation of win probability based on selections
    const calculateNewProbability = () => {
      // Get total impact of selected players
      const teamAImpact = teamAPlayers
        .filter((player) => player.selected)
        .reduce((sum, player) => sum + player.impact, 0)

      const teamBImpact = teamBPlayers
        .filter((player) => player.selected)
        .reduce((sum, player) => sum + player.impact, 0)

      // Apply pitch type modifier
      let pitchModifier = 0
      if (pitchType === "spin-friendly") {
        // Assume team A is better against spin
        pitchModifier = 5
      } else if (pitchType === "pace-friendly") {
        // Assume team B is better against pace
        pitchModifier = -5
      }

      // Apply batting first modifier
      const tossModifier = battingFirst ? 3 : -3

      // Calculate new probabilities
      let teamAProb = Math.round((teamAImpact / (teamAImpact + teamBImpact)) * 100 + pitchModifier + tossModifier)
      teamAProb = Math.max(10, Math.min(90, teamAProb)) // Clamp between 10 and 90

      return {
        teamA: teamAProb,
        teamB: 100 - teamAProb,
      }
    }

    // Delay to allow for animation
    setTimeout(() => {
      setAnimateProgress(false)
      const newProbability = calculateNewProbability()
      setWinProbability(newProbability)
      setTimeout(() => setAnimateProgress(true), 100)
    }, 300)
  }, [teamAPlayers, teamBPlayers, battingFirst, pitchType])

  // Toggle player selection
  const togglePlayerSelection = (playerId: string, team: "A" | "B") => {
    if (team === "A") {
      setTeamAPlayers(
        teamAPlayers.map((player) => (player.id === playerId ? { ...player, selected: !player.selected } : player)),
      )
    } else {
      setTeamBPlayers(
        teamBPlayers.map((player) => (player.id === playerId ? { ...player, selected: !player.selected } : player)),
      )
    }
  }

  // Reset to initial state
  const resetSimulation = () => {
    setTeamAPlayers(mockTeamAPlayers)
    setTeamBPlayers(mockTeamBPlayers)
    setBattingFirst(true)
    setPitchType("balanced")
    setWinProbability(initialProbability)
  }

  return (
    <Card className="mb-8 bg-gradient-to-br from-slate-800 to-slate-900 border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Beaker className="h-5 w-5 text-blue-400" />
          Strategy Sandbox
        </CardTitle>
        <CardDescription>Simulate different scenarios to optimize your match strategy</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid grid-cols-3 mb-6">
            <TabsTrigger value="player-selection" className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>Playing XI</span>
            </TabsTrigger>
            <TabsTrigger value="toss-decision" className="flex items-center gap-1">
              <Shuffle className="h-4 w-4" />
              <span>Toss Decision</span>
            </TabsTrigger>
            <TabsTrigger value="pitch-conditions" className="flex items-center gap-1">
              <Waves className="h-4 w-4" />
              <span>Pitch Conditions</span>
            </TabsTrigger>
          </TabsList>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-medium">Win Probability</h3>
              <Button variant="outline" size="sm" onClick={resetSimulation}>
                <RefreshCcw className="mr-2 h-4 w-4" />
                Reset Simulation
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{teamA.name}</span>
                  <span>{teamB.name}</span>
                </div>
                <div className="relative h-8 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full bg-cricket-green-600 rounded-l-full transition-all duration-1000 ease-out"
                    style={{ width: animateProgress ? `${winProbability.teamA}%` : "0%" }}
                  ></div>
                  <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-sm font-medium">
                    {winProbability.teamA}% vs {winProbability.teamB}%
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-3 rounded-md flex items-start gap-2">
                {winProbability.teamA > initialProbability.teamA ? (
                  <TrendingUp className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                ) : winProbability.teamA < initialProbability.teamA ? (
                  <TrendingDown className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                ) : (
                  <Minus className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                )}
                <div>
                  <p className="text-sm font-medium">
                    {winProbability.teamA > initialProbability.teamA
                      ? `${teamA.name}'s win probability increased by ${winProbability.teamA - initialProbability.teamA}%`
                      : winProbability.teamA < initialProbability.teamA
                        ? `${teamA.name}'s win probability decreased by ${initialProbability.teamA - winProbability.teamA}%`
                        : "Win probability unchanged"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Based on your current selections and scenario settings
                  </p>
                </div>
              </div>
            </div>
          </div>

          <TabsContent value="player-selection" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium mb-4">{teamA.name} Playing XI</h3>
                <div className="space-y-2">
                  {teamAPlayers.map((player) => (
                    <div
                      key={player.id}
                      className={`flex items-center p-3 rounded-md ${
                        player.selected ? "bg-slate-800" : "bg-slate-900 opacity-60"
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-700 mr-3">
                        <Image
                          src={player.image || "/placeholder.svg"}
                          alt={player.name}
                          width={40}
                          height={40}
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{player.name}</p>
                        <p className="text-xs text-muted-foreground">{player.role}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">Impact: {player.impact}</Badge>
                        <Switch
                          checked={player.selected}
                          onCheckedChange={() => togglePlayerSelection(player.id, "A")}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4">{teamB.name} Playing XI</h3>
                <div className="space-y-2">
                  {teamBPlayers.map((player) => (
                    <div
                      key={player.id}
                      className={`flex items-center p-3 rounded-md ${
                        player.selected ? "bg-slate-800" : "bg-slate-900 opacity-60"
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-700 mr-3">
                        <Image
                          src={player.image || "/placeholder.svg"}
                          alt={player.name}
                          width={40}
                          height={40}
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{player.name}</p>
                        <p className="text-xs text-muted-foreground">{player.role}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">Impact: {player.impact}</Badge>
                        <Switch
                          checked={player.selected}
                          onCheckedChange={() => togglePlayerSelection(player.id, "B")}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="toss-decision" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800 p-6 rounded-md">
                <h3 className="text-lg font-medium mb-4">Toss Decision</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="batting-first" className="flex items-center gap-2 cursor-pointer">
                      <span>Bat First</span>
                    </Label>
                    <Switch id="batting-first" checked={battingFirst} onCheckedChange={setBattingFirst} />
                  </div>

                  <div className="p-4 bg-slate-700 rounded-md">
                    <h4 className="font-medium mb-2">Current Selection:</h4>
                    <p className="text-sm">
                      {teamA.name} will {battingFirst ? "bat" : "bowl"} first if they win the toss
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium">Historical Data:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="p-3 bg-slate-700 rounded-md text-center">
                        <p className="text-xs text-muted-foreground">Teams Batting First</p>
                        <p className="font-medium">Win 45% of matches</p>
                      </div>
                      <div className="p-3 bg-slate-700 rounded-md text-center">
                        <p className="text-xs text-muted-foreground">Teams Bowling First</p>
                        <p className="font-medium">Win 55% of matches</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-md">
                <h3 className="text-lg font-medium mb-4">Impact Analysis</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-700 rounded-md flex items-start gap-2">
                    {battingFirst ? (
                      <>
                        <Plus className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium">Advantages of Batting First</p>
                          <ul className="text-xs text-muted-foreground list-disc pl-4 mt-1 space-y-1">
                            <li>Set a target without scoreboard pressure</li>
                            <li>Pitch may deteriorate in second innings</li>
                            <li>{teamA.name} has strong top-order batsmen</li>
                          </ul>
                        </div>
                      </>
                    ) : (
                      <>
                        <Plus className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium">Advantages of Bowling First</p>
                          <ul className="text-xs text-muted-foreground list-disc pl-4 mt-1 space-y-1">
                            <li>Know the target when batting</li>
                            <li>Potential dew factor in second innings</li>
                            <li>{teamA.name} has strong chase record</li>
                          </ul>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="p-4 bg-slate-700 rounded-md flex items-start gap-2">
                    {battingFirst ? (
                      <>
                        <Minus className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium">Disadvantages of Batting First</p>
                          <ul className="text-xs text-muted-foreground list-disc pl-4 mt-1 space-y-1">
                            <li>Unknown par score</li>
                            <li>May face difficult batting conditions early</li>
                            <li>{teamB.name} has strong bowling attack</li>
                          </ul>
                        </div>
                      </>
                    ) : (
                      <>
                        <Minus className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium">Disadvantages of Bowling First</p>
                          <ul className="text-xs text-muted-foreground list-disc pl-4 mt-1 space-y-1">
                            <li>Scoreboard pressure when chasing</li>
                            <li>Pitch may deteriorate for batting</li>
                            <li>{teamB.name} has strong batting lineup</li>
                          </ul>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="p-4 bg-slate-700 rounded-md">
                    <p className="text-sm">
                      <span className="font-medium">Recommendation: </span>
                      {battingFirst
                        ? "Consider bowling first at this venue due to historical advantage."
                        : "Good choice! Bowling first has historically been advantageous at this venue."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="pitch-conditions" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800 p-6 rounded-md">
                <h3 className="text-lg font-medium mb-4">Pitch Conditions</h3>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="pitch-type">Select Pitch Type</Label>
                    <Select value={pitchType} onValueChange={setPitchType}>
                      <SelectTrigger id="pitch-type">
                        <SelectValue placeholder="Select pitch type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="balanced">Balanced</SelectItem>
                        <SelectItem value="spin-friendly">Spin-friendly</SelectItem>
                        <SelectItem value="pace-friendly">Pace-friendly</SelectItem>
                        <SelectItem value="batting-friendly">Batting-friendly</SelectItem>
                        <SelectItem value="bowling-friendly">Bowling-friendly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="p-4 bg-slate-700 rounded-md">
                    <h4 className="font-medium mb-2">Current Selection:</h4>
                    <p className="text-sm capitalize">{pitchType.replace("-", " ")} pitch conditions</p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium">Expected Pitch Behavior:</h4>
                    <div className="p-3 bg-slate-700 rounded-md">
                      {pitchType === "balanced" && (
                        <p className="text-sm">
                          Even assistance to both batsmen and bowlers. No significant advantage to either team.
                        </p>
                      )}
                      {pitchType === "spin-friendly" && (
                        <p className="text-sm">
                          Will assist spin bowlers, especially in the second innings. Teams with quality spinners will
                          have an advantage.
                        </p>
                      )}
                      {pitchType === "pace-friendly" && (
                        <p className="text-sm">
                          Will assist pace bowlers with bounce and movement. Teams with quality fast bowlers will have
                          an advantage.
                        </p>
                      )}
                      {pitchType === "batting-friendly" && (
                        <p className="text-sm">
                          Flat pitch with minimal assistance to bowlers. Expect high scores and advantage to teams with
                          strong batting.
                        </p>
                      )}
                      {pitchType === "bowling-friendly" && (
                        <p className="text-sm">
                          Difficult batting conditions with assistance to all types of bowlers. Expect low scores and
                          advantage to teams with varied bowling attack.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-md">
                <h3 className="text-lg font-medium mb-4">Team Adaptation</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-700 rounded-md">
                      <h4 className="font-medium mb-2">{teamA.name}</h4>
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs text-muted-foreground">Spin Bowling Strength</p>
                          <div className="h-2 w-full bg-slate-600 rounded-full mt-1">
                            <div className="h-full bg-cricket-green-600 rounded-full" style={{ width: "75%" }}></div>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Pace Bowling Strength</p>
                          <div className="h-2 w-full bg-slate-600 rounded-full mt-1">
                            <div className="h-full bg-cricket-green-600 rounded-full" style={{ width: "85%" }}></div>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Playing Spin</p>
                          <div className="h-2 w-full bg-slate-600 rounded-full mt-1">
                            <div className="h-full bg-cricket-green-600 rounded-full" style={{ width: "80%" }}></div>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Playing Pace</p>
                          <div className="h-2 w-full bg-slate-600 rounded-full mt-1">
                            <div className="h-full bg-cricket-green-600 rounded-full" style={{ width: "70%" }}></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-700 rounded-md">
                      <h4 className="font-medium mb-2">{teamB.name}</h4>
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs text-muted-foreground">Spin Bowling Strength</p>
                          <div className="h-2 w-full bg-slate-600 rounded-full mt-1">
                            <div className="h-full bg-cricket-green-600 rounded-full" style={{ width: "65%" }}></div>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Pace Bowling Strength</p>
                          <div className="h-2 w-full bg-slate-600 rounded-full mt-1">
                            <div className="h-full bg-cricket-green-600 rounded-full" style={{ width: "90%" }}></div>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Playing Spin</p>
                          <div className="h-2 w-full bg-slate-600 rounded-full mt-1">
                            <div className="h-full bg-cricket-green-600 rounded-full" style={{ width: "60%" }}></div>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Playing Pace</p>
                          <div className="h-2 w-full bg-slate-600 rounded-full mt-1">
                            <div className="h-full bg-cricket-green-600 rounded-full" style={{ width: "85%" }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-700 rounded-md">
                    <h4 className="font-medium mb-2">Pitch Impact Analysis:</h4>
                    {pitchType === "balanced" && (
                      <p className="text-sm">
                        On a balanced pitch, both teams have equal opportunities. Focus on overall team strength rather
                        than specific skill sets.
                      </p>
                    )}
                    {pitchType === "spin-friendly" && (
                      <p className="text-sm">
                        {teamA.name} has stronger spin bowling and batting against spin, giving them an advantage on
                        this pitch type.
                      </p>
                    )}
                    {pitchType === "pace-friendly" && (
                      <p className="text-sm">
                        {teamB.name} has superior pace bowling and batting against pace, giving them an advantage on
                        this pitch type.
                      </p>
                    )}
                    {pitchType === "batting-friendly" && (
                      <p className="text-sm">
                        Both teams have strong batting lineups, but {teamA.name}'s more balanced attack may provide a
                        slight edge.
                      </p>
                    )}
                    {pitchType === "bowling-friendly" && (
                      <p className="text-sm">
                        {teamB.name}'s superior pace attack gives them an advantage on a bowling-friendly surface.
                      </p>
                    )}
                  </div>

                  <div className="p-4 bg-slate-700 rounded-md">
                    <p className="text-sm">
                      <span className="font-medium">Recommendation: </span>
                      {pitchType === "spin-friendly"
                        ? `Include additional spin options in your playing XI. Consider adding Kuldeep Yadav.`
                        : pitchType === "pace-friendly"
                          ? `Strengthen your pace attack. Consider playing an extra fast bowler.`
                          : `Maintain a balanced team composition for these pitch conditions.`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
