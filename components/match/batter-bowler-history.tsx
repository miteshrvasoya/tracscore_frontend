"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface BatterBowlerHistoryProps {
  batter: {
    name: string
    team: string
  }
  bowler: {
    name: string
    team: string
  }
  history: {
    matches: number
    balls: number
    runs: number
    dismissals: number
    boundaries: {
      fours: number
      sixes: number
    }
    strikeRate: number
    dotBallPercentage: number
  }
  className?: string
}

export function BatterBowlerHistory({ batter, bowler, history, className }: BatterBowlerHistoryProps) {
  return (
    <Card className={cn("shadow-md", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Player Matchup</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center mb-4">
          <div className="text-center">
            <h3 className="font-medium">{batter.name}</h3>
            <Badge variant="outline">{batter.team}</Badge>
          </div>
          <div className="text-xl font-bold">vs</div>
          <div className="text-center">
            <h3 className="font-medium">{bowler.name}</h3>
            <Badge variant="outline">{bowler.team}</Badge>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-xs text-muted-foreground">Balls Faced</p>
              <p className="text-lg font-medium">{history.balls}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Runs Scored</p>
              <p className="text-lg font-medium">{history.runs}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Dismissals</p>
              <p className="text-lg font-medium">{history.dismissals}</p>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-xs">Strike Rate</span>
              <span className="text-xs font-medium">{history.strikeRate}</span>
            </div>
            <Progress value={history.strikeRate > 150 ? 100 : (history.strikeRate / 150) * 100} className="h-2" />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-xs">Dot Ball %</span>
              <span className="text-xs font-medium">{history.dotBallPercentage}%</span>
            </div>
            <Progress value={history.dotBallPercentage} className="h-2" />
          </div>

          <div className="grid grid-cols-2 gap-2 text-center">
            <div>
              <p className="text-xs text-muted-foreground">Fours</p>
              <p className="text-lg font-medium">{history.boundaries.fours}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Sixes</p>
              <p className="text-lg font-medium">{history.boundaries.sixes}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
