"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"

interface PlayerStatsCardProps {
  player: {
    id: string
    name: string
    role: string
    team: string
    teamCode: string
    stats: {
      runs?: number
      balls?: number
      fours?: number
      sixes?: number
      strikeRate?: number
      overs?: string
      wickets?: number
      economy?: number
      maidens?: number
    }
  }
  isActive?: boolean
  className?: string
}

export function PlayerStatsCard({ player, isActive = false, className }: PlayerStatsCardProps) {
  const [showDetails, setShowDetails] = useState(false)

  const isBatsman = player.role === "Batsman" || player.stats.runs !== undefined
  const isBowler = player.role === "Bowler" || player.stats.overs !== undefined

  return (
    <Card className={`overflow-hidden ${isActive ? "border-primary" : ""} ${className}`}>
      <CardHeader className="p-4 bg-muted/50">
        <div className="flex justify-between items-center">
          <div>
            <Link href={`/profile/${player.id}`} className="hover:underline">
              <CardTitle className="text-lg flex items-center gap-2">
                {player.name}
                {isActive && (
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
                  >
                    *
                  </motion.span>
                )}
              </CardTitle>
            </Link>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline">{player.role}</Badge>
              <Badge>{player.teamCode}</Badge>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setShowDetails(!showDetails)} className="text-xs">
            {showDetails ? "Hide Details" : "Show Details"}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex justify-between items-center">
          {isBatsman && (
            <div className="text-center">
              <p className="text-2xl font-bold">{player.stats.runs || 0}</p>
              <p className="text-xs text-muted-foreground">Runs</p>
            </div>
          )}
          {isBowler && (
            <div className="text-center">
              <p className="text-2xl font-bold">{player.stats.wickets || 0}</p>
              <p className="text-xs text-muted-foreground">Wickets</p>
            </div>
          )}
          {isBatsman && (
            <div className="text-center">
              <p className="text-2xl font-bold">{player.stats.balls || 0}</p>
              <p className="text-xs text-muted-foreground">Balls</p>
            </div>
          )}
          {isBowler && (
            <div className="text-center">
              <p className="text-2xl font-bold">{player.stats.overs || "0.0"}</p>
              <p className="text-xs text-muted-foreground">Overs</p>
            </div>
          )}
          {isBatsman && (
            <div className="text-center">
              <p className="text-2xl font-bold">{player.stats.strikeRate?.toFixed(1) || "0.0"}</p>
              <p className="text-xs text-muted-foreground">S/R</p>
            </div>
          )}
          {isBowler && (
            <div className="text-center">
              <p className="text-2xl font-bold">{player.stats.economy?.toFixed(1) || "0.0"}</p>
              <p className="text-xs text-muted-foreground">Econ</p>
            </div>
          )}
        </div>

        <AnimatePresence>
          {showDetails && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="border-t mt-4 pt-4">
                {isBatsman && (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Fours:</span>
                      <span className="text-sm font-medium">{player.stats.fours || 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Sixes:</span>
                      <span className="text-sm font-medium">{player.stats.sixes || 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Dot %:</span>
                      <span className="text-sm font-medium">
                        {player.stats.balls
                          ? (
                              ((player.stats.balls - (player.stats.fours || 0) * 4 - (player.stats.sixes || 0) * 6) /
                                player.stats.balls) *
                              100
                            ).toFixed(1)
                          : "0.0"}
                        %
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Boundary %:</span>
                      <span className="text-sm font-medium">
                        {player.stats.balls
                          ? (((player.stats.fours || 0) + (player.stats.sixes || 0)) / player.stats.balls) * 100
                          : 0}
                        %
                      </span>
                    </div>
                  </div>
                )}
                {isBowler && (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Maidens:</span>
                      <span className="text-sm font-medium">{player.stats.maidens || 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Dot Balls:</span>
                      <span className="text-sm font-medium">
                        {Math.floor(Math.random() * 30) + 10} {/* Placeholder */}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Wkt Rate:</span>
                      <span className="text-sm font-medium">
                        {player.stats.overs && player.stats.wickets
                          ? (
                              Number.parseFloat(player.stats.overs) /
                              (player.stats.wickets > 0 ? player.stats.wickets : 1)
                            ).toFixed(1)
                          : "0.0"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Boundaries:</span>
                      <span className="text-sm font-medium">
                        {Math.floor(Math.random() * 8) + 1} {/* Placeholder */}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}
