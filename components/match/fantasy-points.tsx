"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Info, Trophy } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

interface PlayerFantasy {
  id: string
  name: string
  team: string
  teamCode: string
  avatar?: string
  role: "batsman" | "bowler" | "allrounder" | "wicketkeeper"
  fantasyPoints: number
  pointBreakdown: {
    runs?: number
    fours?: number
    sixes?: number
    fifties?: number
    hundreds?: number
    wickets?: number
    maidens?: number
    catches?: number
    stumpings?: number
    runOuts?: number
    economy?: number
  }
}

interface FantasyPointsProps {
  players: PlayerFantasy[]
  className?: string
}

export function FantasyPoints({ players, className }: FantasyPointsProps) {
  // Sort players by fantasy points
  const sortedPlayers = [...players].sort((a, b) => b.fantasyPoints - a.fantasyPoints)

  // Filter players by team
  const team1Players = players.filter((p) => p.teamCode === sortedPlayers[0]?.teamCode)
  const team2Players = players.filter((p) => p.teamCode !== sortedPlayers[0]?.teamCode)

  // Filter players by role
  const batsmen = players.filter((p) => p.role === "batsman")
  const bowlers = players.filter((p) => p.role === "bowler")
  const allrounders = players.filter((p) => p.role === "allrounder")
  const wicketkeepers = players.filter((p) => p.role === "wicketkeeper")

  const getPointsDescription = (breakdown: PlayerFantasy["pointBreakdown"]) => {
    const points = []

    if (breakdown.runs) points.push(`${breakdown.runs} pts for runs`)
    if (breakdown.fours) points.push(`${breakdown.fours} pts for boundaries`)
    if (breakdown.sixes) points.push(`${breakdown.sixes} pts for sixes`)
    if (breakdown.fifties) points.push(`${breakdown.fifties} pts for fifty`)
    if (breakdown.hundreds) points.push(`${breakdown.hundreds} pts for century`)
    if (breakdown.wickets) points.push(`${breakdown.wickets} pts for wickets`)
    if (breakdown.maidens) points.push(`${breakdown.maidens} pts for maidens`)
    if (breakdown.catches) points.push(`${breakdown.catches} pts for catches`)
    if (breakdown.stumpings) points.push(`${breakdown.stumpings} pts for stumpings`)
    if (breakdown.runOuts) points.push(`${breakdown.runOuts} pts for run outs`)
    if (breakdown.economy) points.push(`${breakdown.economy} pts for economy`)

    return points.join("\n")
  }

  const PlayerCard = ({ player, rank }: { player: PlayerFantasy; rank?: number }) => (
    <div className="border rounded-lg p-3 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3">
        {rank && (
          <div
            className={cn(
              "flex items-center justify-center w-8 h-8 rounded-full font-bold text-white",
              rank === 1 ? "bg-yellow-500" : rank === 2 ? "bg-gray-400" : rank === 3 ? "bg-amber-700" : "bg-gray-300",
            )}
          >
            {rank}
          </div>
        )}

        <Avatar className="h-10 w-10 border-2 border-primary/20">
          <AvatarImage src={player.avatar || "/placeholder.svg"} alt={player.name} />
          <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
        </Avatar>

        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">{player.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline">{player.role.charAt(0).toUpperCase() + player.role.slice(1)}</Badge>
                <Badge>{player.teamCode}</Badge>
              </div>
            </div>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded">
                    <Trophy className="h-4 w-4 text-primary" />
                    <span className="font-bold">{player.fantasyPoints}</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <div className="space-y-1 max-w-xs">
                    <p className="font-medium">Fantasy Points Breakdown</p>
                    <div className="text-sm whitespace-pre-line">{getPointsDescription(player.pointBreakdown)}</div>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <Card className={cn("shadow-md", className)}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-yellow-500" />
          Fantasy Points
        </CardTitle>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <Info className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <div className="space-y-1 max-w-xs">
                <p className="font-medium">Fantasy Points System</p>
                <ul className="text-sm list-disc pl-4">
                  <li>Run: 1 point</li>
                  <li>Boundary Bonus: 1 point</li>
                  <li>Six Bonus: 2 points</li>
                  <li>50 Runs: 20 points</li>
                  <li>100 Runs: 50 points</li>
                  <li>Wicket: 25 points</li>
                  <li>Maiden Over: 10 points</li>
                  <li>Catch: 10 points</li>
                  <li>Stumping: 15 points</li>
                  <li>Run Out: 10 points</li>
                </ul>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all">
          <TabsList className="mb-4">
            <TabsTrigger value="all">All Players</TabsTrigger>
            <TabsTrigger value="team1">{team1Players[0]?.teamCode || "Team 1"}</TabsTrigger>
            <TabsTrigger value="team2">{team2Players[0]?.teamCode || "Team 2"}</TabsTrigger>
            <TabsTrigger value="roles">By Role</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="space-y-3">
              {sortedPlayers.map((player, index) => (
                <PlayerCard key={player.id} player={player} rank={index + 1} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="team1">
            <div className="space-y-3">
              {team1Players
                .sort((a, b) => b.fantasyPoints - a.fantasyPoints)
                .map((player, index) => (
                  <PlayerCard key={player.id} player={player} rank={index + 1} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="team2">
            <div className="space-y-3">
              {team2Players
                .sort((a, b) => b.fantasyPoints - a.fantasyPoints)
                .map((player, index) => (
                  <PlayerCard key={player.id} player={player} rank={index + 1} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="roles">
            <div className="space-y-6">
              {batsmen.length > 0 && (
                <div>
                  <h3 className="font-medium mb-2">Batsmen</h3>
                  <div className="space-y-3">
                    {batsmen
                      .sort((a, b) => b.fantasyPoints - a.fantasyPoints)
                      .map((player) => (
                        <PlayerCard key={player.id} player={player} />
                      ))}
                  </div>
                </div>
              )}

              {bowlers.length > 0 && (
                <div>
                  <h3 className="font-medium mb-2">Bowlers</h3>
                  <div className="space-y-3">
                    {bowlers
                      .sort((a, b) => b.fantasyPoints - a.fantasyPoints)
                      .map((player) => (
                        <PlayerCard key={player.id} player={player} />
                      ))}
                  </div>
                </div>
              )}

              {allrounders.length > 0 && (
                <div>
                  <h3 className="font-medium mb-2">All-rounders</h3>
                  <div className="space-y-3">
                    {allrounders
                      .sort((a, b) => b.fantasyPoints - a.fantasyPoints)
                      .map((player) => (
                        <PlayerCard key={player.id} player={player} />
                      ))}
                  </div>
                </div>
              )}

              {wicketkeepers.length > 0 && (
                <div>
                  <h3 className="font-medium mb-2">Wicketkeepers</h3>
                  <div className="space-y-3">
                    {wicketkeepers
                      .sort((a, b) => b.fantasyPoints - a.fantasyPoints)
                      .map((player) => (
                        <PlayerCard key={player.id} player={player} />
                      ))}
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
