// Types
interface TeamData {
  name: string
  shortName: string
  logo: string
  color: string
  recentMatches: {
    opponent: string
    result: "W" | "L" | "D"
    score: string
  }[]
  players: {
    name: string
    role: string
    recentForm: "good" | "average" | "poor"
    keyStats: {
      label: string
      value: string
    }[]
  }[]
  strengths: string[]
  weaknesses: string[]
}

interface PredictionData {
  matchId: string
  matchTitle: string
  venue: string
  date: string
  matchType: string
  tossWinner?: string
  tossDecision?: "bat" | "field"
  predictedWinner: string
  confidence: number
  isCloseMatch: boolean
  winProbability: {
    teamA: number
    teamB: number
  }
  keyFactors: {
    teamForm: string
    playerForm: string
    headToHead: string
    venueStats: string
    tossImpact: string
  }
  teamDetails: {
    teamA: TeamData
    teamB: TeamData
  }
  headToHead: {
    total: number
    teamAWins: number
    teamBWins: number
    draws: number
    recentMatches: {
      date: string
      venue: string
      result: string
    }[]
  }
  venueStats: {
    avgFirstInningsScore: number
    avgSecondInningsScore: number
    chaseSuccessRate: number
    pitchType: string
    avgWicketsSeam: number
    avgWicketsSpin: number
  }
  tossStats: {
    tossWinMatchWinPercentage: number
    batFirstWinPercentage: number
    fieldFirstWinPercentage: number
  }
  advancedMetrics?: {
    teamAElo: number
    teamBElo: number
    aiConfidenceScore: number
    teamAStrengthIndex: {
      batting: number
      bowling: number
      fielding: number
      experience: number
      form: number
    }
    teamBStrengthIndex: {
      batting: number
      bowling: number
      fielding: number
      experience: number
      form: number
    }
  }
  predictionAccuracy: {
    lastNMatches: number
    accuracyPercentage: number
    recentPredictions: {
      match: string
      predicted: string
      actual: string
      correct: boolean
    }[]
  }
  keyInsights: string[]
  matchScenarios: {
    scenario: string
    probability: number
    description: string
  }[]
  whatIfScenarios?: {
    id: string
    name: string
    description: string
    impact: {
      teamAWinProbability: number
      teamBWinProbability: number
      confidenceChange: number
      keyInsight: string
    }
  }[]
}

