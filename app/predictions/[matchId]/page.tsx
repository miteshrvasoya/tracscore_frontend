"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { PageContainer } from "@/components/page-container"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  LineChart,
  Line,
} from "recharts"
import {
  AlertCircle,
  Calendar,
  MapPin,
  Trophy,
  Shuffle,
  Info,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Users,
  History,
  Zap,
  BarChart2,
  PieChartIcon,
  Brain,
  ArrowUpRight,
  Sparkles,
  Lightbulb,
  Scale,
  Repeat,
  BrainCircuit,
  Swords,
  Search,
  Target,
  TrendingDown,
  Clock,
  Download,
  Share2,
  AlertTriangle,
} from "lucide-react"
import { useMobile } from "@/hooks/use-mobile"
import { getConsolidatedPredictionData } from "@/mock/consolidated-prediction-data"
import { WhatIfScenarios } from "@/components/prediction/what-if-scenarios"
import { PlayerMatchups } from "@/components/prediction/player-matchups"
import { CoachSuggestions } from "@/components/prediction/coach-suggestions"
import { StrategySandbox } from "@/components/prediction/strategy-sandbox"
import { PlayerFormAnalysis } from "@/components/prediction/player-form-analysis"
import { PitchInsights } from "@/components/prediction/pitch-insights"
import { AIGamePlan } from "@/components/prediction/ai-game-plan"

// Types
interface TeamData {
  name: string
  shortName: string
  logo: string
  color: string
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
  strengths: string[]
  weaknesses: string[]
}

interface PredictionData {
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
  headToHead: {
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
  venueStats: {
    avgFirstInningsScore: number
    avgSecondInningsScore: number
    chaseSuccessRate: number
    pitchType: string
    avgWicketsSeam: number
    avgWicketsSpin: number
  }
  tossStats: {
    tossWinMatchWinPercentage: number
    batFirstWinPercentage: number
    fieldFirstWinPercentage: number
  }
  advancedMetrics?: {
    teamAElo: number
    teamBElo: number
    aiConfidenceScore: number
    teamAStrengthIndex: {
      batting: number
      bowling: number
      fielding: number
      experience: number
      form: number
    }
    teamBStrengthIndex: {
      batting: number
      bowling: number
      fielding: number
      experience: number
      form: number
    }
  }
  predictionAccuracy: {
    lastNMatches: number
    accuracyPercentage: number
    recentPredictions: {
      match: string
      predicted: string
      actual: string
      correct: boolean
    }[]
  }
  keyInsights: string[]
  matchScenarios: {
    scenario: string
    probability: number
    description: string
  }[]
  playerMatchups: any[]
  coachSuggestions: any
  playerForms: any[]
  pitchInsight: any
  gamePlan: any
  opponentWeakness: any
  strategySimulation: any
  momentumTracker: any
  topXFactors: any[]
  tossAdvantage: any
  crowdSentiment: any
  alertCards: any[]
}

export default function MatchPredictionPage() {
  const params = useParams()
  const router = useRouter()
  const isMobile = useMobile()
  const [prediction, setPrediction] = useState<PredictionData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showPredictionLogic, setShowPredictionLogic] = useState(false)
  const [showCompareTeams, setShowCompareTeams] = useState(false)
  const [animateProgress, setAnimateProgress] = useState(false)
  const [activeTab, setActiveTab] = useState("team-form")
  const [activeSection, setActiveSection] = useState("overview")

  useEffect(() => {
    const fetchPrediction = async () => {
      try {
        setLoading(true)
        // In a real app, this would be an API call
        // const response = await fetch(`/api/predictions/${params.matchId}`)
        // const data = await response.json()

        // For demo purposes, we'll use mock data
        setTimeout(() => {
          // Use the consolidated prediction data
          setPrediction(getConsolidatedPredictionData(params.matchId as string))
          setLoading(false)
          // Trigger animation after data is loaded
          setTimeout(() => setAnimateProgress(true), 100)
        }, 1500)
      } catch (err) {
        setError("Failed to load prediction data. Please try again later.")
        setLoading(false)
      }
    }

    fetchPrediction()
  }, [params.matchId])

