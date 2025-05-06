import { fetchData, postData, deleteData } from "./apiService"
import { dummyTournaments } from "@/data/dummyData"

export type Tournament = {
  id: string | number
  name: string
  type: string
  startDate: string
  endDate: string
  location: string
  teams: number
  status: string
  matches?: number
  matchesCompleted?: number
  description?: string
}

// Fetch all tournaments with optional filters
export const fetchTournaments = async (filters = {}) => {
  try {
    const tournaments = await fetchData("/tournaments", filters)
    return tournaments
  } catch (error) {
    console.error("Error fetching tournaments:", error)
    // Return dummy data as fallback
    return dummyTournaments
  }
}

// Fetch active tournaments
export const fetchActiveTournaments = async () => {
  try {
    const tournaments = await fetchData("/tournaments", { status: "active" })
    return tournaments
  } catch (error) {
    console.error("Error fetching active tournaments:", error)
    // Return filtered dummy data as fallback
    return dummyTournaments.filter((tournament) => tournament.status === "Active")
  }
}

// Fetch upcoming tournaments
export const fetchUpcomingTournaments = async () => {
  try {
    const tournaments = await fetchData("/tournaments", { status: "upcoming" })
    return tournaments
  } catch (error) {
    console.error("Error fetching upcoming tournaments:", error)
    // Return filtered dummy data as fallback
    return dummyTournaments.filter((tournament) => tournament.status === "Upcoming")
  }
}

// Fetch completed tournaments
export const fetchCompletedTournaments = async () => {
  try {
    const tournaments = await fetchData("/tournaments", { status: "completed" })
    return tournaments
  } catch (error) {
    console.error("Error fetching completed tournaments:", error)
    // Return filtered dummy data as fallback
    return dummyTournaments.filter((tournament) => tournament.status === "Completed")
  }
}

// Fetch a single tournament by ID
export const fetchTournamentById = async (id: string | number) => {
  try {
    const tournament = await fetchData(`/tournaments/${id}`)
    return tournament
  } catch (error) {
    console.error(`Error fetching tournament with ID ${id}:`, error)
    // Return dummy tournament as fallback
    return dummyTournaments.find((tournament) => tournament.id.toString() === id.toString()) || null
  }
}

// Create a new tournament
export const createTournament = async (tournamentData: Omit<Tournament, "id">) => {
  try {
    const result = await postData("/tournaments", tournamentData)
    return result
  } catch (error) {
    console.error("Error creating tournament:", error)
    throw error
  }
}

// Update a tournament
export const updateTournament = async (id: string | number, updateData: Partial<Tournament>) => {
  try {
    const result = await updateData(`/tournaments/${id}`, updateData)
    return result
  } catch (error) {
    console.error(`Error updating tournament with ID ${id}:`, error)
    throw error
  }
}

// Delete a tournament
export const deleteTournament = async (id: string | number) => {
  try {
    const result = await deleteData(`/tournaments/${id}`)
    return result
  } catch (error) {
    console.error(`Error deleting tournament with ID ${id}:`, error)
    throw error
  }
}

// Fetch tournament matches
export const fetchTournamentMatches = async (tournamentId: string | number) => {
  try {
    const matches = await fetchData(`/tournaments/${tournamentId}/matches`)
    return matches
  } catch (error) {
    console.error(`Error fetching matches for tournament with ID ${tournamentId}:`, error)
    // Return empty array as fallback
    return []
  }
}

// Fetch tournament teams
export const fetchTournamentTeams = async (tournamentId: string | number) => {
  try {
    const teams = await fetchData(`/tournaments/${tournamentId}/teams`)
    return teams
  } catch (error) {
    console.error(`Error fetching teams for tournament with ID ${tournamentId}:`, error)
    // Return empty array as fallback
    return []
  }
}

// Fetch tournament standings
export const fetchTournamentStandings = async (tournamentId: string | number) => {
  try {
    const standings = await fetchData(`/tournaments/${tournamentId}/standings`)
    return standings
  } catch (error) {
    console.error(`Error fetching standings for tournament with ID ${tournamentId}:`, error)
    // Return empty array as fallback
    return []
  }
}
