import type * as React from "react"

import { cn } from "@/lib/utils"

const chartContainerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

interface ChartContainerProps {
  children: React.ReactNode
  className?: string
}

export function ChartContainer({ children, className }: ChartContainerProps) {
  return (
    <div className={cn("relative rounded-md border bg-card text-card-foreground shadow-sm", className)}>{children}</div>
  )
}

interface ChartBarsProps {
  data: { name: string; value: number }[]
}

export function ChartBars({ data }: ChartBarsProps) {
  return (
    <div className="flex items-center justify-center">
      {data.map((item) => (
        <div key={item.name} className="flex flex-col items-center">
          <div className="bg-primary h-24 w-4 rounded-md" style={{ height: `${item.value}%` }} />
          <p className="text-sm text-muted-foreground">{item.name}</p>
        </div>
      ))}
    </div>
  )
}

interface ChartTooltipProps {
  label: string
  value: number
}

export function ChartTooltip({ label, value }: ChartTooltipProps) {
  return (
    <div>
      <p className="font-semibold">{label}</p>
      <p className="text-muted-foreground">Value: {value}</p>
    </div>
  )
}
