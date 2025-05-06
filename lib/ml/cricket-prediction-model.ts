import * as tf from "@tensorflow/tfjs-node"
import type { Match } from "@/services/matchService"
import type { Team } from "@/services/teamService"
import type { Player } from "@/services/playerService"

// Define the feature set for our prediction model
interface MatchFeatures {
  // Team features
  teamARecentWinRate: number
  teamBRecentWinRate: number
  teamAHomeAdvantage: number
  teamAHeadToHeadWinRate: number

  // Player features
  teamABattingStrength: number
  teamBBattingStrength: number
  teamABowlingStrength: number
  teamBBowlingStrength: number

  // Venue features
  venueBatFirstWinRate: number

  // Toss features
  teamAWonToss: number
  tossDecisionBat: number

  // Weather features (if available)
  isRainy: number
  humidity: number

  // Other contextual features
  isKnockout: number
  tournamentStage: number // 0-1 normalized value representing stage of tournament
}

// Model class for cricket match prediction
export class CricketPredictionModel {
  private model: tf.LayersModel | null = null
  private isModelLoaded = false
  private readonly modelPath: string = process.env.ML_MODEL_PATH || "./models/cricket-prediction-model"

  constructor() {
    this.initModel()
  }

  // Initialize the model - either load existing or create new
  private async initModel(): Promise<void> {
    try {
      // Try to load existing model
      this.model = await tf.loadLayersModel(`file://${this.modelPath}/model.json`)
      this.isModelLoaded = true
      console.log("Cricket prediction model loaded successfully")
    } catch (error) {
      console.log("No existing model found, creating a new one")
      this.model = this.createModel()
      this.isModelLoaded = true
    }
  }

  // Create a new model architecture
  private createModel(): tf.LayersModel {
    const model = tf.sequential()

    // Input layer - matches our feature count
    model.add(
      tf.layers.dense({
        units: 32,
        activation: "relu",
        inputShape: [Object.keys(this.getEmptyFeatures()).length],
      }),
    )

    // Hidden layers
    model.add(
      tf.layers.dense({
        units: 16,
        activation: "relu",
      }),
    )

    model.add(tf.layers.dropout({ rate: 0.2 }))

    model.add(
      tf.layers.dense({
        units: 8,
        activation: "relu",
      }),
    )

    // Output layer - probability of team A winning
    model.add(
      tf.layers.dense({
        units: 1,
        activation: "sigmoid",
      }),
    )

    // Compile the model
    model.compile({
      optimizer: tf.train.adam(0.001),
      loss: "binaryCrossentropy",
      metrics: ["accuracy"],
    })

    return model
  }

  // Get empty feature set (for reference)
  private getEmptyFeatures(): MatchFeatures {
    return {
      teamARecentWinRate: 0,
      teamBRecentWinRate: 0,
      teamAHomeAdvantage: 0,
      teamAHeadToHeadWinRate: 0,
      teamABattingStrength: 0,
      teamBBattingStrength: 0,
      teamABowlingStrength: 0,
      teamBBowlingStrength: 0,
      venueBatFirstWinRate: 0,
      teamAWonToss: 0,
      tossDecisionBat: 0,
      isRainy: 0,
      humidity: 0,
      isKnockout: 0,
      tournamentStage: 0,
    }
  }

