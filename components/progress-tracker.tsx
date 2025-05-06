import { Check, CircleDashed } from "lucide-react"

interface ProgressStep {
  label: string
  completed: boolean
  current: boolean
}

interface ProgressTrackerProps {
  steps: ProgressStep[]
  className?: string
}

export function ProgressTracker({ steps, className = "" }: ProgressTrackerProps) {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      {steps.map((step, index) => (
        <div key={index} className="flex flex-col items-center">
          <div className="flex items-center">
            {index > 0 && (
              <div
                className={`h-0.5 w-10 md:w-20 -ml-2 ${
                  step.completed || steps[index - 1].completed ? "bg-cricket-green-600" : "bg-muted"
                }`}
              />
            )}
            <div
              className={`relative flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                step.current
                  ? "border-cricket-green-600 bg-cricket-green-600/10"
                  : step.completed
                    ? "border-cricket-green-600 bg-cricket-green-600"
                    : "border-muted bg-background"
              }`}
            >
              {step.completed ? (
                <Check className="h-4 w-4 text-white" />
              ) : (
                <CircleDashed
                  className={`h-4 w-4 ${step.current ? "text-cricket-green-600" : "text-muted-foreground"}`}
                />
              )}
            </div>
            {index < steps.length - 1 && (
              <div className={`h-0.5 w-10 md:w-20 -mr-2 ${step.completed ? "bg-cricket-green-600" : "bg-muted"}`} />
            )}
          </div>
          <span
            className={`mt-2 text-xs md:text-sm ${
              step.current
                ? "font-medium text-cricket-green-600"
                : step.completed
                  ? "font-medium"
                  : "text-muted-foreground"
            }`}
          >
            {step.label}
          </span>
        </div>
      ))}
    </div>
  )
}
