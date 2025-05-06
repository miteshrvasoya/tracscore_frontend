"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Wand2, HelpCircle, ArrowRight, RefreshCcw } from "lucide-react"
import { getModifiedPrediction } from "@/mock/prediction-data"

interface WhatIfScenariosProps {
  prediction: any
}

export function WhatIfScenarios({ prediction }: WhatIfScenariosProps) {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null)
  const [modifiedPrediction, setModifiedPrediction] = useState<any>(null)
  const [animateProgress, setAnimateProgress] = useState(false)

  useEffect(() => {
    if (selectedScenario) {
      setAnimateProgress(false)
      const newPrediction = getModifiedPrediction(prediction, selectedScenario)
      setModifiedPrediction(newPrediction)

      // Trigger animation after data is updated
      setTimeout(() => setAnimateProgress(true), 100)
    } else {
      setModifiedPrediction(null)
    }
  }, [selectedScenario, prediction])

  const handleResetScenario = () => {
    setSelectedScenario(null)
    setModifiedPrediction(null)
  }

  if (!prediction.whatIfScenarios || prediction.whatIfScenarios.length === 0) {
    return null
  }

  const { teamA, teamB } = prediction.teamDetails
  const TEAM_COLORS = {
    teamA: teamA.color || "#4CAF50",
    teamB: teamB.color || "#F44336",
  }

  return (
    <Card className="mb-8 bg-gradient-to-br from-slate-800 to-slate-900 border-0">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Wand2 className="h-5 w-5 text-purple-400" />
              What If Scenarios
            </CardTitle>
            <CardDescription>Explore how different factors could affect the match outcome</CardDescription>
          </div>
          {selectedScenario && (
            <Button variant="outline" size="sm" onClick={handleResetScenario}>
              <RefreshCcw className="mr-2 h-4 w-4" />
              Reset Scenario
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {!selectedScenario ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {prediction.whatIfScenarios.map((scenario: any) => (
              <Button
                key={scenario.id}
                variant="outline"
                className="h-auto py-4 px-4 flex flex-col items-start text-left justify-start gap-2 hover:bg-slate-800 transition-colors"
                onClick={() => setSelectedScenario(scenario.id)}
              >
                <div className="flex items-center gap-2 w-full">
                  <Wand2 className="h-4 w-4 text-purple-400 flex-shrink-0" />
                  <span className="font-medium">{scenario.name}</span>
                </div>
                <p className="text-xs text-muted-foreground">{scenario.description}</p>
                <div className="flex items-center text-xs text-purple-400 mt-1">
                  <span>See impact</span>
                  <ArrowRight className="ml-1 h-3 w-3" />
                </div>
              </Button>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-slate-800 p-4 rounded-lg">
              <div className="flex items-start gap-2 mb-3">
                <Wand2 className="h-5 w-5 text-purple-400 mt-0.5" />
                <div>
                  <h3 className="font-medium text-lg">
                    {prediction.whatIfScenarios.find((s: any) => s.id === selectedScenario)?.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {prediction.whatIfScenarios.find((s: any) => s.id === selectedScenario)?.description}
                  </p>
                </div>
              </div>

              <div className="bg-slate-700 p-3 rounded-md">
                <div className="flex items-start gap-2">
                  <HelpCircle className="h-4 w-4 text-purple-400 mt-0.5" />
                  <p className="text-sm">
                    {prediction.whatIfScenarios.find((s: any) => s.id === selectedScenario)?.impact.keyInsight}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Original Prediction</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Predicted Winner</p>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-cricket-green-600">{prediction.predictedWinner}</Badge>
                        <span className="text-sm">({prediction.isCloseMatch ? "Close Match" : "Clear Favorite"})</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{prediction.confidence}%</div>
                      <p className="text-xs text-muted-foreground">Confidence</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{teamA.name}</span>
                      <span>{teamB.name}</span>
                    </div>
                    <div className="relative h-6 w-full bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="absolute top-0 left-0 h-full rounded-l-full"
                        style={{
                          width: `${prediction.winProbability.teamA}%`,
                          backgroundColor: TEAM_COLORS.teamA,
                        }}
                      ></div>
                      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-xs font-medium">
                        {prediction.winProbability.teamA}% vs {prediction.winProbability.teamB}%
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4">Modified Prediction</h3>
                {modifiedPrediction && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Predicted Winner</p>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-cricket-green-600">{modifiedPrediction.predictedWinner}</Badge>
                          <span className="text-sm">
                            ({modifiedPrediction.isCloseMatch ? "Close Match" : "Clear Favorite"})
                          </span>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">{modifiedPrediction.confidence}%</div>
                        <p className="text-xs text-muted-foreground">Confidence</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{teamA.name}</span>
                        <span>{teamB.name}</span>
                      </div>
                      <div className="relative h-6 w-full bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="absolute top-0 left-0 h-full rounded-l-full transition-all duration-1000 ease-out"
                          style={{
                            width: animateProgress ? `${modifiedPrediction.winProbability.teamA}%` : "0%",
                            backgroundColor: TEAM_COLORS.teamA,
                          }}
                        ></div>
                        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-xs font-medium">
                          {modifiedPrediction.winProbability.teamA}% vs {modifiedPrediction.winProbability.teamB}%
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