  // Extract features from match data
  public async extractFeatures(
    match: Match,
    teamA: Team,
    teamB: Team,
    teamAPlayers: Player[],
    teamBPlayers: Player[],
    venueStats: any,
    headToHead: any,
    weatherData: any = null,
  ): Promise<MatchFeatures> {
    // Calculate team A's recent win rate (last 5 matches)
    const teamARecentMatches = await this.getRecentMatches(teamA.id, 5)
    const teamAWins = teamARecentMatches.filter((m) => this.didTeamWin(m, teamA.id)).length
    const teamARecentWinRate = teamAWins / teamARecentMatches.length

    // Calculate team B's recent win rate (last 5 matches)
    const teamBRecentMatches = await this.getRecentMatches(teamB.id, 5)
    const teamBWins = teamBRecentMatches.filter((m) => this.didTeamWin(m, teamB.id)).length
    const teamBRecentWinRate = teamBWins / teamBRecentMatches.length

    // Calculate home advantage (1 if team A is home team, 0 otherwise)
    const teamAHomeAdvantage = this.isHomeTeam(match, teamA.id) ? 1 : 0

    // Calculate head-to-head win rate for team A
    const teamAHeadToHeadWins = headToHead.teamAWins || 0
    const totalHeadToHeadMatches = headToHead.total || 1 // Avoid division by zero
    const teamAHeadToHeadWinRate = teamAHeadToHeadWins / totalHeadToHeadMatches

    // Calculate batting and bowling strengths based on player stats
    const teamABattingStrength = this.calculateTeamBattingStrength(teamAPlayers)
    const teamBBattingStrength = this.calculateTeamBattingStrength(teamBPlayers)
    const teamABowlingStrength = this.calculateTeamBowlingStrength(teamAPlayers)
    const teamBBowlingStrength = this.calculateTeamBowlingStrength(teamBPlayers)

    // Venue stats
    const venueBatFirstWinRate = venueStats?.batFirstWinPercentage / 100 || 0.5

    // Toss information
    const teamAWonToss = match.tossWinner === teamA.name ? 1 : 0
    const tossDecisionBat = match.tossDecision === "bat" ? 1 : 0

    // Weather data (if available)
    const isRainy = weatherData?.isRainy ? 1 : 0
    const humidity = weatherData?.humidity ? weatherData.humidity / 100 : 0.5

    // Match context
    const isKnockout = match.isKnockout ? 1 : 0
    const tournamentStage = match.tournamentStage ? match.tournamentStage / 10 : 0.5

    return {
      teamARecentWinRate,
      teamBRecentWinRate,
      teamAHomeAdvantage,
      teamAHeadToHeadWinRate,
      teamABattingStrength,
      teamBBattingStrength,
      teamABowlingStrength,
      teamBBowlingStrength,
      venueBatFirstWinRate,
      teamAWonToss,
      tossDecisionBat,
      isRainy,
      humidity,
      isKnockout,
      tournamentStage,
    }
  }

  // Helper method to get recent matches for a team
  private async getRecentMatches(teamId: string | number, count: number): Promise<Match[]> {
    // In a real implementation, this would fetch from the database
    // For now, return an empty array
    return []
  }

  // Helper method to determine if a team won a match
  private didTeamWin(match: Match, teamId: string | number): boolean {
    // In a real implementation, this would check the match result
    // For now, return a random boolean
    return Math.random() > 0.5
  }

  // Helper method to determine if a team is the home team
  private isHomeTeam(match: Match, teamId: string | number): boolean {
    // In a real implementation, this would check if the match is at the team's home venue
    // For now, return a random boolean
    return Math.random() > 0.5
  }

  // Calculate team batting strength based on player stats
  private calculateTeamBattingStrength(players: Player[]): number {
    if (!players || players.length === 0) return 0.5

    // Calculate average batting stats (simplified)
    const battingPlayers = players.filter(
      (p) => p.role === "Batsman" || p.role === "All-rounder" || p.role === "Wicketkeeper-Batsman",
    )

    if (battingPlayers.length === 0) return 0.5

    // In a real implementation, this would use actual batting stats
    // For now, return a random value between 0.4 and 0.8
    return 0.4 + Math.random() * 0.4
  }

  // Calculate team bowling strength based on player stats
  private calculateTeamBowlingStrength(players: Player[]): number {
    if (!players || players.length === 0) return 0.5

    // Calculate average bowling stats (simplified)
    const bowlingPlayers = players.filter((p) => p.role === "Bowler" || p.role === "All-rounder")

    if (bowlingPlayers.length === 0) return 0.5

    // In a real implementation, this would use actual bowling stats
    // For now, return a random value between 0.4 and 0.8
    return 0.4 + Math.random() * 0.4
  }

  // Train the model with historical data
  public async trainModel(trainingData: any[], epochs = 50): Promise<tf.History> {
    if (!this.isModelLoaded || !this.model) {
      throw new Error("Model not initialized")
    }

    // Convert training data to tensors
    const features = trainingData.map((d) => Object.values(d.features))
    const labels = trainingData.map((d) => (d.teamAWon ? 1 : 0))

    const xs = tf.tensor2d(features)
    const ys = tf.tensor2d(labels, [labels.length, 1])

    // Train the model
    const history = await this.model.fit(xs, ys, {
      epochs,
      batchSize: 32,
      validationSplit: 0.2,
      callbacks: {
        onEpochEnd: (epoch, logs) => {
          console.log(`Epoch ${epoch}: loss = ${logs?.loss}, accuracy = ${logs?.acc}`)
        },
      },
    })

    // Save the model
    await this.saveModel()

    // Clean up tensors
    xs.dispose()
    ys.dispose()

    return history
  }

