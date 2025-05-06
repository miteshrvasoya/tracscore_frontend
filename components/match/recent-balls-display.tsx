"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface BallProps {
  value: string
  description?: string
}

interface RecentBallsDisplayProps {
  balls: BallProps[]
  className?: string
  animationSpeed?: "slow" | "normal" | "fast"
}

export function RecentBallsDisplay({ balls, className, animationSpeed = "normal" }: RecentBallsDisplayProps) {
  const [visibleBalls, setVisibleBalls] = useState<BallProps[]>([])
  const [newBallIndex, setNewBallIndex] = useState<number | null>(null)

  // Calculate animation delay based on speed
  const getAnimationDelay = () => {
    switch (animationSpeed) {
      case "slow":
        return 500
      case "fast":
        return 150
      default:
        return 300
    }
  }

  // Animate balls appearing one by one
  useEffect(() => {
    setVisibleBalls([])
    const timeout = setTimeout(() => {
      const addBall = (index: number) => {
        if (index >= balls.length) return
        setVisibleBalls((prev) => [...prev, balls[index]])
        setNewBallIndex(index)
        setTimeout(() => {
          setNewBallIndex(null)
          setTimeout(() => addBall(index + 1), getAnimationDelay() / 2)
        }, getAnimationDelay())
      }
      addBall(0)
    }, 500)

    return () => clearTimeout(timeout)
  }, [balls, animationSpeed])

  const getBallColor = (value: string) => {
    if (value === "W") return "bg-red-500 text-white"
    if (value === "4") return "bg-blue-500 text-white"
    if (value === "6") return "bg-purple-500 text-white"
    if (value === "0") return "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
    if (value === "WD" || value === "NB") return "bg-yellow-500 text-white"
    if (value === "R") return "bg-orange-500 text-white" // Review
    return "bg-green-500 text-white"
  }

  return (
    <div className={cn("flex items-center justify-center gap-2 py-4", className)}>
      <AnimatePresence>
        {visibleBalls.map((ball, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0, rotate: -180 }}
            animate={{
              scale: 1,
              rotate: 0,
              boxShadow: newBallIndex === index ? "0 0 15px rgba(255, 255, 255, 0.5)" : "none",
            }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
              duration: 0.5,
            }}
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-md transition-all",
              getBallColor(ball.value),
              newBallIndex === index && "ring-2 ring-white ring-opacity-70",
            )}
            title={ball.description}
          >
            {ball.value}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
