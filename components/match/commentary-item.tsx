"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Circle, Target, Zap, Shield, AlertCircle } from "lucide-react"

interface CommentaryItemProps {
  over: string
  bowler: string
  batter: string
  text: string
  isHighlight?: boolean
  ballType?: "boundary" | "wicket" | "dot" | "run" | "extra" | "review"
  isNew?: boolean
  className?: string
}

export function CommentaryItem({
  over,
  bowler,
  batter,
  text,
  isHighlight = false,
  ballType = "run",
  isNew = false,
  className,
}: CommentaryItemProps) {
  const getBallIcon = () => {
    switch (ballType.toLocaleLowerCase()) {
      case "boundary":
        return <Zap className="h-4 w-4 text-blue-500" />
      case "wicket":
        return <Target className="h-4 w-4 text-red-500" />
      case "dot":
        return <Circle className="h-4 w-4 text-gray-500" />
      case "extra":
        return <Shield className="h-4 w-4 text-yellow-500" />
      case "review":
        return <AlertCircle className="h-4 w-4 text-orange-500" />
      default:
        return <Circle className="h-4 w-4 text-green-500" />
    }
  }

  const getBorderColor = () => {
    switch (ballType.toLocaleLowerCase()) {
      case "boundary":
        return "border-blue-500"
      case "wicket":
        return "border-red-500"
      case "dot":
        return "border-gray-500"
      case "extra":
        return "border-yellow-500"
      case "review":
        return "border-orange-500"
      default:
        return "border-green-500"
    }
  }

  const getBackgroundColor = () => {
    switch (ballType.toLocaleLowerCase()) {
      case "boundary":
        return "bg-blue-500/5"
      case "wicket":
        return "bg-red-500/5"
      case "review":
        return "bg-orange-500/5"
      default:
        return ""
    }
  }

  return (
    <motion.div
      initial={isNew ? { opacity: 0, y: 20, x: -5 } : { opacity: 1, y: 0, x: 0 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.4, type: "spring" }}
      className={cn(
        "border-l-4 pl-4 py-2 mb-3 rounded-r transition-colors",
        getBorderColor(),
        getBackgroundColor(),
        isHighlight && "bg-accent/20",
        isNew && "animate-pulse",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        {getBallIcon()}
        <p className="text-sm text-muted-foreground">
          <span className="font-medium">{over}</span> • {bowler} to {batter}
        </p>
      </div>
      <p className={cn("mt-1", isHighlight && "font-medium")}>{text}</p>
    </motion.div>
  )
}
