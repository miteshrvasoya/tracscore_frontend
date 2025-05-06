"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Minimize2, Volume2, VolumeX, RefreshCw, Share2, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RecentBallsDisplay } from "./recent-balls-display"
import { cn } from "@/lib/utils"
import { useFullscreen } from "@/hooks/use-fullscreen"

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js"

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler)

interface FullscreenScorecardProps {
  matchId: string
  match: {
    team1: {
      name: string
      code: string
      score: string
      overs: string
      logo?: string
    }
    team2: {
      name: string
      code: string
      score: string
      overs: string
      logo?: string
    }
    currentInnings: 1 | 2
    requiredRuns?: number
    requiredRunRate?: number
    remainingOvers?: string
    status: string
    date: string
    time: string
    venue: string
    tournament: string
    result?: string
  }
  recentBalls: Array<{ value: string; description?: string }>
  recentCommentary: string
  onClose: () => void
  className?: string
}

export function FullscreenScorecard({
  matchId,
  match,
  recentBalls,
  recentCommentary,
  onClose,
  className,
}: FullscreenScorecardProps) {
  const { exitFullscreen } = useFullscreen()
  const [isMuted, setIsMuted] = useState(true)
  const [showEvent, setShowEvent] = useState<{ type: string; text: string } | null>(null)
  const [winProbability, setWinProbability] = useState({
    team1: 65,
    team2: 35,
  })
  const [playerBattle, setPlayerBattle] = useState({
    bowler: {
      name: "Pat Cummins",
      balls: 24,
      runs: 18,
      wickets: 2,
      economy: 4.5,
    },
    batter: {
      name: "Virat Kohli",
      balls: 24,
      runs: 32,
      fours: 3,
      sixes: 1,
      strikeRate: 133.33,
    },
  })
  const [funFact, setFunFact] = useState(
    "Virat Kohli has scored 43 centuries in ODIs, second only to Sachin Tendulkar's 49.",
  )
  const [trendingHashtags, setTrendingHashtags] = useState([
    "#INDvAUS",
    "#ViratKohli",
    "#CricketFever",
    "#WorldCup",
    "#BleedBlue",
  ])
  const [timeRemaining, setTimeRemaining] = useState("45 minutes")
  const [refreshTime, setRefreshTime] = useState(new Date())
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    // Check if the most recent ball is a boundary or wicket
    if (recentBalls.length > 0) {
      const lastBall = recentBalls[recentBalls.length - 1]
      if (lastBall.value === "4") {
        showEventNotification("FOUR", "Cracking shot to the boundary!")
      } else if (lastBall.value === "6") {
        showEventNotification("SIX", "Massive hit into the stands!")
      } else if (lastBall.value === "W") {
        showEventNotification("WICKET", "The batsman has to go!")
      }
    }
  }, [recentBalls])

  const showEventNotification = (type: string, text: string) => {
    setShowEvent({ type, text })

    // Play sound if not muted
    if (!isMuted) {
      const audio = new Audio(type === "FOUR" || type === "SIX" ? "/sounds/cheer.mp3" : "/sounds/wicket.mp3")
      audio.play().catch((e) => console.error("Error playing sound:", e))
    }

    setTimeout(() => {
      setShowEvent(null)
    }, 3000)
  }

  const handleRefresh = () => {
    setIsRefreshing(true)
    // Simulate data refresh
    setTimeout(() => {
      setRefreshTime(new Date())
      setIsRefreshing(false)
    }, 1000)
  }

  const handleClose = () => {
    exitFullscreen()
    onClose()
  }

  const battingTeam = match.currentInnings === 1 ? match.team1 : match.team2
  const bowlingTeam = match.currentInnings === 1 ? match.team2 : match.team1

  // Generate random fun facts
  useEffect(() => {
    const facts = [
      "Virat Kohli has scored 43 centuries in ODIs, second only to Sachin Tendulkar's 49.",
      "The highest team total in ODI cricket is 498/4 by England against the Netherlands.",
      "The longest Test match in history lasted 10 days between England and South Africa in 1939.",
      "Sir Don Bradman's Test batting average of 99.94 is considered the greatest achievement in any sport.",
      "Rohit Sharma holds the record for the highest individual ODI score: 264 against Sri Lanka.",
    ]
    setFunFact(facts[Math.floor(Math.random() * facts.length)])
  }, [refreshTime])

  return (
    <div className={cn("fixed inset-0 bg-black text-white z-50 flex flex-col", className)}>
      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-cricket-green-900 to-cricket-green-800">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold">Live Match</h1>
          <Badge
            className={`ml-2 ${
              match.status === "Scheduled"
                ? "bg-yellow-500"
                : match.status === "Ongoing"
                  ? "bg-red-500 animate-pulse"
                  : "bg-gray-500"
            }`}
          >
            {match.status}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRefresh}
            className="text-white hover:text-white hover:bg-gray-700"
            disabled={isRefreshing}
          >
            <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMuted(!isMuted)}
            className="text-white hover:text-white hover:bg-gray-700"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="text-white hover:text-white hover:bg-gray-700"
          >
            <Minimize2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="text-white hover:text-white hover:bg-gray-700"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Main score section */}
        <div className="flex-1 flex flex-col p-4 relative overflow-auto">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 opacity-50" />

          {/* Cricket pitch background */}
          <div className="absolute inset-0 cricket-pitch-bg opacity-20" />

          {/* Main score display */}
          <div className="relative z-10 text-center mb-8">
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-4">
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md mb-2 mx-auto">
                    {match.team1.logo ? (
                      <img
                        src={match.team1.logo || "/placeholder.svg"}
                        alt={`${match.team1.name} logo`}
                        className="w-10 h-10 object-contain"
                      />
                    ) : (
                      <span className="text-lg font-bold text-cricket-green-800">{match.team1.code}</span>
                    )}
                  </div>
                  <h2 className="text-xl font-bold">{match.team1.name}</h2>
                  <p className="text-gray-400">{match.team1.code}</p>
                </div>
                <div className="text-5xl font-bold px-6 py-3 bg-gray-800/70 rounded-lg border border-gray-700 shadow-lg">
                  {match.team1.score}
                  <span className="text-xl text-gray-400 ml-2">({match.team1.overs})</span>
                </div>
              </div>

              <div className="text-2xl font-bold mx-4">VS</div>

              <div className="flex items-center gap-4">
                <div className="text-5xl font-bold px-6 py-3 bg-gray-800/70 rounded-lg border border-gray-700 shadow-lg">
                  {match.team2.score}
                  <span className="text-xl text-gray-400 ml-2">({match.team2.overs})</span>
                </div>
                <div className="text-left">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md mb-2 mx-auto">
                    {match.team2.logo ? (
                      <img
                        src={match.team2.logo || "/placeholder.svg"}
                        alt={`${match.team2.name} logo`}
                        className="w-10 h-10 object-contain"
                      />
                    ) : (
                      <span className="text-lg font-bold text-cricket-green-800">{match.team2.code}</span>
                    )}
                  </div>
                  <h2 className="text-xl font-bold">{match.team2.name}</h2>
                  <p className="text-gray-400">{match.team2.code}</p>
                </div>
              </div>
            </div>

            {match.currentInnings === 2 && match.requiredRuns !== undefined && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-800/70 rounded-lg p-3 border border-gray-700 shadow-lg mb-4 max-w-xl mx-auto"
              >
                <p className="text-xl">
                  Need <span className="text-cricket-green-500 font-bold">{match.requiredRuns}</span> runs from{" "}
                  <span className="font-bold">{match.remainingOvers}</span> overs
                </p>
                <p className="text-sm text-gray-400">
                  Required RR: <span className="font-bold">{match.requiredRunRate}</span>
                </p>
              </motion.div>
            )}

            {match.result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-800/70 rounded-lg p-3 border border-gray-700 shadow-lg mb-4 max-w-xl mx-auto"
              >
                <p className="text-xl font-bold">{match.result}</p>
              </motion.div>
            )}

            <div className="text-sm text-gray-400 mb-4">
              <span className="mr-4">
                {match.tournament} | {match.venue}
              </span>
              <span>
                {match.date} | {match.time}
              </span>
            </div>

            {match.status === "Ongoing" && (
              <div className="text-sm text-gray-400">
                <span>Estimated time remaining: {timeRemaining}</span>
              </div>
            )}
          </div>

          {/* Win Probability */}
          <Card className="relative z-10 bg-gray-800/70 border border-gray-700 shadow-lg mb-6 max-w-xl mx-auto">
            <CardContent className="p-4">
              <h3 className="text-lg font-medium mb-2">Win Probability</h3>
              <div className="flex items-center mb-2">
                <span className="w-24 text-right mr-2">{match.team1.name}</span>
                <div className="flex-1">
                  <Progress value={winProbability.team1} className="h-4" />
                </div>
                <span className="w-12 text-right ml-2">{winProbability.team1}%</span>
              </div>
              <div className="flex items-center">
                <span className="w-24 text-right mr-2">{match.team2.name}</span>
                <div className="flex-1">
                  <Progress value={winProbability.team2} className="h-4" />
                </div>
                <span className="w-12 text-right ml-2">{winProbability.team2}%</span>
              </div>
            </CardContent>
          </Card>

          {/* Recent balls */}
          <div className="relative z-10 mb-6 max-w-xl mx-auto">
            <h3 className="text-center text-gray-400 mb-2">Recent Balls</h3>
            <RecentBallsDisplay balls={recentBalls} />
          </div>

          {/* Commentary */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 bg-gray-800/70 rounded-lg p-4 border border-gray-700 shadow-lg max-w-xl mx-auto mb-6"
          >
            <h3 className="text-gray-400 mb-2">Latest Commentary</h3>
            <p className="text-xl">{recentCommentary}</p>
          </motion.div>

          {/* Player Battle */}
          <Card className="relative z-10 bg-gray-800/70 border border-gray-700 shadow-lg mb-6 max-w-xl mx-auto">
            <CardContent className="p-4">
              <h3 className="text-lg font-medium mb-3">Current Player Battle</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <h4 className="font-medium text-cricket-green-400 mb-2">Bowler: {playerBattle.bowler.name}</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-400">Balls:</span> {playerBattle.bowler.balls}
                    </div>
                    <div>
                      <span className="text-gray-400">Runs:</span> {playerBattle.bowler.runs}
                    </div>
                    <div>
                      <span className="text-gray-400">Wickets:</span> {playerBattle.bowler.wickets}
                    </div>
                    <div>
                      <span className="text-gray-400">Economy:</span> {playerBattle.bowler.economy}
                    </div>
                  </div>
                </div>
                <div className="bg-gray-900/50 p-3 rounded-lg">
                  <h4 className="font-medium text-blue-400 mb-2">Batter: {playerBattle.batter.name}</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-400">Balls:</span> {playerBattle.batter.balls}
                    </div>
                    <div>
                      <span className="text-gray-400">Runs:</span> {playerBattle.batter.runs}
                    </div>
                    <div>
                      <span className="text-gray-400">4s/6s:</span> {playerBattle.batter.fours}/
                      {playerBattle.batter.sixes}
                    </div>
                    <div>
                      <span className="text-gray-400">SR:</span> {playerBattle.batter.strikeRate}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar with additional info */}
        <div className="md:w-80 bg-gray-900 p-4 overflow-auto">
          {/* Fun Fact */}
          <Card className="bg-gray-800/70 border border-gray-700 shadow-lg mb-6">
            <CardContent className="p-4">
              <h3 className="text-lg font-medium mb-2">Cricket Fun Fact</h3>
              <p className="text-sm">{funFact}</p>
            </CardContent>
          </Card>

          {/* Trending Hashtags */}
          <Card className="bg-gray-800/70 border border-gray-700 shadow-lg mb-6">
            <CardContent className="p-4">
              <h3 className="text-lg font-medium mb-2">Trending</h3>
              <div className="flex flex-wrap gap-2">
                {trendingHashtags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="bg-blue-900/50 hover:bg-blue-800/50 cursor-pointer">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Social Actions */}
          <Card className="bg-gray-800/70 border border-gray-700 shadow-lg mb-6">
            <CardContent className="p-4">
              <h3 className="text-lg font-medium mb-3">Share Your Thoughts</h3>
              <div className="flex gap-2">
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                  <Share2 className="h-4 w-4 mr-2" /> Share
                </Button>
                <Button className="flex-1 bg-green-600 hover:bg-green-700">
                  <MessageCircle className="h-4 w-4 mr-2" /> Comment
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Last Updated */}
          <div className="text-xs text-gray-500 text-center">Last updated: {refreshTime.toLocaleTimeString()}</div>
        </div>
      </div>

      {/* Event notification popup */}
      <AnimatePresence>
        {showEvent && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 p-8 rounded-lg shadow-lg text-center ${
              showEvent.type === "FOUR" ? "bg-blue-600" : showEvent.type === "SIX" ? "bg-purple-600" : "bg-red-600"
            }`}
          >
            <h2 className="text-5xl font-bold mb-2">{showEvent.type}!</h2>
            <p className="text-xl">{showEvent.text}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
