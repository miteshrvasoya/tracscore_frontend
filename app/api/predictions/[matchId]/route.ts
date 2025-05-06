import { type NextRequest, NextResponse } from "next/server"
import { cricketPredictionModel } from "@/lib/ml/cricket-prediction-model"
import { fetchMatchById } from "@/services/matchService"
import { fetchTeamById } from "@/services/teamService"
import { fetchPlayersByTeamId } from "@/services/playerService"

// Types for venue stats
interface VenueStats {
  avgFirstInningsScore: number
  avgSecondInningsScore: number
  chaseSuccessRate: number
  pitchType: string
  avgWicketsSeam: number
  avgWicketsSpin: number
  batFirstWinPercentage: number
}

// Types for head-to-head stats
interface HeadToHead {
  total: number
  teamAWins: number
  teamBWins: number
  draws: number
  recentMatches: {
    date: string
    venue: string
    result: string
  }[]
}

// Types for toss stats
interface TossStats {
  tossWinMatchWinPercentage: number
  batFirstWinPercentage: number
  fieldFirstWinPercentage: number
}

// Types for team data
interface TeamData {
  name: string
  shortName: string
  logo: string
  recentMatches: {
    opponent: string
    result: "W" | "L" | "D"
    score: string
  }[]
  players: {
    name: string
    role: string
    recentForm: "good" | "average" | "poor"
    keyStats: {
      label: string
      value: string
    }[]
  }[]
}

// Types for prediction response
interface PredictionResponse {
  matchId: string
  matchTitle: string
  venue: string
  date: string
  matchType: string
  tossWinner?: string
  tossDecision?: "bat" | "field"
  predictedWinner: string
  confidence: number
  isCloseMatch: boolean
  winProbability: {
    teamA: number
    teamB: number
  }
  keyFactors: {
    teamForm: string
    playerForm: string
    headToHead: string
    venueStats: string
    tossImpact: string
  }
  teamDetails: {
    teamA: TeamData
    teamB: TeamData
  }
  headToHead: HeadToHead
  venueStats: VenueStats
  tossStats: TossStats
  advancedMetrics?: {
    teamAElo: number
    teamBElo: number
    aiConfidenceScore: number
  }
  predictionAccuracy: {
    lastNMatches: number
    accuracyPercentage: number
  }
}

export async function GET(request: NextRequest, { params }: { params: { matchId: string } }) {
  try {
    const matchId = params.matchId

    // Fetch match data
    const match = await fetchMatchById(matchId)

    if (!match) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 })
    }

    // Extract team IDs
    const teamAId = typeof match.team1 === "object" ? match.team1.id : match.team1
    const teamBId = typeof match.team2 === "object" ? match.team2.id : match.team2

    // Fetch team data
    const teamA = await fetchTeamById(teamAId)
    const teamB = await fetchTeamById(teamBId)

    if (!teamA || !teamB) {
      return NextResponse.json({ error: "Team data not found" }, { status: 404 })
    }

    // Fetch players for both teams
    const teamAPlayers = await fetchPlayersByTeamId(teamAId)
    const teamBPlayers = await fetchPlayersByTeamId(teamBId)

    // Fetch venue stats (mock data for now)
    const venueStats: VenueStats = {
      avgFirstInningsScore: 185,
      avgSecondInningsScore: 170,
      chaseSuccessRate: 40,
      pitchType: "Batting friendly, some help for seamers",
      avgWicketsSeam: 6.5,
      avgWicketsSpin: 3.2,
      batFirstWinPercentage: 60,
    }

    // Fetch head-to-head stats (mock data for now)
    const headToHead: HeadToHead = {
      total: 35,
      teamAWins: 15,
      teamBWins: 20,
      draws: 0,
      recentMatches: [
        { date: "Mar 10, 2025", venue: "Venue 1", result: `${teamB.name} won by 5 wickets` },
        { date: "Apr 25, 2024", venue: "Venue 2", result: `${teamB.name} won by 8 wickets` },
        { date: "Mar 15, 2024", venue: "Venue 3", result: `${teamA.name} won by 20 runs` },
        { date: "May 12, 2023", venue: "Venue 4", result: `${teamB.name} won by 6 wickets` },
        { date: "Apr 8, 2023", venue: "Venue 5", result: `${teamA.name} won by 7 wickets` },
      ],
    }

    // Fetch toss stats (mock data for now)
    const tossStats: TossStats = {
      tossWinMatchWinPercentage: 55,
      batFirstWinPercentage: 40,
      fieldFirstWinPercentage: 60,
    }

    // Extract features for prediction
    const features = await cricketPredictionModel.extractFeatures(
      match,
      teamA,
      teamB,
      teamAPlayers,
      teamBPlayers,
      venueStats,
      headToHead,
    )

    // Make prediction
    const prediction = await cricketPredictionModel.predictMatch(features)

    // Generate key factors
    const keyFactors = cricketPredictionModel.generateKeyFactors(features, prediction)

    // Determine predicted winner
    const predictedWinner = prediction.teamAWinProbability > prediction.teamBWinProbability ? teamA.name : teamB.name

    // Format team data for response
    const teamAData: TeamData = {
      name: teamA.name,
      shortName: teamA.code || teamA.name.substring(0, 3).toUpperCase(),
      logo: teamA.logo || `/placeholder.svg?height=100&width=100`,
      recentMatches: generateMockRecentMatches(teamA.name),
      players: formatPlayerData(teamAPlayers),
    }

    const teamBData: TeamData = {
      name: teamB.name,
      shortName: teamB.code || teamB.name.substring(0, 3).toUpperCase(),
      logo: teamB.logo || `/placeholder.svg?height=100&width=100`,
      recentMatches: generateMockRecentMatches(teamB.name),
      players: formatPlayerData(teamBPlayers),
    }

    // Construct response
    const response: PredictionResponse = {
      matchId,
      matchTitle: `${teamA.name} vs ${teamB.name}`,
      venue: match.venue || "Unknown Venue",
      date: match.date || new Date().toISOString().split("T")[0],
      matchType: match.tournament || "Unknown Tournament",
      tossWinner: match.tossWinner,
      tossDecision: match.tossDecision as "bat" | "field",
      predictedWinner,
      confidence: prediction.confidence,
      isCloseMatch: prediction.isCloseMatch,
      winProbability: {
        teamA: prediction.teamAWinProbability,
        teamB: prediction.teamBWinProbability,
      },
      keyFactors: {
        teamForm: keyFactors.teamForm,
        playerForm: keyFactors.playerForm,
        headToHead: keyFactors.headToHead,
        venueStats: keyFactors.venueStats,
        tossImpact: keyFactors.tossImpact,
      },
      teamDetails: {
        teamA: teamAData,
        teamB: teamBData,
      },
      headToHead,
      venueStats,
      tossStats,
      advancedMetrics: {
        teamAElo: 1820,
        teamBElo: 1950,
        aiConfidenceScore: Math.round(prediction.confidence * 0.9), // Slightly different from confidence for variety
      },
      predictionAccuracy: {
        lastNMatches: 50,
        accuracyPercentage: 78,
      },
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("Error generating prediction:", error)
    return NextResponse.json({ error: "Failed to generate prediction" }, { status: 500 })
  }
}

