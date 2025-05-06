import { TabsContent } from "@radix-ui/react-tabs";
import { Card, CardContent } from "../ui/card";
import { PlayerHoverCard } from "./player-hover-card";

export function MatchScorecard({matchData}: {matchData: any}) {
    
    console.log("Match Data :::", matchData);

    return (
        <TabsContent value="scorecard">
            <Card className="shadow-md">
                <CardContent className="p-6">
                    {matchData?.status === "Scheduled" ? (
                        <div className="text-center p-4">
                            <p className="text-muted-foreground">Scorecard will be available once the match starts</p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Team 1 Innings */}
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
                                            {matchData.team1?.innings?.map((batter: any, index: any) => (
                                                <tr key={index} className="hover:bg-muted/50 transition-colors">
                                                    <td className="py-2 px-2 font-medium">
                                                        <PlayerHoverCard playerId={batter.playerId} playerName={batter.playerName}>
                                                            {batter.playerName}
                                                        </PlayerHoverCard>
                                                    </td>
                                                    <td className="py-2 px-2 text-sm">{batter.dismissal}</td>
                                                    <td className="py-2 px-2 text-right">{batter?.runs}</td>
                                                    <td className="py-2 px-2 text-right">{batter?.balls}</td>
                                                    <td className="py-2 px-2 text-right">{batter?.fours}</td>
                                                    <td className="py-2 px-2 text-right">{batter?.sixes}</td>
                                                    <td className="py-2 px-2 text-right">{batter.strikeRate}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                        <tfoot>
                                            <tr className="border-t bg-muted/30">
                                                <td colSpan={2} className="py-2 px-2 font-medium">Total</td>
                                                <td className="py-2 px-2 text-right font-medium">{matchData.team1?.score}</td>
                                                <td className="py-2 px-2 text-right">({matchData.team1?.overs} ov)</td>
                                                <td className="py-2 px-2 text-right">
                                                    {
                                                        matchData.team1?.innings?.reduce((sum: any, b: any) => sum + b.fours, 0)
                                                    }
                                                </td>
                                                <td className="py-2 px-2 text-right">
                                                    {
                                                        matchData.team1?.innings?.reduce((sum: any, b: any) => sum + b.sixes, 0)
                                                    }
                                                </td>
                                                <td className="py-2 px-2 text-right">
                                                    {
                                                        (
                                                            matchData.team1?.innings?.reduce((sum: any, b: any) => sum + b.runs, 0) /
                                                            matchData.team1?.innings?.reduce((sum: any, b: any) => sum + b.balls, 1)
                                                        ).toFixed(2)
                                                    }
                                                </td>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            </div>

                            {/* Team 2 Innings */}
                            {matchData.status === "Completed" && (
                                <div>
                                    <h3 className="text-lg font-medium mb-3">{matchData.team2?.name} Innings</h3>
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
                                                {matchData.team2?.innings?.map((batter: any, index: any) => (
                                                    <tr key={index} className="hover:bg-muted/50 transition-colors">
                                                        <td className="py-2 px-2 font-medium">
                                                            <PlayerHoverCard playerId={batter.playerId} playerName={batter.playerName}>
                                                                {batter.playerName}
                                                            </PlayerHoverCard>
                                                        </td>
                                                        <td className="py-2 px-2 text-sm">{batter.dismissal}</td>
                                                        <td className="py-2 px-2 text-right">{batter.runs}</td>
                                                        <td className="py-2 px-2 text-right">{batter.balls}</td>
                                                        <td className="py-2 px-2 text-right">{batter.fours}</td>
                                                        <td className="py-2 px-2 text-right">{batter.sixes}</td>
                                                        <td className="py-2 px-2 text-right">{batter.strikeRate.toFixed(2)}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                            <tfoot>
                                                <tr className="border-t bg-muted/30">
                                                    <td colSpan={2} className="py-2 px-2 font-medium">Total</td>
                                                    <td className="py-2 px-2 text-right font-medium">{matchData.team2?.score}</td>
                                                    <td className="py-2 px-2 text-right">({matchData.team2?.overs} ov)</td>
                                                    <td className="py-2 px-2 text-right">
                                                        {
                                                            matchData.team2?.innings?.reduce((sum: any, b: any) => sum + b.fours, 0)
                                                        }
                                                    </td>
                                                    <td className="py-2 px-2 text-right">
                                                        {
                                                            matchData.team2?.innings?.reduce((sum: any, b: any) => sum + b.sixes, 0)
                                                        }
                                                    </td>
                                                    <td className="py-2 px-2 text-right">
                                                        {
                                                            (
                                                                matchData.team2?.innings?.reduce((sum: any, b: any) => sum + b.runs, 0) /
                                                                matchData.team2?.innings?.reduce((sum: any, b: any) => sum + b.balls, 1)
                                                            ).toFixed(2)
                                                        }
                                                    </td>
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
    )
}