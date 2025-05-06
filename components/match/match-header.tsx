"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, Share2, Star } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface MatchHeaderProps {
  match: {
    id: string | number
    team1: {
      name: string
      code: string
      score?: string | null
      overs?: string | null
      logo?: string
    }
    team2: {
      name: string
      code: string
      score?: string | null
      overs?: string | null
      logo?: string
    }
    date: string
    time: string
    venue: string
    tournament: string
    status: string
    result?: string | null
  }
  isSticky?: boolean
  className?: string
}

export function MatchHeader({ match, isSticky = false, className }: MatchHeaderProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  // Check if match is in favorites on component mount
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favoriteMatches") || "[]")
    setIsFavorite(favorites.includes(match.id?.toString()))
  }, [match.id])

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem("favoriteMatches") || "[]")

    if (isFavorite) {
      const updatedFavorites = favorites.filter((id: string) => id !== match.id.toString())
      localStorage.setItem("favoriteMatches", JSON.stringify(updatedFavorites))
    } else {
      favorites.push(match.id.toString())
      localStorage.setItem("favoriteMatches", JSON.stringify(favorites))
    }

    setIsFavorite(!isFavorite)
  }

  const shareMatch = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `${match.team1.name} vs ${match.team2.name} | Cricket Match`,
          text: `Check out the ${match.status === "Completed" ? "results" : "details"} of ${match.team1.name} vs ${match.team2.name} match!`,
          url: window.location.href,
        })
        .catch((error) => console.log("Error sharing", error))
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert("Match link copied to clipboard!")
    }
  }

  return (
    <div
      className={cn(
        "bg-gradient-to-r from-cricket-green-800 to-cricket-green-900 text-white p-4 rounded-lg shadow-md transition-all duration-300",
        isSticky && "sticky top-0 z-50 shadow-lg animate-slideDown rounded-none",
        className,
      )}
    >
      {isSticky ? (
        // Compact layout for sticky header
        <div className="flex flex-row justify-between items-center">
          <div className="flex items-center gap-3">
            <Badge
              className={`
          ${
            match.status === "Scheduled"
              ? "bg-yellow-500"
              : match.status === "Ongoing"
                ? "bg-red-500 animate-pulse"
                : "bg-gray-500"
          }
        `}
            >
              {match.status}
            </Badge>
            <h1 className="text-lg font-bold">
              {match.team1.name} vs {match.team2.name}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {match.team1.score && (
              <div className="text-center">
                <span className="text-base font-bold">{match.team1.score}</span>
                {match.team1.overs && <span className="text-xs ml-1">({match.team1.overs})</span>}
              </div>
            )}

            {match.team2.score && (
              <div className="text-center">
                <span className="text-base font-bold">{match.team2.score}</span>
                {match.team2.overs && <span className="text-xs ml-1">({match.team2.overs})</span>}
              </div>
            )}

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
                onClick={toggleFavorite}
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
              >
                <Star className={cn("h-4 w-4", isFavorite && "fill-yellow-400")} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
                onClick={shareMatch}
                aria-label="Share match"
              >
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        // Original full layout
        <div className="flex flex-col space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <Badge
                className={`
                ${
                  match.status === "Scheduled"
                    ? "bg-yellow-500"
                    : match.status === "Ongoing"
                      ? "bg-red-500 animate-pulse"
                      : "bg-gray-500"
                }
              `}
              >
                {match.status}
              </Badge>
              <h1 className="text-xl sm:text-2xl font-bold mt-2">{match.tournament}</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={toggleFavorite}
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
              >
                <Star className={cn("h-5 w-5", isFavorite && "fill-yellow-400")} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={shareMatch}
                aria-label="Share match"
              >
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 items-center gap-2">
            <div className="col-span-3 flex flex-col items-center sm:items-end">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-2">
                {match.team1?.logo ? (
                  <img
                    src={match.team1.logo || "/placeholder.svg"}
                    alt={`${match.team1.name} logo`}
                    className="w-12 h-12 object-contain"
                  />
                ) : (
                  <span className="text-xl font-bold text-cricket-green-800">{match.team1?.code}</span>
                )}
              </div>
              <h2 className="text-lg font-semibold text-center sm:text-right">{match.team1?.name}</h2>
              {match.team1?.score && (
                <div className="text-center sm:text-right">
                  <span className="text-xl font-bold">{match.team1?.score}</span>
                  {match.team1.overs && <span className="text-sm ml-1">({match.team1?.overs})</span>}
                </div>
              )}
            </div>

            <div className="col-span-1 flex justify-center items-center">
              <div className="text-2xl font-bold">VS</div>
            </div>

            <div className="col-span-3 flex flex-col items-center sm:items-start">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-2">
                {match.team2?.logo ? (
                  <img
                    src={match.team2?.logo || "/placeholder.svg"}
                    alt={`${match.team2?.name} logo`}
                    className="w-12 h-12 object-contain"
                  />
                ) : (
                  <span className="text-xl font-bold text-cricket-green-800">{match.team2?.code}</span>
                )}
              </div>
              <h2 className="text-lg font-semibold text-center sm:text-left">{match.team2?.name}</h2>
              {match.team2?.score && (
                <div className="text-center sm:text-left">
                  <span className="text-xl font-bold">{match.team2?.score}</span>
                  {match.team2?.overs && <span className="text-sm ml-1">({match.team2?.overs})</span>}
                </div>
              )}
            </div>
          </div>

          {match.result && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 p-2 bg-white/10 rounded-md text-center"
            >
              <p className="font-medium">{match.result}</p>
            </motion.div>
          )}

          <div className="flex flex-wrap justify-center gap-4 text-sm mt-2">
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <span>{match.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{match.time}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span>{match.venue}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