  // Save the model to disk
  private async saveModel(): Promise<void> {
    if (!this.model) return

    try {
      await this.model.save(`file://${this.modelPath}`)
      console.log("Model saved successfully")
    } catch (error) {
      console.error("Error saving model:", error)
    }
  }

  // Make a prediction for a match
  public async predictMatch(features: MatchFeatures): Promise<{
    teamAWinProbability: number
    teamBWinProbability: number
    confidence: number
    isCloseMatch: boolean
  }> {
    if (!this.isModelLoaded || !this.model) {
      await this.initModel()
      if (!this.model) {
        throw new Error("Failed to initialize model")
      }
    }

    // Convert features to tensor
    const featureValues = Object.values(features)
    const xs = tf.tensor2d([featureValues])

    // Make prediction
    const prediction = this.model.predict(xs) as tf.Tensor
    const teamAWinProbability = (await prediction.data())[0]
    const teamBWinProbability = 1 - teamAWinProbability

    // Calculate confidence (how far from 0.5 the prediction is)
    const confidence = Math.abs(teamAWinProbability - 0.5) * 2 * 100

    // Determine if it's a close match (less than 15% difference)
    const isCloseMatch = Math.abs(teamAWinProbability - teamBWinProbability) < 0.15

    // Clean up tensors
    xs.dispose()
    prediction.dispose()

    return {
      teamAWinProbability: Math.round(teamAWinProbability * 100),
      teamBWinProbability: Math.round(teamBWinProbability * 100),
      confidence: Math.round(confidence),
      isCloseMatch,
    }
  }

  // Generate key factors that influenced the prediction
  public generateKeyFactors(features: MatchFeatures, prediction: any): Record<string, string> {
    const keyFactors: Record<string, string> = {}

    // Team form
    if (features.teamARecentWinRate > features.teamBRecentWinRate) {
      keyFactors.teamForm = `Team A has a better recent form with a ${Math.round(features.teamARecentWinRate * 100)}% win rate in their last 5 matches.`
    } else {
      keyFactors.teamForm = `Team B has a better recent form with a ${Math.round((1 - features.teamBRecentWinRate) * 100)}% win rate in their last 5 matches.`
    }

    // Player strength
    if (
      features.teamABattingStrength + features.teamABowlingStrength >
      features.teamBBattingStrength + features.teamBBowlingStrength
    ) {
      keyFactors.playerForm = `Team A has stronger overall player form, particularly in ${features.teamABattingStrength > features.teamABowlingStrength ? "batting" : "bowling"}.`
    } else {
      keyFactors.playerForm = `Team B has stronger overall player form, particularly in ${features.teamBBattingStrength > features.teamBBowlingStrength ? "batting" : "bowling"}.`
    }

    // Head-to-head
    if (features.teamAHeadToHeadWinRate > 0.5) {
      keyFactors.headToHead = `Team A has a historical advantage with a ${Math.round(features.teamAHeadToHeadWinRate * 100)}% win rate in head-to-head matches.`
    } else {
      keyFactors.headToHead = `Team B has a historical advantage with a ${Math.round((1 - features.teamAHeadToHeadWinRate) * 100)}% win rate in head-to-head matches.`
    }

    // Venue stats
    if (features.venueBatFirstWinRate > 0.55) {
      keyFactors.venueStats = `Teams batting first have a ${Math.round(features.venueBatFirstWinRate * 100)}% win rate at this venue.`
    } else if (features.venueBatFirstWinRate < 0.45) {
      keyFactors.venueStats = `Teams batting second have a ${Math.round((1 - features.venueBatFirstWinRate) * 100)}% win rate at this venue.`
    } else {
      keyFactors.venueStats = `The venue doesn't show a significant advantage for batting first or second.`
    }

    // Toss impact
    if (features.teamAWonToss === 1) {
      keyFactors.tossImpact = `Team A won the toss and chose to ${features.tossDecisionBat === 1 ? "bat" : "field"} first.`
    } else {
      keyFactors.tossImpact = `Team B won the toss and chose to ${features.tossDecisionBat === 1 ? "bat" : "field"} first.`
    }

    return keyFactors
  }
}

// Export a singleton instance
export const cricketPredictionModel = new CricketPredictionModel()
