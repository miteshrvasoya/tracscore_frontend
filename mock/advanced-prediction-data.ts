export interface PlayerMatchup {
  batter: string
  bowler: string
  batterId: number
  bowlerId: number
  ballsFaced: number
  runsScored: number
  dismissals: number
  dotBalls: number
  boundaries: number
  sixes: number
  strikeRate: number
  favorability: "favorable" | "neutral" | "unfavorable"
}

export interface CoachSuggestion {
  type: "batting" | "bowling" | "player"
  suggestion: string
  reasoning: string
  impact: string
  priority: "high" | "medium" | "low"
}

export interface PlayerForm {
  playerId: number
  playerName: string
  role: "batsman" | "bowler" | "all-rounder"
  recentScores?: number[]
  recentWickets?: number[]
  recentEconomyRates?: number[]
  formRating: number // 1-10
  fatigueLevel: number // 1-10
  fitnessLevel: number // 1-10
  formTrend: "improving" | "declining" | "stable"
  lastFiveMatches: {
    runs?: number
    wickets?: number
    economy?: number
    date: string
    opponent: string
  }[]
}

export interface PitchInsight {
  groundName: string
  averageFirstInningsScore: number
  averageSecondInningsScore: number
  highestChaseAchieved: number
  tossDecisionImpact: number // percentage advantage
  preferredBowlingType: "pace" | "spin" | "mixed"
  pitchType: "flat" | "spin-friendly" | "pace-friendly" | "balanced"
  recentResults: {
    date: string
    teams: string[]
    winner: string
    firstInningsScore: number
    secondInningsScore: number
    tossWinner: string
    tossDecision: "bat" | "bowl"
  }[]
  teamRecordAtVenue: {
    team: string
    matches: number
    wins: number
    losses: number
    winPercentage: number
  }[]
}

export interface GamePlan {
  summary: string
  keyStrategies: string[]
  powerplayApproach: string
  middleOversApproach: string
  deathOversApproach: string
  keyMatchups: {
    player1: string
    player2: string
    advantage: string
    actionItem: string
  }[]
  tossRecommendation: "bat" | "bowl"
  tossReasoningBat: string
  tossReasoningBowl: string
}

export interface OpponentWeakness {
  team: string
  weakPhases: {
    phase: string
    description: string
    exploitStrategy: string
  }[]
  vulnerablePlayers: {
    playerName: string
    weakness: string
    exploitStrategy: string
  }[]
  collapsePatterns: {
    scenario: string
    frequency: string
    exploitStrategy: string
  }[]
  powerplayStats: {
    averageScore: number
    averageWickets: number
    dotBallPercentage: number
    boundaryPercentage: number
  }
  middleOversStats: {
    averageScore: number
    averageWickets: number
    dotBallPercentage: number
    boundaryPercentage: number
  }
  deathOversStats: {
    averageScore: number
    averageWickets: number
    dotBallPercentage: number
    boundaryPercentage: number
  }
}

export interface StrategySimulation {
  baseWinProbability: number
  scenarios: {
    id: string
    name: string
    description: string
    winProbabilityChange: number
    newWinProbability: number
  }[]
  playerSwaps: {
    benchPlayer: {
      id: number
      name: string
      role: string
    }
    playingXIPlayer: {
      id: number
      name: string
      role: string
    }
    winProbabilityChange: number
  }[]
  tossFactors: {
    battingFirst: number
    bowlingFirst: number
  }
  pitchFactors: {
    spinFriendly: number
    paceFriendly: number
    flat: number
  }
}

