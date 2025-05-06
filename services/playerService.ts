import { fetchData, postData, deleteData } from "./apiService"
import { dummyPlayers } from "@/data/dummyData"
import { searchPlayerByMobile, addNewPlayer } from "@/mock/player-data"

export type Player = {
  id: string | number
  name: string
  fullName: string
  country: string
  countryCode: string
  role: string
  age: number
  dob: string
  battingStyle: string
  bowlingStyle: string
  team: string
  mobile?: string
  isRegistered?: boolean
  stats: {
    matches: number
    runs?: number
    wickets?: number
    average?: number
    strikeRate?: number
    economy?: number
    centuries?: number
    fifties?: number
  }
  image: string
}

// Fetch all players with optional filters
export const fetchPlayers = async (filters = {}) => {
  try {
    const players = await fetchData("/players", filters)
    return players
  } catch (error) {
    console.error("Error fetching players:", error)
    // Return dummy data as fallback
    return dummyPlayers
  }
}

// Fetch batsmen
export const fetchBatsmen = async () => {
  try {
    const players = await fetchData("/players", { role: "Batsman" })
    return players
  } catch (error) {
    console.error("Error fetching batsmen:", error)
    // Return filtered dummy data as fallback
    return dummyPlayers.filter((player) => player.role === "Batsman")
  }
}

// Fetch bowlers
export const fetchBowlers = async () => {
  try {
    const players = await fetchData("/players", { role: "Bowler" })
    return players
  } catch (error) {
    console.error("Error fetching bowlers:", error)
    // Return filtered dummy data as fallback
    return dummyPlayers.filter((player) => player.role === "Bowler")
  }
}

// Fetch all-rounders
export const fetchAllRounders = async () => {
  try {
    const players = await fetchData("/players", { role: "All-rounder" })
    return players
  } catch (error) {
    console.error("Error fetching all-rounders:", error)
    // Return filtered dummy data as fallback
    return dummyPlayers.filter((player) => player.role === "All-rounder")
  }
}

// Fetch a single player by ID
export const fetchPlayerById = async (id: string | number) => {
  try {
    const player = await fetchData(`/players/${id}`)
    return player
  } catch (error) {
    console.error(`Error fetching player with ID ${id}:`, error)
    // Return dummy player as fallback
    return dummyPlayers.find((player) => player.id.toString() === id.toString()) || null
  }
}

// Create a new player
export const createPlayer = async (playerData: Omit<Player, "id">) => {
  try {
    const result = await postData("/players", playerData)
    return result
  } catch (error) {
    console.error("Error creating player:", error)
    throw error
  }
}

// Update a player
export const updatePlayer = async (id: string | number, updateData: Partial<Player>) => {
  try {
    const result = await postData(`/players/${id}`, updateData)
    return result
  } catch (error) {
    console.error(`Error updating player with ID ${id}:`, error)
    throw error
  }
}

// Delete a player
export const deletePlayer = async (id: string | number) => {
  try {
    const result = await deleteData(`/players/${id}`)
    return result
  } catch (error) {
    console.error(`Error deleting player with ID ${id}:`, error)
    throw error
  }
}

// Fetch player stats
export const fetchPlayerStats = async (playerId: string | number) => {
  try {
    const stats = await fetchData(`/players/${playerId}/stats`)
    return stats
  } catch (error) {
    console.error(`Error fetching stats for player with ID ${playerId}:`, error)
    // Return empty object as fallback
    return {}
  }
}

// Fetch player matches
export const fetchPlayerMatches = async (playerId: string | number) => {
  try {
    const matches = await fetchData(`/players/${playerId}/matches`)
    return matches
  } catch (error) {
    console.error(`Error fetching matches for player with ID ${playerId}:`, error)
    // Return empty array as fallback
    return []
  }
}

// Update player profile
export const updatePlayerProfile = async (formData: FormData) => {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || ""
    const response = await fetch(`${apiUrl}/api/players/profile`, {
      method: "POST",
      body: formData,
      credentials: "include",
    })

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`)
    }

    const result = await response.json()
    return result
  } catch (error) {
    console.error("Error updating player profile:", error)
    throw error
  }
}

// Fetch players by team ID
export const fetchPlayersByTeamId = async (teamId: string | number) => {
  try {
    const players = await fetchData(`/teams/${teamId}/players`)
    return players
  } catch (error) {
    console.error(`Error fetching players for team with ID ${teamId}:`, error)
    // Return empty array as fallback
    return []
  }
}

// Search player by mobile number
export const searchPlayerByMobileNumber = async (mobile: string) => {
  try {
    const player = await fetchData(`/players/search`, { mobile })
    return player
  } catch (error) {
    console.error(`Error searching player with mobile ${mobile}:`, error)
    // Use mock data as fallback
    return searchPlayerByMobile(mobile)
  }
}

// Add a new player with mobile number (temporary user)
export const addTemporaryPlayer = async (playerData: any) => {
  try {
    const result = await postData("/players/temporary", playerData)
    return result
  } catch (error) {
    console.error("Error adding temporary player:", error)
    // Use mock data as fallback
    return addNewPlayer(playerData)
  }
}
