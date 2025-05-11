import { TabsContent } from "@radix-ui/react-tabs";
import { Card, CardContent } from "../ui/card";
import { PlayerHoverCard } from "./player-hover-card";
import { BatterBowlerHistory } from "./batter-bowler-history";
import { MatchInsightsCard } from "./match-insights-card";
import { CommentaryItem } from "./commentary-item";
import React, { useState, useMemo } from "react";

export function MatchCommentory({ matchData }: { matchData: any }) {
    const [commentaryFilter, setCommentaryFilter] = useState("all");

    console.log("Match Commentary Data: ", matchData);

    // Example: matchData.commentary is assumed to be an array of commentary items
    const filteredCommentary = useMemo(() => {
        if (!matchData?.commentary) return [];
        switch (commentaryFilter) {
            case "boundaries":
                return matchData.commentary.filter((item: any) => item.ballType === "four" || item.ballType === "six");
            case "wickets":
                return matchData.commentary.filter((item: any) => item.ballType === "wicket");
            case "extras":
                return matchData.commentary.filter((item: any) => item.ballType === "extra");
            case "reviews":
                return matchData.commentary.filter((item: any) => item.ballType === "review");
            default:
                return matchData.commentary;
        }
    }, [matchData, commentaryFilter]);

    // You may need to define matchId and batterBowlerData as well, depending on your data structure
    const matchId = matchData?.id;
    const batterBowlerData = matchData?.batterBowlerData || {};

    return (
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

                            {matchData?.status === "Scheduled" ? (
                                <div className="text-center p-4">
                                    <p className="text-muted-foreground">Commentary will be available once the match starts</p>
                                </div>
                            ) : filteredCommentary?.length > 0 ? (
                                <div className="space-y-1">
                                    {filteredCommentary.map((item: any, index: any) => (
                                        <CommentaryItem
                                            key={index}
                                            over={item.over}
                                            bowler={item.bowler}
                                            batter={item.batter}
                                            text={item.text}
                                            isHighlight={item.isHighlight}
                                            ballType={item.ballType}
                                            isNew={item.isNew}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center p-4">
                                    <p className="text-muted-foreground">No commentary data available</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <MatchInsightsCard
                        matchId={matchId}
                        team1={matchData?.team1?.name}
                        team2={matchData?.team2?.name}
                        venue={matchData?.venue || "N/A"}
                    />

                    {batterBowlerData?.batter && batterBowlerData?.bowler && (
                        <BatterBowlerHistory
                            batter={batterBowlerData.batter}
                            bowler={batterBowlerData.bowler}
                            history={batterBowlerData.history}
                        />
                    )}
                </div>
            </div>
        </TabsContent>
    )
}