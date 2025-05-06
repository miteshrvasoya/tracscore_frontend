import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, Search, Trophy } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function TournamentsPage() {
  return (
    <div className="container py-6 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Tournaments</h1>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search tournaments..." className="w-full sm:w-[250px] pl-8" />
          </div>
          <Button className="bg-cricket-green-600 hover:bg-cricket-green-700" asChild>
            <Link href="/admin/tournaments/create">Create Tournament</Link>
          </Button>
        </div>
      </div>

      <Tabs defaultValue="ongoing" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="ongoing">Ongoing</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="ongoing" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Ongoing Tournament Card 1 */}
            <Link href="/tournaments/1" className="block">
              <Card className="card-hover h-full transition-all">
                <div className="relative h-40">
                  <Image
                    src="/placeholder.svg?height=300&width=500"
                    alt="ICC Cricket World Cup"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                    <Badge className="w-fit mb-2 bg-cricket-green-600">ODI</Badge>
                    <h3 className="text-xl font-bold text-white">ICC Cricket World Cup 2025</h3>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar size={16} />
                        <span>Feb 15 - Apr 10, 2025</span>
                      </div>
                      <Badge>Group Stage</Badge>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin size={16} />
                      <span>India</span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Trophy size={16} />
                      <span>10 Teams</span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium">Current Leaders:</span>
                      <span>India, Australia</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Ongoing Tournament Card 2 */}
            <Link href="/tournaments/2" className="block">
              <Card className="card-hover h-full transition-all">
                <div className="relative h-40">
                  <Image src="/placeholder.svg?height=300&width=500" alt="IPL 2025" fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                    <Badge className="w-fit mb-2 bg-cricket-orange-600">T20</Badge>
                    <h3 className="text-xl font-bold text-white">Indian Premier League 2025</h3>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar size={16} />
                        <span>Mar 10 - May 25, 2025</span>
                      </div>
                      <Badge>League Stage</Badge>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin size={16} />
                      <span>India</span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Trophy size={16} />
                      <span>10 Teams</span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium">Current Leaders:</span>
                      <span>Mumbai Indians, Chennai Super Kings</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Ongoing Tournament Card 3 */}
            <Link href="/tournaments/3" className="block">
              <Card className="card-hover h-full transition-all">
                <div className="relative h-40">
                  <Image src="/placeholder.svg?height=300&width=500" alt="The Ashes" fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                    <Badge className="w-fit mb-2">Test</Badge>
                    <h3 className="text-xl font-bold text-white">The Ashes 2025</h3>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar size={16} />
                        <span>Jan 5 - Mar 5, 2025</span>
                      </div>
                      <Badge>3rd Test</Badge>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin size={16} />
                      <span>Australia</span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Trophy size={16} />
                      <span>2 Teams</span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium">Current Score:</span>
                      <span>England 1-1 Australia</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Upcoming Tournament Card 1 */}
            <Link href="/tournaments/4" className="block">
              <Card className="card-hover h-full transition-all">
                <div className="relative h-40">
                  <Image
                    src="/placeholder.svg?height=300&width=500"
                    alt="T20 World Cup"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                    <Badge className="w-fit mb-2 bg-cricket-orange-600">T20</Badge>
                    <h3 className="text-xl font-bold text-white">ICC T20 World Cup 2026</h3>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar size={16} />
                        <span>Oct 15 - Nov 20, 2026</span>
                      </div>
                      <Badge variant="outline">Upcoming</Badge>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin size={16} />
                      <span>South Africa & Zimbabwe</span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Trophy size={16} />
                      <span>16 Teams</span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium">Registration:</span>
                      <span>Opens Jun 2026</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Upcoming Tournament Card 2 */}
            <Link href="/tournaments/5" className="block">
              <Card className="card-hover h-full transition-all">
                <div className="relative h-40">
                  <Image src="/placeholder.svg?height=300&width=500" alt="Asia Cup" fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                    <Badge className="w-fit mb-2 bg-cricket-green-600">ODI</Badge>
                    <h3 className="text-xl font-bold text-white">Asia Cup 2025</h3>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar size={16} />
                        <span>Sep 10 - Sep 30, 2025</span>
                      </div>
                      <Badge variant="outline">Upcoming</Badge>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin size={16} />
                      <span>Sri Lanka</span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Trophy size={16} />
                      <span>6 Teams</span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium">Defending Champion:</span>
                      <span>India</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Completed Tournament Card 1 */}
            <Link href="/tournaments/6" className="block">
              <Card className="card-hover h-full transition-all">
                <div className="relative h-40">
                  <Image
                    src="/placeholder.svg?height=300&width=500"
                    alt="World Test Championship"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                    <Badge className="w-fit mb-2">Test</Badge>
                    <h3 className="text-xl font-bold text-white">World Test Championship 2023-25</h3>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar size={16} />
                        <span>Jun 2023 - Jan 2025</span>
                      </div>
                      <Badge variant="outline">Completed</Badge>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin size={16} />
                      <span>Multiple Venues</span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Trophy size={16} />
                      <span>9 Teams</span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium">Winner:</span>
                      <span>Australia</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Completed Tournament Card 2 */}
            <Link href="/tournaments/7" className="block">
              <Card className="card-hover h-full transition-all">
                <div className="relative h-40">
                  <Image
                    src="/placeholder.svg?height=300&width=500"
                    alt="T20 World Cup 2024"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                    <Badge className="w-fit mb-2 bg-cricket-orange-600">T20</Badge>
                    <h3 className="text-xl font-bold text-white">ICC T20 World Cup 2024</h3>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar size={16} />
                        <span>Jun 1 - Jun 29, 2024</span>
                      </div>
                      <Badge variant="outline">Completed</Badge>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin size={16} />
                      <span>West Indies & USA</span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Trophy size={16} />
                      <span>20 Teams</span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium">Winner:</span>
                      <span>India</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
