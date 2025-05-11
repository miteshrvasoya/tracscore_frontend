import { fetchData, postData, deleteData } from "./apiService"
import { dummyMatches } from "@/data/dummyData"

export type Match = {
  id: string | number
  team1: {
    name: string
    code: string
    score?: string | null
    overs?: string | null
  }
  team2: {
    name: string
    code: string
    score?: string | null
    overs?: string | null
  }
  date: string
  time: string
  venue: string
  tournament: string
  status: string
  result?: string | null
}

// Fetch all matches with optional filters
export const fetchMatches = async (filters = {}) => {
  try {
    const matches = await fetchData("/matches", filters)
    return matches
  } catch (error) {
    console.error("Error fetching matches:", error)
    // Return dummy data as fallback
    return dummyMatches
  }
}

// Fetch live matches
export const fetchLiveMatches = async () => {
  try {
    const matches = await fetchData(`/matches/list/status`, { status: "live" })
    return matches
  } catch (error) {
    console.error("Error fetching live matches:", error)
    // Return filtered dummy data as fallback
    return dummyMatches.filter((match) => match.status === "Ongoing" || match.status === "Live")
  }
}

// Fetch upcoming matches
export const fetchUpcomingMatches = async () => {
  try {
    const matches = await fetchData(`/matches/list/status`, { status: "upcoming" })
    return matches
  } catch (error) {
    console.error("Error fetching upcoming matches:", error)
    // Return filtered dummy data as fallback
    return dummyMatches.filter((match) => match.status === "Scheduled" || match.status === "Upcoming")
  }
}

// Fetch completed matches
export const fetchCompletedMatches = async () => {
  try {
    const matches = await fetchData(`/matches/list/status`, { status: "completed" })
    return matches
  } catch (error) {
    console.error("Error fetching completed matches:", error)
    // Return filtered dummy data as fallback
    return dummyMatches.filter((match) => match.status === "Completed")
  }
}

// Fetch a single match by ID
export const fetchMatchById = async (id: string | number) => {
  try {
    const match = await fetchData(`/matches/${id}`)
    return match
  } catch (error) {
    console.error(`Error fetching match with ID ${id}:`, error)
    // Return dummy match as fallback
    return dummyMatches.find((match) => match.id.toString() === id.toString()) || null
  }
}

// Create a new match
export const createMatch = async (matchData: Omit<Match, "id">) => {
  try {
    const result = await postData("/matches", matchData)
    return result
  } catch (error) {
    console.error("Error creating match:", error)
    throw error
  }
}

// Update a match (score, status, etc.)
export const updateMatch = async (id: string | number, matchUpdate: Partial<Match>) => {
  try {
    const result = await updateData(`/matches/${id}`, matchUpdate)
    return result
  } catch (error) {
    console.error(`Error updating match with ID ${id}:`, error)
    throw error
  }
}

// Update match score (ball-by-ball)
export const updateMatchScore = async (id: string | number, ballData: any) => {
  try {
    const result = await postData(`/matches/${id}/score`, ballData)
    return result
  } catch (error) {
    console.error(`Error updating score for match with ID ${id}:`, error)
    throw error
  }
}

// Delete a match
export const deleteMatch = async (id: string | number) => {
  try {
    const result = await deleteData(`/matches/${id}`)
    return result
  } catch (error) {
    console.error(`Error deleting match with ID ${id}:`, error)
    throw error
  }
}

// Fetch scorecard for a match by ID
export const fetchScorecardByMatchId = async (id: string | number) => {
  try {
    const scorecard = await fetchData(`/matches/${id}/scorecard`)
    return scorecard
  } catch (error) {
    console.error(`Error fetching scorecard for match with ID ${id}:`, error)
    // Optionally return null or dummy data as fallback
    return null
  }
}
export const fetchCommentaryByMatchId = async (id: string | number) => {
  try {
    const commentary = await fetchData(`/matches/${id}/commentary`)
    return commentary
  } catch (error) {
    console.error(`Error fetching commentary for match with ID ${id}:`, error)
    return null
  }
}

export const fetchPartnershipsByMatchId = async (id: string | number) => {
  try {
    const partnerships = await fetchData(`/matches/${id}/partnerships`)
    return partnerships
  } catch (error) {
    console.error(`Error fetching partnerships for match with ID ${id}:`, error)
    return null
  }
}

export const fetchWagonWheelByMatchId = async (id: string | number) => {
  try {
    const wagonWheel = await fetchData(`/matches/${id}/wagon-wheel`)
    return wagonWheel
  } catch (error) {
    console.error(`Error fetching wagon wheel for match with ID ${id}:`, error)
    return null
  }
}

export const fetchTimelineByMatchId = async (id: string | number) => {
  try {
    const timeline = await fetchData(`/matches/${id}/timeline`)
    return timeline
  } catch (error) {
    console.error(`Error fetching timeline for match with ID ${id}:`, error)
    return null
  }
}

export const fetchHighlightsByMatchId = async (id: string | number) => {
  try {
    const highlights = await fetchData(`/matches/${id}/highlights`)
    return highlights
  } catch (error) {
    console.error(`Error fetching highlights for match with ID ${id}:`, error)
    return null
  }
}

export const fetchPerformersByMatchId = async (id: string | number) => {
  try {
    const performers = await fetchData(`/matches/${id}/performers`)
    return performers
  } catch (error) {
    console.error(`Error fetching performers for match with ID ${id}:`, error)
    return null
  }
}

export const fetchInsightsByMatchId = async (id: string | number) => {
  try {
    const insights = await fetchData(`/matches/${id}/insights`)
    return insights
  } catch (error) {
    console.error(`Error fetching insights for match with ID ${id}:`, error)
    return null
  }
}

export const fetchComparisonByMatchId = async (id: string | number) => {
  try {
    const comparison = await fetchData(`/matches/${id}/comparison`)
    return comparison
  } catch (error) {
    console.error(`Error fetching comparison for match with ID ${id}:`, error)
    return null
  }
}

export const fetchPollsByMatchId = async (id: string | number) => {
  try {
    const polls = await fetchData(`/matches/${id}/polls`)
    return polls
  } catch (error) {
    console.error(`Error fetching polls for match with ID ${id}:`, error)
    return null
  }
}

export const fetchFantasyPointsByMatchId = async (id: string | number) => {
  try {
    const fantasyPoints = await fetchData(`/matches/${id}/fantasy-points`)
    return fantasyPoints
  } catch (error) {
    console.error(`Error fetching fantasy points for match with ID ${id}:`, error)
    return null
  }
}
// Generic PUT/PATCH request for updating data
async function updateData<T = any>(url: string, data: Partial<T>) {
  try {
    const response = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      throw new Error(`Failed to update data at ${url}: ${response.statusText}`)
    }
    return await response.json()
  } catch (error) {
    console.error("updateData error:", error)
    throw error
  }
}
