import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Trophy } from "lucide-react"

export default function PlayerProfile() {
  return (
    <div className="container py-6 space-y-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Player Info Card */}
        <Card className="md:w-1/3">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="relative w-32 h-32 rounded-full overflow-hidden mb-4">
              <Image src="/placeholder.svg?height=300&width=300" alt="Player avatar" fill className="object-cover" />
            </div>
            <Badge className="mb-2 bg-cricket-green-600">Batsman</Badge>
            <h1 className="text-2xl font-bold mb-1 neon-green-glow">Virat Kohli</h1>
            <p className="text-sm text-muted-foreground mb-4">India | Right-handed Batsman</p>

            <div className="w-full grid grid-cols-2 gap-4 mt-4">
              <div className="bg-secondary rounded p-3 text-center">
                <div className="text-sm text-muted-foreground">Age</div>
                <div className="text-xl font-bold">36</div>
              </div>
              <div className="bg-secondary rounded p-3 text-center">
                <div className="text-sm text-muted-foreground">Matches</div>
                <div className="text-xl font-bold">492</div>
              </div>
              <div className="bg-secondary rounded p-3 text-center">
                <div className="text-sm text-muted-foreground">Runs</div>
                <div className="text-xl font-bold">25,834</div>
              </div>
              <div className="bg-secondary rounded p-3 text-center">
                <div className="text-sm text-muted-foreground">Average</div>
                <div className="text-xl font-bold">53.4</div>
              </div>
              <div className="bg-secondary rounded p-3 text-center">
                <div className="text-sm text-muted-foreground">100s</div>
                <div className="text-xl font-bold">74</div>
              </div>
              <div className="bg-secondary rounded p-3 text-center">
                <div className="text-sm text-muted-foreground">50s</div>
                <div className="text-xl font-bold">129</div>
              </div>
            </div>

            <div className="w-full mt-6 space-y-2">
              <h3 className="text-lg font-medium">Teams</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                <Badge variant="outline">India</Badge>
                <Badge variant="outline">Royal Challengers</Badge>
                <Badge variant="outline">Delhi</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats & Recent Matches */}
        <div className="md:w-2/3 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] w-full bg-secondary/30 rounded-md flex items-center justify-center">
                <p className="text-muted-foreground">Performance chart will be displayed here</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-secondary/30 rounded-md p-4 text-center">
                  <h3 className="text-lg font-medium mb-2">Batting Form</h3>
                  <div className="flex justify-center gap-1">
                    <span className="w-6 h-6 rounded-full bg-cricket-green-600 flex items-center justify-center text-xs">
                      86
                    </span>
                    <span className="w-6 h-6 rounded-full bg-cricket-green-600 flex items-center justify-center text-xs">
                      42
                    </span>
                    <span className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center text-xs">12</span>
                    <span className="w-6 h-6 rounded-full bg-cricket-green-600 flex items-center justify-center text-xs">
                      67
                    </span>
                    <span className="w-6 h-6 rounded-full bg-cricket-green-600 flex items-center justify-center text-xs">
                      103
                    </span>
                  </div>
                </div>

                <div className="bg-secondary/30 rounded-md p-4 text-center">
                  <h3 className="text-lg font-medium mb-2">Strike Rate</h3>
                  <div className="text-2xl font-bold">94.7</div>
                  <div className="text-xs text-muted-foreground">Last 10 matches</div>
                </div>

                <div className="bg-secondary/30 rounded-md p-4 text-center">
                  <h3 className="text-lg font-medium mb-2">Boundaries</h3>
                  <div className="flex justify-center gap-6">
                    <div>
                      <div className="text-2xl font-bold">42</div>
                      <div className="text-xs text-muted-foreground">Fours</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">18</div>
                      <div className="text-xs text-muted-foreground">Sixes</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Matches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-md">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className="bg-cricket-green-600">ODI</Badge>
                      <span className="text-sm">vs Australia</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} />
                        <span>Today</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="text-xl font-bold">86* (72)</div>
                    <div className="text-xs text-muted-foreground">8 fours, 3 sixes</div>
                  </div>

                  <Button size="sm" asChild>
                    <Link href="/matches/1">View Match</Link>
                  </Button>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-md">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className="bg-cricket-green-600">ODI</Badge>
                      <span className="text-sm">vs Australia</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} />
                        <span>3 days ago</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="text-xl font-bold">42 (38)</div>
                    <div className="text-xs text-muted-foreground">5 fours, 1 six</div>
                  </div>

                  <Button size="sm" asChild>
                    <Link href="/matches/7">View Match</Link>
                  </Button>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-md">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className="bg-cricket-green-600">ODI</Badge>
                      <span className="text-sm">vs Australia</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} />
                        <span>6 days ago</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="text-xl font-bold">12 (15)</div>
                    <div className="text-xs text-muted-foreground">1 four, 0 sixes</div>
                  </div>

                  <Button size="sm" asChild>
                    <Link href="/matches/8">View Match</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Tabs defaultValue="stats" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="stats">Career Stats</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming Matches</TabsTrigger>
        </TabsList>

        <TabsContent value="stats" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Format-wise Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2">Format</th>
                      <th className="text-center py-3 px-2">Matches</th>
                      <th className="text-center py-3 px-2">Innings</th>
                      <th className="text-center py-3 px-2">Runs</th>
                      <th className="text-center py-3 px-2">Average</th>
                      <th className="text-center py-3 px-2">Strike Rate</th>
                      <th className="text-center py-3 px-2">100s</th>
                      <th className="text-center py-3 px-2">50s</th>
                      <th className="text-center py-3 px-2">Best</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="py-3 px-2 font-medium">Test</td>
                      <td className="text-center py-3 px-2">108</td>
                      <td className="text-center py-3 px-2">183</td>
                      <td className="text-center py-3 px-2">8,676</td>
                      <td className="text-center py-3 px-2">49.3</td>
                      <td className="text-center py-3 px-2">57.4</td>
                      <td className="text-center py-3 px-2">29</td>
                      <td className="text-center py-3 px-2">28</td>
                      <td className="text-center py-3 px-2">254*</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-2 font-medium">ODI</td>
                      <td className="text-center py-3 px-2">284</td>
                      <td className="text-center py-3 px-2">275</td>
                      <td className="text-center py-3 px-2">13,848</td>
                      <td className="text-center py-3 px-2">58.7</td>
                      <td className="text-center py-3 px-2">93.8</td>
                      <td className="text-center py-3 px-2">50</td>
                      <td className="text-center py-3 px-2">72</td>
                      <td className="text-center py-3 px-2">183</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-2 font-medium">T20I</td>
                      <td className="text-center py-3 px-2">115</td>
                      <td className="text-center py-3 px-2">107</td>
                      <td className="text-center py-3 px-2">4,008</td>
                      <td className="text-center py-3 px-2">52.7</td>
                      <td className="text-center py-3 px-2">137.9</td>
                      <td className="text-center py-3 px-2">1</td>
                      <td className="text-center py-3 px-2">37</td>
                      <td className="text-center py-3 px-2">122*</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-2 font-medium">IPL</td>
                      <td className="text-center py-3 px-2">237</td>
                      <td className="text-center py-3 px-2">229</td>
                      <td className="text-center py-3 px-2">7,263</td>
                      <td className="text-center py-3 px-2">37.2</td>
                      <td className="text-center py-3 px-2">130.1</td>
                      <td className="text-center py-3 px-2">7</td>
                      <td className="text-center py-3 px-2">50</td>
                      <td className="text-center py-3 px-2">113</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Awards & Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-4 p-4 border rounded-md">
                  <div className="rounded-full bg-cricket-orange-600/20 p-3">
                    <Trophy className="h-6 w-6 text-cricket-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">ICC Cricketer of the Year</h3>
                    <p className="text-sm text-muted-foreground">2017, 2018, 2023</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border rounded-md">
                  <div className="rounded-full bg-cricket-green-600/20 p-3">
                    <Trophy className="h-6 w-6 text-cricket-green-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">ICC ODI Player of the Year</h3>
                    <p className="text-sm text-muted-foreground">2012, 2017, 2018</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border rounded-md">
                  <div className="rounded-full bg-cricket-orange-600/20 p-3">
                    <Trophy className="h-6 w-6 text-cricket-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">Rajiv Gandhi Khel Ratna Award</h3>
                    <p className="text-sm text-muted-foreground">2018</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border rounded-md">
                  <div className="rounded-full bg-cricket-green-600/20 p-3">
                    <Trophy className="h-6 w-6 text-cricket-green-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">Padma Shri</h3>
                    <p className="text-sm text-muted-foreground">2017</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border rounded-md">
                  <div className="rounded-full bg-cricket-orange-600/20 p-3">
                    <Trophy className="h-6 w-6 text-cricket-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">Arjuna Award</h3>
                    <p className="text-sm text-muted-foreground">2013</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border rounded-md">
                  <div className="rounded-full bg-cricket-green-600/20 p-3">
                    <Trophy className="h-6 w-6 text-cricket-green-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">ICC Test Player of the Year</h3>
                    <p className="text-sm text-muted-foreground">2018</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Matches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-md">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className="bg-cricket-green-600">ODI</Badge>
                      <span className="text-sm">India vs Australia</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} />
                        <span>Mar 22, 2025</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin size={14} />
                    <span>Sydney Cricket Ground</span>
                  </div>

                  <Button size="sm" asChild>
                    <Link href="/matches/9">View Match</Link>
                  </Button>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-md">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className="bg-cricket-green-600">ODI</Badge>
                      <span className="text-sm">India vs Australia</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} />
                        <span>Mar 25, 2025</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin size={14} />
                    <span>Adelaide Oval</span>
                  </div>

                  <Button size="sm" asChild>
                    <Link href="/matches/10">View Match</Link>
                  </Button>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-md">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className="bg-cricket-orange-600">T20I</Badge>
                      <span className="text-sm">India vs England</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} />
                        <span>Apr 5, 2025</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin size={14} />
                    <span>Lord's, London</span>
                  </div>

                  <Button size="sm" asChild>
                    <Link href="/matches/11">View Match</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
