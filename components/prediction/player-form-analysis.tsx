"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, Activity } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface PlayerFormAnalysisProps {
  teamA: any
  teamB: any
  playerData: {
    teamA: any[]
    teamB: any[]
  }
}

export function PlayerFormAnalysis({ teamA, teamB, playerData }: PlayerFormAnalysisProps) {
  const [activeTeam, setActiveTeam] = useState<string>("teamA")

  const prepareFormTrendData = (player: any) => {
    if (!player.recentPerformances) return []

    return player.recentPerformances.map((perf: any, index: number) => ({
      match: `Match ${index + 1}`,
      performance: perf.score || 0,
      wickets: perf.wickets || 0,
    }))
  }

  return (
    <Card className="mb-8 bg-gradient-to-br from-slate-800 to-slate-900 border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-blue-400" />
          Player Form Analysis
        </CardTitle>
        <CardDescription>Recent performance trends and fatigue indicators</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="teamA" onValueChange={setActiveTeam}>
          <TabsList className="mb-6 grid w-full grid-cols-2">
            <TabsTrigger value="teamA" className="flex items-center gap-2">
              {teamA.logo && (
                <div className="w-5 h-5 rounded-full overflow-hidden bg-slate-700">
                  <Image
                    src={teamA.logo || "/placeholder.svg?height=20&width=20"}
                    alt={teamA.name}
                    width={20}
                    height={20}
                    className="object-contain"
                  />
                </div>
              )}
              <span>{teamA.name}</span>
            </TabsTrigger>
            <TabsTrigger value="teamB" className="flex items-center gap-2">
              {teamB.logo && (
                <div className="w-5 h-5 rounded-full overflow-hidden bg-slate-700">
                  <Image
                    src={teamB.logo || "/placeholder.svg?height=20&width=20"}
                    alt={teamB.name}
                    width={20}
                    height={20}
                    className="object-contain"
                  />
                </div>
              )}
              <span>{teamB.name}</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="teamA">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {playerData.teamA.map((player, index) => (
                <Card key={index} className="bg-slate-800 border-0">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg">{player.name}</CardTitle>
                      <Badge
                        className={
                          player.form === "good"
                            ? "bg-green-600"
                            : player.form === "poor"
                              ? "bg-red-600"
                              : "bg-yellow-600"
                        }
                      >
                        {player.form ? player.form.charAt(0).toUpperCase() + player.form.slice(1) : "Unknown Form"}
                      </Badge>
                    </div>
                    <CardDescription>{player.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Form</span>
                          <span>{player.formRating}/10</span>
                        </div>
                        <Progress value={player.formRating * 10} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Fatigue</span>
                          <span>{player.fatigue}/10</span>
                        </div>
                        <Progress
                          value={player.fatigue * 10}
                          className={`h-2 ${
                            player.fatigue > 7 ? "bg-red-600" : player.fatigue > 4 ? "bg-yellow-600" : "bg-green-600"
                          }`}
                        />
                      </div>

                      <div className="h-32">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={prepareFormTrendData(player)}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="match" tick={{ fontSize: 10 }} />
                            <YAxis tick={{ fontSize: 10 }} />
                            <Tooltip />
                            <Line
                              type="monotone"
                              dataKey="performance"
                              name="Performance"
                              stroke="#4CAF50"
                              activeDot={{ r: 8 }}
                            />
                            {player.role === "Bowler" && (
                              <Line
                                type="monotone"
                                dataKey="wickets"
                                name="Wickets"
                                stroke="#2196F3"
                                activeDot={{ r: 8 }}
                              />
                            )}
                          </LineChart>
                        </ResponsiveContainer>
                      </div>

                      {player.alerts && player.alerts.length > 0 && (
                        <div className="mt-3 p-2 bg-slate-700 rounded-md">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="h-4 w-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                            <p className="text-xs">{player.alerts.join(", ")}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="teamB">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {playerData.teamB.map((player, index) => (
                <Card key={index} className="bg-slate-800 border-0">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg">{player.name}</CardTitle>
                      <Badge
                        className={
                          player.form === "good"
                            ? "bg-green-600"
                            : player.form === "poor"
                              ? "bg-red-600"
                              : "bg-yellow-600"
                        }
                      >
                        {player.form ? player.form.charAt(0).toUpperCase() + player.form.slice(1) : "Unknown Form"}
                      </Badge>
                    </div>
                    <CardDescription>{player.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Form</span>
                          <span>{player.formRating}/10</span>
                        </div>
                        <Progress value={player.formRating * 10} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Fatigue</span>
                          <span>{player.fatigue}/10</span>
                        </div>
                        <Progress
                          value={player.fatigue * 10}
                          className={`h-2 ${
                            player.fatigue > 7 ? "bg-red-600" : player.fatigue > 4 ? "bg-yellow-600" : "bg-green-600"
                          }`}
                        />
                      </div>

                      <div className="h-32">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={prepareFormTrendData(player)}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="match" tick={{ fontSize: 10 }} />
                            <YAxis tick={{ fontSize: 10 }} />
                            <Tooltip />
                            <Line
                              type="monotone"
                              dataKey="performance"
                              name="Performance"
                              stroke="#4CAF50"
                              activeDot={{ r: 8 }}
                            />
                            {player.role === "Bowler" && (
                              <Line
                                type="monotone"
                                dataKey="wickets"
                                name="Wickets"
                                stroke="#2196F3"
                                activeDot={{ r: 8 }}
                              />
                            )}
                          </LineChart>
                        </ResponsiveContainer>
                      </div>

                      {player.alerts && player.alerts.length > 0 && (
                        <div className="mt-3 p-2 bg-slate-700 rounded-md">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="h-4 w-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                            <p className="text-xs">{player.alerts.join(", ")}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
