import { fetchData, postData, deleteData } from "./apiService"
import { dummyTeams } from "@/data/dummyData"
import { mockPlayers } from "@/mock/player-data"

export type Team = {
  id: string | number
  name: string
  code: string
  players: number | string[]
  captain: string
  coach: string
  tournaments?: number
  wins?: number
  draws?: number
  losses?: number
  type: string
  country?: string
  homeGround?: string
  description?: string
  founded?: string
  colors?: string
  logo?: string
}

// Fetch all teams with optional filters
export const fetchTeams = async (filters = {}) => {
  try {
    // Try to fetch from API first
    const teams = await fetchData("/teams", filters)
    return teams
  } catch (error) {
    console.error("Error fetching teams:", error)

    // Return dummy data as fallback
    return dummyTeams
  }
}

// Fetch international teams
export const fetchInternationalTeams = async () => {
  try {
    const teams = await fetchData("/teams", { type: "International" })
    return teams
  } catch (error) {
    console.error("Error fetching international teams:", error)
    // Return filtered dummy data as fallback
    return dummyTeams.filter((team) => team.type === "International")
  }
}

// Fetch franchise teams
export const fetchFranchiseTeams = async () => {
  try {
    const teams = await fetchData("/teams", { type: "Franchise" })
    return teams
  } catch (error) {
    console.error("Error fetching franchise teams:", error)
    // Return filtered dummy data as fallback
    return dummyTeams.filter((team) => team.type === "Franchise")
  }
}

// Fetch a single team by ID
export const fetchTeamById = async (id: string | number) => {
  try {
    const team = await fetchData(`/teams/${id}`)
    return team
  } catch (error) {
    console.error(`Error fetching team with ID ${id}:`, error)
    // Return dummy team as fallback
    const dummyTeam = dummyTeams.find((team) => team.id.toString() === id.toString())

    // Enhance the dummy team with player data
    if (dummyTeam) {
      // Convert players from number to array of player IDs
      const playerIds = mockPlayers
        .filter((player) => player.team === dummyTeam.name)
        .map((player) => player.id)
        .slice(0, typeof dummyTeam.players === "number" ? dummyTeam.players : 0)

      return {
        ...dummyTeam,
        players: playerIds,
        description: dummyTeam.description || `${dummyTeam.name} is a professional cricket team.`,
        founded: dummyTeam.founded || "1932",
        colors: dummyTeam.colors || "#0070FF",
        homeGround: dummyTeam.homeGround || "mcg",
      }
    }

    return null
  }
}

// Create a new team
export const createTeam = async (teamData: Omit<Team, "id">) => {
  try {
    // Try to submit to API first
    const result = await postData("/teams", teamData)
    return result
  } catch (error) {
    console.error("Error creating team:", error)

    // Mock successful creation
    const newId = `team-${Date.now()}`
    const newTeam = {
      id: newId,
      ...teamData,
      tournaments: 0,
      wins: 0,
      draws: 0,
      losses: 0,
    }

    // In a real app, this would be handled by the backend
    // For now, we'll just return the new team
    return newTeam
  }
}

// Update a team
export const updateTeam = async (id: string | number, updateData: Partial<Team>) => {
  try {
    // Try to submit to API first
    const result = await postData(`/teams/${id}`, updateData)
    return result
  } catch (error) {
    console.error(`Error updating team with ID ${id}:`, error)

    // Mock successful update
    const team = await fetchTeamById(id)
    if (!team) {
      throw new Error(`Team with ID ${id} not found`)
    }

    const updatedTeam = {
      ...team,
      ...updateData,
    }

    // In a real app, this would be handled by the backend
    // For now, we'll just return the updated team
    return updatedTeam
  }
}

// Delete a team
export const deleteTeam = async (id: string | number) => {
  try {
    const result = await deleteData(`/teams/${id}`)
    return result
  } catch (error) {
    console.error(`Error deleting team with ID ${id}:`, error)

    // Mock successful deletion
    return { success: true, message: `Team with ID ${id} deleted successfully` }
  }
}

// Fetch team players
export const fetchTeamPlayers = async (teamId: string | number) => {
  try {
    const players = await fetchData(`/teams/${teamId}/players`)
    return players
  } catch (error) {
    console.error(`Error fetching players for team with ID ${teamId}:`, error)

    // Return mock players as fallback
    const team = await fetchTeamById(teamId)
    if (!team) {
      return []
    }

    return mockPlayers.filter(
      (player) => player.team === team.name || (Array.isArray(team.players) && team.players.includes(player.id)),
    )
  }
}

// Fetch team matches
export const fetchTeamMatches = async (teamId: string | number) => {
  try {
    const matches = await fetchData(`/teams/${teamId}/matches`)
    return matches
  } catch (error) {
    console.error(`Error fetching matches for team with ID ${teamId}:`, error)
    // Return empty array as fallback
    return []
  }
}

// Fetch team tournaments
export const fetchTeamTournaments = async (teamId: string | number) => {
  try {
    const tournaments = await fetchData(`/teams/${teamId}/tournaments`)
    return tournaments
  } catch (error) {
    console.error(`Error fetching tournaments for team with ID ${teamId}:`, error)
    // Return empty array as fallback
    return []
  }
}
