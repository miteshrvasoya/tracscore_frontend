"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { PageContainer } from "@/components/page-container"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { ChevronRight, Calendar, MapPin, AlertCircle } from "lucide-react"
import { fetchMatches } from "@/services/matchService"

interface PredictionSummary {
  matchId: string
  matchTitle: string
  venue: string
  date: string
  matchType: string
  predictedWinner: string
  confidence: number
  isCloseMatch: boolean
  winProbability: {
    teamA: number
    teamB: number
  }
  teamAName: string
  teamBName: string
  teamAShortName: string
  teamBShortName: string
}

export default function PredictionsPage() {
  const [predictions, setPredictions] = useState<PredictionSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("upcoming")

  useEffect(() => {
    const fetchPredictions = async () => {
      try {
        setLoading(true)

        // In a real app, we would fetch from a predictions API
        // const response = await fetch('/api/predictions');
        // const data = await response.json();

        // For now, we'll use the match service and generate mock predictions
        const matches = await fetchMatches()

        // Generate mock predictions for each match
        const mockPredictions: PredictionSummary[] = matches.map((match) => {
          const teamAWinProb = Math.floor(Math.random() * 80) + 10
          const teamBWinProb = 100 - teamAWinProb
          const isTeamAWinner = teamAWinProb > teamBWinProb
          const confidence = Math.max(teamAWinProb, teamBWinProb)
          const isCloseMatch = Math.abs(teamAWinProb - teamBWinProb) < 15

          return {
            matchId: match.id.toString(),
            matchTitle: `${match.team1.name} vs ${match.team2.name}`,
            venue: match.venue,
            date: match.date,
            matchType: match.tournament,
            predictedWinner: isTeamAWinner ? match.team1.name : match.team2.name,
            confidence,
            isCloseMatch,
            winProbability: {
              teamA: teamAWinProb,
              teamB: teamBWinProb,
            },
            teamAName: match.team1.name,
            teamBName: match.team2.name,
            teamAShortName: match.team1.code,
            teamBShortName: match.team2.code,
          }
        })

        setPredictions(mockPredictions)
        setLoading(false)
      } catch (err) {
        console.error("Error fetching predictions:", err)
        setError("Failed to load predictions. Please try again later.")
        setLoading(false)
      }
    }

    fetchPredictions()
  }, [])

  // Filter predictions based on active tab
  const filteredPredictions = predictions.filter((prediction) => {
    const matchDate = new Date(prediction.date)
    const today = new Date()

    if (activeTab === "upcoming") {
      return matchDate >= today
    } else if (activeTab === "today") {
      return matchDate.toDateString() === today.toDateString()
    } else {
      return true // all
    }
  })

  if (loading) {
    return (
      <PageContainer>
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Match Predictions</h1>
          <p className="text-muted-foreground">Data-driven predictions for upcoming cricket matches</p>
        </div>

        <div className="mb-6">
          <Skeleton className="h-10 w-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array(4)
            .fill(0)
            .map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <div className="flex items-center">
                        <Skeleton className="h-10 w-10 rounded-full mr-3" />
                        <div>
                          <Skeleton className="h-5 w-32 mb-1" />
                          <Skeleton className="h-3 w-24" />
                        </div>
                      </div>
                      <Skeleton className="h-12 w-12 rounded-full" />
                    </div>
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      </PageContainer>
    )
  }

  if (error) {
    return (
      <PageContainer>
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Match Predictions</h1>
          <p className="text-muted-foreground">Data-driven predictions for upcoming cricket matches</p>
        </div>

        <Alert variant="destructive" className="my-8">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </PageContainer>
    )
  }

  return (
    <PageContainer>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Match Predictions</h1>
        <p className="text-muted-foreground">Data-driven predictions for upcoming cricket matches</p>
      </div>

      <Tabs defaultValue="upcoming" className="mb-6" onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="all">All</TabsTrigger>
        </TabsList>
      </Tabs>

      {filteredPredictions.length === 0 ? (
        <Alert className="my-8">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>No predictions available</AlertTitle>
          <AlertDescription>There are no match predictions available for this time period.</AlertDescription>
        </Alert>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPredictions.map((prediction) => (
            <Card
              key={prediction.matchId}
              className="overflow-hidden border-0 bg-gradient-to-br from-slate-800 to-slate-900"
            >
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg">{prediction.matchTitle}</CardTitle>
                  <Badge className={prediction.isCloseMatch ? "bg-yellow-600" : "bg-cricket-green-600"}>
                    {prediction.isCloseMatch ? "Close Match" : "Clear Favorite"}
                  </Badge>
                </div>
                <CardDescription>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      <span>{prediction.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={12} />
                      <span>{prediction.venue}</span>
                    </div>
                    <span>{prediction.matchType}</span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mr-3">
                        <span className="font-bold text-sm">
                          {prediction.predictedWinner === prediction.teamAName
                            ? prediction.teamAShortName
                            : prediction.teamBShortName}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{prediction.predictedWinner}</p>
                        <p className="text-xs text-muted-foreground">Predicted Winner</p>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{prediction.confidence}%</div>
                      <p className="text-xs text-muted-foreground">Confidence</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>{prediction.teamAName}</span>
                      <span>{prediction.teamBName}</span>
                    </div>
                    <div className="relative h-2 w-full bg-secondary rounded-full overflow-hidden">
                      <div
                        className="absolute top-0 left-0 h-full bg-cricket-green-600 rounded-l-full"
                        style={{ width: `${prediction.winProbability.teamA}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{prediction.winProbability.teamA}%</span>
                      <span>{prediction.winProbability.teamB}%</span>
                    </div>
                  </div>

                  <Link href={`/predictions/${prediction.matchId}`} className="block">
                    <Button variant="outline" className="w-full">
                      <span>See Detailed Prediction</span>
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </PageContainer>
  )
}