// Mock data for player matchups
export const mockPlayerMatchups: PlayerMatchup[] = [
  {
    batter: "Virat Kohli",
    bowler: "Jasprit Bumrah",
    batterId: 1,
    bowlerId: 101,
    ballsFaced: 48,
    runsScored: 38,
    dismissals: 3,
    dotBalls: 22,
    boundaries: 4,
    sixes: 1,
    strikeRate: 79.17,
    favorability: "unfavorable",
  },
  {
    batter: "Rohit Sharma",
    bowler: "Trent Boult",
    batterId: 2,
    bowlerId: 102,
    ballsFaced: 36,
    runsScored: 52,
    dismissals: 1,
    dotBalls: 12,
    boundaries: 7,
    sixes: 3,
    strikeRate: 144.44,
    favorability: "favorable",
  },
  {
    batter: "KL Rahul",
    bowler: "Mitchell Starc",
    batterId: 3,
    bowlerId: 103,
    ballsFaced: 24,
    runsScored: 18,
    dismissals: 2,
    dotBalls: 14,
    boundaries: 2,
    sixes: 0,
    strikeRate: 75.0,
    favorability: "unfavorable",
  },
  {
    batter: "Rishabh Pant",
    bowler: "Rashid Khan",
    batterId: 4,
    bowlerId: 104,
    ballsFaced: 30,
    runsScored: 42,
    dismissals: 1,
    dotBalls: 10,
    boundaries: 4,
    sixes: 2,
    strikeRate: 140.0,
    favorability: "favorable",
  },
  {
    batter: "Hardik Pandya",
    bowler: "Ben Stokes",
    batterId: 5,
    bowlerId: 105,
    ballsFaced: 18,
    runsScored: 24,
    dismissals: 1,
    dotBalls: 6,
    boundaries: 3,
    sixes: 1,
    strikeRate: 133.33,
    favorability: "neutral",
  },
]

// Mock data for coach suggestions
export const mockCoachSuggestions: CoachSuggestion[] = [
  {
    type: "batting",
    suggestion: "Promote Rishabh Pant to #4 against spin-heavy attacks",
    reasoning: "Pant has a strike rate of 156.8 against spin in the middle overs",
    impact: "Could accelerate scoring in overs 7-15",
    priority: "high",
  },
  {
    type: "bowling",
    suggestion: "Use Bumrah for 2 overs in the powerplay and 3 at death",
    reasoning: "Economy of 5.2 in powerplay and 7.1 at death with high wicket-taking ability",
    impact: "Optimal utilization of premier bowler",
    priority: "high",
  },
  {
    type: "player",
    suggestion: "Rest Hardik Pandya for this match",
    reasoning: "Showing signs of fatigue with declining performance in last 3 matches",
    impact: "Prevent potential injury and poor performance",
    priority: "medium",
  },
  {
    type: "batting",
    suggestion: "Target left-arm spinner in overs 11-15",
    reasoning: "Middle order has 160+ strike rate against left-arm spin",
    impact: "Potential to add 15-20 extra runs",
    priority: "medium",
  },
  {
    type: "bowling",
    suggestion: "Bowl Chahal immediately after powerplay",
    reasoning: "Opposition's #3 and #4 have SR below 110 against leg spin",
    impact: "Control middle overs and create pressure",
    priority: "high",
  },
]

