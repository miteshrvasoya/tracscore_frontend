"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import { fetchMatchById } from "@/services/matchService"
import { LoaderPage } from "@/components/ui/loader"
import { ScoreUpdateForm } from "@/components/admin/score-update-form"
import { toast } from "@/components/ui/use-toast"

export default function ScoreUpdatePage({ params }: { params: { id: string } }) {
  const matchId = params.id
  const router = useRouter()
  const [matchData, setMatchData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadMatchData = async () => {
      try {
        setLoading(true)
        const data = await fetchMatchById(matchId)

        if (data.status !== "Ongoing") {
          setError("This match is not in progress. Only ongoing matches can be updated.")
          return
        }

        setMatchData(data)
        setError(null)
      } catch (err) {
        console.error("Error loading match details:", err)
        setError("Failed to load match details. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    loadMatchData()
  }, [matchId])

  const handleScoreUpdate = async (data: any) => {
    try {
      // In a real application, this would send the data to your API
      console.log("Updating score with data:", data)

      // Mock update - in a real app, this would come from the API response
      const updatedMatch = {
        ...matchData,
        team1: {
          ...matchData.team1,
          score: "175/3",
          overs: "33.0",
        },
      }

      setMatchData(updatedMatch)

      // Return a resolved promise to indicate success
      return Promise.resolve()
    } catch (error) {
      console.error("Error updating score:", error)
      toast({
        title: "Update Failed",
        description: "There was an error updating the score. Please try again.",
        variant: "destructive",
      })
      return Promise.reject(error)
    }
  }

  if (loading) {
    return <LoaderPage text="Loading match details..." />
  }

  if (error) {
    return (
      <div className="container py-6">
        <Button variant="outline" size="sm" asChild className="mb-6">
          <Link href={`/matches/${matchId}`} className="flex items-center gap-2">
            <ArrowLeft size={16} />
            Back to Match
          </Link>
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="text-red-500">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error}</p>
            <div className="mt-4">
              <Button onClick={() => router.push(`/matches/${matchId}`)} variant="default">
                Return to Match Details
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!matchData) {
    return (
      <div className="container py-6 text-center">
        <p className="text-muted-foreground mb-4">Match not found</p>
        <Button asChild variant="default">
          <Link href="/matches">Back to Matches</Link>
        </Button>
      </div>
    )
  }

  // Mock player data for the form
  const team1Players = [
    { id: "rohit-sharma", name: "Rohit Sharma" },
    { id: "virat-kohli", name: "Virat Kohli" },
    { id: "kl-rahul", name: "KL Rahul" },
    { id: "rishabh-pant", name: "Rishabh Pant" },
    { id: "hardik-pandya", name: "Hardik Pandya" },
  ]

  const team2Players = [
    { id: "david-warner", name: "David Warner" },
    { id: "steve-smith", name: "Steve Smith" },
    { id: "pat-cummins", name: "Pat Cummins" },
    { id: "mitchell-starc", name: "Mitchell Starc" },
    { id: "nathan-lyon", name: "Nathan Lyon" },
  ]

  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="outline" size="sm" asChild>
          <Link href={`/matches/${matchId}`} className="flex items-center gap-2">
            <ArrowLeft size={16} />
            Back to Match
          </Link>
        </Button>
      </div>

      <Card className="overflow-hidden shadow-md">
        <CardHeader className="bg-gradient-to-r from-cricket-green-800 to-cricket-green-900 p-4">
          <CardTitle className="text-white">
            Update Score: {matchData.team1.name} vs {matchData.team2.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Current Score</h3>
              <div className="flex justify-between items-center p-3 bg-background/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                    <span className="font-bold">{matchData.team1.code}</span>
                  </div>
                  <span className="font-medium">{matchData.team1.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold">{matchData.team1.score || "0/0"}</span>
                  <p className="text-sm text-muted-foreground">{matchData.team1.overs || "0.0"} overs</p>
                </div>
              </div>

              {matchData.team2.score && (
                <div className="flex justify-between items-center p-3 bg-background/50 rounded-lg mt-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                      <span className="font-bold">{matchData.team2.code}</span>
                    </div>
                    <span className="font-medium">{matchData.team2.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-bold">{matchData.team2.score}</span>
                    <p className="text-sm text-muted-foreground">{matchData.team2.overs} overs</p>
                  </div>
                </div>
              )}
            </div>

            <div>
              <h3 className="text-lg font-medium mb-2">Current Innings</h3>
              <div className="p-3 bg-background/50 rounded-lg">
                <p className="font-medium">
                  {matchData.currentInnings === 1 ? matchData.team1.name : matchData.team2.name} Batting
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {matchData.currentInnings === 1 ? "First" : "Second"} Innings
                </p>

                {matchData.currentInnings === 2 && matchData.team1.score && (
                  <div className="mt-2 p-2 bg-cricket-green-900/20 border border-cricket-green-600 rounded-md">
                    <p className="text-sm">Target: {Number.parseInt(matchData.team1.score.split("/")[0]) + 1} runs</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <ScoreUpdateForm
            matchId={matchId}
            team1={{
              id: matchData.team1.id || "team1",
              name: matchData.team1.name,
              players: team1Players,
            }}
            team2={{
              id: matchData.team2.id || "team2",
              name: matchData.team2.name,
              players: team2Players,
            }}
            currentInnings={matchData.currentInnings || 1}
            onScoreUpdate={handleScoreUpdate}
          />
        </CardContent>
      </Card>
    </div>
  )
}
