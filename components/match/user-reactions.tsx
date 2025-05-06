"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface PollOption {
  id: string
  text: string
  votes: number
  selected?: boolean
}

interface Poll {
  id: string
  question: string
  options: PollOption[]
  totalVotes: number
  userVoted?: boolean
}

interface UserReactionsProps {
  polls: Poll[]
  className?: string
}

export function UserReactions({ polls, className }: UserReactionsProps) {
  const [activePolls, setActivePolls] = useState<Record<string, Poll>>(
    polls.reduce((acc, poll) => ({ ...acc, [poll.id]: poll }), {}),
  )

  const handleVote = (pollId: string, optionId: string) => {
    setActivePolls((prev) => {
      const poll = { ...prev[pollId] }

      // Update options
      poll.options = poll.options.map((option) => ({
        ...option,
        selected: option.id === optionId,
        votes: option.id === optionId ? option.votes + 1 : option.votes,
      }))

      // Update total votes and user voted status
      poll.totalVotes += 1
      poll.userVoted = true

      return { ...prev, [pollId]: poll }
    })
  }

  return (
    <Card className={cn("shadow-md", className)}>
      <CardHeader>
        <CardTitle>Fan Reactions</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="polls">
          <TabsList className="mb-4">
            <TabsTrigger value="polls">Polls</TabsTrigger>
            <TabsTrigger value="predictions">Predictions</TabsTrigger>
          </TabsList>

          <TabsContent value="polls">
            <div className="space-y-6">
              {Object.values(activePolls).map((poll) => (
                <div key={poll.id} className="border rounded-lg p-4">
                  <h3 className="font-medium text-lg mb-3">{poll.question}</h3>

                  <div className="space-y-3">
                    {poll.options.map((option) => {
                      const percentage = poll.totalVotes > 0 ? Math.round((option.votes / poll.totalVotes) * 100) : 0

                      return (
                        <div key={option.id} className="relative">
                          <Button
                            variant={option.selected ? "default" : "outline"}
                            className="w-full justify-start h-auto py-3 px-4"
                            onClick={() => !poll.userVoted && handleVote(poll.id, option.id)}
                            disabled={poll.userVoted && !option.selected}
                          >
                            <span>{option.text}</span>
                            {poll.userVoted && <span className="ml-auto font-medium">{percentage}%</span>}
                          </Button>

                          {poll.userVoted && (
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${percentage}%` }}
                              transition={{ duration: 0.5 }}
                              className={cn(
                                "absolute top-0 left-0 h-full rounded-l-md bg-primary/20 z-0",
                                option.selected && "bg-primary/30",
                              )}
                            />
                          )}
                        </div>
                      )
                    })}
                  </div>

                  <p className="text-sm text-muted-foreground mt-3">
                    {poll.totalVotes} {poll.totalVotes === 1 ? "vote" : "votes"}
                  </p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="predictions">
            <div className="border rounded-lg p-4 text-center">
              <h3 className="font-medium mb-3">Who will win the match?</h3>

              <div className="flex justify-center gap-4 mb-4">
                <Button variant="outline" className="w-32">
                  Team A
                </Button>
                <Button variant="outline" className="w-32">
                  Team B
                </Button>
              </div>

              <p className="text-sm text-muted-foreground">Make your prediction and see what other fans think!</p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
