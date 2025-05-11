"use client"

import { useState, useEffect, useRef, use } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Play } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import {
  fetchMatchById,
  fetchScorecardByMatchId,
  updateMatch,
  fetchCommentaryByMatchId,
  fetchPartnershipsByMatchId,
  fetchWagonWheelByMatchId,
  fetchTimelineByMatchId,
  fetchHighlightsByMatchId,
  fetchPerformersByMatchId,
  fetchInsightsByMatchId,
  fetchComparisonByMatchId,
  fetchPollsByMatchId,
  fetchFantasyPointsByMatchId,
} from "@/services/matchService"
import { LoaderPage } from "@/components/ui/loader"
import { FullscreenButton } from "@/components/match/fullscreen-button"
import { MatchHeader } from "@/components/match/match-header"
import { MatchScorecard } from "@/components/match/match-scorecard"
import { PartnershipsChart } from "@/components/match/partnerships-chart"
import { WagonWheel } from "@/components/match/wagon-wheel"
import { MatchTimeline } from "@/components/match/match-timeline"
import { MatchHighlights } from "@/components/match/match-highlights"
import { TopPerformers } from "@/components/match/top-performers"
import { MatchInsights } from "@/components/match/match-insights"
import { UserReactions } from "@/components/match/user-reactions"
import { FantasyPoints } from "@/components/match/fantasy-points"
import { InningsComparison } from "@/components/match/innings-comparison"
import { useParams } from "next/navigation"
import { MatchCommentory } from "@/components/match/match-commentory"

type TabKey =
  | "scorecard"
  | "commentary"
  | "partnerships"
  | "wagon-wheel"
  | "timeline"
  | "highlights"
  | "performers"
  | "insights"
  | "comparison"
  | "reactions"
  | "fantasy"

const TAB_APIS: Record<TabKey, (id: string | number) => Promise<any>> = {
  scorecard: fetchScorecardByMatchId,
  commentary: fetchCommentaryByMatchId,
  partnerships: fetchPartnershipsByMatchId,
  "wagon-wheel": fetchWagonWheelByMatchId,
  timeline: fetchTimelineByMatchId,
  highlights: fetchHighlightsByMatchId,
  performers: fetchPerformersByMatchId,
  insights: fetchInsightsByMatchId,
  comparison: fetchComparisonByMatchId,
  reactions: fetchPollsByMatchId,
  fantasy: fetchFantasyPointsByMatchId,
}

