"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { FullscreenScoreDisplay } from "@/components/match/fullscreen-score-display"
import { LoaderPage } from "@/components/ui/loader"
import { fetchMatchById } from "@/services/matchService"

export default function FullscreenMatchPage({ params }: { params: { id: string } }) {
  const matchId = params.id
  const router = useRouter()
  const [matchData, setMatchData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Mock data for recent balls and commentary
  const [recentBalls, setRecentBalls] = useState([
    { value: "1", description: "Single to mid-wicket" },
    { value: "0", description: "Dot ball, defended" },
    { value: "4", description: "Four through covers" },
    { value: "2", description: "Two runs to deep square leg" },
    { value: "6", description: "Six over long-on" },
    { value: "W", description: "Bowled! Middle stump" },
  ])

  const [recentCommentary, setRecentCommentary] = useState(
    "Full toss outside off, Kohli drives it through the covers for FOUR! Excellent timing.",
  )

  useEffect(() => {
    const loadMatchData = async () => {
      try {
        setLoading(true)
        const data = await fetchMatchById(matchId)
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

  // Simulate live updates
  useEffect(() => {
    if (!matchData || matchData.status !== "Ongoing") return

    const updateInterval = setInterval(() => {
      // Simulate a new ball
      const ballTypes = ["0", "1", "2", "4", "6", "W"]
      const randomBall = ballTypes[Math.floor(Math.random() * ballTypes.length)]

      const descriptions = {
        "0": "Dot ball, good length on off stump, defended back to the bowler.",
        "1": "Single taken with a push to mid-on.",
        "2": "Two runs with a drive through the covers.",
        "4": "FOUR! Beautiful shot through the covers.",
        "6": "SIX! Massive hit over long-on!",
        W: "OUT! The batsman has to go, clean bowled!",
      }

      const newBall = {
        value: randomBall,
        description: descriptions[randomBall as keyof typeof descriptions],
      }

      setRecentBalls((prev) => [...prev.slice(1), newBall])
      setRecentCommentary(descriptions[randomBall as keyof typeof descriptions])
    }, 15000) // Update every 15 seconds

    return () => clearInterval(updateInterval)
  }, [matchData])

  const handleClose = () => {
    router.push(`/matches/${matchId}`)
  }

  if (loading) {
    return <LoaderPage text="Loading fullscreen match view..." />
  }

  if (error || !matchData) {
    return (
      <div className="container py-6 text-center">
        <p className="text-red-500 mb-4">{error || "Match not found"}</p>
        <button
          className="bg-cricket-green-600 hover:bg-cricket-green-700 text-white px-4 py-2 rounded"
          onClick={() => router.push(`/matches/${matchId}`)}
        >
          Back to Match
        </button>
      </div>
    )
  }

  // Calculate required runs and run rate for 2nd innings
  const requiredRuns =
    matchData.currentInnings === 2
      ? Number.parseInt(matchData.team1.score?.split("/")[0] || "0") -
        Number.parseInt(matchData.team2.score?.split("/")[0] || "0") +
        1
      : undefined

  const remainingBalls =
    matchData.currentInnings === 2
      ? 300 -
        (Number.parseInt(matchData.team2.overs?.split(".")[0] || "0") * 6 +
          Number.parseInt(matchData.team2.overs?.split(".")[1] || "0"))
      : 0

  const remainingOvers = `${Math.floor(remainingBalls / 6)}.${remainingBalls % 6}`

  const requiredRunRate =
    requiredRuns && remainingBalls > 0 ? (requiredRuns / (remainingBalls / 6)).toFixed(2) : undefined

  return (
    <FullscreenScoreDisplay
      matchId={matchId}
      team1={{
        name: matchData.team1.name,
        code: matchData.team1.code,
        score: matchData.team1.score || "0/0",
        overs: matchData.team1.overs || "0.0",
      }}
      team2={{
        name: matchData.team2.name,
        code: matchData.team2.code,
        score: matchData.team2.score || "0/0",
        overs: matchData.team2.overs || "0.0",
      }}
      currentInnings={matchData.currentInnings || 1}
      requiredRuns={requiredRuns}
      requiredRunRate={requiredRunRate}
      remainingOvers={remainingOvers}
      recentBalls={recentBalls}
      recentCommentary={recentCommentary}
      onClose={handleClose}
    />
  )
}