// Mock data function
export function getMockPredictionData(matchId: string): PredictionData {
  return {
    matchId,
    matchTitle: "Chennai Super Kings vs Mumbai Indians",
    venue: "Wankhede Stadium, Mumbai",
    date: "April 18, 2025",
    matchType: "IPL 2025",
    tossWinner: "Chennai Super Kings",
    tossDecision: "bat",
    predictedWinner: "Mumbai Indians",
    confidence: 68,
    isCloseMatch: true,
    winProbability: {
      teamA: 32,
      teamB: 68,
    },
    keyFactors: {
      teamForm: "Mumbai Indians have won 4 of their last 5 matches",
      playerForm: "Rohit Sharma and Jasprit Bumrah are in excellent form",
      headToHead: "Mumbai Indians lead the head-to-head record 20-15",
      venueStats: "Mumbai Indians have a strong record at Wankhede Stadium",
      tossImpact: "Teams batting second have a higher win percentage at this venue",
    },
    teamDetails: {
      teamA: {
        name: "Chennai Super Kings",
        shortName: "CSK",
        logo: "/placeholder.svg?height=100&width=100",
        color: "#FFFF00",
        recentMatches: [
          { opponent: "RCB", result: "W", score: "205/3 vs 180/8" },
          { opponent: "KKR", result: "L", score: "145/8 vs 148/3" },
          { opponent: "RR", result: "W", score: "190/4 vs 170/9" },
          { opponent: "DC", result: "L", score: "160/7 vs 165/5" },
          { opponent: "PBKS", result: "W", score: "210/5 vs 190/8" },
        ],
        players: [
          {
            name: "MS Dhoni",
            role: "Wicketkeeper-Batsman",
            recentForm: "good",
            keyStats: [
              { label: "Runs", value: "245" },
              { label: "Strike Rate", value: "155.8" },
              { label: "Avg", value: "40.8" },
              { label: "Dismissals", value: "12" },
            ],
          },
          {
            name: "Ravindra Jadeja",
            role: "All-rounder",
            recentForm: "good",
            keyStats: [
              { label: "Runs", value: "185" },
              { label: "Wickets", value: "11" },
              { label: "Econ", value: "7.2" },
              { label: "Catches", value: "8" },
            ],
          },
          {
            name: "Ruturaj Gaikwad",
            role: "Batsman",
            recentForm: "average",
            keyStats: [
              { label: "Runs", value: "320" },
              { label: "Strike Rate", value: "138.5" },
              { label: "50s", value: "3" },
              { label: "100s", value: "1" },
            ],
          },
          {
            name: "Deepak Chahar",
            role: "Bowler",
            recentForm: "poor",
            keyStats: [
              { label: "Wickets", value: "7" },
              { label: "Econ", value: "8.9" },
              { label: "Best", value: "3/25" },
              { label: "Avg", value: "32.5" },
            ],
          },
        ],
        strengths: [
          "Experienced batting lineup with strong middle order",
          "Quality spin bowling options",
          "Excellent fielding unit with high standards",
          "Strong leadership and tactical acumen",
        ],
        weaknesses: [
          "Pace bowling department lacks variety",
          "Dependency on top order for runs",
          "Recent form has been inconsistent",
          "Aging squad with fitness concerns",
        ],
      },
      teamB: {
        name: "Mumbai Indians",
        shortName: "MI",
        logo: "/placeholder.svg?height=100&width=100",
        color: "#004BA0",
        recentMatches: [
          { opponent: "RCB", result: "W", score: "195/4 vs 180/8" },
          { opponent: "KKR", result: "W", score: "210/5 vs 180/9" },
          { opponent: "RR", result: "W", score: "200/6 vs 185/8" },
          { opponent: "DC", result: "L", score: "165/9 vs 170/5" },
          { opponent: "PBKS", result: "W", score: "190/4 vs 170/8" },
        ],
        players: [
          {
            name: "Rohit Sharma",
            role: "Batsman",
            recentForm: "good",
            keyStats: [
              { label: "Runs", value: "380" },
              { label: "Strike Rate", value: "145.2" },
              { label: "50s", value: "4" },
              { label: "100s", value: "1" },
            ],
          },
          {
            name: "Jasprit Bumrah",
            role: "Bowler",
            recentForm: "good",
            keyStats: [
              { label: "Wickets", value: "15" },
              { label: "Econ", value: "6.8" },
              { label: "Best", value: "4/20" },
              { label: "Avg", value: "18.2" },
            ],
          },
          {
            name: "Hardik Pandya",
            role: "All-rounder",
            recentForm: "average",
            keyStats: [
              { label: "Runs", value: "210" },
              { label: "Wickets", value: "9" },
              { label: "Econ", value: "8.5" },
              { label: "SR", value: "150.2" },
            ],
          },
          {
            name: "Ishan Kishan",
            role: "Wicketkeeper-Batsman",
            recentForm: "good",
            keyStats: [
              { label: "Runs", value: "295" },
              { label: "Strike Rate", value: "142.5" },
              { label: "50s", value: "3" },
              { label: "Dismissals", value: "10" },
            ],
          },
        ],
        strengths: [
          "Balanced team with quality all-rounders",
          "World-class pace attack led by Bumrah",
          "Power-hitting throughout the batting order",
          "Excellent record at home venue",
        ],
        weaknesses: [
          "Spin bowling options are limited",
          "Middle order can be inconsistent",
          "Fielding standards have dropped recently",
          "Over-reliance on key players",
        ],
      },
    },
    headToHead: {
      total: 35,
      teamAWins: 15,
      teamBWins: 20,
      draws: 0,
      recentMatches: [
        { date: "Mar 10, 2025", venue: "Chepauk, Chennai", result: "MI won by 5 wickets" },
        { date: "Apr 25, 2024", venue: "Wankhede, Mumbai", result: "MI won by 8 wickets" },
        { date: "Mar 15, 2024", venue: "Chepauk, Chennai", result: "CSK won by 20 runs" },
        { date: "May 12, 2023", venue: "Wankhede, Mumbai", result: "MI won by 6 wickets" },
        { date: "Apr 8, 2023", venue: "Chepauk, Chennai", result: "CSK won by 7 wickets" },
      ],
    },
    venueStats: {
      avgFirstInningsScore: 185,
      avgSecondInningsScore: 170,
      chaseSuccessRate: 40,
      pitchType: "Batting friendly, some help for seamers",
      avgWicketsSeam: 6.5,
      avgWicketsSpin: 3.2,
    },
    tossStats: {
      tossWinMatchWinPercentage: 55,
      batFirstWinPercentage: 40,
      fieldFirstWinPercentage: 60,
    },
    advancedMetrics: {
      teamAElo: 1820,
      teamBElo: 1950,
      aiConfidenceScore: 72,
      teamAStrengthIndex: {
        batting: 7.5,
        bowling: 6.8,
        fielding: 8.2,
        experience: 9.0,
        form: 6.5,
      },
      teamBStrengthIndex: {
        batting: 8.2,
        bowling: 8.5,
        fielding: 7.8,
        experience: 8.2,
        form: 8.7,
      },
    },
    predictionAccuracy: {
      lastNMatches: 50,
      accuracyPercentage: 78,
      recentPredictions: [
        { match: "RCB vs KKR", predicted: "RCB", actual: "RCB", correct: true },
        { match: "DC vs PBKS", predicted: "DC", actual: "PBKS", correct: false },
        { match: "RR vs SRH", predicted: "RR", actual: "RR", correct: true },
        { match: "GT vs LSG", predicted: "GT", actual: "GT", correct: true },
        { match: "MI vs CSK", predicted: "MI", actual: "MI", correct: true },
      ],
    },
    keyInsights: [
      "Mumbai Indians have a psychological edge with 4 consecutive wins at Wankhede Stadium against CSK",
      "Jasprit Bumrah has dismissed MS Dhoni 7 times in IPL, making it a key matchup",
      "CSK's spin attack could struggle on this pitch which has favored pace bowlers recently",
      "Mumbai's middle order has been in exceptional form, scoring at 10+ runs per over in the last 5 matches",
      "The toss will be crucial - teams batting second have won 60% of recent matches at this venue",
    ],
    matchScenarios: [
      {
        scenario: "MI Dominant Win",
        probability: 35,
        description: "Mumbai's pace attack restricts CSK under 160, chase completed with 2+ overs to spare",
      },
      {
        scenario: "MI Close Win",
        probability: 33,
        description: "Competitive match with Mumbai chasing in the final over or defending a total successfully",
      },
      {
        scenario: "CSK Upset Win",
        probability: 27,
        description: "CSK spinners dominate middle overs, restricting MI's scoring rate significantly",
      },
      {
        scenario: "Super Over",
        probability: 5,
        description: "Match tied in regulation, decided by a Super Over shootout",
      },
    ],
    whatIfScenarios: [
      {
        id: "toss-bat",
        name: "What if MI wins toss and bats first?",
        description: "Mumbai Indians win the toss and choose to bat first",
        impact: {
          teamAWinProbability: 40,
          teamBWinProbability: 60,
          confidenceChange: -8,
          keyInsight: "MI's win probability decreases as they perform better when chasing at Wankhede",
        },
      },
      {
        id: "toss-field",
        name: "What if CSK wins toss and fields first?",
        description: "Chennai Super Kings win the toss and choose to field first",
        impact: {
          teamAWinProbability: 38,
          teamBWinProbability: 62,
          confidenceChange: -6,
          keyInsight: "CSK's win probability increases slightly as they have a better record chasing at this venue",
        },
      },
      {
        id: "key-player-out",
        name: "What if Rohit Sharma is unavailable?",
        description: "Mumbai Indians' captain and key batsman is ruled out due to injury",
        impact: {
          teamAWinProbability: 48,
          teamBWinProbability: 52,
          confidenceChange: -16,
          keyInsight: "MI's win probability drops significantly without their captain who averages 45 against CSK",
        },
      },
      {
        id: "pitch-spin",
        name: "What if pitch favors spinners?",
        description: "The pitch is dry and expected to assist spin bowlers significantly",
        impact: {
          teamAWinProbability: 55,
          teamBWinProbability: 45,
          confidenceChange: -23,
          keyInsight: "CSK becomes the favorite with their quality spin attack led by Jadeja and Santner",
        },
      },
      {
        id: "weather-dew",
        name: "What if heavy dew is expected?",
        description: "Evening dew is expected to make bowling difficult in the second innings",
        impact: {
          teamAWinProbability: 25,
          teamBWinProbability: 75,
          confidenceChange: +7,
          keyInsight: "MI's win probability increases as they are likely to chase and dew will make it easier",
        },
      },
      {
        id: "dhoni-form",
        name: "What if Dhoni is in peak form?",
        description: "MS Dhoni comes into the match after two consecutive match-winning knocks",
        impact: {
          teamAWinProbability: 45,
          teamBWinProbability: 55,
          confidenceChange: -13,
          keyInsight: "CSK's chances improve with in-form Dhoni who can be devastating in the death overs",
        },
      },
    ],
  }
}

