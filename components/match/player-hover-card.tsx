"use client"

import type React from "react"

import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface PlayerHoverCardProps {
  playerId: string
  playerName: string
  children: React.ReactNode
  className?: string
}

export function PlayerHoverCard({ playerId, playerName, children, className }: PlayerHoverCardProps) {
  // This would typically come from an API or props
  // For now, we'll use mock data
  const playerData = {
    id: playerId,
    name: playerName,
    role: "Batsman",
    team: "India",
    teamCode: "IND",
    avatar: `/placeholder.svg?height=100&width=100`,
    recentForm: 85, // 0-100
    matchesPlayed: 120,
    battingStats: {
      innings: 115,
      runs: 5840,
      average: 50.78,
      strikeRate: 92.5,
      hundreds: 22,
      fifties: 28,
    },
    bowlingStats: {
      innings: 30,
      wickets: 12,
      economy: 5.2,
      average: 42.5,
    },
  }

  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <span className={cn("cursor-pointer text-primary hover:underline", className)}>{children}</span>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <div className="flex justify-between space-x-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={playerData.avatar || "/placeholder.svg"} />
            <AvatarFallback>{playerData.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">
              <Link href={`/profile/${playerData.id}`} className="hover:underline">
                {playerData.name}
              </Link>
            </h4>
            <div className="flex items-center gap-2">
              <Badge variant="outline">{playerData.role}</Badge>
              <Badge>{playerData.teamCode}</Badge>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm">Recent Form</span>
            <span className="text-sm font-medium">{playerData.recentForm}%</span>
          </div>
          <Progress value={playerData.recentForm} className="h-2" />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <p className="text-sm font-medium">Batting</p>
            <div className="text-xs text-muted-foreground">
              <div className="flex justify-between">
                <span>Innings:</span>
                <span>{playerData.battingStats.innings}</span>
              </div>
              <div className="flex justify-between">
                <span>Runs:</span>
                <span>{playerData.battingStats.runs}</span>
              </div>
              <div className="flex justify-between">
                <span>Average:</span>
                <span>{playerData.battingStats.average}</span>
              </div>
              <div className="flex justify-between">
                <span>Strike Rate:</span>
                <span>{playerData.battingStats.strikeRate}</span>
              </div>
              <div className="flex justify-between">
                <span>100s/50s:</span>
                <span>
                  {playerData.battingStats.hundreds}/{playerData.battingStats.fifties}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium">Bowling</p>
            <div className="text-xs text-muted-foreground">
              <div className="flex justify-between">
                <span>Innings:</span>
                <span>{playerData.bowlingStats.innings}</span>
              </div>
              <div className="flex justify-between">
                <span>Wickets:</span>
                <span>{playerData.bowlingStats.wickets}</span>
              </div>
              <div className="flex justify-between">
                <span>Economy:</span>
                <span>{playerData.bowlingStats.economy}</span>
              </div>
              <div className="flex justify-between">
                <span>Average:</span>
                <span>{playerData.bowlingStats.average}</span>
              </div>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
