"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Search, Loader2, UserPlus, User } from "lucide-react"
import { searchPlayerByMobile } from "@/mock/player-data"
import { QuickAddPlayerModal } from "./quick-add-player-modal"
import { toast } from "@/hooks/use-toast"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface PlayerSearchByMobileProps {
  onPlayerFound: (player: any) => void
  onCreateNewPlayer?: (mobileNumber: string) => void
}

export function PlayerSearchByMobile({ onPlayerFound, onCreateNewPlayer }: PlayerSearchByMobileProps) {
  const [mobileNumber, setMobileNumber] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [searchResult, setSearchResult] = useState<any | null>(null)
  const [showAddPlayerModal, setShowAddPlayerModal] = useState(false)
  const [searchPerformed, setSearchPerformed] = useState(false)

  const handleSearch = async () => {
    // Validate mobile number
    if (!mobileNumber || mobileNumber.length < 10) {
      toast({
        title: "Invalid Mobile Number",
        description: "Please enter a valid 10-digit mobile number",
        variant: "destructive",
      })
      return
    }

    try {
      setIsSearching(true)
      setSearchResult(null)
      setSearchPerformed(true)

      // In a real app, this would be an API call
      // For now, we'll simulate with a timeout
      await new Promise((resolve) => setTimeout(resolve, 800))

      // Search for player by mobile number
      const player = searchPlayerByMobile(mobileNumber)

      if (player) {
        setSearchResult(player)
        toast({
          title: "Player Found",
          description: `Found ${player.name} with this mobile number.`,
          variant: "success",
        })
      } else {
        setSearchResult(null)
        toast({
          title: "Player Not Found",
          description: "No player found with this mobile number.",
          variant: "default",
        })
      }
    } catch (error) {
      console.error("Error searching player:", error)
      toast({
        title: "Error",
        description: "Failed to search player. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSearching(false)
    }
  }

  const handleAddPlayer = () => {
    setShowAddPlayerModal(true)
  }

  const handlePlayerAdded = (player: any) => {
    setSearchResult(player)
    onPlayerFound(player)
  }

  const handleAddToTeam = () => {
    if (searchResult) {
      onPlayerFound(searchResult)
      setMobileNumber("")
      setSearchResult(null)
      toast({
        title: "Player Added to Team",
        description: `${searchResult.name} has been added to the team.`,
        variant: "success",
      })
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col space-y-2">
        <Label htmlFor="mobileSearch">Search Player by Mobile Number</Label>
        <div className="flex space-x-2">
          <Input
            id="mobileSearch"
            placeholder="Enter 10-digit mobile number"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            type="tel"
            maxLength={10}
            className="flex-1"
          />
          <Button onClick={handleSearch} variant="outline" disabled={isSearching || mobileNumber.length < 10}>
            {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            <span className="ml-2 hidden sm:inline">Search</span>
          </Button>
        </div>
      </div>

      {searchResult && (
        <Alert className="bg-muted/50">
          <User className="h-4 w-4" />
          <AlertTitle className="flex items-center justify-between">
            <span>Player Found</span>
            <Button size="sm" onClick={handleAddToTeam} className="bg-cricket-green-600 hover:bg-cricket-green-700">
              Add to Team
            </Button>
          </AlertTitle>
          <AlertDescription className="flex items-center space-x-4 mt-2">
            <Avatar className="h-12 w-12">
              <AvatarImage src={searchResult.image || "/placeholder.svg"} alt={searchResult.name} />
              <AvatarFallback>{searchResult.name.substring(0, 2)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{searchResult.name}</p>
              <p className="text-sm text-muted-foreground">
                {searchResult.role} • {searchResult.country}
              </p>
              <p className="text-xs text-muted-foreground">
                {searchResult.isRegistered ? "Registered User" : "Temporary User"}
              </p>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {!searchResult && !isSearching && mobileNumber.length >= 10 && (
        <Alert variant="default" className="bg-muted/50">
          <UserPlus className="h-4 w-4" />
          <AlertTitle>Player Not Found</AlertTitle>
          <AlertDescription className="flex items-center justify-between">
            <span>No player found with this mobile number.</span>
            <Button size="sm" onClick={handleAddPlayer} className="bg-cricket-green-600 hover:bg-cricket-green-700">
              Add New Player
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {searchPerformed && !isSearching && !searchResult && (
        <div className="mt-4 text-center">
          <p className="text-muted-foreground mb-2">No player found with this mobile number.</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onCreateNewPlayer && onCreateNewPlayer(mobileNumber)}
            className="mt-2"
          >
            <UserPlus className="mr-2 h-4 w-4" />
            Create New Player
          </Button>
        </div>
      )}

      <QuickAddPlayerModal
        isOpen={showAddPlayerModal}
        onClose={() => setShowAddPlayerModal(false)}
        mobileNumber={mobileNumber}
        onPlayerAdded={handlePlayerAdded}
      />
    </div>
  )
}
