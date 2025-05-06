"use client"

import { useState, useEffect } from "react"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { TeamFormModal } from "@/components/team/team-form-modal"
import { fetchTeamById } from "@/services/teamService"
import { Skeleton } from "@/components/ui/skeleton"

export default function EditTeamPage({ params }: { params: { id: string } }) {
  const teamId = params.id
  const router = useRouter()
  const [isModalOpen, setIsModalOpen] = useState(true)
  const [teamData, setTeamData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadTeamData = async () => {
      try {
        setIsLoading(true)
        const team = await fetchTeamById(teamId)
        setTeamData(team)
      } catch (error) {
        console.error("Error loading team data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadTeamData()
  }, [teamId])

  const handleCloseModal = () => {
    // Navigate back to team details page when modal is closed
    router.push(`/teams/${teamId}`)
  }

  // In a real app, you would fetch team data based on the ID
  // const [teamData, setTeamData] = useState({
  //   id: teamId,
  //   name: "India",
  //   code: "IND",
  //   description:
  //     "The India men's national cricket team, also known as Team India or the Men in Blue, represents India in men's international cricket. It is governed by the Board of Control for Cricket in India (BCCI) and is a Full Member of the International Cricket Council (ICC) with Test, One Day International (ODI) and Twenty20 International (T20I) status.",
  //   captain: "rohit",
  //   coach: "Rahul Dravid",
  //   homeGround: "Multiple venues across India",
  //   founded: "1932",
  //   website: "https://www.bcci.tv",
  //   colors: "#0070FF",
  //   achievements:
  //     "ICC Cricket World Cup Champions (1983, 2011)\nICC T20 World Cup Champions (2007, 2024)\nICC Champions Trophy Champions (2013)\nICC World Test Championship Runners-up (2021, 2023)",
  // })

  // Mock players data
  // const availablePlayers = [
  //   { id: "rohit", name: "Rohit Sharma", role: "Batsman (Captain)", selected: true },
  //   { id: "virat", name: "Virat Kohli", role: "Batsman", selected: true },
  //   { id: "bumrah", name: "Jasprit Bumrah", role: "Bowler", selected: true },
  //   { id: "rahul", name: "KL Rahul", role: "Batsman/Wicketkeeper", selected: true },
  //   { id: "jadeja", name: "Ravindra Jadeja", role: "All-rounder", selected: true },
  //   { id: "ashwin", name: "Ravichandran Ashwin", role: "All-rounder", selected: true },
  //   { id: "pant", name: "Rishabh Pant", role: "Wicketkeeper/Batsman", selected: true },
  //   { id: "shami", name: "Mohammed Shami", role: "Bowler", selected: true },
  //   { id: "gill", name: "Shubman Gill", role: "Batsman", selected: true },
  //   { id: "siraj", name: "Mohammed Siraj", role: "Bowler", selected: true },
  //   { id: "iyer", name: "Shreyas Iyer", role: "Batsman", selected: true },
  //   { id: "hardik", name: "Hardik Pandya", role: "All-rounder", selected: false },
  //   { id: "surya", name: "Suryakumar Yadav", role: "Batsman", selected: false },
  //   { id: "axar", name: "Axar Patel", role: "All-rounder", selected: false },
  //   { id: "kuldeep", name: "Kuldeep Yadav", role: "Bowler", selected: false },
  // ]

  // const [players, setPlayers] = useState(availablePlayers)

  // const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  //   const { name, value } = e.target
  //   setTeamData({
  //     ...teamData,
  //     [name]: value,
  //   })
  // }

  // const handleSelectChange = (name: string, value: string) => {
  //   setTeamData({
  //     ...teamData,
  //     [name]: value,
  //   })
  // }

  // const togglePlayerSelection = (playerId: string) => {
  //   setPlayers(players.map((player) => (player.id === playerId ? { ...player, selected: !player.selected } : player)))
  // }

  // const handleSaveTeam = () => {
  //   // In a real app, you would submit the team data to your API
  //   console.log("Updated team data:", teamData)
  //   console.log(
  //     "Selected players:",
  //     players.filter((p) => p.selected),
  //   )

  //   // Redirect to teams page or show success message
  //   window.location.href = "/teams"
  // }

  if (isLoading) {
    return <TeamLoadingSkeleton />
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link href={`/teams/${teamId}`} className="flex items-center gap-2">
              <ArrowLeft size={16} />
              Back to Team
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Edit Team</h1>
        </div>
      </div>

      {teamData && <TeamFormModal isOpen={isModalOpen} onClose={handleCloseModal} initialData={teamData} mode="edit" />}
    </div>
  )
}

function TeamLoadingSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Skeleton className="h-9 w-32" />
          <Skeleton className="h-8 w-40" />
        </div>
      </div>
      <div className="space-y-4">
        <Skeleton className="h-64 w-full" />
      </div>
    </div>
  )
}
