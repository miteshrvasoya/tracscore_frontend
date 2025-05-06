"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, TrendingUp, Award, History, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface MatchInsightsCardProps {
  matchId: string
  team1: string
  team2: string
  venue?: string
  className?: string
}

export function MatchInsightsCard({
  matchId,
  team1,
  team2,
  venue = "Unknown Venue",
  className,
}: MatchInsightsCardProps) {
  const [currentInsight, setCurrentInsight] = useState<number>(0)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  // Mock insights data - would be fetched from API in production
  const insights = [
    {
      type: "head-to-head",
      icon: <History className="h-5 w-5 text-blue-500" />,
      title: "Head-to-Head Stats",
      content: `${team1} has won 7 of the last 10 matches against ${team2}, including the last 3 consecutive games.`,
    },
    {
      type: "player-milestone",
      icon: <Award className="h-5 w-5 text-amber-500" />,
      title: "Milestone Alert",
      content: "Virat Kohli is just 14 runs away from completing 10,000 runs in this format.",
    },
    {
      type: "venue-trend",
      icon: <TrendingUp className="h-5 w-5 text-green-500" />,
      title: "Venue Trend",
      content: `Teams batting second have won 65% of matches at ${venue} in the last two seasons.`,
    },
    {
      type: "fun-fact",
      icon: <Lightbulb className="h-5 w-5 text-yellow-500" />,
      title: "Did You Know?",
      content: `The highest team total at ${venue} is 223/3, scored by ${team1} against ${team2} in 2019.`,
    },
    {
      type: "player-matchup",
      icon: <History className="h-5 w-5 text-purple-500" />,
      title: "Key Matchup",
      content: "Pat Cummins has dismissed Virat Kohli 7 times in 12 matches, making this a crucial battle to watch.",
    },
  ]

  const rotateInsight = () => {
    setIsLoading(true)
    setTimeout(() => {
      setCurrentInsight((prev) => (prev + 1) % insights.length)
      setIsLoading(false)
    }, 300)
  }

  // Auto-rotate insights every 20 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      rotateInsight()
    }, 20000)

    return () => clearInterval(interval)
  }, [])

  const currentInsightData = insights[currentInsight]

  return (
    <Card className={cn("shadow-md overflow-hidden", className)}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg flex items-center gap-2">
            <span>Match Insights</span>
            <Badge variant="outline" className="ml-2">
              LIVE
            </Badge>
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={rotateInsight}
            disabled={isLoading}
            className="h-8 w-8 p-0"
            aria-label="Show next insight"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <motion.div
          key={currentInsight}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="space-y-2"
        >
          <div className="flex items-center gap-2">
            {currentInsightData.icon}
            <h3 className="font-medium">{currentInsightData.title}</h3>
          </div>
          <p className="text-muted-foreground">{currentInsightData.content}</p>

          <div className="flex justify-between items-center text-xs text-muted-foreground mt-4 pt-2 border-t">
            <span>Swipe or click refresh for more insights</span>
            <span>
              {currentInsight + 1}/{insights.length}
            </span>
          </div>
        </motion.div>
      </CardContent>
    </Card>
  )
}