export default function MatchDetailsPage() {
  const params = useParams()
  const matchId = params?.id as string

  const { isAdmin } = useAuth()
  const [matchData, setMatchData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [updating, setUpdating] = useState(false)
  const [activeTab, setActiveTab] = useState("scorecard")
  const [tabLoading, setTabLoading] = useState(false)
  const [tabData, setTabData] = useState<any>({})

  // IntersectionObserver for sticky header
  const [isHeaderInView, setIsHeaderInView] = useState(true)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!headerRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => setIsHeaderInView(entry.isIntersecting),
      { threshold: 0, rootMargin: "-1px 0px 0px 0px" }
    )
    observer.observe(headerRef.current)
    return () => {
      if (headerRef.current) observer.unobserve(headerRef.current)
    }
  }, [])

  // Initial match data
  useEffect(() => {
    const loadMatchData = async () => {
      try {
        setLoading(true)
        const data = await fetchMatchById(matchId)
        setMatchData(data)
        setError(null)
      } catch (err) {
        setError("Failed to load match details. Please try again later.")
      } finally {
        setLoading(false)
      }
    }
    loadMatchData()
  }, [matchId])

  // Fetch tab data on tab change
  useEffect(() => {
    let ignore = false
    const fetchTabData = async () => {
      if (!Object.keys(TAB_APIS).includes(activeTab)) return
      setTabLoading(true)
      try {
        const tabKey = activeTab as TabKey
        const res = await TAB_APIS[tabKey](matchId);

        console.log("res: ", res);

        if (!res || res?.error === true) {
          setTabData((prev: any) => ({ ...prev, [activeTab]: null }));
          ignore = true;
        }

        if (!ignore) setTabData((prev: any) => ({ ...prev, [activeTab]: res?.data }))
      } catch (e) {
        if (!ignore) setTabData((prev: any) => ({ ...prev, [activeTab]: null }))
      } finally {
        if (!ignore) setTabLoading(false)
      }
    }
    fetchTabData()
    return () => {
      ignore = true
    }
  }, [activeTab, matchId])

  const handleStartMatch = async () => {
    try {
      setUpdating(true)
      const updatedMatch = await updateMatch(matchId, { status: "Ongoing" })
      setMatchData(updatedMatch)
    } catch (err) {
      setError("Failed to start match. Please try again.")
    } finally {
      setUpdating(false)
    }
  }

  if (loading) return <LoaderPage text="Loading match details..." />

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

      {/* Sticky Header */}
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

      <Tabs
        defaultValue="scorecard"
        className="w-full"
        value={activeTab}
        onValueChange={setActiveTab}
      >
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

        <TabsContent value="scorecard">
          {tabLoading && activeTab === "scorecard" ? (
            <LoaderPage text="Loading scorecard..." />
          ) : (
            <MatchScorecard matchData={tabData.scorecard} />
          )}
        </TabsContent>
        <TabsContent value="commentary">
          {tabLoading && activeTab === "commentary" ? (
            <LoaderPage text="Loading commentary..." />
          ) : (
            <MatchCommentory matchData={tabData.commentary} />
          )}
        </TabsContent>
        <TabsContent value="partnerships">
          {tabLoading && activeTab === "partnerships" ? (
            <LoaderPage text="Loading partnerships..." />
          ) : (
            <PartnershipsChart
              partnershipsData={{ [matchData.team1?.id]: tabData.partnerships }}
            />
          )}
        </TabsContent>
        <TabsContent value="wagon-wheel">
          {tabLoading && activeTab === "wagon-wheel" ? (
            <LoaderPage text="Loading wagon wheel..." />
          ) : (
            <WagonWheel playerName="Virat Kohli" shots={tabData["wagon-wheel"]} />
          )}
        </TabsContent>
        <TabsContent value="timeline">
          {tabLoading && activeTab === "timeline" ? (
            <LoaderPage text="Loading timeline..." />
          ) : (
            <MatchTimeline events={tabData.timeline} />
          )}
        </TabsContent>
        <TabsContent value="highlights">
          {tabLoading && activeTab === "highlights" ? (
            <LoaderPage text="Loading highlights..." />
          ) : (
            <MatchHighlights highlights={tabData.highlights} />
          )}
        </TabsContent>
        <TabsContent value="performers">
          {tabLoading && activeTab === "performers" ? (
            <LoaderPage text="Loading performers..." />
          ) : (
            <TopPerformers performers={tabData.performers} />
          )}
        </TabsContent>
        <TabsContent value="insights">
          {tabLoading && activeTab === "insights" ? (
            <LoaderPage text="Loading insights..." />
          ) : (
            <MatchInsights insights={tabData.insights} />
          )}
        </TabsContent>
        <TabsContent value="comparison">
          {tabLoading && activeTab === "comparison" ? (
            <LoaderPage text="Loading comparison..." />
          ) : (
            tabData.comparison && (
              <InningsComparison
                innings1={tabData.comparison.innings1}
                innings2={tabData.comparison.innings2}
              />
            )
          )}
        </TabsContent>
        <TabsContent value="reactions">
          {tabLoading && activeTab === "reactions" ? (
            <LoaderPage text="Loading polls..." />
          ) : (
            <UserReactions polls={tabData.reactions} />
          )}
        </TabsContent>
        <TabsContent value="fantasy">
          {tabLoading && activeTab === "fantasy" ? (
            <LoaderPage text="Loading fantasy points..." />
          ) : (
            <FantasyPoints players={tabData.fantasy} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
