"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MapPin, Droplets, Wind, Sun, CloudRain, Thermometer, ArrowUpRight, CheckCircle2, Info } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

interface PitchInsightsProps {
  venue: string
  venueStats?: any
  teamAStats?: any
  teamBStats?: any
  weatherData?: any
}

export function PitchInsights({ venue, venueStats, teamAStats, teamBStats, weatherData }: PitchInsightsProps) {
  const [selectedTab, setSelectedTab] = useState("venue-stats")

  // Mock data if not provided
  const mockVenueStats = {
    name: venue || "Wankhede Stadium, Mumbai",
    avgFirstInningsScore: 185,
    avgSecondInningsScore: 170,
    highestScore: 235,
    lowestScore: 110,
    chaseSuccessRate: 40,
    pitchType: "Batting friendly, some help for seamers",
    avgWicketsSeam: 6.5,
    avgWicketsSpin: 3.2,
    batFirstWinPercentage: 60,
    recentResults: [
      { match: "MI vs CSK", firstInnings: 190, secondInnings: 180, result: "Batting first won" },
      { match: "RCB vs KKR", firstInnings: 165, secondInnings: 170, result: "Batting second won" },
      { match: "MI vs RR", firstInnings: 195, secondInnings: 175, result: "Batting first won" },
      { match: "CSK vs SRH", firstInnings: 155, secondInnings: 140, result: "Batting first won" },
      { match: "MI vs DC", firstInnings: 175, secondInnings: 180, result: "Batting second won" },
    ],
    pitchBehavior: {
      morning: "Helps seamers with early moisture",
      afternoon: "Flattens out, good for batting",
      evening: "Slight help for spinners, dew factor later",
    },
    boundaries: {
      squareBoundaries: "65m",
      straightBoundaries: "75m",
    },
  }

  const mockTeamAStats = {
    name: "Chennai Super Kings",
    matchesPlayed: 15,
    wins: 10,
    losses: 5,
    batFirstWins: 7,
    batFirstLosses: 2,
    bowlFirstWins: 3,
    bowlFirstLosses: 3,
    avgScore: 175,
    avgConceded: 160,
    topScorer: "MS Dhoni (345 runs)",
    topWicketTaker: "Ravindra Jadeja (18 wickets)",
  }

  const mockTeamBStats = {
    name: "Mumbai Indians",
    matchesPlayed: 18,
    wins: 12,
    losses: 6,
    batFirstWins: 5,
    batFirstLosses: 3,
    bowlFirstWins: 7,
    bowlFirstLosses: 3,
    avgScore: 180,
    avgConceded: 165,
    topScorer: "Rohit Sharma (420 runs)",
    topWicketTaker: "Jasprit Bumrah (22 wickets)",
  }

  const mockWeatherData = {
    forecast: "Clear skies",
    temperature: "28°C",
    humidity: "65%",
    windSpeed: "12 km/h",
    chanceOfRain: "5%",
    dewFactor: "Moderate dew expected in the evening",
  }

  const venueData = venueStats || mockVenueStats

  // Ensure boundaries exists
  if (!venueData.boundaries) {
    venueData.boundaries = {
      squareBoundaries: "65m",
      straightBoundaries: "75m",
    }
  }

  // Ensure pitchBehavior exists
  if (!venueData.pitchBehavior) {
    venueData.pitchBehavior = {
      morning: "Helps seamers with early moisture",
      afternoon: "Flattens out, good for batting",
      evening: "Slight help for spinners, dew factor later",
    }
  }

  // Ensure recentResults exists and has valid structure
  if (!venueData.recentResults || !Array.isArray(venueData.recentResults)) {
    venueData.recentResults = mockVenueStats.recentResults
  }

  const teamAData = teamAStats || mockTeamAStats
  const teamBData = teamBStats || mockTeamBStats
  const weatherInfo = weatherData || mockWeatherData

  // Prepare data for charts
  const inningsScoreData = [
    { name: "1st Innings", value: venueData.avgFirstInningsScore },
    { name: "2nd Innings", value: venueData.avgSecondInningsScore },
  ]

  const tossImpactData = [
    { name: "Bat First", value: venueData.batFirstWinPercentage },
    { name: "Bowl First", value: 100 - venueData.batFirstWinPercentage },
  ]

  const teamAVenuePerformance = [
    { name: "Wins", value: teamAData.wins },
    { name: "Losses", value: teamAData.losses },
  ]

  const teamBVenuePerformance = [
    { name: "Wins", value: teamBData.wins },
    { name: "Losses", value: teamBData.losses },
  ]

  const COLORS = ["#4CAF50", "#F44336", "#2196F3", "#FF9800"]

  return (
    <Card className="mb-8 bg-gradient-to-br from-slate-800 to-slate-900 border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-blue-400" />
          Pitch & Ground Insights
        </CardTitle>
        <CardDescription>{venueData.name} - Historical data and conditions</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid grid-cols-3 mb-6">
            <TabsTrigger value="venue-stats" className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>Venue Stats</span>
            </TabsTrigger>
            <TabsTrigger value="team-performance" className="flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4" />
              <span>Team Performance</span>
            </TabsTrigger>
            <TabsTrigger value="weather-conditions" className="flex items-center gap-1">
              <CloudRain className="h-4 w-4" />
              <span>Weather Conditions</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="venue-stats" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-slate-800 border-0">
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold">{venueData.avgFirstInningsScore}</div>
                  <div className="text-sm text-muted-foreground">Avg. 1st Innings Score</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-800 border-0">
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold">{venueData.avgSecondInningsScore}</div>
                  <div className="text-sm text-muted-foreground">Avg. 2nd Innings Score</div>
                </CardContent>
              </Card>
              <Card className="bg-slate-800 border-0">
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold">{venueData.chaseSuccessRate}%</div>
                  <div className="text-sm text-muted-foreground">Chase Success Rate</div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Innings Score Comparison</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={inningsScoreData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" name="Average Score" fill="#4CAF50" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4">Toss Impact</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={tossImpactData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {tossImpactData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `${value}%`} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium mb-4">Pitch Characteristics</h3>
              <Card className="bg-slate-800 border-0">
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <div className="mb-4">
                        <div className="flex justify-between mb-1">
                          <span>Pitch Type</span>
                          <span className="font-semibold">{venueData.pitchType}</span>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between mb-1">
                            <span>Support for Seamers</span>
                            <span>{venueData.avgWicketsSeam} wickets/match</span>
                          </div>
                          <Progress value={(venueData.avgWicketsSeam / 10) * 100} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span>Support for Spinners</span>
                            <span>{venueData.avgWicketsSpin} wickets/match</span>
                          </div>
                          <Progress value={(venueData.avgWicketsSpin / 10) * 100} className="h-2" />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Boundary Dimensions</h4>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-slate-700 p-3 rounded-md text-center">
                          <p className="text-xs text-muted-foreground">Square Boundaries</p>
                          <p className="font-medium">{venueData.boundaries?.squareBoundaries || "65m"}</p>
                        </div>
                        <div className="bg-slate-700 p-3 rounded-md text-center">
                          <p className="text-xs text-muted-foreground">Straight Boundaries</p>
                          <p className="font-medium">{venueData.boundaries?.straightBoundaries || "75m"}</p>
                        </div>
                      </div>

                      <h4 className="font-semibold mt-4">Pitch Behavior</h4>
                      <div className="space-y-2">
                        <div className="bg-slate-700 p-2 rounded-md">
                          <p className="text-xs text-muted-foreground">Morning</p>
                          <p className="text-sm">
                            {venueData.pitchBehavior?.morning || "Helps seamers with early moisture"}
                          </p>
                        </div>
                        <div className="bg-slate-700 p-2 rounded-md">
                          <p className="text-xs text-muted-foreground">Afternoon</p>
                          <p className="text-sm">
                            {venueData.pitchBehavior?.afternoon || "Flattens out, good for batting"}
                          </p>
                        </div>
                        <div className="bg-slate-700 p-2 rounded-md">
                          <p className="text-xs text-muted-foreground">Evening</p>
                          <p className="text-sm">
                            {venueData.pitchBehavior?.evening || "Slight help for spinners, dew factor later"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium mb-4">Recent Results at this Venue</h3>
              <div className="space-y-2">
                {venueData.recentResults.map((match: any, index: number) => {
                  // Ensure match has all required properties
                  const safeMatch = {
                    match: match.match || `Match ${index + 1}`,
                    firstInnings: match.firstInnings || 0,
                    secondInnings: match.secondInnings || 0,
                    result: match.result || "Unknown result",
                  }

                  return (
                    <div key={index} className="flex justify-between items-center p-3 bg-slate-800 rounded-md">
                      <div>
                        <p className="font-medium">{safeMatch.match}</p>
                        <p className="text-xs text-muted-foreground">
                          {safeMatch.firstInnings}/{safeMatch.secondInnings}
                        </p>
                      </div>
                      <Badge
                        className={
                          safeMatch.result && typeof safeMatch.result === "string" && safeMatch.result.includes("first")
                            ? "bg-cricket-green-600"
                            : "bg-blue-600"
                        }
                      >
                        {safeMatch.result}
                      </Badge>
                    </div>
                  )
                })}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="team-performance" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">
                    {teamAData.name} at {venueData.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-slate-700 p-3 rounded-md text-center">
                      <p className="text-xs text-muted-foreground">Matches Played</p>
                      <p className="text-xl font-bold">{teamAData.matchesPlayed}</p>
                    </div>
                    <div className="bg-slate-700 p-3 rounded-md text-center">
                      <p className="text-xs text-muted-foreground">Win Rate</p>
                      <p className="text-xl font-bold">
                        {Math.round((teamAData.wins / teamAData.matchesPlayed) * 100)}%
                      </p>
                    </div>
                  </div>

                  <div className="h-48 mb-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={teamAVenuePerformance}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={60}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {teamAVenuePerformance.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Batting First</span>
                      <span>
                        {teamAData.batFirstWins}W - {teamAData.batFirstLosses}L (
                        {Math.round(
                          (teamAData.batFirstWins / (teamAData.batFirstWins + teamAData.batFirstLosses)) * 100,
                        )}
                        %)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Bowling First</span>
                      <span>
                        {teamAData.bowlFirstWins}W - {teamAData.bowlFirstLosses}L (
                        {Math.round(
                          (teamAData.bowlFirstWins / (teamAData.bowlFirstWins + teamAData.bowlFirstLosses)) * 100,
                        )}
                        %)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Avg. Score</span>
                      <span>{teamAData.avgScore}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Avg. Conceded</span>
                      <span>{teamAData.avgConceded}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">
                    {teamBData.name} at {venueData.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-slate-700 p-3 rounded-md text-center">
                      <p className="text-xs text-muted-foreground">Matches Played</p>
                      <p className="text-xl font-bold">{teamBData.matchesPlayed}</p>
                    </div>
                    <div className="bg-slate-700 p-3 rounded-md text-center">
                      <p className="text-xs text-muted-foreground">Win Rate</p>
                      <p className="text-xl font-bold">
                        {Math.round((teamBData.wins / teamBData.matchesPlayed) * 100)}%
                      </p>
                    </div>
                  </div>

                  <div className="h-48 mb-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={teamBVenuePerformance}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={60}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {teamBVenuePerformance.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Batting First</span>
                      <span>
                        {teamBData.batFirstWins}W - {teamBData.batFirstLosses}L (
                        {Math.round(
                          (teamBData.batFirstWins / (teamBData.batFirstWins + teamBData.batFirstLosses)) * 100,
                        )}
                        %)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Bowling First</span>
                      <span>
                        {teamBData.bowlFirstWins}W - {teamBData.bowlFirstLosses}L (
                        {Math.round(
                          (teamBData.bowlFirstWins / (teamBData.bowlFirstWins + teamBData.bowlFirstLosses)) * 100,
                        )}
                        %)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Avg. Score</span>
                      <span>{teamBData.avgScore}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Avg. Conceded</span>
                      <span>{teamBData.avgConceded}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="p-4 bg-slate-800 rounded-md">
              <h3 className="text-lg font-medium mb-4">Key Insights</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <ArrowUpRight className="h-4 w-4 text-cricket-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">
                    {teamAData.name} has a {Math.round((teamAData.wins / teamAData.matchesPlayed) * 100)}% win rate at
                    this venue compared to {teamBData.name}'s{" "}
                    {Math.round((teamBData.wins / teamBData.matchesPlayed) * 100)}%.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <ArrowUpRight className="h-4 w-4 text-cricket-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">
                    {teamAData.name} performs better when{" "}
                    {teamAData.batFirstWins > teamAData.bowlFirstWins ? "batting" : "bowling"} first at this venue.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <ArrowUpRight className="h-4 w-4 text-cricket-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">
                    {teamBData.name} performs better when{" "}
                    {teamBData.batFirstWins > teamBData.bowlFirstWins ? "batting" : "bowling"} first at this venue.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <ArrowUpRight className="h-4 w-4 text-cricket-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">
                    {teamAData.avgScore > teamBData.avgScore ? teamAData.name : teamBData.name} has a higher average
                    score at this venue.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="weather-conditions" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Current Weather Forecast</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-700 p-4 rounded-md flex flex-col items-center justify-center">
                      <Sun className="h-10 w-10 text-yellow-400 mb-2" />
                      <p className="font-medium">{weatherInfo.forecast}</p>
                    </div>
                    <div className="bg-slate-700 p-4 rounded-md flex flex-col items-center justify-center">
                      <Thermometer className="h-10 w-10 text-red-400 mb-2" />
                      <p className="font-medium">{weatherInfo.temperature}</p>
                    </div>
                    <div className="bg-slate-700 p-4 rounded-md flex flex-col items-center justify-center">
                      <Droplets className="h-10 w-10 text-blue-400 mb-2" />
                      <p className="font-medium">{weatherInfo.humidity}</p>
                    </div>
                    <div className="bg-slate-700 p-4 rounded-md flex flex-col items-center justify-center">
                      <Wind className="h-10 w-10 text-slate-400 mb-2" />
                      <p className="font-medium">{weatherInfo.windSpeed}</p>
                    </div>
                  </div>

                  <div className="mt-4 p-4 bg-slate-700 rounded-md">
                    <div className="flex justify-between mb-2">
                      <span>Chance of Rain</span>
                      <span>{weatherInfo.chanceOfRain}</span>
                    </div>
                    <Progress value={Number.parseInt(weatherInfo.chanceOfRain) || 0} className="h-2" />
                  </div>

                  <div className="mt-4 p-4 bg-slate-700 rounded-md flex items-start gap-2">
                    <Droplets className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Dew Factor</p>
                      <p className="text-sm text-muted-foreground">{weatherInfo.dewFactor}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Weather Impact Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-slate-700 rounded-md flex items-start gap-2">
                    <Info className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Temperature Impact</p>
                      <p className="text-sm text-muted-foreground">
                        Warm conditions favor batting as the pitch tends to get drier and slower as the match
                        progresses.
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-700 rounded-md flex items-start gap-2">
                    <Info className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Humidity Impact</p>
                      <p className="text-sm text-muted-foreground">
                        Higher humidity ({weatherInfo.humidity}) may assist swing bowlers early in the innings.
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-700 rounded-md flex items-start gap-2">
                    <Info className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Wind Impact</p>
                      <p className="text-sm text-muted-foreground">
                        Wind speed of {weatherInfo.windSpeed} may assist bowlers from one end and help batsmen from the
                        other.
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-700 rounded-md flex items-start gap-2">
                    <Info className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Dew Impact</p>
                      <p className="text-sm text-muted-foreground">
                        {weatherInfo.dewFactor} This will make it difficult for bowlers to grip the ball in the second
                        innings, favoring the chasing team.
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-700 rounded-md flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Recommendation</p>
                      <p className="text-sm text-muted-foreground">
                        Based on weather conditions, the team winning the toss should consider bowling first to take
                        advantage of the dew factor in the second innings.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
