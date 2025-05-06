"use client"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, TrendingDown, AlertTriangle, ArrowUpRight, BarChart2, Clock, Target } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts"

interface OpponentWeaknessProps {
  team: any
  weaknessData?: any
}

export function OpponentWeakness({ team, weaknessData }: OpponentWeaknessProps) {
  // Mock data if not provided
  const mockWeaknessData = {
    team: team.name,
    logo: team.logo || "/placeholder.svg?height=100&width=100",
    overallWeaknesses: [
      {
        area: "Middle Overs Batting",
        description: "Struggles against quality spin between overs 7-12",
        severity: 85,
        exploitationStrategy: "Use Yuzvendra Chahal and Ravindra Jadeja in tandem during this phase",
      },
      {
        area: "Death Bowling",
        description: "Concedes 11.2 runs per over in the last 5 overs",
        severity: 75,
        exploitationStrategy: "Keep wickets in hand for final assault, target inexperienced death bowlers",
      },
      {
        area: "Fielding Lapses",
        description: "Below average catching efficiency in the deep (68%)",
        severity: 65,
        exploitationStrategy: "Target boundaries to deep mid-wicket and long-on where fielding is weakest",
      },
    ],
    phaseAnalysis: {
      batting: [
        { name: "1-6", value: 35, avg: 45 },
        { name: "7-10", value: 65, avg: 40 },
        { name: "11-15", value: 70, avg: 45 },
        { name: "16-20", value: 45, avg: 55 },
      ],
      bowling: [
        { name: "1-6", value: 40, avg: 45 },
        { name: "7-10", value: 45, avg: 40 },
        { name: "11-15", value: 50, avg: 45 },
        { name: "16-20", value: 75, avg: 55 },
      ],
    },
    keyPlayerWeaknesses: [
      {
        player: "David Warner",
        role: "Batsman",
        image: "/placeholder.svg?height=80&width=80",
        weakness: "Struggles against right-arm off-spin early in innings",
        matchupBowler: "Ravichandran Ashwin",
        dismissalRate: "4 times in last 8 matches",
        exploitationStrategy: "Bowl Ashwin in powerplay when Warner is batting",
      },
      {
        player: "Mitchell Starc",
        role: "Bowler",
        image: "/placeholder.svg?height=80&width=80",
        weakness: "Economy rate of 10.5 in death overs against right-handers",
        matchupBatter: "Hardik Pandya",
        dismissalRate: "Only 2 wickets in last 6 matches against India",
        exploitationStrategy: "Hold right-handed power hitters for when Starc bowls at death",
      },
      {
        player: "Glenn Maxwell",
        role: "All-rounder",
        image: "/placeholder.svg?height=80&width=80",
        weakness: "Vulnerable to short-pitched bowling",
        matchupBowler: "Jasprit Bumrah",
        dismissalRate: "5 times in last 10 matches to short balls",
        exploitationStrategy: "Bowl short and into the body when Maxwell comes to bat",
      },
    ],
    collapsePatterns: [
      {
        phase: "Middle Overs (7-12)",
        frequency: "7 out of last 10 matches",
        averageWickets: 3.2,
        description: "Tends to lose wickets in clusters against spin",
      },
      {
        phase: "After 15th Over",
        frequency: "5 out of last 10 matches",
        averageWickets: 4.5,
        description: "Struggles to accelerate without losing wickets in death overs",
      },
    ],
    pressurePoints: {
      battingPressure: [
        { over: 1, pressure: 30 },
        { over: 2, pressure: 35 },
        { over: 3, pressure: 40 },
        { over: 4, pressure: 45 },
        { over: 5, pressure: 50 },
        { over: 6, pressure: 55 },
        { over: 7, pressure: 65 },
        { over: 8, pressure: 75 },
        { over: 9, pressure: 80 },
        { over: 10, pressure: 85 },
        { over: 11, pressure: 80 },
        { over: 12, pressure: 75 },
        { over: 13, pressure: 70 },
        { over: 14, pressure: 65 },
        { over: 15, pressure: 60 },
        { over: 16, pressure: 55 },
        { over: 17, pressure: 50 },
        { over: 18, pressure: 45 },
        { over: 19, pressure: 40 },
        { over: 20, pressure: 35 },
      ],
      bowlingPressure: [
        { over: 1, pressure: 40 },
        { over: 2, pressure: 45 },
        { over: 3, pressure: 50 },
        { over: 4, pressure: 45 },
        { over: 5, pressure: 40 },
        { over: 6, pressure: 35 },
        { over: 7, pressure: 30 },
        { over: 8, pressure: 35 },
        { over: 9, pressure: 40 },
        { over: 10, pressure: 45 },
        { over: 11, pressure: 50 },
        { over: 12, pressure: 55 },
        { over: 13, pressure: 60 },
        { over: 14, pressure: 65 },
        { over: 15, pressure: 70 },
        { over: 16, pressure: 75 },
        { over: 17, pressure: 80 },
        { over: 18, pressure: 85 },
        { over: 19, pressure: 90 },
        { over: 20, pressure: 95 },
      ],
    },
  }

  const data = weaknessData || mockWeaknessData

  return (
    <Card className="mb-8 bg-gradient-to-br from-slate-800 to-slate-900 border-0">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5 text-red-400" />
              Opponent Weakness Analyzer
            </CardTitle>
            <CardDescription>Strategic insights into {data.team}'s vulnerabilities</CardDescription>
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-700">
            <Image src={data.logo || "/placeholder.svg"} alt={data.team} width={48} height={48} className="object-contain" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-medium flex items-center gap-2">
            <TrendingDown className="h-5 w-5 text-red-400" />
            Key Weaknesses
          </h3>
          <div className="space-y-3">
            {data.overallWeaknesses.map((weakness: any, index: number) => (
              <div key={index} className="p-4 bg-slate-800 rounded-md">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium flex items-center gap-2">
                    <AlertTriangle
                      className={`h-4 w-4 ${
                        weakness.severity >= 80
                          ? "text-red-500"
                          : weakness.severity >= 60
                          ? "text-yellow-500"
                          : "text-orange-500"
                      }`}
                    />
                    {weakness.area}
                  </h4>
                  <Badge
                    className={
                      weakness.severity >= 80
                        ? "bg-red-600"
                        : weakness.severity >= 60
                        ? "bg-yellow-600"
                        : "bg-orange-600"
                    }
                  >
                    Severity: {weakness.severity}%
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{weakness.description}</p>
                <div className="bg-slate-700 p-3 rounded-md flex items-start gap-2">
                  <ArrowUpRight className="h-4 w-4 text-cricket-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">
                    <span className="font-medium">Exploitation Strategy: </span>
                    {weakness.exploitationStrategy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <BarChart2 className="h-5 w-5 text-blue-400" />
              Phase Analysis
            </h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-base font-medium mb-2">Batting Performance by Phase</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.phaseAnalysis.batting} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" name={`${data.team} (Runs/Over)`} fill="#F44336" />
                      <Bar dataKey="avg" name="Tournament Avg (Runs/Over)" fill="#4CAF50" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 p-3 bg-slate-800 rounded-md flex items-start gap-2">
                  <ArrowUpRight className="h-4 w-4 text-cricket-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">
                    <span className="font-medium">Key Insight: </span>
                    {data.team} struggles in the powerplay (1-6) and death overs (16-20) compared to tournament average.
                    Target these phases with your best bowlers.
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-base font-medium mb-2">Bowling Performance by Phase</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.phaseAnalysis.bowling} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" name={`${data.team} (Runs Conceded/Over)`} fill="#F44336" />
                      <Bar dataKey="avg" name="Tournament Avg (Runs Conceded/Over)" fill="#4CAF50" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 p-3 bg-slate-800 rounded-md flex items-start gap-2">
                  <ArrowUpRight className="h-4 w-4 text-cricket-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">
                    <span className="font-medium">Key Insight: </span>
                    {data.team} is particularly vulnerable in death overs (16-20), conceding significantly more runs than
                    the tournament average. Save your power hitters for this phase.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium flex items-center gap-2">
              <Target className="h-5 w-5 text-yellow-400" />
              Pressure Points
            </h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-base font-medium mb-2">Batting Pressure Heatmap</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={data.pressurePoints.battingPressure}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="over" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="pressure"
                        name="Batting Pressure"
                        stroke="#FF9800"
                        fill="#FF9800"
                        fillOpacity={0.5}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 p-3 bg-slate-800 rounded-md flex items-start gap-2">
                  <ArrowUpRight className="h-4 w-4 text-cricket-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">
                    <span className="font-medium">Key Insight: </span>
                    {data.team} experiences highest batting pressure during overs 7-10. Apply aggressive bowling
                    strategies during this phase to induce mistakes.
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-base font-medium mb-2">Bowling Pressure Heatmap</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={data.pressurePoints.bowlingPressure}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="over" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="pressure"
                        name="Bowling Pressure"
                        stroke="#2196F3"
                        fill="#2196F3"
                        fillOpacity={0.5}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 p-3 bg-slate-800 rounded-md flex items-start gap-2">
                  <ArrowUpRight className="h-4 w-4 text-cricket-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">
                    <span className="font-medium">Key Insight: </span>
                    {data.team}'s bowling unit faces maximum pressure in the death overs (16-20). Target aggressive
                    batting during this phase to maximize scoring.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium flex items-center gap-2">
            <Clock className="h-5 w-5 text-purple-400" />
            Collapse Patterns
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.col

\
Now, let's create a component for the Export Game Plan functionality:
