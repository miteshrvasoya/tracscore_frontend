import { fetchData, postData, deleteData } from "./apiService"
import { dummyTournaments } from "@/data/dummyData"

export type Tournament = {
  id: string | number
  name: string
  type: string
  start_date: string
  end_date: string
  location: string
  teams: number
  status: string
  matches?: number
  matchesCompleted?: number
  description?: string
  organizer_name?: string
}

// Helper function to map API response to Tournament type
const mapApiResponseToTournament = (apiResponse: any): Tournament => {
  return {
    id: apiResponse.id,
    name: apiResponse.name,
    type: apiResponse.type,
    start_date: apiResponse.start_date,
    end_date: apiResponse.end_date,
    location: apiResponse.location,
    teams: apiResponse.teams_count,
    status: apiResponse.status,
    matches: apiResponse.matches_count,
    matchesCompleted: apiResponse.matches_completed,
    description: apiResponse.description,
    organizer_name: apiResponse.organizer_name,
  }
}

// Fetch all tournaments with optional filters
export const fetchTournamentsList = async (filters = {}) => {
  try {
    const response = await fetchData("/tournaments/list/status", {status: filters})
    console.log('response: ', response);
    
    if(!response || response.error || Object.keys(response.data).length === 0) {
      // console.error("No tournaments found or error in response:", response)
      // Return dummy data as fallback
      return dummyTournaments
    }

    console.log("Fetched tournaments:", response.data);
    
    const tournaments = response.data.map(mapApiResponseToTournament);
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
    const response = await fetchData("/tournaments", { status: "active" })
    const tournaments = response.map(mapApiResponseToTournament)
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
    const response = await fetchData("/tournaments", { status: "upcoming" })
    const tournaments = response.map(mapApiResponseToTournament)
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
    const response = await fetchData("/tournaments", { status: "completed" })
    const tournaments = response.map(mapApiResponseToTournament)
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
    const response = await fetchData(`/tournaments/${id}`)
    return mapApiResponseToTournament(response)
  } catch (error) {
    console.error(`Error fetching tournament with ID ${id}:`, error)
    // Return dummy tournament as fallback
    return dummyTournaments.find((tournament) => tournament.id.toString() === id.toString()) || null
  }
}

// Create a new tournament
export const createTournament = async (tournamentData: Omit<Tournament, "id">) => {
  console.log('tournamentData: ', tournamentData);
  try {

    console.log("Creating tournament with data:", tournamentData)

    const result = await postData("/tournaments/add", tournamentData)
    return result
  } catch (error) {
    console.error("Error creating tournament:", error)
    throw error
  }
}

// Update a tournament
export const updateTournament = async (id: string | number, updateData: Partial<Tournament>) => {
  try {
    const result = await postData(`/tournaments/${id}`, updateData)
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