// Function to get modified prediction based on scenario
export function getModifiedPrediction(originalPrediction: PredictionData, scenarioId: string): PredictionData {
  // Find the selected scenario
  const selectedScenario = originalPrediction.whatIfScenarios?.find((scenario) => scenario.id === scenarioId)

  if (!selectedScenario) {
    return originalPrediction
  }

  // Create a deep copy of the original prediction
  const modifiedPrediction = JSON.parse(JSON.stringify(originalPrediction)) as PredictionData

  // Apply the scenario impact
  modifiedPrediction.winProbability = {
    teamA: selectedScenario.impact.teamAWinProbability,
    teamB: selectedScenario.impact.teamBWinProbability,
  }

  // Update confidence
  modifiedPrediction.confidence = Math.max(
    0,
    Math.min(100, originalPrediction.confidence + selectedScenario.impact.confidenceChange),
  )

  // Update predicted winner if probabilities have changed significantly
  if (selectedScenario.impact.teamAWinProbability > selectedScenario.impact.teamBWinProbability) {
    modifiedPrediction.predictedWinner = modifiedPrediction.teamDetails.teamA.name
  } else {
    modifiedPrediction.predictedWinner = modifiedPrediction.teamDetails.teamB.name
  }

  // Update isCloseMatch based on probability difference
  const probabilityDifference = Math.abs(
    selectedScenario.impact.teamAWinProbability - selectedScenario.impact.teamBWinProbability,
  )
  modifiedPrediction.isCloseMatch = probabilityDifference < 15

  // Add the scenario insight to the key insights at the top
  modifiedPrediction.keyInsights = [selectedScenario.impact.keyInsight, ...originalPrediction.keyInsights.slice(0, 4)]

  return modifiedPrediction
}
