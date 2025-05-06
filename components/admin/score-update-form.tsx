"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { RecentBallsDisplay } from "@/components/match/recent-balls-display"
import { toast } from "@/components/ui/use-toast"
import { motion } from "framer-motion"

interface ScoreUpdateFormProps {
  matchId: string
  team1: {
    id: string
    name: string
    players: { id: string; name: string }[]
  }
  team2: {
    id: string
    name: string
    players: { id: string; name: string }[]
  }
  currentInnings: 1 | 2
  onScoreUpdate: (data: any) => Promise<void>
}

export function ScoreUpdateForm({ matchId, team1, team2, currentInnings, onScoreUpdate }: ScoreUpdateFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [ballType, setBallType] = useState("normal")
  const [runs, setRuns] = useState("0")
  const [isWicket, setIsWicket] = useState(false)
  const [dismissalType, setDismissalType] = useState("")
  const [commentary, setCommentary] = useState("")
  const [isReview, setIsReview] = useState(false)
  const [reviewOutcome, setReviewOutcome] = useState("not-out")

  // Get batting and bowling teams based on current innings
  const battingTeam = currentInnings === 1 ? team1 : team2
  const bowlingTeam = currentInnings === 1 ? team2 : team1

  // Mock recent balls for display
  const recentBalls = [
    { value: "1", description: "Single to mid-wicket" },
    { value: "0", description: "Dot ball, defended" },
    { value: "4", description: "Four through covers" },
    { value: "2", description: "Two runs to deep square leg" },
    { value: "6", description: "Six over long-on" },
    { value: "W", description: "Bowled! Middle stump" },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!commentary.trim()) {
      toast({
        title: "Commentary Required",
        description: "Please add commentary for this ball.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Prepare data for submission
      const ballData = {
        matchId,
        innings: currentInnings,
        ballType,
        runs: Number.parseInt(runs),
        isWicket,
        dismissalType: isWicket ? dismissalType : null,
        commentary,
        isReview,
        reviewOutcome: isReview ? reviewOutcome : null,
        timestamp: new Date().toISOString(),
      }

      // Call the onScoreUpdate function with the ball data
      await onScoreUpdate(ballData)

      // Reset form
      setBallType("normal")
      setRuns("0")
      setIsWicket(false)
      setDismissalType("")
      setCommentary("")
      setIsReview(false)
      setReviewOutcome("not-out")

      // Show success toast
      toast({
        title: "Score Updated",
        description: "The ball has been recorded successfully.",
      })
    } catch (error) {
      console.error("Error updating score:", error)
      toast({
        title: "Update Failed",
        description: "There was an error updating the score. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Ball-by-Ball Update</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="ball-type">Ball Type</Label>
                <Select value={ballType} onValueChange={setBallType}>
                  <SelectTrigger id="ball-type" className="w-full">
                    <SelectValue placeholder="Select ball type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Normal Delivery</SelectItem>
                    <SelectItem value="wide">Wide</SelectItem>
                    <SelectItem value="no-ball">No Ball</SelectItem>
                    <SelectItem value="bye">Bye</SelectItem>
                    <SelectItem value="leg-bye">Leg Bye</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Runs</Label>
                <RadioGroup value={runs} onValueChange={setRuns} className="flex flex-wrap gap-2 mt-2">
                  {["0", "1", "2", "3", "4", "5", "6", "7"].map((value) => (
                    <div key={value} className="flex items-center space-x-2">
                      <RadioGroupItem
                        value={value}
                        id={`run-${value}`}
                        className={`
                          h-10 w-10 rounded-full flex items-center justify-center
                          ${value === "4" ? "data-[state=checked]:bg-blue-500 data-[state=checked]:text-white" : ""}
                          ${value === "6" ? "data-[state=checked]:bg-purple-500 data-[state=checked]:text-white" : ""}
                        `}
                      />
                      <Label
                        htmlFor={`run-${value}`}
                        className={`
                          cursor-pointer font-medium
                          ${value === "4" ? "text-blue-500" : ""}
                          ${value === "6" ? "text-purple-500" : ""}
                        `}
                      >
                        {value}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="wicket"
                  checked={isWicket}
                  onCheckedChange={setIsWicket}
                  className="data-[state=checked]:bg-red-500"
                />
                <Label htmlFor="wicket" className="font-medium">
                  Wicket
                </Label>
              </div>

              {isWicket && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Label htmlFor="dismissal-type">Dismissal Type</Label>
                  <Select value={dismissalType} onValueChange={setDismissalType}>
                    <SelectTrigger id="dismissal-type" className="w-full">
                      <SelectValue placeholder="Select dismissal type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bowled">Bowled</SelectItem>
                      <SelectItem value="caught">Caught</SelectItem>
                      <SelectItem value="lbw">LBW</SelectItem>
                      <SelectItem value="run-out">Run Out</SelectItem>
                      <SelectItem value="stumped">Stumped</SelectItem>
                      <SelectItem value="hit-wicket">Hit Wicket</SelectItem>
                    </SelectContent>
                  </Select>

                  {(dismissalType === "caught" || dismissalType === "run-out" || dismissalType === "stumped") && (
                    <div className="mt-4">
                      <Label htmlFor="fielder">Fielder</Label>
                      <Select>
                        <SelectTrigger id="fielder" className="w-full">
                          <SelectValue placeholder="Select fielder" />
                        </SelectTrigger>
                        <SelectContent>
                          {bowlingTeam.players.map((player) => (
                            <SelectItem key={player.id} value={player.id}>
                              {player.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </motion.div>
              )}

              <div className="flex items-center space-x-2">
                <Switch
                  id="review"
                  checked={isReview}
                  onCheckedChange={setIsReview}
                  className="data-[state=checked]:bg-orange-500"
                />
                <Label htmlFor="review" className="font-medium">
                  DRS Review
                </Label>
              </div>

              {isReview && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Label>Review Outcome</Label>
                  <RadioGroup value={reviewOutcome} onValueChange={setReviewOutcome} className="flex gap-4 mt-2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="out" id="review-out" />
                      <Label htmlFor="review-out" className="text-red-500 font-medium">
                        Out
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="not-out" id="review-not-out" />
                      <Label htmlFor="review-not-out" className="text-green-500 font-medium">
                        Not Out
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="umpires-call" id="review-umpires-call" />
                      <Label htmlFor="review-umpires-call" className="text-orange-500 font-medium">
                        Umpire's Call
                      </Label>
                    </div>
                  </RadioGroup>
                </motion.div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="commentary" className="text-base font-medium">
                  Commentary
                </Label>
                <Textarea
                  id="commentary"
                  value={commentary}
                  onChange={(e) => setCommentary(e.target.value)}
                  placeholder="Describe what happened in this delivery..."
                  className="h-32 resize-none"
                />
              </div>

              <div>
                <Label className="text-base font-medium">Recent Balls</Label>
                <RecentBallsDisplay balls={recentBalls} animationSpeed="fast" />
              </div>
            </div>
          </div>

          <div className="flex justify-end mt-6 gap-3">
            <Button type="button" variant="outline" onClick={() => router.push(`/matches/${matchId}`)}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-cricket-green-600 hover:bg-cricket-green-700 min-w-[120px]"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Updating..." : "Update Score"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  )
}
