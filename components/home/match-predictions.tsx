import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronRight, TrendingUp, Brain, ArrowUpRight } from "lucide-react"

interface MatchPredictionProps {
  match: {
    id: string | number
    team1: {
      name: string
      code: string
      logo?: string
    }
    team2: {
      name: string
      code: string
      logo?: string
    }
    date: string
    time: string
    venue: string
    tournament: string
  }
  prediction: {
    predictedWinner: string
    confidence: number
    isCloseMatch: boolean
    winProbability: {
      team1: number
      team2: number
    }
    keyInsight?: string
  }
}

export function MatchPredictionCard({ match, prediction }: MatchPredictionProps) {
  return (
    <Card className="overflow-hidden border-0 bg-gradient-to-br from-slate-800 to-slate-900">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg">
            {match.team1.name} vs {match.team2.name}
          </CardTitle>
          <Badge className="bg-cricket-green-600 flex items-center gap-1">
            <Brain size={12} />
            <span>AI Prediction</span>
          </Badge>
        </div>
        <CardDescription>
          {match.tournament} • {match.venue}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mr-3 overflow-hidden">
                {prediction.predictedWinner === match.team1.name ? (
                  match.team1.logo ? (
                    <Image
                      src={match.team1.logo || "/placeholder.svg"}
                      alt={match.team1.name}
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  ) : (
                    <span className="font-bold text-sm">{match.team1.code}</span>
                  )
                ) : match.team2.logo ? (
                  <Image
                    src={match.team2.logo || "/placeholder.svg"}
                    alt={match.team2.name}
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                ) : (
                  <span className="font-bold text-sm">{match.team2.code}</span>
                )}
              </div>
              <div>
                <p className="font-medium">{prediction.predictedWinner}</p>
                <p className="text-xs text-muted-foreground">Predicted Winner</p>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{prediction.confidence}%</div>
              <p className="text-xs text-muted-foreground">Confidence</p>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>{match.team1.name}</span>
              <span>{match.team2.name}</span>
            </div>
            <div className="relative h-2 w-full bg-secondary rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-cricket-green-600 rounded-l-full"
                style={{ width: `${prediction.winProbability.team1}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{prediction.winProbability.team1}%</span>
              <span>{prediction.winProbability.team2}%</span>
            </div>
          </div>

          {prediction.keyInsight && (
            <div className="bg-slate-700 p-2 rounded-md text-xs flex items-start gap-1.5">
              <ArrowUpRight className="h-3.5 w-3.5 text-yellow-400 mt-0.5 flex-shrink-0" />
              <p>{prediction.keyInsight}</p>
            </div>
          )}

          <Link href={`/predictions/${match.id}`} className="block">
            <Button variant="outline" className="w-full">
              <span>See Detailed Prediction</span>
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

export function MatchPredictions({ matches }: { matches: any[] }) {
  // Mock predictions for demo purposes
  const mockPredictions = [
    {
      predictedWinner: matches[0]?.team1.name || "Team A",
      confidence: 75,
      isCloseMatch: false,
      winProbability: {
        team1: 75,
        team2: 25,
      },
      keyInsight: "Team A has won 4 of their last 5 matches against Team B at this venue",
    },
    {
      predictedWinner: matches[1]?.team2.name || "Team B",
      confidence: 60,
      isCloseMatch: true,
      winProbability: {
        team1: 40,
        team2: 60,
      },
      keyInsight: "Team B's key bowler has taken 12 wickets in the last 3 matches",
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-cricket-green-500" />
          Match Predictions
        </h2>
        <Link href="/predictions">
          <Button variant="ghost" size="sm" className="gap-1">
            <Brain className="h-4 w-4" />
            <span>All Predictions</span>
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {matches.slice(0, 2).map((match, index) => (
          <MatchPredictionCard key={match.id} match={match} prediction={mockPredictions[index]} />
        ))}
      </div>
    </div>
  )
}
