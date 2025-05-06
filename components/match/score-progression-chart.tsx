"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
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

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler)

interface ScoreProgressionChartProps {
  teamName: string
  overs: string[]
  runs: number[]
  wickets: number[]
  className?: string
}

export function ScoreProgressionChart({ teamName, overs, runs, wickets, className }: ScoreProgressionChartProps) {
  const chartRef = useRef<ChartJS>(null)

  // Create gradient for the chart
  useEffect(() => {
    const chart = chartRef.current
    if (!chart) return

    const ctx = chart.ctx
    const gradient = ctx.createLinearGradient(0, 0, 0, 400)
    gradient.addColorStop(0, "rgba(22, 163, 74, 0.4)")
    gradient.addColorStop(1, "rgba(22, 163, 74, 0)")

    // Update chart data with new gradient
    if (chart.data.datasets && chart.data.datasets.length > 0) {
      chart.data.datasets[0].backgroundColor = gradient
      chart.update()
    }
  }, [])

  // Mark wickets on the chart
  const wicketPoints = wickets
    .map((wicket, index) => {
      if (wicket > 0) {
        return {
          x: overs[index],
          y: runs[index],
          wickets: wicket,
        }
      }
      return null
    })
    .filter(Boolean)

  const data = {
    labels: overs,
    datasets: [
      {
        label: `${teamName} Score`,
        data: runs,
        borderColor: "rgb(22, 163, 74)",
        backgroundColor: "rgba(22, 163, 74, 0.2)",
        tension: 0.3,
        fill: true,
        pointRadius: 3,
        pointBackgroundColor: "rgb(22, 163, 74)",
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "top" as const,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const dataIndex = context.dataIndex
            const wicketCount = wickets[dataIndex]
            let label = `Score: ${runs[dataIndex]}`

            if (wicketCount > 0) {
              label += ` (${wicketCount} wicket${wicketCount > 1 ? "s" : ""})`
            }

            return label
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Overs",
        },
        grid: {
          display: false,
        },
      },
      y: {
        title: {
          display: true,
          text: "Runs",
        },
        beginAtZero: true,
      },
    },
  }

  return (
    <Card className={className}>
      <CardContent className="p-4">
        <div className="h-64">
          <Line ref={chartRef} data={data} options={options} />
        </div>
      </CardContent>
    </Card>
  )
}
