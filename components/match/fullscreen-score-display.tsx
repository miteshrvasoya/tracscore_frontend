"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Maximize2, Minimize2, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RecentBallsDisplay } from "./recent-balls-display"
import { cn } from "@/lib/utils"

interface FullscreenScoreDisplayProps {
  matchId: string
  team1: {
    name: string
    code: string
    score: string
    overs: string
  }
  team2: {
    name: string
    code: string
    score: string
    overs: string
  }
  currentInnings: 1 | 2
  requiredRuns?: number
  requiredRunRate?: number
  remainingOvers?: string
  recentBalls: Array<{ value: string; description?: string }>
  recentCommentary: string
  onClose: () => void
  className?: string
}

export function FullscreenScoreDisplay({
  matchId,
  team1,
  team2,
  currentInnings,
  requiredRuns,
  requiredRunRate,
  remainingOvers,
  recentBalls,
  recentCommentary,
  onClose,
  className,
}: FullscreenScoreDisplayProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [showEvent, setShowEvent] = useState<{ type: string; text: string } | null>(null)

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange)
    }
  }, [])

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

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`)
      })
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      }
    }
  }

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

  const battingTeam = currentInnings === 1 ? team1 : team2
  const bowlingTeam = currentInnings === 1 ? team2 : team1

  return (
    <div className={cn("fixed inset-0 bg-black text-white z-50 flex flex-col", className)}>
      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-gray-900 to-gray-800">
        <h1 className="text-xl font-bold">Live Match</h1>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMuted(!isMuted)}
            className="text-white hover:text-white hover:bg-gray-700"
          >
            {isMuted ? <VolumeX /> : <Volume2 />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleFullscreen}
            className="text-white hover:text-white hover:bg-gray-700"
          >
            {isFullscreen ? <Minimize2 /> : <Maximize2 />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-white hover:text-white hover:bg-gray-700"
          >
            <X />
          </Button>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 opacity-50" />

        {/* Cricket pitch background */}
        <div className="absolute inset-0 cricket-pitch-bg opacity-20" />

        {/* Main score display */}
        <div className="relative z-10 text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="text-right">
              <h2 className="text-2xl font-bold">{battingTeam.name}</h2>
              <p className="text-gray-400">{battingTeam.code}</p>
            </div>
            <div className="text-5xl font-bold px-6 py-3 bg-gray-800/70 rounded-lg border border-gray-700 shadow-lg">
              {battingTeam.score}
              <span className="text-xl text-gray-400 ml-2">({battingTeam.overs})</span>
            </div>
          </div>

          {currentInnings === 2 && requiredRuns !== undefined && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800/70 rounded-lg p-3 border border-gray-700 shadow-lg mb-4"
            >
              <p className="text-xl">
                Need <span className="text-cricket-green-500 font-bold">{requiredRuns}</span> runs from{" "}
                <span className="font-bold">{remainingOvers}</span> overs
              </p>
              <p className="text-sm text-gray-400">
                Required RR: <span className="font-bold">{requiredRunRate}</span>
              </p>
            </motion.div>
          )}

          <div className="text-sm text-gray-400">
            {bowlingTeam.name}: {bowlingTeam.score} ({bowlingTeam.overs})
          </div>
        </div>

        {/* Recent balls */}
        <div className="relative z-10 mb-8 w-full max-w-2xl">
          <h3 className="text-center text-gray-400 mb-2">Recent Balls</h3>
          <RecentBallsDisplay balls={recentBalls} />
        </div>

        {/* Commentary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 bg-gray-800/70 rounded-lg p-4 border border-gray-700 shadow-lg max-w-2xl w-full"
        >
          <h3 className="text-gray-400 mb-2">Latest Commentary</h3>
          <p className="text-xl">{recentCommentary}</p>
        </motion.div>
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
            <h2 className="text-5xl font-bold mb-2 neon-white-glow">{showEvent.type}!</h2>
            <p className="text-xl">{showEvent.text}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
