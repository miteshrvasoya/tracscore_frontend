"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { PlayerMatchup } from "@/mock/advanced-prediction-data"
import { ChevronDown, ChevronUp, Swords } from "lucide-react"

interface PlayerMatchupsProps {
  matchups: PlayerMatchup[]
}

export function PlayerMatchups({ matchups }: PlayerMatchupsProps) {
  const [sortField, setSortField] = useState<keyof PlayerMatchup>("favorability")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")

  const handleSort = (field: keyof PlayerMatchup) => {
    if (field === sortField) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const sortedMatchups = [...matchups].sort((a, b) => {
    if (sortField === "favorability") {
      const order = { favorable: 0, neutral: 1, unfavorable: 2 }
      const aValue = order[a[sortField] as "favorable" | "neutral" | "unfavorable"]
      const bValue = order[b[sortField] as "favorable" | "neutral" | "unfavorable"]
      return sortDirection === "asc" ? aValue - bValue : bValue - aValue
    }

    if (typeof a[sortField] === "number" && typeof b[sortField] === "number") {
      return sortDirection === "asc"
        ? (a[sortField] as number) - (b[sortField] as number)
        : (b[sortField] as number) - (a[sortField] as number)
    }

    return 0
  })

  const SortIcon = ({ field }: { field: keyof PlayerMatchup }) => {
    if (field !== sortField) return null
    return sortDirection === "asc" ? <ChevronUp className="ml-1 h-4 w-4" /> : <ChevronDown className="ml-1 h-4 w-4" />
  }

  const getFavorabilityColor = (favorability: "favorable" | "neutral" | "unfavorable") => {
    switch (favorability) {
      case "favorable":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "neutral":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "unfavorable":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return ""
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center">
          <Swords className="h-5 w-5 mr-2 text-primary" />
          <CardTitle>Player Matchups</CardTitle>
        </div>
        <CardDescription>Head-to-head statistics between batters and bowlers</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all">
          <TabsList className="mb-4">
            <TabsTrigger value="all">All Matchups</TabsTrigger>
            <TabsTrigger value="favorable">Favorable</TabsTrigger>
            <TabsTrigger value="unfavorable">Unfavorable</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="rounded-md border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="cursor-pointer" onClick={() => handleSort("batter")}>
                      <div className="flex items-center">
                        Batter <SortIcon field="batter" />
                      </div>
                    </TableHead>
                    <TableHead className="cursor-pointer" onClick={() => handleSort("bowler")}>
                      <div className="flex items-center">
                        Bowler <SortIcon field="bowler" />
                      </div>
                    </TableHead>
                    <TableHead className="cursor-pointer text-right" onClick={() => handleSort("ballsFaced")}>
                      <div className="flex items-center justify-end">
                        Balls <SortIcon field="ballsFaced" />
                      </div>
                    </TableHead>
                    <TableHead className="cursor-pointer text-right" onClick={() => handleSort("runsScored")}>
                      <div className="flex items-center justify-end">
                        Runs <SortIcon field="runsScored" />
                      </div>
                    </TableHead>
                    <TableHead className="cursor-pointer text-right" onClick={() => handleSort("dismissals")}>
                      <div className="flex items-center justify-end">
                        Outs <SortIcon field="dismissals" />
                      </div>
                    </TableHead>
                    <TableHead className="cursor-pointer text-right" onClick={() => handleSort("strikeRate")}>
                      <div className="flex items-center justify-end">
                        SR <SortIcon field="strikeRate" />
                      </div>
                    </TableHead>
                    <TableHead className="cursor-pointer text-center" onClick={() => handleSort("favorability")}>
                      <div className="flex items-center justify-center">
                        Matchup <SortIcon field="favorability" />
                      </div>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedMatchups.map((matchup, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{matchup.batter}</TableCell>
                      <TableCell>{matchup.bowler}</TableCell>
                      <TableCell className="text-right">{matchup.ballsFaced}</TableCell>
                      <TableCell className="text-right">{matchup.runsScored}</TableCell>
                      <TableCell className="text-right">{matchup.dismissals}</TableCell>
                      <TableCell className="text-right">{matchup.strikeRate.toFixed(1)}</TableCell>
                      <TableCell className="text-center">
                        <Badge className={getFavorabilityColor(matchup.favorability)}>{matchup.favorability}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="favorable">
            <div className="rounded-md border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Batter</TableHead>
                    <TableHead>Bowler</TableHead>
                    <TableHead className="text-right">Balls</TableHead>
                    <TableHead className="text-right">Runs</TableHead>
                    <TableHead className="text-right">Outs</TableHead>
                    <TableHead className="text-right">SR</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedMatchups
                    .filter((m) => m.favorability === "favorable")
                    .map((matchup, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{matchup.batter}</TableCell>
                        <TableCell>{matchup.bowler}</TableCell>
                        <TableCell className="text-right">{matchup.ballsFaced}</TableCell>
                        <TableCell className="text-right">{matchup.runsScored}</TableCell>
                        <TableCell className="text-right">{matchup.dismissals}</TableCell>
                        <TableCell className="text-right">{matchup.strikeRate.toFixed(1)}</TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="unfavorable">
            <div className="rounded-md border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Batter</TableHead>
                    <TableHead>Bowler</TableHead>
                    <TableHead className="text-right">Balls</TableHead>
                    <TableHead className="text-right">Runs</TableHead>
                    <TableHead className="text-right">Outs</TableHead>
                    <TableHead className="text-right">SR</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedMatchups
                    .filter((m) => m.favorability === "unfavorable")
                    .map((matchup, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{matchup.batter}</TableCell>
                        <TableCell>{matchup.bowler}</TableCell>
                        <TableCell className="text-right">{matchup.ballsFaced}</TableCell>
                        <TableCell className="text-right">{matchup.runsScored}</TableCell>
                        <TableCell className="text-right">{matchup.dismissals}</TableCell>
                        <TableCell className="text-right">{matchup.strikeRate.toFixed(1)}</TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
