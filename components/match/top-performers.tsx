"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface Performer {
  id: string
  name: string
  team: string
  teamCode: string
  avatar?: string
  role: "batsman" | "bowler" | "allrounder"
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
    dots?: number
  }
  matchImpact: number // 0-100
  fantasyPoints?: number
}

interface TopPerformersProps {
  performers: Performer[]
  className?: string
  showFantasyPoints?: boolean
}

export function TopPerformers({ performers, className, showFantasyPoints = false }: TopPerformersProps) {
  // Sort performers by match impact
  const sortedPerformers = [...performers].sort((a, b) => b.matchImpact - a.matchImpact)

  // Filter performers by role
  const batsmen = performers.filter((p) => p.role === "batsman" || (p.stats.runs && p.stats.runs > 0))
  const bowlers = performers.filter((p) => p.role === "bowler" || (p.stats.wickets && p.stats.wickets > 0))
  const allrounders = performers.filter((p) => p.role === "allrounder")

  const PerformerCard = ({ performer }: { performer: Performer }) => {
    const isBatsman = performer.role === "batsman" || performer.stats.runs !== undefined
    const isBowler = performer.role === "bowler" || performer.stats.overs !== undefined

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="border rounded-lg p-4 hover:shadow-md transition-shadow"
      >
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12 border-2 border-primary/20">
            <AvatarImage src={performer.avatar || "/placeholder.svg"} alt={performer.name} />
            <AvatarFallback>{performer.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <Link href={`/profile/${performer.id}`} className="hover:underline">
              <h3 className="font-medium">{performer.name}</h3>
            </Link>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline">{performer.role.charAt(0).toUpperCase() + performer.role.slice(1)}</Badge>
              <Badge>{performer.teamCode}</Badge>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          {isBatsman && (
            <>
              <div className="text-center p-2 bg-muted/50 rounded">
                <p className="text-xs text-muted-foreground">Runs</p>
                <p className="text-lg font-bold">{performer.stats.runs || 0}</p>
              </div>
              <div className="text-center p-2 bg-muted/50 rounded">
                <p className="text-xs text-muted-foreground">S/R</p>
                <p className="text-lg font-bold">{performer.stats.strikeRate?.toFixed(1) || "0.0"}</p>
              </div>
              <div className="text-center p-2 bg-muted/50 rounded">
                <p className="text-xs text-muted-foreground">4s</p>
                <p className="text-lg font-bold">{performer.stats.fours || 0}</p>
              </div>
              <div className="text-center p-2 bg-muted/50 rounded">
                <p className="text-xs text-muted-foreground">6s</p>
                <p className="text-lg font-bold">{performer.stats.sixes || 0}</p>
              </div>
            </>
          )}

          {isBowler && (
            <>
              <div className="text-center p-2 bg-muted/50 rounded">
                <p className="text-xs text-muted-foreground">Wickets</p>
                <p className="text-lg font-bold">{performer.stats.wickets || 0}</p>
              </div>
              <div className="text-center p-2 bg-muted/50 rounded">
                <p className="text-xs text-muted-foreground">Econ</p>
                <p className="text-lg font-bold">{performer.stats.economy?.toFixed(1) || "0.0"}</p>
              </div>
              <div className="text-center p-2 bg-muted/50 rounded">
                <p className="text-xs text-muted-foreground">Overs</p>
                <p className="text-lg font-bold">{performer.stats.overs || "0.0"}</p>
              </div>
              <div className="text-center p-2 bg-muted/50 rounded">
                <p className="text-xs text-muted-foreground">Dots</p>
                <p className="text-lg font-bold">{performer.stats.dots || 0}</p>
              </div>
            </>
          )}
        </div>

        <div className="mt-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm">Match Impact</span>
            <span className="text-sm font-medium">{performer.matchImpact}%</span>
          </div>
          <Progress value={performer.matchImpact} className="h-2" />
        </div>

        {showFantasyPoints && performer.fantasyPoints && (
          <div className="mt-4 text-center p-2 bg-primary/10 rounded">
            <p className="text-xs text-muted-foreground">Fantasy Points</p>
            <p className="text-lg font-bold">{performer.fantasyPoints}</p>
          </div>
        )}
      </motion.div>
    )
  }

  return (
    <Card className={cn("shadow-md", className)}>
      <CardHeader>
        <CardTitle>Top Performers</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all">
          <TabsList className="mb-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="batsmen">Batsmen</TabsTrigger>
            <TabsTrigger value="bowlers">Bowlers</TabsTrigger>
            <TabsTrigger value="allrounders">All-rounders</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sortedPerformers.map((performer) => (
                <PerformerCard key={performer.id} performer={performer} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="batsmen">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {batsmen.map((performer) => (
                <PerformerCard key={performer.id} performer={performer} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="bowlers">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {bowlers.map((performer) => (
                <PerformerCard key={performer.id} performer={performer} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="allrounders">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {allrounders.map((performer) => (
                <PerformerCard key={performer.id} performer={performer} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
