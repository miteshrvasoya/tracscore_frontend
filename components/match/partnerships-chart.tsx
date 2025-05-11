"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Chart, Line } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js"
import { cn } from "@/lib/utils"

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler)

interface Partnership {
  players: string[]
  runs: number
  balls: number
  runRate: number
  startOver: string
  endOver: string
}

interface PartnershipChartProps {
  partnershipsData: any
  className?: string
}

export function PartnershipsChart({ partnershipsData, className }: PartnershipChartProps) {
  const teamOptions = Object.keys(partnershipsData["1"]).map((teamId) => ({
    id: teamId,
    name: partnershipsData["1"][teamId].teamDetails.name,
  }))

  const [selectedTeamId, setSelectedTeamId] = useState<string>(teamOptions[0]?.id || "")

  const handleTeamChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedTeamId(event.target.value)
  }

  const teamData = partnershipsData["1"][selectedTeamId]

  if (!teamData) {
    return (
      <Card className={cn("shadow-md", className)}>
        <CardHeader>
          <CardTitle>Select a Team</CardTitle>
        </CardHeader>
        <CardContent>
          <select
            value={selectedTeamId}
            onChange={handleTeamChange}
            className="border rounded px-2 py-1"
          >
            <option value="" disabled>
              Select a team
            </option>
            {teamOptions.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name}
              </option>
            ))}
          </select>
          {!selectedTeamId && <p className="mt-4">Please select a team to view partnerships.</p>}
        </CardContent>
      </Card>
    )
  }

  const { teamDetails, partnerships } = teamData

  // Extract data for chart
  const labels = partnerships.map((id: any, i: any) => `${i + 1}${getOrdinalSuffix(i + 1)} wicket`)
  const runsData = partnerships.map((p: any) => p.runs)
  const ballsData = partnerships.map((p: any) => p.balls)

  // Calculate cumulative runs
  const cumulativeRuns = runsData.reduce((acc: any, runs: any, i: any) => {
    if (i === 0) return [runs]
    return [...acc, acc[i - 1] + runs]
  }, [] as number[])

  const data = {
    labels,
    datasets: [
      {
        label: "Partnership Runs",
        data: runsData,
        backgroundColor: "rgba(22, 163, 74, 0.5)",
        borderColor: "rgba(22, 163, 74, 1)",
        borderWidth: 2,
        type: "bar" as const,
        yAxisID: "y",
      },
      {
        label: "Cumulative Score",
        data: cumulativeRuns,
        borderColor: "rgba(59, 130, 246, 1)",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        borderWidth: 2,
        type: "line" as const,
        fill: false,
        tension: 0.4,
        yAxisID: "y",
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index" as const,
      intersect: false,
    },
    plugins: {
      legend: {
        position: "top" as const,
      },
      tooltip: {
        callbacks: {
          afterLabel: (context: any) => {
            const index = context.dataIndex
            const partnership = partnerships[index]
            return [
              `Players: ${partnership.players.join(" & ")}`,
              `Balls: ${partnership.balls}`,
              `Run Rate: ${partnership.runRate.toFixed(2)}`,
              `Overs: ${partnership.startOver} - ${partnership.endOver}`,
            ]
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Runs",
        },
      },
    },
  }

  return (
    <Card className={cn("shadow-md", className)}>
      <CardHeader>
        <CardTitle>
          <select
            value={selectedTeamId}
            onChange={handleTeamChange}
            className="border rounded px-2 py-1 mr-2"
          >
            <option value="" disabled>
              Select a team
            </option>
            {teamOptions.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name}
              </option>
            ))}
          </select>
          <img src={teamDetails.logo} alt={teamDetails.name} className="inline-block h-6 w-6 mr-2" />
          {teamDetails.name} Partnerships
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <Chart type="bar" data={data} options={options} />
        </div>
        <div className="mt-6 space-y-4">
          <h3 className="font-medium text-lg">Partnership Details</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-2">Wicket</th>
                  <th className="text-left py-2 px-2">Batters</th>
                  <th className="text-right py-2 px-2">Runs</th>
                  <th className="text-right py-2 px-2">Balls</th>
                  <th className="text-right py-2 px-2">Run Rate</th>
                  <th className="text-right py-2 px-2">Overs</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {partnerships.map((partnership: any, index: number) => (
                  <tr key={index} className="hover:bg-muted/50 transition-colors">
                    <td className="py-2 px-2">
                      {index + 1}
                      {getOrdinalSuffix(index + 1)}
                    </td>
                    <td className="py-2 px-2 font-medium">{partnership.players.join(" & ")}</td>
                    <td className="py-2 px-2 text-right">{partnership.runs}</td>
                    <td className="py-2 px-2 text-right">{partnership.balls}</td>
                    <td className="py-2 px-2 text-right">{partnership.runRate.toFixed(2)}</td>
                    <td className="py-2 px-2 text-right">
                      {partnership.startOver} - {partnership.endOver}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Helper function to get ordinal suffix
function getOrdinalSuffix(num: number): string {
  const j = num % 10
  const k = num % 100
  if (j === 1 && k !== 11) {
    return "st"
  }
  if (j === 2 && k !== 12) {
    return "nd"
  }
  if (j === 3 && k !== 13) {
    return "rd"
  }
  return "th"
}