// Mock data for player form
export const mockPlayerForms: PlayerForm[] = [
  {
    playerId: 1,
    playerName: "Virat Kohli",
    role: "batsman",
    recentScores: [82, 43, 12, 67, 35],
    formRating: 8,
    fatigueLevel: 4,
    fitnessLevel: 9,
    formTrend: "stable",
    lastFiveMatches: [
      { runs: 82, date: "2023-04-10", opponent: "Mumbai Indians" },
      { runs: 43, date: "2023-04-05", opponent: "Chennai Super Kings" },
      { runs: 12, date: "2023-04-01", opponent: "Rajasthan Royals" },
      { runs: 67, date: "2023-03-27", opponent: "Kolkata Knight Riders" },
      { runs: 35, date: "2023-03-22", opponent: "Delhi Capitals" },
    ],
  },
  {
    playerId: 2,
    playerName: "Jasprit Bumrah",
    role: "bowler",
    recentWickets: [3, 1, 2, 0, 4],
    recentEconomyRates: [6.2, 7.5, 5.8, 8.3, 4.9],
    formRating: 9,
    fatigueLevel: 6,
    fitnessLevel: 8,
    formTrend: "improving",
    lastFiveMatches: [
      { wickets: 3, economy: 6.2, date: "2023-04-10", opponent: "Mumbai Indians" },
      { wickets: 1, economy: 7.5, date: "2023-04-05", opponent: "Chennai Super Kings" },
      { wickets: 2, economy: 5.8, date: "2023-04-01", opponent: "Rajasthan Royals" },
      { wickets: 0, economy: 8.3, date: "2023-03-27", opponent: "Kolkata Knight Riders" },
      { wickets: 4, economy: 4.9, date: "2023-03-22", opponent: "Delhi Capitals" },
    ],
  },
  {
    playerId: 3,
    playerName: "Hardik Pandya",
    role: "all-rounder",
    recentScores: [28, 14, 6, 33, 12],
    recentWickets: [1, 0, 2, 1, 0],
    recentEconomyRates: [8.2, 9.5, 7.8, 8.0, 10.2],
    formRating: 5,
    fatigueLevel: 8,
    fitnessLevel: 6,
    formTrend: "declining",
    lastFiveMatches: [
      { runs: 28, wickets: 1, economy: 8.2, date: "2023-04-10", opponent: "Mumbai Indians" },
      { runs: 14, wickets: 0, economy: 9.5, date: "2023-04-05", opponent: "Chennai Super Kings" },
      { runs: 6, wickets: 2, economy: 7.8, date: "2023-04-01", opponent: "Rajasthan Royals" },
      { runs: 33, wickets: 1, economy: 8.0, date: "2023-03-27", opponent: "Kolkata Knight Riders" },
      { runs: 12, wickets: 0, economy: 10.2, date: "2023-03-22", opponent: "Delhi Capitals" },
    ],
  },
  {
    playerId: 4,
    playerName: "Rishabh Pant",
    role: "batsman",
    recentScores: [45, 67, 23, 78, 12],
    formRating: 7,
    fatigueLevel: 5,
    fitnessLevel: 8,
    formTrend: "improving",
    lastFiveMatches: [
      { runs: 45, date: "2023-04-10", opponent: "Mumbai Indians" },
      { runs: 67, date: "2023-04-05", opponent: "Chennai Super Kings" },
      { runs: 23, date: "2023-04-01", opponent: "Rajasthan Royals" },
      { runs: 78, date: "2023-03-27", opponent: "Kolkata Knight Riders" },
      { runs: 12, date: "2023-03-22", opponent: "Delhi Capitals" },
    ],
  },
  {
    playerId: 5,
    playerName: "Yuzvendra Chahal",
    role: "bowler",
    recentWickets: [2, 3, 1, 4, 0],
    recentEconomyRates: [7.2, 6.5, 8.0, 5.3, 9.1],
    formRating: 8,
    fatigueLevel: 3,
    fitnessLevel: 9,
    formTrend: "stable",
    lastFiveMatches: [
      { wickets: 2, economy: 7.2, date: "2023-04-10", opponent: "Mumbai Indians" },
      { wickets: 3, economy: 6.5, date: "2023-04-05", opponent: "Chennai Super Kings" },
      { wickets: 1, economy: 8.0, date: "2023-04-01", opponent: "Rajasthan Royals" },
      { wickets: 4, economy: 5.3, date: "2023-03-27", opponent: "Kolkata Knight Riders" },
      { wickets: 0, economy: 9.1, date: "2023-03-22", opponent: "Delhi Capitals" },
    ],
  },
]

