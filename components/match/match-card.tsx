import { Badge, Calendar, Clock, Link, MapPin, Trophy } from "lucide-react";
import { Card, CardContent, CardHeader } from "../ui/card";

export const MatchCard = ({ match }: { match: any }) => {

    console.log("MatchCard", match);

    return (
        <Link key={match.id} href={`/matches/${match.id}`} className="block">
            <Card className="card-hover h-full overflow-hidden transition-all">
                <CardHeader
                    className={`p-4 ${match.status === "live"
                            ? "bg-gradient-to-r from-cricket-green-800 to-cricket-green-900"
                            : "bg-gradient-to-r from-slate-800 to-slate-900"
                        }`}
                >
                    <Badge
                        className={`w-fit ${match.status === "live"
                                ? "bg-red-500 text-white animate-pulse"
                                : "bg-gray-500"
                            }`}
                    >
                        {match.status === "live" ? "LIVE" : "Completed"}
                    </Badge>

                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            <span className="text-xs">{match.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock size={16} />
                            <span className="text-xs">
                                {match.team1?.overs || match.team2?.overs || match.stage || "--"}{" "}
                                Overs
                            </span>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="p-4">
                    <div className="flex flex-col gap-4">
                        {[match.team1, match.team2].map((team, index) => (
                            <div
                                className="flex justify-between items-center"
                                key={team?.code || index}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                                        <span className="font-bold">{team?.code}</span>
                                    </div>
                                    <span className="font-medium">{team?.name}</span>
                                </div>

                                <div className="flex items-center">
                                    <span
                                        className={`text-xl font-bold ${index === 1 && match.status === "live"
                                                ? "neon-green-glow animate-score-update"
                                                : ""
                                            }`}
                                    >
                                        {team?.score || (match.status === "live" ? "Yet to bat" : "--")}
                                    </span>
                                </div>
                            </div>
                        ))}

                        <div className="text-sm text-muted-foreground">
                            <p>{match.battingSummary || "de Kock 47(39), Markram 31(26)"}</p>
                            <p>{match.bowlingSummary || "Archer 1/23, Woakes 1/18"}</p>
                        </div>

                        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <MapPin size={14} />
                                <span>{match.venue}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Trophy size={14} />
                                <span>{match.tournament}</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
};
