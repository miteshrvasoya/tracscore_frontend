"use client"

import { useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

interface Shot {
  angle: number
  distance: number
  runs: number
  ballType: string
}

interface WagonWheelProps {
  playerName: string
  shots: Shot[]
  className?: string
}

export function WagonWheel({ playerName, shots, className }: WagonWheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const heatmapCanvasRef = useRef<HTMLCanvasElement>(null)

  // Draw wagon wheel
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const size = Math.min(canvas.parentElement?.clientWidth || 400, 400)
    canvas.width = size
    canvas.height = size

    const centerX = size / 2
    const centerY = size / 2
    const radius = size * 0.45

    // Clear canvas
    ctx.clearRect(0, 0, size, size)

    // Draw cricket field
    drawCricketField(ctx, centerX, centerY, radius)

    // Draw shots
    shots.forEach((shot) => {
      const shotRadius = (shot.distance / 100) * radius
      const x = centerX + shotRadius * Math.cos((shot.angle * Math.PI) / 180)
      const y = centerY + shotRadius * Math.sin((shot.angle * Math.PI) / 180)

      // Determine color based on runs
      let color
      switch (shot.runs) {
        case 4:
          color = "rgba(59, 130, 246, 0.8)" // Blue for boundaries
          break
        case 6:
          color = "rgba(139, 92, 246, 0.8)" // Purple for sixes
          break
        case 0:
          color = "rgba(156, 163, 175, 0.8)" // Gray for dots
          break
        default:
          color = "rgba(22, 163, 74, 0.8)" // Green for other runs
      }

      // Draw shot
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(x, y)
      ctx.strokeStyle = color
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw circle at end
      ctx.beginPath()
      ctx.arc(x, y, shot.runs === 0 ? 3 : shot.runs + 2, 0, 2 * Math.PI)
      ctx.fillStyle = color
      ctx.fill()
    })

    // Draw legend
    drawLegend(ctx, size)
  }, [shots])

  // Draw heatmap
  useEffect(() => {
    const canvas = heatmapCanvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const size = Math.min(canvas.parentElement?.clientWidth || 400, 400)
    canvas.width = size
    canvas.height = size

    const centerX = size / 2
    const centerY = size / 2
    const radius = size * 0.45

    // Clear canvas
    ctx.clearRect(0, 0, size, size)

    // Draw cricket field
    drawCricketField(ctx, centerX, centerY, radius)

    // Create heatmap data
    const heatmapData = createHeatmapData(shots, size, centerX, centerY, radius)

    // Draw heatmap
    drawHeatmap(ctx, heatmapData, size)
  }, [shots])

  // Helper function to draw cricket field
  const drawCricketField = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, radius: number) => {
    // Draw outer circle (boundary)
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
    ctx.strokeStyle = "#888"
    ctx.lineWidth = 2
    ctx.stroke()

    // Draw inner circle (30 yard)
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius * 0.6, 0, 2 * Math.PI)
    ctx.strokeStyle = "#aaa"
    ctx.lineWidth = 1
    ctx.stroke()

    // Draw pitch
    ctx.beginPath()
    ctx.rect(centerX - 10, centerY - 30, 20, 60)
    ctx.fillStyle = "#d4a76a"
    ctx.fill()
    ctx.strokeStyle = "#b38e5d"
    ctx.stroke()

    // Draw compass directions
    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"]
    directions.forEach((dir, i) => {
      const angle = (i * 45 * Math.PI) / 180
      const x = centerX + (radius + 15) * Math.cos(angle)
      const y = centerY + (radius + 15) * Math.sin(angle)

      ctx.fillStyle = "#666"
      ctx.font = "12px sans-serif"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(dir, x, y)
    })

    // Draw sectors
    for (let i = 0; i < 8; i++) {
      const angle = (i * 45 * Math.PI) / 180
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle))
      ctx.strokeStyle = "#ddd"
      ctx.lineWidth = 1
      ctx.stroke()
    }
  }

  // Helper function to draw legend
  const drawLegend = (ctx: CanvasRenderingContext2D, size: number) => {
    const legendItems = [
      { label: "Dot Ball", color: "rgba(156, 163, 175, 0.8)" },
      { label: "Runs", color: "rgba(22, 163, 74, 0.8)" },
      { label: "Boundary", color: "rgba(59, 130, 246, 0.8)" },
      { label: "Six", color: "rgba(139, 92, 246, 0.8)" },
    ]

    const legendX = 10
    let legendY = size - 10 - legendItems.length * 20

    legendItems.forEach((item) => {
      // Draw color box
      ctx.fillStyle = item.color
      ctx.fillRect(legendX, legendY, 15, 15)

      // Draw label
      ctx.fillStyle = "#333"
      ctx.font = "12px sans-serif"
      ctx.textAlign = "left"
      ctx.textBaseline = "middle"
      ctx.fillText(item.label, legendX + 20, legendY + 7.5)

      legendY += 20
    })
  }

  // Helper function to create heatmap data
  const createHeatmapData = (shots: Shot[], size: number, centerX: number, centerY: number, radius: number) => {
    // Create a 2D grid for the heatmap
    const gridSize = 20
    const cellSize = size / gridSize
    const grid: number[][] = Array(gridSize)
      .fill(0)
      .map(() => Array(gridSize).fill(0))

    // Populate grid with shot data
    shots.forEach((shot) => {
      const shotRadius = (shot.distance / 100) * radius
      const x = centerX + shotRadius * Math.cos((shot.angle * Math.PI) / 180)
      const y = centerY + shotRadius * Math.sin((shot.angle * Math.PI) / 180)

      // Convert to grid coordinates
      const gridX = Math.floor(x / cellSize)
      const gridY = Math.floor(y / cellSize)

      // Ensure coordinates are within grid bounds
      if (gridX >= 0 && gridX < gridSize && gridY >= 0 && gridY < gridSize) {
        grid[gridY][gridX] += shot.runs > 0 ? shot.runs : 1
      }
    })

    return grid
  }

  // Helper function to draw heatmap
  const drawHeatmap = (ctx: CanvasRenderingContext2D, heatmapData: number[][], size: number) => {
    const gridSize = heatmapData.length
    const cellSize = size / gridSize

    // Find max value for normalization
    let maxValue = 0
    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        maxValue = Math.max(maxValue, heatmapData[y][x])
      }
    }

    // Draw heatmap cells
    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        const value = heatmapData[y][x]
        if (value > 0) {
          const intensity = value / maxValue
          const alpha = 0.2 + intensity * 0.8

          // Use a color gradient from blue to red
          const r = Math.floor(255 * intensity)
          const g = Math.floor(100 * (1 - intensity))
          const b = Math.floor(255 * (1 - intensity))

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`
          ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize)
        }
      }
    }
  }

  return (
    <Card className={cn("shadow-md", className)}>
      <CardHeader>
        <CardTitle>{playerName}'s Shot Analysis</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="wagon-wheel">
          <TabsList className="mb-4">
            <TabsTrigger value="wagon-wheel">Wagon Wheel</TabsTrigger>
            <TabsTrigger value="heatmap">Shot Heatmap</TabsTrigger>
          </TabsList>

          <TabsContent value="wagon-wheel">
            <div className="flex justify-center">
              <canvas ref={canvasRef} className="max-w-full" />
            </div>
            <div className="mt-4 text-sm text-muted-foreground text-center">
              <p>Shot distribution showing where {playerName} scored runs</p>
              <p className="mt-2">
                <span className="inline-block w-3 h-3 rounded-full bg-blue-500 mr-1"></span> Boundaries:{" "}
                {shots.filter((s) => s.runs === 4).length}
                <span className="inline-block w-3 h-3 rounded-full bg-purple-500 mx-1 ml-3"></span> Sixes:{" "}
                {shots.filter((s) => s.runs === 6).length}
              </p>
            </div>
          </TabsContent>

          <TabsContent value="heatmap">
            <div className="flex justify-center">
              <canvas ref={heatmapCanvasRef} className="max-w-full" />
            </div>
            <div className="mt-4 text-sm text-muted-foreground text-center">
              <p>Heat map showing {playerName}'s scoring zones</p>
              <div className="flex justify-center items-center mt-2">
                <div className="w-32 h-4 bg-gradient-to-r from-blue-500 to-red-500 rounded"></div>
                <span className="ml-2 text-xs">Scoring Intensity</span>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
