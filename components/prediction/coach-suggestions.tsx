"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BrainCircuit,
  Users,
  Swords,
  Dumbbell,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Download,
} from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface CoachSuggestionsProps {
  teamA: any
  teamB: any
  suggestions?: any
}

export function CoachSuggestions({ teamA, teamB, suggestions }: CoachSuggestionsProps) {
  const [selectedTab, setSelectedTab] = useState("batting-order")

  // If no suggestions are provided, use mock data
  const mockSuggestions = {
    battingOrder: {
      recommended: [
        {
          name: "Rohit Sharma",
          position: 1,
          reason: "Strong against new ball, high strike rate in powerplay",
          confidence: 85,
        },
        {
          name: "KL Rahul",
          position: 2,
          reason: "Complements Rohit with solid technique, good against pace",
          confidence: 80,
        },
        {
          name: "Virat Kohli",
          position: 3,
          reason: "Best player against spin, anchors innings",
          confidence: 90,
        },
        {
          name: "Suryakumar Yadav",
          position: 4,
          reason: "Versatile player, can accelerate or rebuild",
          confidence: 75,
        },
        {
          name: "Rishabh Pant",
          position: 5,
          reason: "Left-hander disrupts bowling rhythm, strong against spin",
          confidence: 70,
        },
        {
          name: "Hardik Pandya",
          position: 6,
          reason: "Power hitter for death overs, can handle pace",
          confidence: 85,
        },
        {
          name: "Ravindra Jadeja",
          position: 7,
          reason: "Reliable finisher, can hit from ball one",
          confidence: 75,
        },
      ],
      keyInsights: [
        "Left-right combinations maintained throughout to disrupt bowling rhythm",
        "Power hitters positioned for death overs (16-20)",
        "Strong players of spin in middle overs (7-15)",
      ],
    },
    bowlingStrategy: {
      powerplay: [
        {
          name: "Jasprit Bumrah",
          overs: "1-4",
          reason: "Swing with new ball, economy in powerplay",
          confidence: 90,
        },
        {
          name: "Mohammed Shami",
          overs: "1-4",
          reason: "Complements Bumrah, attacks stumps",
          confidence: 85,
        },
      ],
      middle: [
        {
          name: "Yuzvendra Chahal",
          overs: "7-15",
          reason: "Top wicket-taker against opposition middle order",
          confidence: 80,
        },
        {
          name: "Ravindra Jadeja",
          overs: "7-15",
          reason: "Economical, controls run rate",
          confidence: 75,
        },
        {
          name: "Hardik Pandya",
          overs: "7-15",
          reason: "Change of pace, breaks partnerships",
          confidence: 70,
        },
      ],
      death: [
        {
          name: "Jasprit Bumrah",
          overs: "16-20",
          reason: "Best yorker bowler, low economy at death",
          confidence: 95,
        },
        {
          name: "Arshdeep Singh",
          overs: "16-20",
          reason: "Left-arm angle, good at wide yorkers",
          confidence: 80,
        },
      ],
      keyInsights: [
        "Save 2 overs of Bumrah for death (16-20)",
        "Use spin during middle overs (7-15) when ball is older",
        "Rotate bowlers to prevent batsmen from settling",
      ],
    },
    playerRotation: {
      rest: [
        {
          name: "Virat Kohli",
          reason: "Signs of fatigue, played last 10 matches consecutively",
          confidence: 65,
        },
        {
          name: "Jasprit Bumrah",
          reason: "High workload, risk of injury if overplayed",
          confidence: 75,
        },
      ],
      promote: [
        {
          name: "Shubman Gill",
          reason: "In excellent form, ready for more responsibility",
          confidence: 80,
        },
        {
          name: "Arshdeep Singh",
          reason: "Developing well, needs more exposure at highest level",
          confidence: 70,
        },
      ],
      keyInsights: [
        "Rotate fast bowlers to manage workload",
        "Give opportunities to in-form players",
        "Rest players showing signs of fatigue or minor niggles",
      ],
    },
  }

  const suggestionData =
    suggestions && suggestions.battingOrder && suggestions.bowlingStrategy && suggestions.playerRotation
      ? suggestions
      : mockSuggestions

  return (
    <Card className="mb-8 bg-gradient-to-br from-slate-800 to-slate-900 border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BrainCircuit className="h-5 w-5 text-purple-400" />
          Coach&apos;s Suggestions
        </CardTitle>
        <CardDescription>AI-powered strategic recommendations for optimal team performance</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid grid-cols-3 mb-6">
            <TabsTrigger value="batting-order" className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>Batting Order</span>
            </TabsTrigger>
            <TabsTrigger value="bowling-strategy" className="flex items-center gap-1">
              <Swords className="h-4 w-4" />
              <span>Bowling Strategy</span>
            </TabsTrigger>
            <TabsTrigger value="player-rotation" className="flex items-center gap-1">
              <Dumbbell className="h-4 w-4" />
              <span>Player Rotation</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="batting-order" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <h3 className="text-lg font-medium mb-4">Recommended Batting Order</h3>
                <div className="space-y-3">
                  {(suggestionData.battingOrder?.recommended || []).map((player, index) => (
                    <div key={index} className="flex items-center p-3 bg-slate-800 rounded-md">
                      <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center mr-3">
                        <span className="font-bold">{player.position}</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{player.name}</p>
                        <p className="text-xs text-muted-foreground">{player.reason}</p>
                      </div>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Badge
                              className={
                                player.confidence >= 80
                                  ? "bg-green-600"
                                  : player.confidence >= 70
                                    ? "bg-yellow-600"
                                    : "bg-red-600"
                              }
                            >
                              {player.confidence}%
                            </Badge>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Confidence in this recommendation</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4">Key Insights</h3>
                <div className="space-y-3">
                  {(suggestionData.battingOrder?.keyInsights || []).map((insight, index) => (
                    <div key={index} className="p-3 bg-slate-800 rounded-md flex items-start gap-2">
                      <ArrowUpRight className="h-4 w-4 text-purple-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm">{insight}</p>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full mt-6">
                  <Download className="mr-2 h-4 w-4" />
                  Export Batting Plan
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="bowling-strategy" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-4">Powerplay (Overs 1-6)</h3>
                    <div className="space-y-3">
                      {(suggestionData.bowlingStrategy?.powerplay || []).map((bowler, index) => (
                        <div key={index} className="flex items-center p-3 bg-slate-800 rounded-md">
                          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center mr-3">
                            <span className="font-bold">{index + 1}</span>
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{bowler.name}</p>
                            <p className="text-xs text-muted-foreground">{bowler.reason}</p>
                          </div>
                          <Badge variant="outline">Overs {bowler.overs}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-4">Middle Overs (7-15)</h3>
                    <div className="space-y-3">
                      {(suggestionData.bowlingStrategy?.middle || []).map((bowler, index) => (
                        <div key={index} className="flex items-center p-3 bg-slate-800 rounded-md">
                          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center mr-3">
                            <span className="font-bold">{index + 1}</span>
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{bowler.name}</p>
                            <p className="text-xs text-muted-foreground">{bowler.reason}</p>
                          </div>
                          <Badge variant="outline">Overs {bowler.overs}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-4">Death Overs (16-20)</h3>
                    <div className="space-y-3">
                      {(suggestionData.bowlingStrategy?.death || []).map((bowler, index) => (
                        <div key={index} className="flex items-center p-3 bg-slate-800 rounded-md">
                          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center mr-3">
                            <span className="font-bold">{index + 1}</span>
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{bowler.name}</p>
                            <p className="text-xs text-muted-foreground">{bowler.reason}</p>
                          </div>
                          <Badge variant="outline">Overs {bowler.overs}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4">Key Insights</h3>
                <div className="space-y-3">
                  {(suggestionData.bowlingStrategy?.keyInsights || []).map((insight, index) => (
                    <div key={index} className="p-3 bg-slate-800 rounded-md flex items-start gap-2">
                      <ArrowUpRight className="h-4 w-4 text-purple-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm">{insight}</p>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full mt-6">
                  <Download className="mr-2 h-4 w-4" />
                  Export Bowling Plan
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="player-rotation" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-500" />
                      Players to Rest/Rotate
                    </h3>
                    <div className="space-y-3">
                      {(suggestionData.playerRotation?.rest || []).map((player, index) => (
                        <div key={index} className="flex items-center p-3 bg-slate-800 rounded-md">
                          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center mr-3">
                            <XCircle className="h-5 w-5 text-red-500" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{player.name}</p>
                            <p className="text-xs text-muted-foreground">{player.reason}</p>
                          </div>
                          <Badge
                            className={
                              player.confidence >= 80
                                ? "bg-green-600"
                                : player.confidence >= 70
                                  ? "bg-yellow-600"
                                  : "bg-red-600"
                            }
                          >
                            {player.confidence}%
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      Players to Promote
                    </h3>
                    <div className="space-y-3">
                      {(suggestionData.playerRotation?.promote || []).map((player, index) => (
                        <div key={index} className="flex items-center p-3 bg-slate-800 rounded-md">
                          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center mr-3">
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{player.name}</p>
                            <p className="text-xs text-muted-foreground">{player.reason}</p>
                          </div>
                          <Badge
                            className={
                              player.confidence >= 80
                                ? "bg-green-600"
                                : player.confidence >= 70
                                  ? "bg-yellow-600"
                                  : "bg-red-600"
                            }
                          >
                            {player.confidence}%
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4">Key Insights</h3>
                <div className="space-y-3">
                  {(suggestionData.playerRotation?.keyInsights || []).map((insight, index) => (
                    <div key={index} className="p-3 bg-slate-800 rounded-md flex items-start gap-2">
                      <ArrowUpRight className="h-4 w-4 text-purple-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm">{insight}</p>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full mt-6">
                  <Download className="mr-2 h-4 w-4" />
                  Export Rotation Plan
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
