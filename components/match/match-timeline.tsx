"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Circle, Target, Zap, Shield, AlertCircle } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface TimelineEvent {
  id: string
  over: string
  time: string
  type: "boundary" | "wicket" | "milestone" | "review" | "other"
  title: string
  description: string
  team: string
  teamCode: string
  player?: string
  runs?: number
  icon?: React.ReactNode
}

interface MatchTimelineProps {
  events: TimelineEvent[]
  className?: string
}

export function MatchTimeline({ events, className }: MatchTimelineProps) {
  // Filter events by type
  const boundaries = events.filter((event) => event.type === "boundary")
  const wickets = events.filter((event) => event.type === "wicket")
  const milestones = events.filter((event) => event.type === "milestone")
  const reviews = events.filter((event) => event.type === "review")

  const getEventIcon = (type: string) => {
    switch (type) {
      case "boundary":
        return <Zap className="h-5 w-5 text-blue-500" />
      case "wicket":
        return <Target className="h-5 w-5 text-red-500" />
      case "milestone":
        return <Circle className="h-5 w-5 text-green-500" />
      case "review":
        return <AlertCircle className="h-5 w-5 text-orange-500" />
      default:
        return <Shield className="h-5 w-5 text-gray-500" />
    }
  }

  const getEventColor = (type: string) => {
    switch (type) {
      case "boundary":
        return "border-blue-500 bg-blue-50 dark:bg-blue-950"
      case "wicket":
        return "border-red-500 bg-red-50 dark:bg-red-950"
      case "milestone":
        return "border-green-500 bg-green-50 dark:bg-green-950"
      case "review":
        return "border-orange-500 bg-orange-50 dark:bg-orange-950"
      default:
        return "border-gray-300 bg-gray-50 dark:bg-gray-900"
    }
  }

  const TimelineItem = ({ event }: { event: TimelineEvent }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn("relative pl-6 pb-8 border-l-2", getEventColor(event.type))}
    >
      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 bg-card">{getEventIcon(event.type)}</div>
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="text-xs">
          {event.over}
        </Badge>
        <span className="text-xs text-muted-foreground">{event.time}</span>
        <Badge variant="secondary" className="text-xs">
          {event.teamCode}
        </Badge>
      </div>
      <h3 className="text-base font-medium mt-1">{event.title}</h3>
      <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
      {event.player && <p className="text-sm font-medium mt-1">{event.player}</p>}
    </motion.div>
  )

  return (
    <Card className={cn("shadow-md", className)}>
      <CardHeader>
        <CardTitle>Match Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all">
          <TabsList className="mb-4">
            <TabsTrigger value="all">All Events</TabsTrigger>
            <TabsTrigger value="boundaries">Boundaries</TabsTrigger>
            <TabsTrigger value="wickets">Wickets</TabsTrigger>
            <TabsTrigger value="milestones">Milestones</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-2">
            <div className="rounded-md border p-4">
              {events.length > 0 ? (
                <div className="space-y-0">
                  {events.map((event) => (
                    <TimelineItem key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground">No events to display</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="boundaries" className="mt-2">
            <div className="rounded-md border p-4">
              {boundaries.length > 0 ? (
                <div className="space-y-0">
                  {boundaries.map((event) => (
                    <TimelineItem key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground">No boundaries to display</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="wickets" className="mt-2">
            <div className="rounded-md border p-4">
              {wickets.length > 0 ? (
                <div className="space-y-0">
                  {wickets.map((event) => (
                    <TimelineItem key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground">No wickets to display</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="milestones" className="mt-2">
            <div className="rounded-md border p-4">
              {milestones.length > 0 ? (
                <div className="space-y-0">
                  {milestones.map((event) => (
                    <TimelineItem key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground">No milestones to display</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-2">
            <div className="rounded-md border p-4">
              {reviews.length > 0 ? (
                <div className="space-y-0">
                  {reviews.map((event) => (
                    <TimelineItem key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground">No reviews to display</p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
