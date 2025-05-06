"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Line } from "react-chartjs-2"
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

interface InningsData {
  team: string
  teamCode: string
  color: string
  overs: string[]
  runs: number[]
  wickets: number[]
  runRate: number[]
}

interface InningsComparisonProps {
  innings1: InningsData
  innings2: InningsData
  className?: string
}

export function InningsComparison({ innings1, innings2, className }: InningsComparisonProps) {
  // Prepare data for run comparison chart
  const runsData = {
    labels: innings1.overs,
    datasets: [
      {
        label: `${innings1.team} Runs`,
        data: innings1.runs,
        borderColor: innings1.color || "rgba(22, 163, 74, 1)",
        backgroundColor: innings1.color || "rgba(22, 163, 74, 0.1)",
        fill: false,
        tension: 0.3,
        borderWidth: 2,
      },
      {
        label: `${innings2.team} Runs`,
        data: innings2.runs,
        borderColor: innings2.color || "rgba(59, 130, 246, 1)",
        backgroundColor: innings2.color || "rgba(59, 130, 246, 0.1)",
        fill: false,
        tension: 0.3,
        borderWidth: 2,
      },
    ],
  }

  // Prepare data for wickets comparison chart
  const wicketsData = {
    labels: innings1.overs,
    datasets: [
      {
        label: `${innings1.team} Wickets`,
        data: innings1.wickets.map((_, index) => {
          return innings1.wickets.slice(0, index + 1).reduce((sum, val) => sum + val, 0)
        }),
        borderColor: innings1.color || "rgba(22, 163, 74, 1)",
        backgroundColor: innings1.color || "rgba(22, 163, 74, 0.1)",
        fill: false,
        tension: 0.3,
        borderWidth: 2,
        stepped: true,
      },
      {
        label: `${innings2.team} Wickets`,
        data: innings2.wickets.map((_, index) => {
          return innings2.wickets.slice(0, index + 1).reduce((sum, val) => sum + val, 0)
        }),
        borderColor: innings2.color || "rgba(59, 130, 246, 1)",
        backgroundColor: innings2.color || "rgba(59, 130, 246, 0.1)",
        fill: false,
        tension: 0.3,
        borderWidth: 2,
        stepped: true,
      },
    ],
  }

  // Prepare data for run rate comparison chart
  const runRateData = {
    labels: innings1.overs,
    datasets: [
      {
        label: `${innings1.team} Run Rate`,
        data: innings1.runRate,
        borderColor: innings1.color || "rgba(22, 163, 74, 1)",
        backgroundColor: innings1.color || "rgba(22, 163, 74, 0.1)",
        fill: false,
        tension: 0.3,
        borderWidth: 2,
      },
      {
        label: `${innings2.team} Run Rate`,
        data: innings2.runRate,
        borderColor: innings2.color || "rgba(59, 130, 246, 1)",
        backgroundColor: innings2.color || "rgba(59, 130, 246, 0.1)",
        fill: false,
        tension: 0.3,
        borderWidth: 2,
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
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  }

  return (
    <Card className={cn("shadow-md", className)}>
      <CardHeader>
        <CardTitle>Innings Comparison</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium mb-3 text-center">Runs Progression</h3>
            <div className="h-64">
              <Line data={runsData} options={options} />
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-3 text-center">Wickets Progression</h3>
            <div className="h-64">
              <Line data={wicketsData} options={{ ...options, scales: { y: { beginAtZero: true, max: 10 } } }} />
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-medium mb-3 text-center">Run Rate Comparison</h3>
          <div className="h-64">
            <Line data={runRateData} options={options} />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border rounded-lg p-4">
            <h3 className="font-medium mb-3 flex items-center gap-2">
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                {innings1.teamCode}
              </Badge>
              Key Stats
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div className="border rounded p-2 text-center">
                <p className="text-sm text-muted-foreground">Highest Over</p>
                <p className="text-lg font-bold">
                  {Math.max(...innings1.runs.map((r, i) => (i > 0 ? r - innings1.runs[i - 1] : r)))} runs
                </p>
              </div>
              <div className="border rounded p-2 text-center">
                <p className="text-sm text-muted-foreground">Dot Balls %</p>
                <p className="text-lg font-bold">42%</p>
              </div>
              <div className="border rounded p-2 text-center">
                <p className="text-sm text-muted-foreground">Boundaries</p>
                <p className="text-lg font-bold">24</p>
              </div>
              <div className="border rounded p-2 text-center">
                <p className="text-sm text-muted-foreground">Avg. Run Rate</p>
                <p className="text-lg font-bold">
                  {(innings1.runRate.reduce((sum, val) => sum + val, 0) / innings1.runRate.length).toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-medium mb-3 flex items-center gap-2">
              <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                {innings2.teamCode}
              </Badge>
              Key Stats
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div className="border rounded p-2 text-center">
                <p className="text-sm text-muted-foreground">Highest Over</p>
                <p className="text-lg font-bold">
                  {Math.max(...innings2.runs.map((r, i) => (i > 0 ? r - innings2.runs[i - 1] : r)))} runs
                </p>
              </div>
              <div className="border rounded p-2 text-center">
                <p className="text-sm text-muted-foreground">Dot Balls %</p>
                <p className="text-lg font-bold">38%</p>
              </div>
              <div className="border rounded p-2 text-center">
                <p className="text-sm text-muted-foreground">Boundaries</p>
                <p className="text-lg font-bold">18</p>
              </div>
              <div className="border rounded p-2 text-center">
                <p className="text-sm text-muted-foreground">Avg. Run Rate</p>
                <p className="text-lg font-bold">
                  {(innings2.runRate.reduce((sum, val) => sum + val, 0) / innings2.runRate.length).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