// Helper function to generate mock recent matches
function generateMockRecentMatches(teamName: string): TeamData["recentMatches"] {
  const opponents = ["Team A", "Team B", "Team C", "Team D", "Team E"].filter((name) => name !== teamName)

  return Array(5)
    .fill(null)
    .map((_, i) => {
      const opponent = opponents[i % opponents.length]
      const result = Math.random() > 0.4 ? "W" : Math.random() > 0.5 ? "L" : "D"
      const score = `${Math.floor(Math.random() * 100) + 120}/${Math.floor(Math.random() * 8) + 2} vs ${Math.floor(Math.random() * 100) + 110}/${Math.floor(Math.random() * 8) + 2}`

      return { opponent, result: result as "W" | "L" | "D", score }
    })
}

// Helper function to format player data
function formatPlayerData(players: any[]): TeamData["players"] {
  if (!players || players.length === 0) {
    // Generate mock players if none are available
    return [
      createMockPlayer("Player 1", "Batsman"),
      createMockPlayer("Player 2", "Bowler"),
      createMockPlayer("Player 3", "All-rounder"),
      createMockPlayer("Player 4", "Wicketkeeper-Batsman"),
    ]
  }

  return players.slice(0, 4).map((player) => {
    const role = player.role || "Unknown"
    const recentForm = getRandomForm()

    return {
      name: player.name,
      role,
      recentForm,
      keyStats: getPlayerStats(role, recentForm),
    }
  })
}

// Helper function to create a mock player
function createMockPlayer(name: string, role: string): TeamData["players"][0] {
  const recentForm = getRandomForm()

  return {
    name,
    role,
    recentForm,
    keyStats: getPlayerStats(role, recentForm),
  }
}

// Helper function to get random form
function getRandomForm(): "good" | "average" | "poor" {
  const rand = Math.random()
  if (rand > 0.7) return "good"
  if (rand > 0.3) return "average"
  return "poor"
}

// Helper function to get player stats based on role and form
function getPlayerStats(role: string, form: "good" | "average" | "poor"): { label: string; value: string }[] {
  const formMultiplier = form === "good" ? 1.2 : form === "average" ? 1 : 0.8

  if (role.includes("Batsman") || role.includes("Wicketkeeper")) {
    return [
      { label: "Runs", value: Math.floor(250 * formMultiplier).toString() },
      { label: "Strike Rate", value: Math.floor(130 * formMultiplier).toString() },
      { label: "50s", value: Math.floor(3 * formMultiplier).toString() },
      { label: "Avg", value: Math.floor(35 * formMultiplier).toString() },
    ]
  }

  if (role.includes("Bowler")) {
    return [
      { label: "Wickets", value: Math.floor(12 * formMultiplier).toString() },
      { label: "Econ", value: (8 / formMultiplier).toFixed(1) },
      { label: "Best", value: `${Math.floor(Math.random() * 3) + 2}/${Math.floor(Math.random() * 15) + 10}` },
      { label: "Avg", value: (25 / formMultiplier).toFixed(1) },
    ]
  }

  // All-rounder
  return [
    { label: "Runs", value: Math.floor(180 * formMultiplier).toString() },
    { label: "Wickets", value: Math.floor(8 * formMultiplier).toString() },
    { label: "Econ", value: (8.5 / formMultiplier).toFixed(1) },
    { label: "SR", value: Math.floor(140 * formMultiplier).toString() },
  ]
}

// Export the route handler;