// Mock data for pitch insights
export const mockPitchInsight: PitchInsight = {
  groundName: "Wankhede Stadium, Mumbai",
  averageFirstInningsScore: 176,
  averageSecondInningsScore: 162,
  highestChaseAchieved: 198,
  tossDecisionImpact: 58, // percentage advantage
  preferredBowlingType: "pace",
  pitchType: "flat",
  recentResults: [
    {
      date: "2023-04-01",
      teams: ["Mumbai Indians", "Chennai Super Kings"],
      winner: "Mumbai Indians",
      firstInningsScore: 182,
      secondInningsScore: 168,
      tossWinner: "Chennai Super Kings",
      tossDecision: "bowl",
    },
    {
      date: "2023-03-25",
      teams: ["Mumbai Indians", "Royal Challengers Bangalore"],
      winner: "Royal Challengers Bangalore",
      firstInningsScore: 165,
      secondInningsScore: 168,
      tossWinner: "Royal Challengers Bangalore",
      tossDecision: "bowl",
    },
    {
      date: "2023-03-18",
      teams: ["Mumbai Indians", "Kolkata Knight Riders"],
      winner: "Mumbai Indians",
      firstInningsScore: 194,
      secondInningsScore: 176,
      tossWinner: "Mumbai Indians",
      tossDecision: "bat",
    },
  ],
  teamRecordAtVenue: [
    {
      team: "Mumbai Indians",
      matches: 12,
      wins: 8,
      losses: 4,
      winPercentage: 66.67,
    },
    {
      team: "Chennai Super Kings",
      matches: 10,
      wins: 4,
      losses: 6,
      winPercentage: 40,
    },
  ],
}

// Mock data for AI game plan
export const mockGamePlan: GamePlan = {
  summary:
    "Opt to bowl first, utilize pace bowlers in powerplay, target middle overs with spin, and focus on aggressive batting against their fifth bowler",
  keyStrategies: [
    "Attack opposition's fifth bowler (typically overs 12-16)",
    "Use pace variations against their top order",
    "Save one over of premier spinner for opposition's finisher",
    "Target boundaries square of the wicket due to shorter boundaries",
  ],
  powerplayApproach:
    "Utilize pace bowlers with the new ball, targeting fuller lengths to exploit early movement. Focus on dismissing their aggressive openers early.",
  middleOversApproach:
    "Introduce spin from both ends to control run rate. Target their middle order with variations in pace and flight.",
  deathOversApproach:
    "Use yorkers and wide slower balls. Keep fine leg and third man in the circle for the first ball of the over, then adjust based on batsman's stance.",
  keyMatchups: [
    {
      player1: "Jasprit Bumrah",
      player2: "Andre Russell",
      advantage: "Bumrah has dismissed Russell 4 times in 18 balls",
      actionItem: "Use Bumrah when Russell comes to bat",
    },
    {
      player1: "Yuzvendra Chahal",
      player2: "Kane Williamson",
      advantage: "Williamson SR of 98 against leg spin",
      actionItem: "Bowl Chahal during Williamson's innings",
    },
    {
      player1: "Rishabh Pant",
      player2: "Mitchell Santner",
      advantage: "Pant's SR of 172 against left-arm spin",
      actionItem: "Promote Pant when Santner is bowling",
    },
  ],
  tossRecommendation: "bowl",
  tossReasoningBat:
    "Pitch tends to get slower in second innings, making it harder to chase. Average first innings score is 176 vs 162 in second innings.",
  tossReasoningBowl:
    "Team has better record chasing (65% win rate) and opposition struggles to defend totals under 180 (only 40% success rate).",
}

