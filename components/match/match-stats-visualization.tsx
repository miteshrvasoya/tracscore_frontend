"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bar } from "react-chartjs-2"
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js"

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

interface MatchStatsVisualizationProps {
  team1: {
    name: string
    code: string
    color: string
    runRate: number
    boundaryPercentage: number
    dotBallPercentage: number
    wicketsTaken?: number
    economyRate?: number
  }
  team2: {
    name: string
    code: string
    color: string
    runRate: number
    boundaryPercentage: number
    dotBallPercentage: number
    wicketsTaken?: number
    economyRate?: number
  }
  className?: string
}

export function MatchStatsVisualization({ team1, team2, className }: MatchStatsVisualizationProps) {
  const [activeTab, setActiveTab] = useState("batting")

  const battingData = {
    labels: ["Run Rate", "Boundary %", "Dot Ball %"],
    datasets: [
      {
        label: team1.name,
        data: [team1.runRate, team1.boundaryPercentage, team1.dotBallPercentage],
        backgroundColor: team1.color || "rgba(22, 163, 74, 0.6)",
        borderColor: team1.color || "rgba(22, 163, 74, 1)",
        borderWidth: 1,
      },
      {
        label: team2.name,
        data: [team2.runRate, team2.boundaryPercentage, team2.dotBallPercentage],
        backgroundColor: team2.color || "rgba(59, 130, 246, 0.6)",
        borderColor: team2.color || "rgba(59, 130, 246, 1)",
        borderWidth: 1,
      },
    ],
  }

  const bowlingData = {
    labels: ["Economy Rate", "Wickets Taken", "Dot Ball %"],
    datasets: [
      {
        label: team1.name,
        data: [team1.economyRate || 0, team1.wicketsTaken || 0, team1.dotBallPercentage],
        backgroundColor: team1.color || "rgba(22, 163, 74, 0.6)",
        borderColor: team1.color || "rgba(22, 163, 74, 1)",
        borderWidth: 1,
      },
      {
        label: team2.name,
        data: [team2.economyRate || 0, team2.wicketsTaken || 0, team2.dotBallPercentage],
        backgroundColor: team2.color || "rgba(59, 130, 246, 0.6)",
        borderColor: team2.color || "rgba(59, 130, 246, 1)",
        borderWidth: 1,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Team Performance Comparison</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-4">
            <TabsTrigger value="batting">Batting</TabsTrigger>
            <TabsTrigger value="bowling">Bowling</TabsTrigger>
          </TabsList>
          <TabsContent value="batting">
            <div className="h-64">
              <Bar data={battingData} options={options} />
            </div>
          </TabsContent>
          <TabsContent value="bowling">
            <div className="h-64">
              <Bar data={bowlingData} options={options} />
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
