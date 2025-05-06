"use client"

import { useState, useEffect, useRef, use } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Play } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { fetchMatchById, updateMatch } from "@/services/matchService"
import { LoaderPage } from "@/components/ui/loader"
import { FullscreenButton } from "@/components/match/fullscreen-button"
import { MatchHeader } from "@/components/match/match-header"
import { CommentaryItem } from "@/components/match/commentary-item"
import { PartnershipsChart } from "@/components/match/partnerships-chart"
import { WagonWheel } from "@/components/match/wagon-wheel"
import { MatchTimeline } from "@/components/match/match-timeline"
import { MatchHighlights } from "@/components/match/match-highlights"
import { TopPerformers } from "@/components/match/top-performers"
import { MatchInsights } from "@/components/match/match-insights"
import { UserReactions } from "@/components/match/user-reactions"
import { FantasyPoints } from "@/components/match/fantasy-points"
import { InningsComparison } from "@/components/match/innings-comparison"
import { PlayerHoverCard } from "@/components/match/player-hover-card"
import { MatchInsightsCard } from "@/components/match/match-insights-card"
import { BatterBowlerHistory } from "@/components/match/batter-bowler-history"
import { useParams } from "next/navigation"

export default function MatchDetailsPage() {
const params = useParams()
  const matchId = params?.id as string

  const { isAdmin } = useAuth()
  const [matchData, setMatchData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [updating, setUpdating] = useState(false)
  const [commentaryFilter, setCommentaryFilter] = useState("all")

  // Replace the current header implementation with IntersectionObserver
  const [isHeaderInView, setIsHeaderInView] = useState(true)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!headerRef.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        // When the header is not intersecting (scrolled out of view),
        // we show the sticky header
        setIsHeaderInView(entry.isIntersecting)
      },
      {
        // This threshold means the callback will be invoked when the header
        // is completely out of view (0% visible)
        threshold: 0,
        // Adding a small rootMargin to create a buffer before the header
        // is considered out of view
        rootMargin: "-1px 0px 0px 0px",
      },
    )

    observer.observe(headerRef.current)

    return () => {
      if (headerRef.current) {
        observer.unobserve(headerRef.current)
      }
    }
  }, [])

  // Mock data for commentary
  const [commentary, setCommentary] = useState([
    {
      over: "32.4 overs",
      bowler: "Pat Cummins",
      batter: "Virat Kohli",
      text: "Full toss outside off, Kohli drives it through the covers for FOUR! Excellent timing.",
      isHighlight: true,
      ballType: "boundary",
      isNew: true,
    },
    {
      over: "32.3 overs",
      bowler: "Pat Cummins",
      batter: "Virat Kohli",
      text: "Good length delivery on middle, defended back to the bowler.",
      isHighlight: false,
      ballType: "dot",
      isNew: false,
    },
    {
      over: "32.2 overs",
      bowler: "Pat Cummins",
      batter: "KL Rahul",
      text: "Short ball, Rahul pulls it to deep square leg for a single.",
      isHighlight: false,
      ballType: "run",
      isNew: false,
    },
    {
      over: "32.1 overs",
      bowler: "Pat Cummins",
      batter: "Virat Kohli",
      text: "Yorker on the pads, Kohli works it away for a single.",
      isHighlight: false,
      ballType: "run",
      isNew: false,
    },
    {
      over: "31.6 overs",
      bowler: "Mitchell Starc",
      batter: "KL Rahul",
      text: "WICKET! Rahul tries to drive but edges it to the keeper. He has to go after a well-made 42.",
      isHighlight: true,
      ballType: "wicket",
      isNew: false,
    },
    {
      over: "31.5 overs",
      bowler: "Mitchell Starc",
      batter: "KL Rahul",
      text: "Wide down the leg side, easy extra for India.",
      isHighlight: false,
      ballType: "extra",
      isNew: false,
    },
    {
      over: "31.4 overs",
      bowler: "Mitchell Starc",
      batter: "KL Rahul",
      text: "REVIEW! LBW appeal, India reviews. Ball tracking shows it's missing leg stump. Not out!",
      isHighlight: true,
      ballType: "review",
      isNew: false,
    },
  ])

  // Mock data for batter vs bowler history
  const [batterBowlerData, setBatterBowlerData] = useState({
    batter: {
      name: "Virat Kohli",
      team: "India",
    },
    bowler: {
      name: "Pat Cummins",
      team: "Australia",
    },
    history: {
      matches: 12,
      balls: 78,
      runs: 92,
      dismissals: 7,
      boundaries: {
        fours: 11,
        sixes: 3,
      },
      strikeRate: 117.95,
      dotBallPercentage: 42,
    },
  })

  // Mock data for partnerships
  const [partnerships, setPartnerships] = useState([
    {
      players: ["Rohit Sharma", "Shubman Gill"],
      runs: 62,
      balls: 78,
      runRate: 4.76,
      startOver: "0.1",
      endOver: "13.0",
    },
    {
      players: ["Shubman Gill", "Virat Kohli"],
      runs: 35,
      balls: 42,
      runRate: 5.0,
      startOver: "13.1",
      endOver: "20.0",
    },
    {
      players: ["Virat Kohli", "KL Rahul"],
      runs: 98,
      balls: 86,
      runRate: 6.84,
      startOver: "20.1",
      endOver: "34.2",
    },
  ])

  // Mock data for wagon wheel
  const [shots, setShots] = useState(
    Array.from({ length: 30 }, () => ({
      angle: Math.random() * 360,
      distance: 30 + Math.random() * 70,
      runs: [0, 1, 2, 3, 4, 6][Math.floor(Math.random() * 6)],
      ballType: ["yorker", "full toss", "good length", "short", "bouncer"][Math.floor(Math.random() * 5)],
    })),
  )

  // Mock data for timeline events
  const [timelineEvents, setTimelineEvents] = useState([
    {
      id: "event1",
      over: "4.2 overs",
      time: "14:15",
      type: "boundary",
      title: "FOUR! Rohit Sharma",
      description: "Beautiful cover drive for four runs",
      team: "India",
      teamCode: "IND",
      player: "Rohit Sharma",
      runs: 4,
    },
    {
      id: "event2",
      over: "10.5 overs",
      time: "14:45",
      type: "wicket",
      title: "WICKET! Rohit Sharma c Smith b Cummins",
      description: "Caught at slip trying to drive a wide delivery",
      team: "India",
      teamCode: "IND",
      player: "Rohit Sharma",
    },
    {
      id: "event3",
      over: "18.3 overs",
      time: "15:20",
      type: "milestone",
      title: "FIFTY! Virat Kohli",
      description: "Reaches his 50 off 48 balls with 6 fours",
      team: "India",
      teamCode: "IND",
      player: "Virat Kohli",
    },
    {
      id: "event4",
      over: "25.4 overs",
      time: "16:05",
      type: "review",
      title: "DRS REVIEW - Not Out",
      description: "Australia review for LBW but ball tracking shows it missing leg stump",
      team: "Australia",
      teamCode: "AUS",
      player: "Virat Kohli",
    },
    {
      id: "event5",
      over: "32.1 overs",
      time: "16:45",
      type: "boundary",
      title: "SIX! Virat Kohli",
      description: "Massive six over long-on, into the crowd!",
      team: "India",
      teamCode: "IND",
      player: "Virat Kohli",
      runs: 6,
    },
  ])

  // Mock data for highlights
  const [highlights, setHighlights] = useState([
    {
      id: "highlight1",
      title: "Rohit Sharma's Boundary Blitz",
      description: "Rohit hits 3 consecutive boundaries off Starc",
      type: "boundary",
      team: "India",
      teamCode: "IND",
      over: "4.2 - 4.6",
      player: "Rohit Sharma",
    },
    {
      id: "highlight2",
      title: "Cummins' Double Strike",
      description: "Pat Cummins takes two wickets in one over",
      type: "wicket",
      team: "Australia",
      teamCode: "AUS",
      over: "10.3 - 10.5",
      player: "Pat Cummins",
    },
    {
      id: "highlight3",
      title: "Kohli's Half Century",
      description: "Virat Kohli reaches his 50 with a boundary",
      type: "milestone",
      team: "India",
      teamCode: "IND",
      over: "18.3",
      player: "Virat Kohli",
    },
    {
      id: "highlight4",
      title: "Power Play Highlights",
      description: "Best moments from the first 10 overs",
      type: "over",
      team: "India",
      teamCode: "IND",
      over: "1.0 - 10.0",
    },
    {
      id: "highlight5",
      title: "Kohli-Rahul Partnership",
      description: "98-run partnership between Kohli and Rahul",
      type: "partnership",
      team: "India",
      teamCode: "IND",
      over: "20.1 - 34.2",
      player: "Virat Kohli & KL Rahul",
    },
  ])

  // Mock data for top performers
  const [performers, setPerformers] = useState([
    {
      id: "virat-kohli",
      name: "Virat Kohli",
      team: "India",
      teamCode: "IND",
      role: "batsman",
      stats: {
        runs: 86,
        balls: 72,
        fours: 8,
        sixes: 3,
        strikeRate: 119.44,
      },
      matchImpact: 85,
      fantasyPoints: 142,
    },
    {
      id: "pat-cummins",
      name: "Pat Cummins",
      team: "Australia",
      teamCode: "AUS",
      role: "bowler",
      stats: {
        overs: "9.3",
        wickets: 3,
        economy: 4.42,
        maidens: 1,
        dots: 32,
      },
      matchImpact: 78,
      fantasyPoints: 128,
    },
    {
      id: "kl-rahul",
      name: "KL Rahul",
      team: "India",
      teamCode: "IND",
      role: "batsman",
      stats: {
        runs: 42,
        balls: 38,
        fours: 5,
        sixes: 1,
        strikeRate: 110.53,
      },
      matchImpact: 65,
      fantasyPoints: 86,
    },
    {
      id: "mitchell-starc",
      name: "Mitchell Starc",
      team: "Australia",
      teamCode: "AUS",
      role: "bowler",
      stats: {
        overs: "8.0",
        wickets: 2,
        economy: 5.25,
        maidens: 0,
        dots: 28,
      },
      matchImpact: 62,
      fantasyPoints: 78,
    },
    {
      id: "rohit-sharma",
      name: "Rohit Sharma",
      team: "India",
      teamCode: "IND",
      role: "batsman",
      stats: {
        runs: 45,
        balls: 52,
        fours: 6,
        sixes: 1,
        strikeRate: 86.54,
      },
      matchImpact: 58,
      fantasyPoints: 72,
    },
  ])

  // Mock data for match insights
  const [insights, setInsights] = useState([
    {
      id: "insight1",
      title: "Kohli's Dominance Against Spin",
      description:
        "Virat Kohli has scored 42 runs off 28 balls against spin bowling without losing his wicket, showing clear dominance in this area.",
      category: "player",
      source: "stats",
      confidence: 92,
      likes: 24,
      dislikes: 2,
    },
    {
      id: "insight2",
      title: "Australia's Death Bowling Weakness",
      description:
        "Australia has conceded 62 runs in the last 5 overs, continuing a trend from their last 3 matches where they've struggled at the death.",
      category: "tactical",
      source: "analyst",
      confidence: 78,
      likes: 18,
      dislikes: 5,
    },
    {
      id: "insight3",
      title: "Pitch Slowing Down",
      description:
        "The pitch is showing signs of slowing down with the ball not coming onto the bat as well as in the first innings.",
      category: "statistical",
      source: "ai",
      confidence: 85,
      likes: 12,
      dislikes: 3,
    },
    {
      id: "insight4",
      title: "Historical Chase Success",
      description:
        "Teams chasing at this venue have won 65% of matches when the target is under 280, suggesting India has a good chance.",
      category: "historical",
      source: "stats",
      confidence: 75,
      likes: 9,
      dislikes: 4,
    },
    {
      id: "insight5",
      title: "Win Probability Prediction",
      description:
        "Based on current match situation, India has a 72% chance of winning this match according to our prediction model.",
      category: "prediction",
      source: "ai",
      confidence: 72,
      likes: 15,
      dislikes: 7,
    },
  ])

  // Mock data for user polls
  const [polls, setPolls] = useState([
    {
      id: "poll1",
      question: "Who will win the match?",
      options: [
        { id: "option1", text: "India", votes: 245, selected: false },
        { id: "option2", text: "Australia", votes: 187, selected: false },
      ],
      totalVotes: 432,
      userVoted: false,
    },
    {
      id: "poll2",
      question: "Player of the Match?",
      options: [
        { id: "option1", text: "Virat Kohli", votes: 156, selected: false },
        { id: "option2", text: "Pat Cummins", votes: 98, selected: false },
        { id: "option3", text: "Rohit Sharma", votes: 87, selected: false },
        { id: "option4", text: "Mitchell Starc", votes: 65, selected: false },
      ],
      totalVotes: 406,
      userVoted: false,
    },
    {
      id: "poll3",
      question: "Will Virat Kohli score a century?",
      options: [
        { id: "option1", text: "Yes", votes: 178, selected: false },
        { id: "option2", text: "No", votes: 122, selected: false },
      ],
      totalVotes: 300,
      userVoted: false,
    },
  ])

  // Mock data for innings comparison
  const [inningsComparison, setInningsComparison] = useState({
    innings1: {
      team: "India",
      teamCode: "IND",
      color: "rgba(22, 163, 74, 1)",
      overs: Array.from({ length: 33 }, (_, i) => `${i}.0`),
      runs: Array.from({ length: 33 }, (_, i) => Math.floor(i * 7.5)),
      wickets: Array.from({ length: 33 }, (_, i) => (i % 5 === 0 && i > 0 ? 1 : 0)),
      runRate: Array.from({ length: 33 }, (_, i) => 5 + Math.random() * 3),
    },
    innings2: {
      team: "Australia",
      teamCode: "AUS",
      color: "rgba(59, 130, 246, 1)",
      overs: Array.from({ length: 33 }, (_, i) => `${i}.0`),
      runs: Array.from({ length: 33 }, (_, i) => Math.floor(i * 6.8)),
      wickets: Array.from({ length: 33 }, (_, i) => (i % 4 === 0 && i > 0 ? 1 : 0)),
      runRate: Array.from({ length: 33 }, (_, i) => 4.5 + Math.random() * 3),
    },
  })

  useEffect(() => {
    const loadMatchData = async () => {
      try {
        setLoading(true)
        const data = await fetchMatchById(matchId)
        setMatchData(data)
        setError(null)
      } catch (err) {
        console.error("Error loading match details:", err)
        setError("Failed to load match details. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    loadMatchData()
  }, [matchId])

  const handleStartMatch = async () => {
    try {
      setUpdating(true)
      const updatedMatch = await updateMatch(matchId, { status: "Ongoing" })
      setMatchData(updatedMatch)
    } catch (err) {
      console.error("Error starting match:", err)
      setError("Failed to start match. Please try again.")
    } finally {
      setUpdating(false)
    }
  }

  const filteredCommentary = commentary.filter((item) => {
    if (commentaryFilter === "all") return true
    if (commentaryFilter === "boundaries" && item.ballType === "boundary") return true
    if (commentaryFilter === "wickets" && item.ballType === "wicket") return true
    if (commentaryFilter === "extras" && item.ballType === "extra") return true
    if (commentaryFilter === "reviews" && item.ballType === "review") return true
    return false
  })

  if (loading) {
    return <LoaderPage text="Loading match details..." />
  }

  if (error) {
    return (
      <div className="container py-6 text-center">
        <p className="text-red-500 mb-4">{error}</p>
        <button
          className="bg-cricket-green-600 hover:bg-cricket-green-700 text-white px-4 py-2 rounded"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    )
  }

  if (!matchData) {
    return (
      <div className="container py-6 text-center">
        <p className="text-muted-foreground mb-4">Match not found</p>
        <Button asChild variant="default">
          <Link href="/matches">Back to Matches</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container py-6 space-y-6 mx-auto">
      <div className="flex items-center justify-between">
        <Button variant="outline" size="sm" asChild>
          <Link href="/matches" className="flex items-center gap-2">
            <ArrowLeft size={16} />
            Back to Matches
          </Link>
        </Button>

        <div className="flex gap-2">
          {isAdmin && matchData.status === "Scheduled" && (
            <Button
              onClick={handleStartMatch}
              className="bg-cricket-green-600 hover:bg-cricket-green-700"
              disabled={updating}
            >
              <Play className="mr-2 h-4 w-4" /> {updating ? "Starting..." : "Start Match"}
            </Button>
          )}

          {isAdmin && matchData.status === "Ongoing" && (
            <Button asChild className="bg-cricket-green-600 hover:bg-cricket-green-700">
              <Link href={`/admin/matches/score-update/${matchId}`}>Update Score</Link>
            </Button>
          )}

          {matchData.status === "Ongoing" && <FullscreenButton matchId={matchId} showText={true} />}
        </div>
      </div>

      {/* Match Header */}
      <div ref={headerRef}>
        <MatchHeader match={matchData} className="z-10" />
      </div>

      {/* Sticky Header (appears when scrolling) */}
      {!isHeaderInView && (
        <div
          className="fixed top-0 left-0 right-0 z-50 px-6 py-2 transform transition-transform duration-300 ease-in-out"
          style={{
            transform: isHeaderInView ? "translateY(-100%)" : "translateY(0)",
          }}
        >
          <MatchHeader match={matchData} isSticky={true} />
        </div>
      )}

      <Tabs defaultValue="scorecard" className="w-full">
        <TabsList className="mb-4 flex flex-wrap">
          <TabsTrigger value="scorecard">Scorecard</TabsTrigger>
          <TabsTrigger value="commentary">Commentary</TabsTrigger>
          <TabsTrigger value="partnerships">Partnerships</TabsTrigger>
          <TabsTrigger value="wagon-wheel">Wagon Wheel</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="highlights">Highlights</TabsTrigger>
          <TabsTrigger value="performers">Top Performers</TabsTrigger>
          <TabsTrigger value="insights">Match Insights</TabsTrigger>
          <TabsTrigger value="comparison">Comparison</TabsTrigger>
          <TabsTrigger value="reactions">Fan Zone</TabsTrigger>
          <TabsTrigger value="fantasy">Fantasy Points</TabsTrigger>
        </TabsList>

        {/* Scorecard Tab */}
        <TabsContent value="scorecard">
          <Card className="shadow-md">
            <CardContent className="p-6">
              {matchData.status === "Scheduled" ? (
                <div className="text-center p-4">
                  <p className="text-muted-foreground">Scorecard will be available once the match starts</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-3">{matchData.team1?.name} Innings</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2 px-2">Batter</th>
                            <th className="text-left py-2 px-2">Dismissal</th>
                            <th className="text-right py-2 px-2">Runs</th>
                            <th className="text-right py-2 px-2">Balls</th>
                            <th className="text-right py-2 px-2">4s</th>
                            <th className="text-right py-2 px-2">6s</th>
                            <th className="text-right py-2 px-2">SR</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          <tr className="hover:bg-muted/50 transition-colors">
                            <td className="py-2 px-2 font-medium">
                              <PlayerHoverCard playerId="rohit-sharma" playerName="Rohit Sharma">
                                Rohit Sharma
                              </PlayerHoverCard>
                            </td>
                            <td className="py-2 px-2 text-sm">c Smith b Cummins</td>
                            <td className="py-2 px-2 text-right">45</td>
                            <td className="py-2 px-2 text-right">52</td>
                            <td className="py-2 px-2 text-right">6</td>
                            <td className="py-2 px-2 text-right">1</td>
                            <td className="py-2 px-2 text-right">86.54</td>
                          </tr>
                          <tr className="hover:bg-muted/50 transition-colors">
                            <td className="py-2 px-2 font-medium">
                              <PlayerHoverCard playerId="virat-kohli" playerName="Virat Kohli">
                                Virat Kohli
                              </PlayerHoverCard>
                            </td>
                            <td className="py-2 px-2 text-sm">Not Out</td>
                            <td className="py-2 px-2 text-right">86</td>
                            <td className="py-2 px-2 text-right">72</td>
                            <td className="py-2 px-2 text-right">8</td>
                            <td className="py-2 px-2 text-right">3</td>
                            <td className="py-2 px-2 text-right">119.44</td>
                          </tr>
                          <tr className="hover:bg-muted/50 transition-colors">
                            <td className="py-2 px-2 font-medium">
                              <PlayerHoverCard playerId="kl-rahul" playerName="KL Rahul">
                                KL Rahul
                              </PlayerHoverCard>
                            </td>
                            <td className="py-2 px-2 text-sm">Not Out</td>
                            <td className="py-2 px-2 text-right">42</td>
                            <td className="py-2 px-2 text-right">38</td>
                            <td className="py-2 px-2 text-right">5</td>
                            <td className="py-2 px-2 text-right">1</td>
                            <td className="py-2 px-2 text-right">110.53</td>
                          </tr>
                        </tbody>
                        <tfoot>
                          <tr className="border-t bg-muted/30">
                            <td colSpan={2} className="py-2 px-2 font-medium">
                              Total
                            </td>
                            <td className="py-2 px-2 text-right font-medium">{matchData.team1?.score}</td>
                            <td className="py-2 px-2 text-right">({matchData.team1?.overs} ov)</td>
                            <td className="py-2 px-2 text-right">28</td>
                            <td className="py-2 px-2 text-right">7</td>
                            <td className="py-2 px-2 text-right">7.50</td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>

                  {matchData.status === "Completed" && (
                    <div>
                      <h3 className="text-lg font-medium mb-3">{matchData.team2.name} Innings</h3>
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-2 px-2">Batter</th>
                              <th className="text-left py-2 px-2">Dismissal</th>
                              <th className="text-right py-2 px-2">Runs</th>
                              <th className="text-right py-2 px-2">Balls</th>
                              <th className="text-right py-2 px-2">4s</th>
                              <th className="text-right py-2 px-2">6s</th>
                              <th className="text-right py-2 px-2">SR</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            <tr className="hover:bg-muted/50 transition-colors">
                              <td className="py-2 px-2 font-medium">
                                <PlayerHoverCard playerId="david-warner" playerName="David Warner">
                                  David Warner
                                </PlayerHoverCard>
                              </td>
                              <td className="py-2 px-2 text-sm">b Bumrah</td>
                              <td className="py-2 px-2 text-right">32</td>
                              <td className="py-2 px-2 text-right">40</td>
                              <td className="py-2 px-2 text-right">4</td>
                              <td className="py-2 px-2 text-right">1</td>
                              <td className="py-2 px-2 text-right">80.00</td>
                            </tr>
                            <tr className="hover:bg-muted/50 transition-colors">
                              <td className="py-2 px-2 font-medium">
                                <PlayerHoverCard playerId="steve-smith" playerName="Steve Smith">
                                  Steve Smith
                                </PlayerHoverCard>
                              </td>
                              <td className="py-2 px-2 text-sm">c Rahul b Jadeja</td>
                              <td className="py-2 px-2 text-right">78</td>
                              <td className="py-2 px-2 text-right">84</td>
                              <td className="py-2 px-2 text-right">7</td>
                              <td className="py-2 px-2 text-right">2</td>
                              <td className="py-2 px-2 text-right">92.86</td>
                            </tr>
                          </tbody>
                          <tfoot>
                            <tr className="border-t bg-muted/30">
                              <td colSpan={2} className="py-2 px-2 font-medium">
                                Total
                              </td>
                              <td className="py-2 px-2 text-right font-medium">{matchData.team2.score}</td>
                              <td className="py-2 px-2 text-right">({matchData.team2.overs} ov)</td>
                              <td className="py-2 px-2 text-right">22</td>
                              <td className="py-2 px-2 text-right">4</td>
                              <td className="py-2 px-2 text-right">4.55</td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Commentary Tab */}
        <TabsContent value="commentary">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <Card className="shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium">Live Commentary</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Filter:</span>
                      <select
                        value={commentaryFilter}
                        onChange={(e) => setCommentaryFilter(e.target.value)}
                        className="text-sm border rounded p-1 bg-background"
                      >
                        <option value="all">All</option>
                        <option value="boundaries">Boundaries</option>
                        <option value="wickets">Wickets</option>
                        <option value="extras">Extras</option>
                        <option value="reviews">Reviews</option>
                      </select>
                    </div>
                  </div>

                  {matchData.status === "Scheduled" ? (
                    <div className="text-center p-4">
                      <p className="text-muted-foreground">Commentary will be available once the match starts</p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {filteredCommentary.map((item, index) => (
                        <CommentaryItem
                          key={index}
                          over={item.over}
                          bowler={item.bowler}
                          batter={item.batter}
                          text={item.text}
                          isHighlight={item.isHighlight}
                          ballType={item.ballType as any}
                          isNew={item.isNew}
                        />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <MatchInsightsCard
                matchId={matchId}
                team1={matchData.team1?.name}
                team2={matchData.team2?.name}
                venue={matchData.venue || "MCG"}
              />

              <BatterBowlerHistory
                batter={batterBowlerData.batter}
                bowler={batterBowlerData.bowler}
                history={batterBowlerData.history}
              />
            </div>
          </div>
        </TabsContent>

        {/* Partnerships Tab */}
        <TabsContent value="partnerships">
          <PartnershipsChart teamName={matchData.team1?.name} partnerships={partnerships} />
        </TabsContent>

        {/* Wagon Wheel Tab */}
        <TabsContent value="wagon-wheel">
          <WagonWheel playerName="Virat Kohli" shots={shots} />
        </TabsContent>

        {/* Timeline Tab */}
        <TabsContent value="timeline">
          <MatchTimeline events={timelineEvents as any} />
        </TabsContent>

        {/* Highlights Tab */}
        <TabsContent value="highlights">
          <MatchHighlights highlights={highlights as any} />
        </TabsContent>

        {/* Top Performers Tab */}
        <TabsContent value="performers">
          <TopPerformers performers={performers as any} />
        </TabsContent>

        {/* Match Insights Tab */}
        <TabsContent value="insights">
          <MatchInsights insights={insights as any} />
        </TabsContent>

        {/* Comparison Tab */}
        <TabsContent value="comparison">
          <InningsComparison innings1={inningsComparison.innings1} innings2={inningsComparison.innings2} />
        </TabsContent>

        {/* Fan Zone Tab */}
        <TabsContent value="reactions">
          <UserReactions polls={polls} />
        </TabsContent>

        {/* Fantasy Points Tab */}
        <TabsContent value="fantasy">
          <FantasyPoints players={performers as any} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
