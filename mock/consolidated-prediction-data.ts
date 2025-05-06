import {
  mockPlayerMatchups,
  mockCoachSuggestions,
  mockPlayerForms,
  mockPitchInsight,
  mockGamePlan,
  mockOpponentWeakness,
  mockStrategySimulation,
} from "./advanced-prediction-data"

export const getConsolidatedPredictionData = (matchId: string) => {
  // This would normally fetch from an API based on matchId
  // For now, we'll return mock data
  return {
    matchId,
    matchTitle: "India vs Australia",
    venue: "Wankhede Stadium, Mumbai",
    date: "April 20, 2023",
    matchType: "T20 International",
    tossWinner: "India",
    tossDecision: "bat",
    predictedWinner: "India",
    confidence: 65,
    isCloseMatch: true,
    winProbability: {
      teamA: 65,
      teamB: 35,
    },
    keyFactors: {
      teamForm: "India has won 8 of their last 10 T20Is",
      playerForm: "Virat Kohli averaging 56.2 in last 5 matches",
      headToHead: "India leads 14-10 in T20Is against Australia",
      venueStats: "Teams batting first win 60% of matches at this venue",
      tossImpact: "Toss winners have 55% win rate at this venue",
    },
    teamDetails: {
      teamA: {
        name: "India",
        shortName: "IND",
        logo: "/placeholder.svg?height=100&width=100",
        color: "#0070FF",
        recentMatches: [
          { opponent: "Australia", result: "W", score: "180/5 vs 176/7" },
          { opponent: "England", result: "W", score: "192/3 vs 188/8" },
          { opponent: "South Africa", result: "L", score: "165/8 vs 170/4" },
          { opponent: "New Zealand", result: "W", score: "175/6 vs 162/9" },
          { opponent: "Sri Lanka", result: "W", score: "183/5 vs 160/6" },
        ],
        players: [
          {
            name: "Virat Kohli",
            role: "Batsman",
            recentForm: "good",
            keyStats: [
              { label: "Avg", value: "56.2" },
              { label: "SR", value: "145.8" },
              { label: "50s", value: "3" },
              { label: "HS", value: "82" },
            ],
          },
          {
            name: "Rohit Sharma",
            role: "Batsman",
            recentForm: "good",
            keyStats: [
              { label: "Avg", value: "48.5" },
              { label: "SR", value: "152.3" },
              { label: "50s", value: "2" },
              { label: "HS", value: "76" },
            ],
          },
          {
            name: "Jasprit Bumrah",
            role: "Bowler",
            recentForm: "excellent",
            keyStats: [
              { label: "Wkts", value: "12" },
              { label: "Econ", value: "6.2" },
              { label: "Avg", value: "15.8" },
              { label: "SR", value: "15.3" },
            ],
          },
        ],
        strengths: [
          "Strong top-order batting lineup",
          "Quality pace attack with variety",
          "Experienced spin options for middle overs",
          "Good record at this venue (7-2)",
        ],
        weaknesses: [
          "Middle order can be vulnerable under pressure",
          "Death bowling sometimes leaks runs",
          "Fielding can be inconsistent",
        ],
      },
      teamB: {
        name: "Australia",
        shortName: "AUS",
        logo: "/placeholder.svg?height=100&width=100",
        color: "#FFCD00",
        recentMatches: [
          { opponent: "India", result: "L", score: "176/7 vs 180/5" },
          { opponent: "England", result: "W", score: "195/5 vs 185/8" },
          { opponent: "South Africa", result: "W", score: "182/4 vs 175/7" },
          { opponent: "New Zealand", result: "W", score: "168/6 vs 156/9" },
          { opponent: "West Indies", result: "L", score: "155/9 vs 160/6" },
        ],
        players: [
          {
            name: "David Warner",
            role: "Batsman",
            recentForm: "good",
            keyStats: [
              { label: "Avg", value: "42.5" },
              { label: "SR", value: "148.6" },
              { label: "50s", value: "2" },
              { label: "HS", value: "75" },
            ],
          },
          {
            name: "Mitchell Starc",
            role: "Bowler",
            recentForm: "average",
            keyStats: [
              { label: "Wkts", value: "8" },
              { label: "Econ", value: "8.2" },
              { label: "Avg", value: "22.5" },
              { label: "SR", value: "16.5" },
            ],
          },
          {
            name: "Glenn Maxwell",
            role: "All-rounder",
            recentForm: "good",
            keyStats: [
              { label: "Avg", value: "35.2" },
              { label: "SR", value: "165.3" },
              { label: "Wkts", value: "6" },
              { label: "Econ", value: "7.8" },
            ],
          },
        ],
        strengths: [
          "Powerful batting lineup with depth",
          "Quality pace attack",
          "Strong fielding unit",
          "Good record in pressure situations",
        ],
        weaknesses: [
          "Can struggle against quality spin",
          "Middle overs batting can slow down",
          "Death bowling sometimes predictable",
        ],
      },
    },
    headToHead: {
      total: 24,
      teamAWins: 14,
      teamBWins: 10,
      draws: 0,
      recentMatches: [
        {
          date: "March 15, 2023",
          venue: "Sydney Cricket Ground",
          result: "India won by 4 wickets",
        },
        {
          date: "February 28, 2023",
          venue: "Melbourne Cricket Ground",
          result: "Australia won by 6 runs",
        },
        {
          date: "February 25, 2023",
          venue: "Adelaide Oval",
          result: "India won by 8 wickets",
        },
        {
          date: "January 10, 2023",
          venue: "Narendra Modi Stadium",
          result: "India won by 5 wickets",
        },
        {
          date: "January 7, 2023",
          venue: "M. Chinnaswamy Stadium",
          result: "Australia won by 3 wickets",
        },
      ],
    },
    venueStats: {
      avgFirstInningsScore: 176,
      avgSecondInningsScore: 162,
      chaseSuccessRate: 40,
      pitchType: "Batting friendly, some help for seamers",
      avgWicketsSeam: 6.5,
      avgWicketsSpin: 3.2,
    },
    tossStats: {
      tossWinMatchWinPercentage: 55,
      batFirstWinPercentage: 60,
      fieldFirstWinPercentage: 40,
    },
    advancedMetrics: {
      teamAElo: 1850,
      teamBElo: 1780,
      aiConfidenceScore: 72,
      teamAStrengthIndex: {
        batting: 8.5,
        bowling: 8.2,
        fielding: 7.8,
        experience: 8.7,
        form: 8.3,
      },
      teamBStrengthIndex: {
        batting: 8.2,
        bowling: 7.9,
        fielding: 8.5,
        experience: 8.3,
        form: 7.8,
      },
    },
    predictionAccuracy: {
      lastNMatches: 20,
      accuracyPercentage: 75,
      recentPredictions: [
        {
          match: "IND vs ENG",
          predicted: "India",
          actual: "India",
          correct: true,
        },
        {
          match: "AUS vs SA",
          predicted: "Australia",
          actual: "Australia",
          correct: true,
        },
        {
          match: "IND vs SA",
          predicted: "India",
          actual: "South Africa",
          correct: false,
        },
        {
          match: "AUS vs ENG",
          predicted: "Australia",
          actual: "Australia",
          correct: true,
        },
        {
          match: "IND vs NZ",
          predicted: "India",
          actual: "India",
          correct: true,
        },
      ],
    },
    keyInsights: [
      "India's top order has been in excellent form, averaging 52.3 in the powerplay",
      "Australia's middle order has struggled against spin, with a collective average of 24.5",
      "The pitch at Wankhede tends to favor batsmen, with an average first innings score of 176",
      "India has a strong record at this venue, winning 7 out of 9 matches",
      "Toss will be crucial, with teams batting first winning 60% of matches at this venue",
    ],
    matchScenarios: [
      {
        scenario: "India bats first and scores 180+",
        probability: 65,
        description:
          "With India's strong batting lineup and Australia's recent bowling struggles, India has a high chance of posting a big total if batting first.",
      },
      {
        scenario: "Australia restricts India under 160",
        probability: 35,
        description:
          "If Australia's pace bowlers can exploit early morning conditions, they could restrict India to a below-par score.",
      },
      {
        scenario: "Match goes to the last over",
        probability: 55,
        description:
          "Given the closely matched teams and the venue's history, there's a good chance of a tight finish.",
      },
      {
        scenario: "A century is scored",
        probability: 25,
        description:
          "With quality batsmen on both sides and a batting-friendly pitch, there's a possibility of a century.",
      },
    ],
    // Additional data for new components
    playerMatchups: mockPlayerMatchups,
    coachSuggestions: mockCoachSuggestions,
    playerForms: mockPlayerForms,
    pitchInsight: mockPitchInsight,
    gamePlan: mockGamePlan,
    opponentWeakness: mockOpponentWeakness,
    strategySimulation: mockStrategySimulation,
    // New data for enhancements
    momentumTracker: {
      recentMatches: [
        {
          match: "IND vs ENG",
          overs: [1, 5, 10, 15, 20],
          probabilities: [50, 55, 65, 70, 75],
        },
        {
          match: "IND vs SA",
          overs: [1, 5, 10, 15, 20],
          probabilities: [50, 45, 40, 35, 30],
        },
        {
          match: "IND vs NZ",
          overs: [1, 5, 10, 15, 20],
          probabilities: [50, 60, 55, 65, 70],
        },
      ],
    },
    topXFactors: [
      {
        player: "Virat Kohli",
        team: "India",
        impactScore: 9.2,
        reason: "Averages 65.3 in successful chases",
      },
      {
        player: "Jasprit Bumrah",
        team: "India",
        impactScore: 8.9,
        reason: "Economy of 6.2 in death overs",
      },
      {
        player: "Glenn Maxwell",
        team: "Australia",
        impactScore: 8.7,
        reason: "Strike rate of 175.2 in the last 5 overs",
      },
      {
        player: "Mitchell Starc",
        team: "Australia",
        impactScore: 8.5,
        reason: "10 wickets in the powerplay in last 8 matches",
      },
    ],
    tossAdvantage: {
      overall: 55,
      batFirst: 60,
      bowlFirst: 40,
      dayMatches: {
        batFirst: 65,
        bowlFirst: 35,
      },
      nightMatches: {
        batFirst: 45,
        bowlFirst: 55,
      },
    },
    crowdSentiment: {
      teamA: 65, // India
      teamB: 35, // Australia
      trending: "teamA", // Which team is gaining support
      factors: ["Home advantage for India", "Recent form favoring India", "Star players in good form"],
    },
    alertCards: [
      {
        type: "warning",
        message: "David Warner has never scored a fifty at Wankhede Stadium",
        impact: "high",
      },
      {
        type: "info",
        message: "India has never lost defending 180+ at this venue",
        impact: "medium",
      },
      {
        type: "danger",
        message: "Australia's win rate drops to 30% when losing 2+ wickets in the powerplay",
        impact: "high",
      },
      {
        type: "success",
        message: "Virat Kohli averages 72.5 against Australia in T20Is",
        impact: "medium",
      },
    ],
  }
}