// Mock data for opponent weakness
export const mockOpponentWeakness: OpponentWeakness = {
  team: "Chennai Super Kings",
  weakPhases: [
    {
      phase: "Middle Overs (7-15)",
      description: "Scoring rate drops to 7.2 RPO with frequent loss of wickets",
      exploitStrategy: "Use quality spin bowling during this phase",
    },
    {
      phase: "Death Overs Against Spin",
      description: "Strike rate of 138 against spin at death (vs 168 against pace)",
      exploitStrategy: "Bowl at least 2 overs of spin in the final 5 overs",
    },
    {
      phase: "Powerplay Bowling",
      description: "Concede at 9.2 RPO in the first 6 overs",
      exploitStrategy: "Aggressive batting approach in powerplay",
    },
  ],
  vulnerablePlayers: [
    {
      playerName: "MS Dhoni",
      weakness: "Strike rate of 112 against leg spin",
      exploitStrategy: "Bowl Chahal or other leg spinners when Dhoni is batting",
    },
    {
      playerName: "Ruturaj Gaikwad",
      weakness: "Struggles against left-arm pace (Avg: 18.5)",
      exploitStrategy: "Open bowling with left-arm pacer if available",
    },
    {
      playerName: "Ravindra Jadeja",
      weakness: "Economy of 9.8 in death overs",
      exploitStrategy: "Target him if he bowls in the final 5 overs",
    },
  ],
  collapsePatterns: [
    {
      scenario: "Loss of 3+ wickets in powerplay",
      frequency: "70% chance of scoring under 160",
      exploitStrategy: "Attack aggressively with new ball",
    },
    {
      scenario: "After dismissal of Ambati Rayudu",
      frequency: "Often lose 2+ wickets within 15 balls",
      exploitStrategy: "Attack new batsmen immediately after Rayudu's wicket",
    },
    {
      scenario: "When defending in dew conditions",
      frequency: "Win percentage drops to 35%",
      exploitStrategy: "Opt to chase if winning toss in evening games",
    },
  ],
  powerplayStats: {
    averageScore: 52,
    averageWickets: 1.8,
    dotBallPercentage: 32,
    boundaryPercentage: 18,
  },
  middleOversStats: {
    averageScore: 72,
    averageWickets: 2.5,
    dotBallPercentage: 38,
    boundaryPercentage: 12,
  },
  deathOversStats: {
    averageScore: 48,
    averageWickets: 3.2,
    dotBallPercentage: 28,
    boundaryPercentage: 22,
  },
}

// Mock data for strategy simulation
export const mockStrategySimulation: StrategySimulation = {
  baseWinProbability: 58,
  scenarios: [
    {
      id: "scenario1",
      name: "Batting First",
      description: "Choose to bat first after winning toss",
      winProbabilityChange: -3,
      newWinProbability: 55,
    },
    {
      id: "scenario2",
      name: "Bowling First",
      description: "Choose to bowl first after winning toss",
      winProbabilityChange: +5,
      newWinProbability: 63,
    },
    {
      id: "scenario3",
      name: "Aggressive Powerplay",
      description: "Target 60+ runs in powerplay with higher risk",
      winProbabilityChange: +7,
      newWinProbability: 65,
    },
    {
      id: "scenario4",
      name: "Conservative Start",
      description: "Focus on keeping wickets intact in powerplay",
      winProbabilityChange: -4,
      newWinProbability: 54,
    },
    {
      id: "scenario5",
      name: "Spin-heavy Attack",
      description: "Use 12+ overs of spin bowling",
      winProbabilityChange: +2,
      newWinProbability: 60,
    },
  ],
  playerSwaps: [
    {
      benchPlayer: {
        id: 15,
        name: "Deepak Chahar",
        role: "Bowler",
      },
      playingXIPlayer: {
        id: 8,
        name: "Shardul Thakur",
        role: "Bowler",
      },
      winProbabilityChange: +3.5,
    },
    {
      benchPlayer: {
        id: 16,
        name: "Shivam Dube",
        role: "All-rounder",
      },
      playingXIPlayer: {
        id: 7,
        name: "Ravindra Jadeja",
        role: "All-rounder",
      },
      winProbabilityChange: -4.2,
    },
    {
      benchPlayer: {
        id: 17,
        name: "Ishan Kishan",
        role: "Batsman",
      },
      playingXIPlayer: {
        id: 3,
        name: "Shubman Gill",
        role: "Batsman",
      },
      winProbabilityChange: +1.8,
    },
  ],
  tossFactors: {
    battingFirst: -2,
    bowlingFirst: +4,
  },
  pitchFactors: {
    spinFriendly: +5,
    paceFriendly: -3,
    flat: +1,
  },
}