  useEffect(() => {
    // Add scroll spy functionality
    const handleScroll = () => {
      const sections = document.querySelectorAll(".section-anchor")
      let currentActiveSection = "overview"

      sections.forEach((section) => {
        const sectionElement = section as HTMLElement
        const rect = sectionElement.getBoundingClientRect()

        // If the section is in view (with some buffer)
        if (rect.top <= 100 && rect.bottom >= 100) {
          currentActiveSection = sectionElement.id
        }
      })

      setActiveSection(currentActiveSection)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (loading) {
    return <PredictionSkeleton />
  }

  if (error) {
    return (
      <PageContainer>
        <Alert variant="destructive" className="my-8">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
        <Button onClick={() => router.back()}>Go Back</Button>
      </PageContainer>
    )
  }

  if (!prediction) {
    return (
      <PageContainer>
        <Alert className="my-8">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>No Prediction Available</AlertTitle>
          <AlertDescription>This match is too early to predict. Check again closer to match time.</AlertDescription>
        </Alert>
        <Button onClick={() => router.back()}>Go Back</Button>
      </PageContainer>
    )
  }

  const { teamA, teamB } = prediction.teamDetails
  const winProbabilityData = [
    { name: teamA.name, value: prediction.winProbability.teamA },
    { name: teamB.name, value: prediction.winProbability.teamB },
  ]

  const recentFormData = [
    {
      name: teamA.shortName,
      wins: countResults(teamA.recentMatches, "W"),
      losses: countResults(teamA.recentMatches, "L"),
      draws: countResults(teamA.recentMatches, "D"),
    },
    {
      name: teamB.shortName,
      wins: countResults(teamB.recentMatches, "W"),
      losses: countResults(teamB.recentMatches, "L"),
      draws: countResults(teamB.recentMatches, "D"),
    },
  ]

  const headToHeadData = [
    { name: "Total Matches", value: prediction.headToHead.total },
    { name: teamA.shortName + " Wins", value: prediction.headToHead.teamAWins },
    { name: teamB.shortName + " Wins", value: prediction.headToHead.teamBWins },
    { name: "Draws", value: prediction.headToHead.draws },
  ]

  const tossImpactData = [
    { name: "Toss Win → Match Win", value: prediction.tossStats.tossWinMatchWinPercentage },
    { name: "Bat First → Win", value: prediction.tossStats.batFirstWinPercentage },
    { name: "Field First → Win", value: prediction.tossStats.fieldFirstWinPercentage },
  ]

  const COLORS = ["#4CAF50", "#F44336", "#2196F3", "#FF9800"]
  const TEAM_COLORS = {
    teamA: teamA.color || "#4CAF50",
    teamB: teamB.color || "#F44336",
  }

  // Radar chart data for team comparison
  const radarData = [
    {
      subject: "Batting",
      A: prediction.advancedMetrics?.teamAStrengthIndex.batting || 0,
      B: prediction.advancedMetrics?.teamBStrengthIndex.batting || 0,
      fullMark: 10,
    },
    {
      subject: "Bowling",
      A: prediction.advancedMetrics?.teamAStrengthIndex.bowling || 0,
      B: prediction.advancedMetrics?.teamBStrengthIndex.bowling || 0,
      fullMark: 10,
    },
    {
      subject: "Fielding",
      A: prediction.advancedMetrics?.teamAStrengthIndex.fielding || 0,
      B: prediction.advancedMetrics?.teamBStrengthIndex.fielding || 0,
      fullMark: 10,
    },
    {
      subject: "Experience",
      A: prediction.advancedMetrics?.teamAStrengthIndex.experience || 0,
      B: prediction.advancedMetrics?.teamBStrengthIndex.experience || 0,
      fullMark: 10,
    },
    {
      subject: "Form",
      A: prediction.advancedMetrics?.teamAStrengthIndex.form || 0,
      B: prediction.advancedMetrics?.teamBStrengthIndex.form || 0,
      fullMark: 10,
    },
  ]

  // Match scenarios data
  const scenariosData = prediction.matchScenarios.map((scenario) => ({
    name: scenario.scenario,
    value: scenario.probability,
  }))

  // Momentum tracker data
  const momentumData = prediction.momentumTracker.recentMatches[0].overs.map((over, index) => ({
    over,
    probability: prediction.momentumTracker.recentMatches[0].probabilities[index],
  }))

  return (
    <PageContainer>
      {/* Navigation Sidebar */}
      <div className="fixed left-4 top-1/2 transform -translate-y-1/2 hidden xl:block z-10">
        <Card className="w-48 bg-slate-800/90 backdrop-blur-sm border-0">
          <CardContent className="p-4">
            <div className="space-y-2">
              <p className="text-sm font-medium mb-2">Jump to Section</p>
              <a
                href="#overview"
                className={`block p-2 text-sm rounded-md transition-colors ${
                  activeSection === "overview" ? "bg-cricket-green-600 text-white" : "hover:bg-slate-700"
                }`}
              >
                Overview
              </a>
              <a
                href="#strategic-analysis"
                className={`block p-2 text-sm rounded-md transition-colors ${
                  activeSection === "strategic-analysis" ? "bg-cricket-green-600 text-white" : "hover:bg-slate-700"
                }`}
              >
                Strategic Analysis
              </a>
              <a
                href="#player-intelligence"
                className={`block p-2 text-sm rounded-md transition-colors ${
                  activeSection === "player-intelligence" ? "bg-cricket-green-600 text-white" : "hover:bg-slate-700"
                }`}
              >
                Player Intelligence
              </a>
              <a
                href="#team-planner"
                className={`block p-2 text-sm rounded-md transition-colors ${
                  activeSection === "team-planner" ? "bg-cricket-green-600 text-white" : "hover:bg-slate-700"
                }`}
              >
                Team Planner
              </a>
              <a
                href="#venue-analysis"
                className={`block p-2 text-sm rounded-md transition-colors ${
                  activeSection === "venue-analysis" ? "bg-cricket-green-600 text-white" : "hover:bg-slate-700"
                }`}
              >
                Venue Analysis
              </a>
              <a
                href="#opponent-analysis"
                className={`block p-2 text-sm rounded-md transition-colors ${
                  activeSection === "opponent-analysis" ? "bg-cricket-green-600 text-white" : "hover:bg-slate-700"
                }`}
              >
                Opponent Analysis
              </a>
              <a
                href="#game-plan"
                className={`block p-2 text-sm rounded-md transition-colors ${
                  activeSection === "game-plan" ? "bg-cricket-green-600 text-white" : "hover:bg-slate-700"
                }`}
              >
                Game Plan
              </a>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mobile Navigation */}
      <div className="sticky top-0 z-10 xl:hidden bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b mb-6">
        <div className="flex items-center overflow-x-auto py-4 px-2 gap-2">
          <a
            href="#overview"
            className={`whitespace-nowrap px-3 py-1 text-sm rounded-full ${
              activeSection === "overview" ? "bg-cricket-green-600 text-white" : "bg-slate-800"
            }`}
          >
            Overview
          </a>
          <a
            href="#strategic-analysis"
            className={`whitespace-nowrap px-3 py-1 text-sm rounded-full ${
              activeSection === "strategic-analysis" ? "bg-cricket-green-600 text-white" : "bg-slate-800"
            }`}
          >
            Strategic Analysis
          </a>
          <a
            href="#player-intelligence"
            className={`whitespace-nowrap px-3 py-1 text-sm rounded-full ${
              activeSection === "player-intelligence" ? "bg-cricket-green-600 text-white" : "bg-slate-800"
            }`}
          >
            Player Intelligence
          </a>
          <a
            href="#team-planner"
            className={`whitespace-nowrap px-3 py-1 text-sm rounded-full ${
              activeSection === "team-planner" ? "bg-cricket-green-600 text-white" : "bg-slate-800"
            }`}
          >
            Team Planner
          </a>
          <a
            href="#venue-analysis"
            className={`whitespace-nowrap px-3 py-1 text-sm rounded-full ${
              activeSection === "venue-analysis" ? "bg-cricket-green-600 text-white" : "bg-slate-800"
            }`}
          >
            Venue Analysis
          </a>
          <a
            href="#opponent-analysis"
            className={`whitespace-nowrap px-3 py-1 text-sm rounded-full ${
              activeSection === "opponent-analysis" ? "bg-cricket-green-600 text-white" : "bg-slate-800"
            }`}
          >
            Opponent Analysis
          </a>
          <a
            href="#game-plan"
            className={`whitespace-nowrap px-3 py-1 text-sm rounded-full ${
              activeSection === "game-plan" ? "bg-cricket-green-600 text-white" : "bg-slate-800"
            }`}
          >
            Game Plan
          </a>
        </div>
      </div>

      {/* Alert Cards */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {prediction.alertCards.map((alert, index) => (
          <Alert
            key={index}
            className={`
            ${alert.type === "warning" ? "bg-yellow-900/20 border-yellow-600" : ""}
            ${alert.type === "info" ? "bg-blue-900/20 border-blue-600" : ""}
            ${alert.type === "danger" ? "bg-red-900/20 border-red-600" : ""}
            ${alert.type === "success" ? "bg-green-900/20 border-green-600" : ""}
          `}
          >
            <AlertCircle
              className={`
              h-4 w-4
              ${alert.type === "warning" ? "text-yellow-600" : ""}
              ${alert.type === "info" ? "text-blue-600" : ""}
              ${alert.type === "danger" ? "text-red-600" : ""}
              ${alert.type === "success" ? "text-green-600" : ""}
            `}
            />
            <AlertTitle className="flex items-center gap-2">
              {alert.type.charAt(0).toUpperCase() + alert.type.slice(1)}
              <Badge
                className={`
                ${alert.impact === "high" ? "bg-red-600" : ""}
                ${alert.impact === "medium" ? "bg-yellow-600" : ""}
                ${alert.impact === "low" ? "bg-blue-600" : ""}
              `}
              >
                {alert.impact.charAt(0).toUpperCase() + alert.impact.slice(1)} Impact
              </Badge>
            </AlertTitle>
            <AlertDescription>{alert.message}</AlertDescription>
          </Alert>
        ))}
      </div>

      {/* Header Section */}
      <div className="mb-6 section-anchor" id="overview">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold tracking-tight">Match Prediction</h1>
          <Badge className="bg-cricket-green-600 flex items-center gap-1">
            <Brain size={14} />
            <span>AI Powered</span>
          </Badge>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div className="flex flex-col">
            <h2 className="text-xl font-semibold">{prediction.matchTitle}</h2>
            <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mt-1">
              <div className="flex items-center gap-1">
                <MapPin size={16} />
                <span>{prediction.venue}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar size={16} />
                <span>{prediction.date}</span>
              </div>
              <div className="flex items-center gap-1">
                <Trophy size={16} />
                <span>{prediction.matchType}</span>
              </div>
              {prediction.tossWinner && (
                <div className="flex items-center gap-1">
                  <Shuffle size={16} />
                  <span>
                    Toss: {prediction.tossWinner} ({prediction.tossDecision})
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="text-sm text-muted-foreground flex items-center">
              <Info size={14} className="mr-1" />
              <span>
                {prediction.predictionAccuracy.accuracyPercentage}% accurate in last{" "}
                {prediction.predictionAccuracy.lastNMatches} matches
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Teams Matchup Card */}
      <Card className="mb-8 overflow-hidden border-0 bg-gradient-to-br from-slate-900 to-slate-800 relative">
        <CardContent className="p-0">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Team A */}
            <div className="p-6 border-b md:border-b-0 md:border-r border-slate-700 flex flex-col items-center justify-center">
              <div className="flex flex-col items-center mb-4">
                <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mb-2 overflow-hidden">
                  {teamA.logo ? (
                    <Image
                      src={teamA.logo || "/placeholder.svg?height=100&width=100"}
                      alt={teamA.name}
                      width={80}
                      height={80}
                      className="object-contain"
                    />
                  ) : (
                    <span className="text-2xl font-bold">{teamA.shortName}</span>
                  )}
                </div>
                <h3 className="text-xl font-bold">{teamA.name}</h3>
                <div className="flex items-center gap-1 mt-1">
                  <Badge variant="outline" className="text-xs">
                    {countResults(teamA.recentMatches, "W")}-{countResults(teamA.recentMatches, "L")}-
                    {countResults(teamA.recentMatches, "D")}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Rank #3
                  </Badge>
                </div>
              </div>

              <div className="w-full space-y-2">
                <div className="text-center text-sm text-muted-foreground mb-1">Win Probability</div>
                <div className="relative h-8 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full rounded-l-full transition-all duration-1000 ease-out"
                    style={{
                      width: animateProgress ? `${prediction.winProbability.teamA}%` : "0%",
                      backgroundColor: TEAM_COLORS.teamA,
                    }}
                  ></div>
                  <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-sm font-medium">
                    {prediction.winProbability.teamA}%
                  </div>
                </div>
              </div>

              {prediction.predictedWinner === teamA.name && (
                <div className="mt-4 flex flex-col items-center">
                  <Badge className="bg-cricket-green-600 mb-1">Predicted Winner</Badge>
                  <div className="text-sm text-muted-foreground">
                    {prediction.isCloseMatch ? "Close match expected" : "Clear favorite"}
                  </div>
                </div>
              )}
            </div>

            {/* VS Divider for mobile */}
            <div className="flex items-center justify-center py-2 md:hidden">
              <Badge variant="outline" className="text-lg font-bold px-4">
                VS
              </Badge>
            </div>

            {/* Team B */}
            <div className="p-6 flex flex-col items-center justify-center">
              <div className="flex flex-col items-center mb-4">
                <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mb-2 overflow-hidden">
                  {teamB.logo ? (
                    <Image
                      src={teamB.logo || "/placeholder.svg?height=100&width=100"}
                      alt={teamB.name}
                      width={80}
                      height={80}
                      className="object-contain"
                    />
                  ) : (
                    <span className="text-2xl font-bold">{teamB.shortName}</span>
                  )}
                </div>
                <h3 className="text-xl font-bold">{teamB.name}</h3>
                <div className="flex items-center gap-1 mt-1">
                  <Badge variant="outline" className="text-xs">
                    {countResults(teamB.recentMatches, "W")}-{countResults(teamB.recentMatches, "L")}-
                    {countResults(teamB.recentMatches, "D")}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Rank #1
                  </Badge>
                </div>
              </div>

              <div className="w-full space-y-2">
                <div className="text-center text-sm text-muted-foreground mb-1">Win Probability</div>
                <div className="relative h-8 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full rounded-l-full transition-all duration-1000 ease-out"
                    style={{
                      width: animateProgress ? `${prediction.winProbability.teamB}%` : "0%",
                      backgroundColor: TEAM_COLORS.teamB,
                    }}
                  ></div>
                  <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-sm font-medium">
                    {prediction.winProbability.teamB}%
                  </div>
                </div>
              </div>

              {prediction.predictedWinner === teamB.name && (
                <div className="mt-4 flex flex-col items-center">
                  <Badge className="bg-cricket-green-600 mb-1">Predicted Winner</Badge>
                  <div className="text-sm text-muted-foreground">
                    {prediction.isCloseMatch ? "Close match expected" : "Clear favorite"}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* VS Divider for desktop */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden md:flex">
            <Badge variant="outline" className="text-lg font-bold px-4">
              VS
            </Badge>
          </div>
        </CardContent>

        <CardFooter className="bg-slate-800 p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-yellow-500" />
            <span className="text-sm">
              <strong>Confidence:</strong> {prediction.confidence}%
            </span>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowCompareTeams(!showCompareTeams)}
            className="w-full md:w-auto"
          >
            <Scale className="mr-2 h-4 w-4" />
            {showCompareTeams ? "Hide Team Comparison" : "Compare Teams"}
          </Button>
        </CardFooter>
      </Card>

      {/* Momentum Tracker */}
      <Card className="mb-8 bg-gradient-to-br from-slate-800 to-slate-900 border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-400" />
            Momentum Tracker
          </CardTitle>
          <CardDescription>Win probability changes over recent matches</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={momentumData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="over" label={{ value: "Over", position: "insideBottomRight", offset: -5 }} />
                <YAxis label={{ value: "Win Probability (%)", angle: -90, position: "insideLeft" }} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="probability"
                  name="Win Probability"
                  stroke="#4CAF50"
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-slate-800 rounded-md">
            <h4 className="font-medium mb-2">Key Momentum Shifts</h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <ArrowUpRight className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm">
                  <span className="font-medium">Overs 7-10:</span> Win probability increased by 15% due to quick wickets
                </p>
              </div>
              <div className="flex items-start gap-2">
                <TrendingDown className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm">
                  <span className="font-medium">Overs 15-16:</span> Win probability decreased by 10% due to big hitting
                </p>
              </div>
              <div className="flex items-start gap-2">
                <ArrowUpRight className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm">
                  <span className="font-medium">Overs 18-20:</span> Win probability increased by 20% due to excellent
                  death bowling
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Team Comparison Section */}
      {showCompareTeams && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Scale className="h-5 w-5" />
              Team Comparison
            </CardTitle>
            <CardDescription>Side-by-side analysis of team strengths and weaknesses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Team A Strengths & Weaknesses */}
              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{teamA.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold flex items-center gap-1 mb-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        Strengths
                      </h4>
                      <ul className="space-y-1">
                        {teamA.strengths.map((strength, idx) => (
                          <li key={idx} className="text-sm flex items-start gap-2">
                            <ArrowUpRight className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold flex items-center gap-1 mb-2">
                        <XCircle className="h-4 w-4 text-red-500" />
                        Weaknesses
                      </h4>
                      <ul className="space-y-1">
                        {teamA.weaknesses.map((weakness, idx) => (
                          <li key={idx} className="text-sm flex items-start gap-2">
                            <ArrowUpRight className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                            <span>{weakness}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Radar Chart */}
              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Team Strength Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" />
                        <PolarRadiusAxis angle={30} domain={[0, 10]} />
                        <Radar
                          name={teamA.name}
                          dataKey="A"
                          stroke={TEAM_COLORS.teamA}
                          fill={TEAM_COLORS.teamA}
                          fillOpacity={0.5}
                        />
                        <Radar
                          name={teamB.name}
                          dataKey="B"
                          stroke={TEAM_COLORS.teamB}
                          fill={TEAM_COLORS.teamB}
                          fillOpacity={0.5}
                        />
                        <Legend />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Team B Strengths & Weaknesses */}
              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{teamB.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold flex items-center gap-1 mb-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        Strengths
                      </h4>
                      <ul className="space-y-1">
                        {teamB.strengths.map((strength, idx) => (
                          <li key={idx} className="text-sm flex items-start gap-2">
                            <ArrowUpRight className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold flex items-center gap-1 mb-2">
                        <XCircle className="h-4 w-4 text-red-500" />
                        Weaknesses
                      </h4>
                      <ul className="space-y-1">
                        {teamB.weaknesses.map((weakness, idx) => (
                          <li key={idx} className="text-sm flex items-start gap-2">
                            <ArrowUpRight className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                            <span>{weakness}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Top X-Factors */}
      <Card className="mb-8 bg-gradient-to-br from-slate-800 to-slate-900 border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-yellow-400" />
            Top X-Factors
          </CardTitle>
          <CardDescription>Players who can significantly impact the match outcome</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {prediction.topXFactors.map((player, index) => (
              <Card key={index} className="bg-slate-800 border-0">
                <CardContent className="p-4">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-slate-700 mb-3 flex items-center justify-center">
                      <span className="text-2xl font-bold">{index + 1}</span>
                    </div>
                    <h4 className="font-medium text-lg mb-1">{player.player}</h4>
                    <Badge className={player.team === teamA.name ? "bg-blue-600" : "bg-yellow-600"}>
                      {player.team}
                    </Badge>
                    <div className="mt-3 space-y-2">
                      <div className="text-sm text-muted-foreground">Impact Score</div>
                      <div className="text-3xl font-bold">{player.impactScore}</div>
                      <div className="text-xs text-muted-foreground">{player.reason}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Strategic Analysis Section */}
      <div className="section-anchor" id="strategic-analysis">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <BrainCircuit className="h-6 w-6 text-purple-400" />
          Strategic Analysis
        </h2>

        {/* What If Scenarios */}
        <WhatIfScenarios prediction={prediction} />

        {/* Key Insights Card */}
        <Card className="mb-8 bg-gradient-to-br from-cricket-green-900 to-slate-900 border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-400" />
              Key Insights
            </CardTitle>
            <CardDescription>Critical factors influencing this prediction</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <ul className="space-y-3">
                  {prediction.keyInsights.map((insight, idx) => (
                    <li key={idx} className="bg-slate-800 p-3 rounded-md flex items-start gap-2">
                      <Zap className="h-5 w-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant="outline"
                  className="w-full mt-2"
                  onClick={() => setShowPredictionLogic(!showPredictionLogic)}
                >
                  <Brain className="mr-2 h-4 w-4" />
                  {showPredictionLogic ? "Hide Prediction Logic" : "Show Prediction Logic"}
                </Button>

                {showPredictionLogic && (
                  <div className="mt-4 p-4 bg-slate-800 rounded-md text-sm">
                    <h4 className="font-semibold mb-2">How this prediction was calculated:</h4>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Team Form Analysis: {prediction.keyFactors.teamForm}</li>
                      <li>Player Form Analysis: {prediction.keyFactors.playerForm}</li>
                      <li>Head-to-Head Record: {prediction.keyFactors.headToHead}</li>
                      <li>Venue & Pitch Analysis: {prediction.keyFactors.venueStats}</li>
                      <li>Toss Impact Analysis: {prediction.keyFactors.tossImpact}</li>
                      {prediction.advancedMetrics && (
                        <li>AI Confidence Score: {prediction.advancedMetrics.aiConfidenceScore}%</li>
                      )}
                    </ul>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <Repeat className="h-5 w-5" />
                  Possible Match Scenarios
                </h3>

                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={scenariosData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {scenariosData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `${value}%`} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-2">
                  {prediction.matchScenarios.map((scenario, idx) => (
                    <div key={idx} className="bg-slate-800 p-2 rounded-md">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium">{scenario.scenario}</span>
                        <Badge variant="outline">{scenario.probability}%</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{scenario.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Toss Advantage Analysis */}
        <Card className="mb-8 bg-gradient-to-br from-slate-800 to-slate-900 border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shuffle className="h-5 w-5 text-blue-400" />
              Toss Advantage Analysis
            </CardTitle>
            <CardDescription>How toss decisions impact match outcomes at this venue</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <Card className="bg-slate-800 border-0">
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold">{prediction.tossAdvantage.overall}%</div>
                  <div className="text-sm text-muted-foreground">Toss Winners Win Match</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-800 border-0">
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold">{prediction.tossAdvantage.batFirst}%</div>
                  <div className="text-sm text-muted-foreground">Batting First Win %</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-800 border-0">
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold">{prediction.tossAdvantage.bowlFirst}%</div>
                  <div className="text-sm text-muted-foreground">Bowling First Win %</div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium mb-3">Day vs Night Matches</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-slate-800 border-0">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">Day Matches</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Bat First</span>
                          <span>{prediction.tossAdvantage.dayMatches.batFirst}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Bowl First</span>
                          <span>{prediction.tossAdvantage.dayMatches.bowlFirst}%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="bg-slate-800 border-0">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">Night Matches</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Bat First</span>
                          <span>{prediction.tossAdvantage.nightMatches.batFirst}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Bowl First</span>
                          <span>{prediction.tossAdvantage.nightMatches.bowlFirst}%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="bg-slate-800 p-4 rounded-md">
                <h3 className="font-medium mb-3">Toss Recommendation</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">If you win the toss, choose to bowl first</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Night matches at this venue favor teams bowling first due to dew factor, with a 55% win rate
                        compared to 45% when batting first.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Info className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">If you lose the toss and bat first</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Focus on setting a target of 180+ as teams defending 180+ at this venue have a 70% win rate.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Info className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">If you lose the toss and bowl first</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Focus on restricting the opposition under 160, as teams chasing 160+ at this venue have only a
                        35% success rate.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Player Intelligence Section */}
      <div className="section-anchor" id="player-intelligence">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Users className="h-6 w-6 text-blue-400" />
          Player Intelligence
        </h2>

        {/* Player Matchups */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Swords className="h-5 w-5 text-red-400" />
              Player Matchups
            </CardTitle>
            <CardDescription>Head-to-head statistics between batters and bowlers</CardDescription>
          </CardHeader>
          <CardContent>
            <PlayerMatchups matchups={prediction.playerMatchups} />
          </CardContent>
        </Card>

        {/* Player Form Analysis */}
        <PlayerFormAnalysis
          teamA={teamA}
          teamB={teamB}
          playerData={{
            teamA: prediction.playerForms.slice(0, 3),
            teamB: prediction.playerForms.slice(3),
          }}
        />
      </div>

      {/* Team Planner Section */}
      <div className="section-anchor" id="team-planner">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Target className="h-6 w-6 text-green-400" />
          Team Planner
        </h2>

        {/* Coach Suggestions */}
        <CoachSuggestions teamA={teamA} teamB={teamB} suggestions={prediction.coachSuggestions} />

        {/* Strategy Sandbox */}
        <StrategySandbox teamA={teamA} teamB={teamB} initialProbability={prediction.winProbability} />
      </div>

      {/* Venue Analysis Section */}
      <div className="section-anchor" id="venue-analysis">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <MapPin className="h-6 w-6 text-blue-400" />
          Venue Analysis
        </h2>

        {/* Pitch Insights */}
        <PitchInsights
          venue={prediction.venue}
          venueStats={prediction.pitchInsight}
          teamAStats={{ name: teamA.name }}
          teamBStats={{ name: teamB.name }}
        />
      </div>

      {/* Opponent Analysis Section */}
      <div className="section-anchor" id="opponent-analysis">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Search className="h-6 w-6 text-red-400" />
          Opponent Analysis
        </h2>

        {/* Opponent Weakness Analyzer */}
        <Card className="mb-8 bg-gradient-to-br from-slate-800 to-slate-900 border-0">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5 text-red-400" />
                  Opponent Weakness Analyzer
                </CardTitle>
                <CardDescription>Strategic insights into {teamB.name}'s vulnerabilities</CardDescription>
              </div>
              <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-700">
                <Image
                  src={teamB.logo || "/placeholder.svg?height=100&width=100"}
                  alt={teamB.name}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-red-400" />
                Key Weaknesses
              </h3>
              <div className="space-y-3">
                {prediction.opponentWeakness.weakPhases.map((weakness: any, index: number) => (
                  <div key={index} className="p-4 bg-slate-800 rounded-md">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-medium flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-yellow-500" />
                        {weakness.phase}
                      </h4>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{weakness.description}</p>
                    <div className="bg-slate-700 p-3 rounded-md flex items-start gap-2">
                      <ArrowUpRight className="h-4 w-4 text-cricket-green-500 mt-0.5 flex-shrink-0" />
                      <p className="text-sm">
                        <span className="font-medium">Exploitation Strategy: </span>
                        {weakness.exploitStrategy}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-400" />
                  Vulnerable Players
                </h3>
                <div className="space-y-3">
                  {prediction.opponentWeakness.vulnerablePlayers.map((player: any, index: number) => (
                    <div key={index} className="p-3 bg-slate-800 rounded-md">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-medium">{player.playerName}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{player.weakness}</p>
                      <div className="bg-slate-700 p-2 rounded-md">
                        <p className="text-xs">
                          <span className="font-medium">Strategy: </span>
                          {player.exploitStrategy}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <Clock className="h-5 w-5 text-purple-400" />
                  Collapse Patterns
                </h3>
                <div className="space-y-3">
                  {prediction.opponentWeakness.collapsePatterns.map((pattern: any, index: number) => (
                    <div key={index} className="p-3 bg-slate-800 rounded-md">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-medium">{pattern.scenario}</h4>
                        <Badge variant="outline">{pattern.frequency}</Badge>
                      </div>
                      <div className="bg-slate-700 p-2 rounded-md mt-2">
                        <p className="text-xs">
                          <span className="font-medium">Strategy: </span>
                          {pattern.exploitStrategy}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Powerplay (1-6)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Avg. Score</span>
                      <span>{prediction.opponentWeakness.powerplayStats.averageScore}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Avg. Wickets</span>
                      <span>{prediction.opponentWeakness.powerplayStats.averageWickets}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Dot Ball %</span>
                      <span>{prediction.opponentWeakness.powerplayStats.dotBallPercentage}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Boundary %</span>
                      <span>{prediction.opponentWeakness.powerplayStats.boundaryPercentage}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Middle Overs (7-15)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Avg. Score</span>
                      <span>{prediction.opponentWeakness.middleOversStats.averageScore}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Avg. Wickets</span>
                      <span>{prediction.opponentWeakness.middleOversStats.averageWickets}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Dot Ball %</span>
                      <span>{prediction.opponentWeakness.middleOversStats.dotBallPercentage}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Boundary %</span>
                      <span>{prediction.opponentWeakness.middleOversStats.boundaryPercentage}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Death Overs (16-20)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Avg. Score</span>
                      <span>{prediction.opponentWeakness.deathOversStats.averageScore}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Avg. Wickets</span>
                      <span>{prediction.opponentWeakness.deathOversStats.averageWickets}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Dot Ball %</span>
                      <span>{prediction.opponentWeakness.deathOversStats.dotBallPercentage}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Boundary %</span>
                      <span>{prediction.opponentWeakness.deathOversStats.boundaryPercentage}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Game Plan Section */}
      <div className="section-anchor" id="game-plan">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <BrainCircuit className="h-6 w-6 text-purple-400" />
          Game Plan
        </h2>

        {/* AI Game Plan */}
        <AIGamePlan teamA={teamA} teamB={teamB} venue={prediction.venue} gamePlan={prediction.gamePlan} />

        {/* Export Game Plan */}
        <Card className="mb-8 bg-gradient-to-br from-slate-800 to-slate-900 border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5 text-blue-400" />
              Export Game Plan
            </CardTitle>
            <CardDescription>Download or share the complete match strategy</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-medium">Export Options</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
                    <Download className="h-6 w-6" />
                    <span>PDF Document</span>
                    <span className="text-xs text-muted-foreground">Complete analysis</span>
                  </Button>
                  <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
                    <Download className="h-6 w-6" />
                    <span>Image (PNG)</span>
                    <span className="text-xs text-muted-foreground">Shareable summary</span>
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
                    <Share2 className="h-6 w-6" />
                    <span>Share Link</span>
                    <span className="text-xs text-muted-foreground">Interactive version</span>
                  </Button>
                  <Button variant="outline" className="h-auto py-6 flex flex-col gap-2">
                    <Download className="h-6 w-6" />
                    <span>Presentation</span>
                    <span className="text-xs text-muted-foreground">Team briefing slides</span>
                  </Button>
                </div>
              </div>

              <div className="bg-slate-800 p-4 rounded-md">
                <h3 className="font-medium mb-3">What's Included</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Complete match prediction with confidence scores</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Player matchups and key battles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Strategic recommendations for batting and bowling</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Opponent weakness analysis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Venue and pitch insights</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Toss impact analysis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Player form and fitness assessment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm">AI-generated game plan</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Crowd Sentiment */}
      <Card className="mb-8 bg-gradient-to-br from-slate-800 to-slate-900 border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-400" />
            Crowd Sentiment
          </CardTitle>
          <CardDescription>Public support analysis based on social media and fan engagement</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium mb-3">Fan Support Distribution</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: teamA.name, value: prediction.crowdSentiment.teamA },
                        { name: teamB.name, value: prediction.crowdSentiment.teamB },
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      <Cell fill={TEAM_COLORS.teamA} />
                      <Cell fill={TEAM_COLORS.teamB} />
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 p-3 bg-slate-800 rounded-md flex items-start gap-2">
                <TrendingUp className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm">
                  <span className="font-medium">Trending: </span>
                  {prediction.crowdSentiment.trending === "teamA" ? teamA.name : teamB.name} is gaining more support
                  leading up to the match
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-3">Key Factors Influencing Support</h3>
              <div className="space-y-3">
                {prediction.crowdSentiment.factors.map((factor: string, index: number) => (
                  <div key={index} className="p-3 bg-slate-800 rounded-md flex items-start gap-2">
                    <ArrowUpRight className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{factor}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-4 bg-slate-800 rounded-md">
                <h4 className="font-medium mb-2">Impact on Match</h4>
                <p className="text-sm">
                  Home crowd support can influence player performance and umpiring decisions. Teams with higher crowd
                  support tend to perform 5-10% better in pressure situations.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Deep-Dive Data Analysis Sections */}
      <Tabs defaultValue={activeTab} className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-2 md:grid-cols-5 mb-6">
          <TabsTrigger value="team-form" className="flex items-center gap-1">
            <TrendingUp className="h-4 w-4" />
            <span>Team Form</span>
          </TabsTrigger>
          <TabsTrigger value="player-form" className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>Player Form</span>
          </TabsTrigger>
          <TabsTrigger value="head-to-head" className="flex items-center gap-1">
            <History className="h-4 w-4" />
            <span>Head-to-Head</span>
          </TabsTrigger>
          <TabsTrigger value="venue" className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>Venue</span>
          </TabsTrigger>
          <TabsTrigger value="toss-impact" className="flex items-center gap-1">
            <Shuffle className="h-4 w-4" />
            <span>Toss Impact</span>
          </TabsTrigger>
        </TabsList>

        {/* Team Form & Composition */}
        <TabsContent value="team-form" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Team Form & Composition
              </CardTitle>
              <CardDescription>Recent performance and squad strength analysis</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <BarChart2 className="h-4 w-4" />
                  Recent Match Results (Last 5)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[teamA, teamB].map((team) => (
                    <Card key={team.name} className="bg-slate-800 border-0">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          {team.logo && (
                            <div className="w-6 h-6 rounded-full overflow-hidden bg-slate-700">
                              <Image
                                src={team.logo || "/placeholder.svg?height=100&width=100"}
                                alt={team.name}
                                width={24}
                                height={24}
                                className="object-contain"
                              />
                            </div>
                          )}
                          {team.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {team.recentMatches.map((match, idx) => (
                            <div key={idx} className="flex justify-between items-center p-2 bg-slate-700 rounded-md">
                              <span>vs {match.opponent}</span>
                              <div className="flex items-center gap-2">
                                <span className="text-sm">{match.score}</span>
                                <Badge
                                  className={
                                    match.result === "W"
                                      ? "bg-green-600"
                                      : match.result === "L"
                                        ? "bg-red-600"
                                        : "bg-yellow-600"
                                  }
                                >
                                  {match.result}
                                </Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="h-72">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <BarChart2 className="h-4 w-4" />
                  Win/Loss in Last 5 Matches
                </h3>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={recentFormData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="wins" name="Wins" fill="#4CAF50" />
                    <Bar dataKey="losses" name="Losses" fill="#F44336" />
                    <Bar dataKey="draws" name="Draws" fill="#FFC107" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <PieChartIcon className="h-4 w-4" />
                  Team Balance Analysis
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[teamA, teamB].map((team) => (
                    <Card key={team.name} className="bg-slate-800 border-0">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          {team.logo && (
                            <div className="w-6 h-6 rounded-full overflow-hidden bg-slate-700">
                              <Image
                                src={team.logo || "/placeholder.svg?height=100&width=100"}
                                alt={team.name}
                                width={24}
                                height={24}
                                className="object-contain"
                              />
                            </div>
                          )}
                          {team.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span>Batting Depth</span>
                              <span>7/10</span>
                            </div>
                            <Progress value={70} className="h-2" />
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span>Bowling Variety</span>
                              <span>8/10</span>
                            </div>
                            <Progress value={80} className="h-2" />
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span>Fielding Quality</span>
                              <span>6/10</span>
                            </div>
                            <Progress value={60} className="h-2" />
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span>Experience</span>
                              <span>9/10</span>
                            </div>
                            <Progress value={90} className="h-2" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Player Form Analysis */}
        <TabsContent value="player-form" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Player Form Analysis
              </CardTitle>
              <CardDescription>Key players' recent performance and impact on match outcome</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue={teamA.shortName.toLowerCase()} className="w-full">
                <TabsList className="mb-4">
                  <TabsTrigger value={teamA.shortName.toLowerCase()}>{teamA.name}</TabsTrigger>
                  <TabsTrigger value={teamB.shortName.toLowerCase()}>{teamB.name}</TabsTrigger>
                </TabsList>

                {[teamA, teamB].map((team) => (
                  <TabsContent key={team.name} value={team.shortName.toLowerCase()} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {team.players.map((player, idx) => (
                        <Card key={idx} className="bg-slate-800 border-0">
                          <CardHeader className="pb-2">
                            <div className="flex justify-between items-center">
                              <CardTitle className="text-lg">{player.name}</CardTitle>
                              <Badge
                                className={
                                  player.recentForm === "good"
                                    ? "bg-green-600"
                                    : player.recentForm === "poor"
                                      ? "bg-red-600"
                                      : "bg-yellow-600"
                                }
                              >
                                {player.recentForm === "good"
                                  ? "In Form"
                                  : player.recentForm === "poor"
                                    ? "Out of Form"
                                    : "Average Form"}
                              </Badge>
                            </div>
                            <CardDescription>{player.role}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-2 gap-2">
                              {player.keyStats.map((stat, statIdx) => (
                                <div key={statIdx} className="bg-slate-700 p-2 rounded-md">
                                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                                  <div className="font-semibold">{stat.value}</div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Head-to-Head Record */}
        <TabsContent value="head-to-head" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                Head-to-Head Record
              </CardTitle>
              <CardDescription>Historical performance between the two teams</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Overall Record</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-800 p-4 rounded-md text-center">
                      <div className="text-3xl font-bold">{prediction.headToHead.total}</div>
                      <div className="text-sm text-muted-foreground">Total Matches</div>
                    </div>
                    <div className="bg-slate-800 p-4 rounded-md text-center">
                      <div className="text-3xl font-bold">
                        {getWinPercentage(prediction.headToHead.teamAWins, prediction.headToHead.total)}%
                      </div>
                      <div className="text-sm text-muted-foreground">{teamA.shortName} Win %</div>
                    </div>
                    <div className="bg-slate-800 p-4 rounded-md text-center">
                      <div className="text-3xl font-bold">
                        {getWinPercentage(prediction.headToHead.teamBWins, prediction.headToHead.total)}%
                      </div>
                      <div className="text-sm text-muted-foreground">{teamB.shortName} Win %</div>
                    </div>
                    <div className="bg-slate-800 p-4 rounded-md text-center">
                      <div className="text-3xl font-bold">
                        {getWinPercentage(prediction.headToHead.draws, prediction.headToHead.total)}%
                      </div>
                      <div className="text-sm text-muted-foreground">Draws</div>
                    </div>
                  </div>
                </div>

                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={headToHeadData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                      >
                        {headToHeadData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-semibold">Recent Encounters</h3>
                <div className="space-y-2">
                  {prediction.headToHead.recentMatches.map((match, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 bg-slate-800 rounded-md">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{match.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{match.venue}</span>
                      </div>
                      <div>
                        <Badge className="bg-cricket-green-600">{match.result}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Venue & Pitch Behavior */}
        <TabsContent value="venue" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Venue & Pitch Analysis
              </CardTitle>
              <CardDescription>{prediction.venue} - Historical data and pitch behavior</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-slate-800 border-0">
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl font-bold">{prediction.venueStats.avgFirstInningsScore}</div>
                    <div className="text-sm text-muted-foreground">Avg. 1st Innings Score</div>
                  </CardContent>
                </Card>
                <Card className="bg-slate-800 border-0">
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl font-bold">{prediction.venueStats.avgSecondInningsScore}</div>
                    <div className="text-sm text-muted-foreground">Avg. 2nd Innings Score</div>
                  </CardContent>
                </Card>
                <Card className="bg-slate-800 border-0">
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl font-bold">{prediction.venueStats.chaseSuccessRate}%</div>
                    <div className="text-sm text-muted-foreground">Chase Success Rate</div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold">Pitch Characteristics</h3>
                <Card className="bg-slate-800 border-0">
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <div className="mb-4">
                          <div className="flex justify-between mb-1">
                            <span>Pitch Type</span>
                            <span className="font-semibold">{prediction.venueStats.pitchType}</span>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <div className="flex justify-between mb-1">
                              <span>Support for Seamers</span>
                              <span>{prediction.venueStats.avgWicketsSeam} wickets/match</span>
                            </div>
                            <Progress value={(prediction.venueStats.avgWicketsSeam / 10) * 100} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span>Support for Spinners</span>
                              <span>{prediction.venueStats.avgWicketsSpin} wickets/match</span>
                            </div>
                            <Progress value={(prediction.venueStats.avgWicketsSpin / 10) * 100} className="h-2" />
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold">Key Venue Insights</h4>
                        <div className="bg-slate-700 p-3 rounded-md">
                          <div className="flex items-start gap-2">
                            <Info size={16} className="mt-0.5 text-cricket-green-500" />
                            <p className="text-sm">
                              This venue tends to favor teams batting first with a 60% win rate for teams setting a
                              target.
                            </p>
                          </div>
                        </div>
                        <div className="bg-slate-700 p-3 rounded-md">
                          <div className="flex items-start gap-2">
                            <Info size={16} className="mt-0.5 text-cricket-green-500" />
                            <p className="text-sm">
                              The pitch tends to slow down in the second innings, making it harder for chasing teams.
                            </p>
                          </div>
                        </div>
                        <div className="bg-slate-700 p-3 rounded-md">
                          <div className="flex items-start gap-2">
                            <Info size={16} className="mt-0.5 text-cricket-green-500" />
                            <p className="text-sm">
                              Teams with quality spin bowlers have historically performed better at this venue.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Toss Impact Analysis */}
        <TabsContent value="toss-impact" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shuffle className="h-5 w-5" />
                Toss Impact Analysis
              </CardTitle>
              <CardDescription>How the toss affects match outcomes at this venue</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-slate-800 border-0">
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl font-bold">{prediction.tossStats.tossWinMatchWinPercentage}%</div>
                    <div className="text-sm text-muted-foreground">Toss Winners Win Match</div>
                  </CardContent>
                </Card>
                <Card className="bg-slate-800 border-0">
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl font-bold">{prediction.tossStats.batFirstWinPercentage}%</div>
                    <div className="text-sm text-muted-foreground">Batting First Win %</div>
                  </CardContent>
                </Card>
                <Card className="bg-slate-800 border-0">
                  <CardContent className="pt-6 text-center">
                    <div className="text-3xl font-bold">{prediction.tossStats.fieldFirstWinPercentage}%</div>
                    <div className="text-sm text-muted-foreground">Fielding First Win %</div>
                  </CardContent>
                </Card>
              </div>

              <div className="h-72">
                <h3 className="font-semibold mb-4">Toss Impact Visualization</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={tossImpactData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value) => `${value}%`} />
                    <Legend />
                    <Bar dataKey="value" name="Percentage" fill="#4CAF50" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="toss-strategy">
                  <AccordionTrigger>Recommended Toss Strategy</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3">
                      <div className="bg-slate-800 p-3 rounded-md">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 size={16} className="mt-0.5 text-cricket-green-500" />
                          <p className="text-sm">
                            Based on historical data at this venue, the optimal decision after winning the toss would be
                            to <strong>bat first</strong>.
                          </p>
                        </div>
                      </div>
                      <div className="bg-slate-800 p-3 rounded-md">
                        <div className="flex items-start gap-2">
                          <Info size={16} className="mt-0.5 text-yellow-500" />
                          <p className="text-sm">
                            However, if there is heavy cloud cover or morning dew, fielding first might be advantageous
                            to exploit the conditions.
                          </p>
                        </div>
                      </div>
                      <div className="bg-slate-800 p-3 rounded-md">
                        <div className="flex items-start gap-2">
                          <XCircle size={16} className="mt-0.5 text-red-500" />
                          <p className="text-sm">
                            Avoid fielding first if the pitch appears dry and likely to deteriorate, as chasing becomes
                            significantly harder.
                          </p>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="team-specific">
                  <AccordionTrigger>Team-Specific Toss Analysis</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3">
                      <div className="bg-slate-800 p-3 rounded-md">
                        <h5 className="font-semibold mb-2">{teamA.name}</h5>
                        <div className="flex items-start gap-2">
                          <Info size={16} className="mt-0.5 text-cricket-green-500" />
                          <p className="text-sm">Has won 65% of matches when winning the toss at this venue.</p>
                        </div>
                        <div className="flex items-start gap-2 mt-2">
                          <Info size={16} className="mt-0.5 text-cricket-green-500" />
                          <p className="text-sm">Prefers to bat first (chosen in 75% of toss wins).</p>
                        </div>
                      </div>
                      <div className="bg-slate-800 p-3 rounded-md">
                        <h5 className="font-semibold mb-2">{teamB.name}</h5>
                        <div className="flex items-start gap-2">
                          <Info size={16} className="mt-0.5 text-cricket-green-500" />
                          <p className="text-sm">Has won 55% of matches when winning the toss at this venue.</p>
                        </div>
                        <div className="flex items-start gap-2 mt-2">
                          <Info size={16} className="mt-0.5 text-cricket-green-500" />
                          <p className="text-sm">Prefers to field first (chosen in 60% of toss wins).</p>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {prediction.advancedMetrics && (
        <Card className="mt-8 bg-slate-800 border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Advanced Metrics
            </CardTitle>
            <CardDescription>Additional statistical insights for deeper analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-slate-700 border-0">
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold">{prediction.advancedMetrics.teamAElo}</div>
                  <div className="text-sm text-muted-foreground">{teamA.name} ELO Rating</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-700 border-0">
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold">{prediction.advancedMetrics.teamBElo}</div>
                  <div className="text-sm text-muted-foreground">{teamB.name} ELO Rating</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-700 border-0">
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold">{prediction.advancedMetrics.aiConfidenceScore}%</div>
                  <div className="text-sm text-muted-foreground">AI Confidence Score</div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold mb-4">Prediction Accuracy History</h3>
              <div className="space-y-2">
                {prediction.predictionAccuracy.recentPredictions.map((pred, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2 bg-slate-700 rounded-md">
                    <span className="text-sm">{pred.match}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">Predicted: {pred.predicted}</span>
                      <span className="text-sm">Actual: {pred.actual}</span>
                      <Badge className={pred.correct ? "bg-green-600" : "bg-red-600"}>
                        {pred.correct ? "Correct" : "Incorrect"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </PageContainer>
  )
}

// Helper components
function PredictionSkeleton() {
  return (
    <PageContainer>
      <div className="mb-6">
        <Skeleton className="h-10 w-3/4 mb-2" />
        <div className="flex flex-wrap gap-3">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 w-32" />
        </div>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <Skeleton className="h-6 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Skeleton className="h-6 w-40 mb-2" />
                  <div className="flex items-center mt-2">
                    <Skeleton className="h-12 w-12 rounded-full mr-3" />
                    <div>
                      <Skeleton className="h-6 w-32 mb-2" />
                      <Skeleton className="h-5 w-24" />
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <Skeleton className="h-10 w-16 mb-1" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-24" />
                </div>
                <Skeleton className="h-6 w-full" />
              </div>
            </div>

            <Skeleton className="h-64 w-full" />
          </div>
        </CardContent>
      </Card>

      <div className="space-y-2 mb-6">
        <Skeleton className="h-10 w-full" />
      </div>

      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array(3)
              .fill(0)
              .map((_, i) => (
                <Skeleton key={i} className="h-32 w-full" />
              ))}
          </div>
        </CardContent>
      </Card>
    </PageContainer>
  )
}

// Helper functions
function countResults(matches: { result: string }[], result: string) {
  return matches.filter((match) => match.result === result).length
}

function getWinPercentage(wins: number, total: number) {
  return Math.round((wins / total) * 100)
}
