import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface LoaderProps {
  size?: "default" | "sm" | "lg" | "xl"
  className?: string
  text?: string
}

export function Loader({ size = "default", className, text }: LoaderProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    default: "h-6 w-6",
    lg: "h-10 w-10",
    xl: "h-16 w-16",
  }

  return (
    <div className={cn("flex flex-col items-center justify-center gap-2", className)}>
      <Loader2 className={cn("animate-spin text-cricket-green-600", sizeClasses[size])} />
      {text && <p className="text-sm text-muted-foreground">{text}</p>}
    </div>
  )
}

export function LoaderPage({ text }: { text?: string }) {
  return (
    <div className="w-full min-h-[400px] flex flex-col items-center justify-center">
      <Loader size="lg" text={text || "Loading..."} />
    </div>
  )
}

export function LoaderOverlay() {
  return (
    <div className="fixed inset-0 bg-background/80 flex items-center justify-center z-50">
      <Loader size="xl" text="Loading..." />
    </div>
  )
}
