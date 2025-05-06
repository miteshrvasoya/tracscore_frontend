"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BrainCircuit,
  Download,
  Share2,
  Lightbulb,
  Target,
  Swords,
  Shield,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react"

interface AIGamePlanProps {
  teamA: any
  teamB: any
  venue: string
  gamePlan?: any
}

export function AIGamePlan({ teamA, teamB, venue, gamePlan }: AIGamePlanProps) {
  const [selectedTab, setSelectedTab] = useState("overview")

  // Mock data if not provided
  const mockGamePlan = {
    overview: {
      summary: `Opt to bowl first due to the dew factor at ${venue}. Target ${teamB.name}'s middle order (overs 7-12) with quality spin. Utilize power hitters in the death overs when chasing.`,
      keyPoints: [
        "Bowl first to exploit dew advantage in second innings",
        "Attack with pace in powerplay, targeting top order weaknesses",
        "Use spin options in middle overs to control run rate",
        "Focus on rotating strike during middle overs when batting",
        "Utilize power hitters in final 5 overs of chase",
      ],
      winProbabilityIncrease: 15,
    },
    batting: {
      powerplay: {
        strategy: "Aggressive start against pace, targeting shorter boundaries",
        keyMatchups: [
          {
            batter: "Rohit Sharma",
            bowler: "Mitchell Starc",
            advice: "Take calculated risks against fuller deliveries",
          },
          {
            batter: "KL Rahul",
            bowler: "Pat Cummins",
            advice: "Play straight, avoid horizontal bat shots early",
          },
        ],
        targetScore: "45-50 runs",
      },
      middle: {
        strategy: "Rotate strike against spin, target weaker fifth bowler",
        keyMatchups: [
          {
            batter: "Virat Kohli",
            bowler: "Adam Zampa",
            advice: "Use feet to disrupt length, rotate strike",
          },
          {
            batter: "Suryakumar Yadav",
            bowler: "Glenn Maxwell",
            advice: "Attack his bowling, high scoring opportunity",
          },
        ],
        targetScore: "75-85 runs",
      },
      death: {
        strategy: "Target shorter boundaries, utilize power hitters",
        keyMatchups: [
          {
            batter: "Hardik Pandya",
            bowler: "Mitchell Starc",
            advice: "Target yorkers for straight boundaries",
          },
          {
            batter: "Rishabh Pant",
            bowler: "Pat Cummins",
            advice: "Utilize scoop and ramp shots for boundaries",
          },
        ],
        targetScore: "60-70 runs",
      },
    },
    bowling: {
      powerplay: {
        strategy: "Attack with pace, bowl fuller to exploit early movement",
        keyMatchups: [
          {
            bowler: "Jasprit Bumrah",
            batter: "David Warner",
            advice: "Bowl inswinging yorkers, target stumps",
          },
          {
            bowler: "Mohammed Shami",
            batter: "Aaron Finch",
            advice: "Bowl good length, exploit outside edge",
          },
        ],
        targetRestriction: "40-45 runs",
      },
      middle: {
        strategy: "Control with spin, vary pace to prevent boundary hitting",
        keyMatchups: [
          {
            bowler: "Yuzvendra Chahal",
            batter: "Steve Smith",
            advice: "Bowl slower through the air, wide of off stump",
          },
          {
            bowler: "Ravindra Jadeja",
            batter: "Glenn Maxwell",
            advice: "Dart in deliveries, prevent room for big shots",
          },
        ],
        targetRestriction: "70-75 runs",
      },
      death: {
        strategy: "Mix yorkers with slower balls, defend longer boundaries",
        keyMatchups: [
          {
            bowler: "Jasprit Bumrah",
            batter: "Marcus Stoinis",
            advice: "Wide yorkers, occasional slower bouncer",
          },
          {
            bowler: "Hardik Pandya",
            batter: "Pat Cummins",
            advice: "Bowl into the pitch, prevent leverage",
          },
        ],
        targetRestriction: "50-55 runs",
      },
    },
    fielding: {
      powerplay: {
        strategy: "Aggressive field, two slips for first two overs",
        keyPositions: ["Extra cover", "Mid-wicket", "Fine leg"],
      },
      middle: {
        strategy: "Defensive field, protect boundaries, force rotation",
        keyPositions: ["Long-on", "Deep mid-wicket", "Deep square leg"],
      },
      death: {
        strategy: "Boundary protection, cut off angles for twos",
        keyPositions: ["Long-off", "Long-on", "Deep square leg"],
      },
    },
    tacticalAdjustments: [
      {
        scenario: "Early wickets (2+ in powerplay)",
        adjustment: "Promote Hardik Pandya to counter-attack",
      },
      {
        scenario: "Dew factor stronger than expected",
        adjustment: "Bowl spinners earlier, use pace at death",
      },
      {
        scenario: "Pitch offering unexpected turn",
        adjustment: "Add extra over from part-time spinners",
      },
      {
        scenario: "Required run rate > 12 in last 5 overs",
        adjustment: "Promote Rishabh Pant ahead of Hardik Pandya",
      },
    ],
  }

  const planData =
    gamePlan && typeof gamePlan === "object"
      ? {
          overview: {
            summary: gamePlan.overview?.summary || mockGamePlan.overview.summary,
            keyPoints: gamePlan.overview?.keyPoints || mockGamePlan.overview.keyPoints,
            winProbabilityIncrease:
              gamePlan.overview?.winProbabilityIncrease || mockGamePlan.overview.winProbabilityIncrease,
          },
          batting: gamePlan.batting || mockGamePlan.batting,
          bowling: gamePlan.bowling || mockGamePlan.bowling,
          fielding: gamePlan.fielding || mockGamePlan.fielding,
          tacticalAdjustments: gamePlan.tacticalAdjustments || mockGamePlan.tacticalAdjustments,
        }
      : mockGamePlan

  return (
    <Card className="mb-8 bg-gradient-to-br from-slate-800 to-slate-900 border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BrainCircuit className="h-5 w-5 text-purple-400" />
          AI Game Plan Generator
        </CardTitle>
        <CardDescription>
          AI-generated match strategy tailored for {teamA.name} against {teamB.name} at {venue}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="bg-slate-800 p-4 rounded-md mb-6">
          <div className="flex items-start gap-3">
            <Lightbulb className="h-6 w-6 text-yellow-400 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-medium mb-1">Strategic Summary</h3>
              <p className="text-sm mb-3">{planData.overview?.summary || "No summary available"}</p>
              <div className="flex items-center gap-2">
                <Badge className="bg-cricket-green-600">
                  +{planData.overview.winProbabilityIncrease}% Win Probability
                </Badge>
                <div className="flex gap-2 ml-auto">
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid grid-cols-4 mb-6">
            <TabsTrigger value="overview" className="flex items-center gap-1">
              <Target className="h-4 w-4" />
              <span>Overview</span>
            </TabsTrigger>
            <TabsTrigger value="batting" className="flex items-center gap-1">
              <Swords className="h-4 w-4" />
              <span>Batting</span>
            </TabsTrigger>
            <TabsTrigger value="bowling" className="flex items-center gap-1">
              <Shield className="h-4 w-4" />
              <span>Bowling</span>
            </TabsTrigger>
            <TabsTrigger value="tactical" className="flex items-center gap-1">
              <BrainCircuit className="h-4 w-4" />
              <span>Tactical</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6 mt-0">
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Key Strategic Points</h3>
              <div className="space-y-3">
                {planData.overview.keyPoints.map((point: string, index: number) => (
                  <div key={index} className="p-3 bg-slate-800 rounded-md flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-cricket-green-500 mt-0.5 flex-shrink-0" />
                    <p>{point}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Fielding Strategy</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-muted-foreground">Powerplay (1-6)</p>
                      <p className="text-sm">{planData.fielding.powerplay.strategy}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Middle Overs (7-15)</p>
                      <p className="text-sm">{planData.fielding.middle.strategy}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Death Overs (16-20)</p>
                      <p className="text-sm">{planData.fielding.death.strategy}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Key Fielding Positions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-muted-foreground">Powerplay</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {planData.fielding.powerplay.keyPositions.map((position: string, index: number) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {position}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Middle Overs</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {planData.fielding.middle.keyPositions.map((position: string, index: number) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {position}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Death Overs</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {planData.fielding.death.keyPositions.map((position: string, index: number) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {position}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Expected Outcomes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-muted-foreground">Batting Target</p>
                      <p className="text-sm">
                        {Number.parseInt(planData.batting.powerplay.targetScore.split("-")[1]) +
                          Number.parseInt(planData.batting.middle.targetScore.split("-")[1]) +
                          Number.parseInt(planData.batting.death.targetScore.split("-")[1])}{" "}
                        runs
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Bowling Restriction</p>
                      <p className="text-sm">
                        {Number.parseInt(planData.bowling.powerplay.targetRestriction.split("-")[0]) +
                          Number.parseInt(planData.bowling.middle.targetRestriction.split("-")[0]) +
                          Number.parseInt(planData.bowling.death.targetRestriction.split("-")[0])}{" "}
                        runs
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Win Probability Increase</p>
                      <p className="text-sm">+{planData.overview.winProbabilityIncrease}% if plan executed</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="batting" className="space-y-6 mt-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Powerplay (1-6)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Strategy</p>
                      <p className="text-sm">{planData.batting.powerplay.strategy}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Target Score</p>
                      <p className="text-sm font-medium">{planData.batting.powerplay.targetScore}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Key Matchups</p>
                      <div className="space-y-2 mt-1">
                        {planData.batting.powerplay.keyMatchups.map((matchup: any, index: number) => (
                          <div key={index} className="p-2 bg-slate-700 rounded-md">
                            <div className="flex justify-between text-xs mb-1">
                              <span className="font-medium">{matchup.batter}</span>
                              <span>vs {matchup.bowler}</span>
                            </div>
                            <p className="text-xs">{matchup.advice}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Middle Overs (7-15)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Strategy</p>
                      <p className="text-sm">{planData.batting.middle.strategy}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Target Score</p>
                      <p className="text-sm font-medium">{planData.batting.middle.targetScore}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Key Matchups</p>
                      <div className="space-y-2 mt-1">
                        {planData.batting.middle.keyMatchups.map((matchup: any, index: number) => (
                          <div key={index} className="p-2 bg-slate-700 rounded-md">
                            <div className="flex justify-between text-xs mb-1">
                              <span className="font-medium">{matchup.batter}</span>
                              <span>vs {matchup.bowler}</span>
                            </div>
                            <p className="text-xs">{matchup.advice}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Death Overs (16-20)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Strategy</p>
                      <p className="text-sm">{planData.batting.death.strategy}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Target Score</p>
                      <p className="text-sm font-medium">{planData.batting.death.targetScore}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Key Matchups</p>
                      <div className="space-y-2 mt-1">
                        {planData.batting.death.keyMatchups.map((matchup: any, index: number) => (
                          <div key={index} className="p-2 bg-slate-700 rounded-md">
                            <div className="flex justify-between text-xs mb-1">
                              <span className="font-medium">{matchup.batter}</span>
                              <span>vs {matchup.bowler}</span>
                            </div>
                            <p className="text-xs">{matchup.advice}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="bowling" className="space-y-6 mt-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Powerplay (1-6)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Strategy</p>
                      <p className="text-sm">{planData.bowling.powerplay.strategy}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Target Restriction</p>
                      <p className="text-sm font-medium">{planData.bowling.powerplay.targetRestriction}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Key Matchups</p>
                      <div className="space-y-2 mt-1">
                        {planData.bowling.powerplay.keyMatchups.map((matchup: any, index: number) => (
                          <div key={index} className="p-2 bg-slate-700 rounded-md">
                            <div className="flex justify-between text-xs mb-1">
                              <span className="font-medium">{matchup.bowler}</span>
                              <span>vs {matchup.batter}</span>
                            </div>
                            <p className="text-xs">{matchup.advice}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Middle Overs (7-15)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Strategy</p>
                      <p className="text-sm">{planData.bowling.middle.strategy}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Target Restriction</p>
                      <p className="text-sm font-medium">{planData.bowling.middle.targetRestriction}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Key Matchups</p>
                      <div className="space-y-2 mt-1">
                        {planData.bowling.middle.keyMatchups.map((matchup: any, index: number) => (
                          <div key={index} className="p-2 bg-slate-700 rounded-md">
                            <div className="flex justify-between text-xs mb-1">
                              <span className="font-medium">{matchup.bowler}</span>
                              <span>vs {matchup.batter}</span>
                            </div>
                            <p className="text-xs">{matchup.advice}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Death Overs (16-20)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Strategy</p>
                      <p className="text-sm">{planData.bowling.death.strategy}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Target Restriction</p>
                      <p className="text-sm font-medium">{planData.bowling.death.targetRestriction}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Key Matchups</p>
                      <div className="space-y-2 mt-1">
                        {planData.bowling.death.keyMatchups.map((matchup: any, index: number) => (
                          <div key={index} className="p-2 bg-slate-700 rounded-md">
                            <div className="flex justify-between text-xs mb-1">
                              <span className="font-medium">{matchup.bowler}</span>
                              <span>vs {matchup.batter}</span>
                            </div>
                            <p className="text-xs">{matchup.advice}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="tactical" className="space-y-6 mt-0">
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Tactical Adjustments</h3>
              <div className="space-y-3">
                {planData.tacticalAdjustments.map((adjustment: any, index: number) => (
                  <div key={index} className="p-3 bg-slate-800 rounded-md">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-5 w-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">If: {adjustment.scenario}</p>
                        <p className="text-sm text-muted-foreground">Then: {adjustment.adjustment}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
