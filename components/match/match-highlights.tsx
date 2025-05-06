"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Share2 } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface Highlight {
  id: string
  title: string
  description: string
  type: "boundary" | "wicket" | "milestone" | "over" | "partnership"
  team: string
  teamCode: string
  over?: string
  player?: string
  videoUrl?: string
  thumbnail?: string
}

interface MatchHighlightsProps {
  highlights: Highlight[]
  className?: string
}

export function MatchHighlights({ highlights, className }: MatchHighlightsProps) {
  // Filter highlights by type
  const boundaries = highlights.filter((h) => h.type === "boundary")
  const wickets = highlights.filter((h) => h.type === "wicket")
  const milestones = highlights.filter((h) => h.type === "milestone")
  const overs = highlights.filter((h) => h.type === "over")
  const partnerships = highlights.filter((h) => h.type === "partnership")

  const shareHighlight = (highlight: Highlight) => {
    if (navigator.share) {
      navigator
        .share({
          title: highlight.title,
          text: highlight.description,
          url: window.location.href + `?highlight=${highlight.id}`,
        })
        .catch((error) => console.log("Error sharing", error))
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(window.location.href + `?highlight=${highlight.id}`)
      alert("Highlight link copied to clipboard!")
    }
  }

  const HighlightCard = ({ highlight }: { highlight: Highlight }) => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="relative aspect-video bg-muted">
        {highlight.thumbnail ? (
          <img
            src={highlight.thumbnail || "/placeholder.svg"}
            alt={highlight.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
            <span className="text-white font-bold text-lg">{highlight.teamCode}</span>
          </div>
        )}
        <Button
          variant="secondary"
          size="icon"
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/80 hover:bg-white"
          aria-label="Play highlight"
        >
          <Play className="h-6 w-6" />
        </Button>
      </div>
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <Badge
            variant="outline"
            className={cn(
              highlight.type === "boundary" && "border-blue-500 text-blue-600",
              highlight.type === "wicket" && "border-red-500 text-red-600",
              highlight.type === "milestone" && "border-green-500 text-green-600",
              highlight.type === "over" && "border-purple-500 text-purple-600",
              highlight.type === "partnership" && "border-amber-500 text-amber-600",
            )}
          >
            {highlight.type.charAt(0).toUpperCase() + highlight.type.slice(1)}
          </Badge>
          <Badge variant="secondary" className="text-xs">
            {highlight.teamCode}
          </Badge>
        </div>
        <h3 className="font-medium text-base line-clamp-1">{highlight.title}</h3>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{highlight.description}</p>
        {highlight.over && <p className="text-xs mt-2">Over: {highlight.over}</p>}
        <div className="flex justify-end mt-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => shareHighlight(highlight)}
            aria-label="Share highlight"
          >
            <Share2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  )

  return (
    <Card className={cn("shadow-md", className)}>
      <CardHeader>
        <CardTitle>Match Highlights</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all">
          <TabsList className="mb-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="boundaries">Boundaries</TabsTrigger>
            <TabsTrigger value="wickets">Wickets</TabsTrigger>
            <TabsTrigger value="milestones">Milestones</TabsTrigger>
            <TabsTrigger value="overs">Key Overs</TabsTrigger>
            <TabsTrigger value="partnerships">Partnerships</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {highlights.map((highlight) => (
                <HighlightCard key={highlight.id} highlight={highlight} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="boundaries">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {boundaries.map((highlight) => (
                <HighlightCard key={highlight.id} highlight={highlight} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="wickets">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {wickets.map((highlight) => (
                <HighlightCard key={highlight.id} highlight={highlight} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="milestones">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {milestones.map((highlight) => (
                <HighlightCard key={highlight.id} highlight={highlight} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="overs">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {overs.map((highlight) => (
                <HighlightCard key={highlight.id} highlight={highlight} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="partnerships">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {partnerships.map((highlight) => (
                <HighlightCard key={highlight.id} highlight={highlight} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
