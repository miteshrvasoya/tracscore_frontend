"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Lightbulb, ThumbsUp, ThumbsDown, Share2 } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface Insight {
  id: string
  title: string
  description: string
  category: "tactical" | "statistical" | "player" | "historical" | "prediction"
  source: "ai" | "analyst" | "stats"
  confidence: number // 0-100
  likes?: number
  dislikes?: number
}

interface MatchInsightsProps {
  insights: Insight[]
  className?: string
}

export function MatchInsights({ insights, className }: MatchInsightsProps) {
  const [userReactions, setUserReactions] = useState<Record<string, "like" | "dislike" | null>>({})
  const [insightStats, setInsightStats] = useState<Record<string, { likes: number; dislikes: number }>>(
    insights.reduce(
      (acc, insight) => ({
        ...acc,
        [insight.id]: {
          likes: insight.likes || 0,
          dislikes: insight.dislikes || 0,
        },
      }),
      {},
    ),
  )

  const handleReaction = (insightId: string, reaction: "like" | "dislike") => {
    const currentReaction = userReactions[insightId]

    // Update user reactions
    setUserReactions((prev) => ({
      ...prev,
      [insightId]: currentReaction === reaction ? null : reaction,
    }))

    // Update stats
    setInsightStats((prev) => {
      const stats = { ...prev[insightId] }

      // Remove previous reaction if exists
      if (currentReaction) {
        stats[currentReaction] = Math.max(0, stats[currentReaction] - 1)
      }

      // Add new reaction if not toggling off
      if (currentReaction !== reaction) {
        stats[reaction] = stats[reaction] + 1
      }

      return { ...prev, [insightId]: stats }
    })
  }

  const shareInsight = (insight: Insight) => {
    if (navigator.share) {
      navigator
        .share({
          title: insight.title,
          text: insight.description,
          url: window.location.href + `?insight=${insight.id}`,
        })
        .catch((error) => console.log("Error sharing", error))
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(`${insight.title}: ${insight.description}`)
      alert("Insight copied to clipboard!")
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "tactical":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "statistical":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "player":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
      case "historical":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300"
      case "prediction":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
    }
  }

  const getSourceIcon = (source: string) => {
    switch (source) {
      case "ai":
        return (
          <span className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 px-2 py-1 rounded">
            AI
          </span>
        )
      case "analyst":
        return (
          <span className="text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 px-2 py-1 rounded">
            Expert
          </span>
        )
      case "stats":
        return (
          <span className="text-xs bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300 px-2 py-1 rounded">
            Stats
          </span>
        )
      default:
        return null
    }
  }

  return (
    <Card className={cn("shadow-md", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-yellow-500" />
          Match Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {insights.map((insight) => (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start">
                <Badge className={cn("mb-2", getCategoryColor(insight.category))}>
                  {insight.category.charAt(0).toUpperCase() + insight.category.slice(1)}
                </Badge>
                {getSourceIcon(insight.source)}
              </div>

              <h3 className="font-medium text-lg">{insight.title}</h3>
              <p className="text-muted-foreground mt-2">{insight.description}</p>

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-1">
                  <span className="text-xs text-muted-foreground">Confidence:</span>
                  <div className="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        insight.confidence > 70
                          ? "bg-green-500"
                          : insight.confidence > 40
                            ? "bg-yellow-500"
                            : "bg-red-500",
                      )}
                      style={{ width: `${insight.confidence}%` }}
                    ></div>
                  </div>
                  <span className="text-xs ml-1">{insight.confidence}%</span>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn("h-8 w-8", userReactions[insight.id] === "like" && "text-green-500")}
                    onClick={() => handleReaction(insight.id, "like")}
                    aria-label="Like insight"
                  >
                    <ThumbsUp className="h-4 w-4" />
                    <span className="ml-1 text-xs">{insightStats[insight.id]?.likes || 0}</span>
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn("h-8 w-8", userReactions[insight.id] === "dislike" && "text-red-500")}
                    onClick={() => handleReaction(insight.id, "dislike")}
                    aria-label="Dislike insight"
                  >
                    <ThumbsDown className="h-4 w-4" />
                    <span className="ml-1 text-xs">{insightStats[insight.id]?.dislikes || 0}</span>
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => shareInsight(insight)}
                    aria-label="Share insight"
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
