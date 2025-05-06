"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Maximize2, Minimize2 } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

interface FullscreenButtonProps {
  matchId: string
  showText?: boolean
  className?: string
  variant?: "default" | "outline" | "ghost"
  size?: "sm" | "default" | "lg" | "icon"
}

export function FullscreenButton({
  matchId,
  showText = false,
  className,
  variant = "outline",
  size = "default",
}: FullscreenButtonProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isKeyboardListenerActive, setIsKeyboardListenerActive] = useState(false)

  // Update fullscreen state when it changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange)
    }
  }, [])

  // Handle keyboard shortcut (F key)
  useEffect(() => {
    if (!isKeyboardListenerActive) return

    const handleKeyDown = (e: KeyboardEvent) => {
      // Skip if user is typing in an input field, textarea, or contentEditable element
      if (
        e.target instanceof HTMLElement &&
        (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.isContentEditable)
      ) {
        return
      }

      if (e.key === "f" || e.key === "F") {
        e.preventDefault()
        toggleFullscreen()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isKeyboardListenerActive, isFullscreen])

  // Activate keyboard listener when component is visible
  useEffect(() => {
    setIsKeyboardListenerActive(true)
    return () => setIsKeyboardListenerActive(false)
  }, [])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`)
      })
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch((err) => {
          console.error(`Error attempting to exit fullscreen: ${err.message}`)
        })
      }
    }
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant={variant}
            size={size}
            onClick={toggleFullscreen}
            className={cn("transition-all", className)}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-4 w-4 mr-2" />
                {showText && "Exit Fullscreen"}
              </>
            ) : (
              <>
                <Maximize2 className="h-4 w-4 mr-2" />
                {showText && "Fullscreen"}
              </>
            )}
            <span className="sr-only md:not-sr-only md:ml-2 text-xs text-muted-foreground">(F)</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Press F to toggle fullscreen mode</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
