"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Check, Loader2, Upload, UserPlus } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { mockPlayers } from "@/mock/player-data"
import { mockGrounds } from "@/mock/ground-data"
import { createTeam, updateTeam } from "@/services/teamService"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { toast } from "@/hooks/use-toast"
import { PlayerSearchByMobile } from "./player-search-by-mobile"
import { useMobile } from "@/hooks/use-mobile"

export type TeamFormData = {
  id?: string
  name: string
  code: string
  type: string
  country: string
  homeGround: string
  coach: string
  captain: string
  description: string
  founded: string
  colors: string
  players: string[]
  logo?: string
}

interface TeamFormModalProps {
  isOpen: boolean
  onClose: () => void
  initialData?: Partial<TeamFormData>
  onSuccess?: (team: TeamFormData) => void
  mode: "create" | "edit"
  onAddPlayer?: (mobileNumber: string, teamId: string) => void
}

export function TeamFormModal({ isOpen, onClose, initialData, onSuccess, mode, onAddPlayer }: TeamFormModalProps) {
  const router = useRouter()
  const isMobile = useMobile()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const [activeTab, setActiveTab] = useState("details")
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [selectedPlayers, setSelectedPlayers] = useState<any[]>([])

  const [formData, setFormData] = useState<TeamFormData>({
    name: "",
    code: "",
    type: "",
    country: "",
    homeGround: "",
    coach: "",
    captain: "",
    description: "",
    founded: "",
    colors: "#0070FF",
    players: [],
  })

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...formData,
        ...initialData,
        players: initialData.players || [],
      })

      if (initialData.logo) {
        setLogoPreview(initialData.logo)
      }
    }
  }, [initialData, isOpen])

  useEffect(() => {
    // Load player details for the selected player IDs
    const players = mockPlayers.filter((player) => formData.players.includes(player.id))
    setSelectedPlayers(players)
  }, [formData.players])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        if (event.target?.result) {
          setLogoPreview(event.target.result as string)
          setFormData({
            ...formData,
            logo: event.target.result as string,
          })
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const togglePlayerSelection = (playerId: string) => {
    setFormData((prev) => {
      const players = [...prev.players]
      const index = players.indexOf(playerId)

      if (index > -1) {
        players.splice(index, 1)
      } else {
        players.push(playerId)
      }

      return {
        ...prev,
        players,
      }
    })
  }

  const handlePlayerFound = (player: any) => {
    // Check if player is already in the team
    if (formData.players.includes(player.id)) {
      toast({
        title: "Player Already Added",
        description: `${player.name} is already in the team.`,
        variant: "default",
      })
      return
    }

    // Add player to the team
    setFormData((prev) => ({
      ...prev,
      players: [...prev.players, player.id],
    }))

    // Update selected players list
    setSelectedPlayers((prev) => [...prev, player])

    // Show success toast
    toast({
      title: "Player Added",
      description: `${player.name} has been added to the team.`,
      variant: "success",
    })
  }

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true)
      setErrorMessage("")
      setSuccessMessage("")

      // Validate form
      if (!formData.name || !formData.code || !formData.type) {
        setErrorMessage("Please fill in all required fields")
        return
      }

      // In a real app, you would submit to an API
      // For now, we'll simulate with a timeout
      await new Promise((resolve) => setTimeout(resolve, 1000))

      let result
      if (mode === "create") {
        result = await createTeam(formData)
        setSuccessMessage("Team created successfully!")
      } else {
        result = await updateTeam(formData.id!, formData)
        setSuccessMessage("Team updated successfully!")
      }

      // Show success toast
      toast({
        title: mode === "create" ? "Team Created" : "Team Updated",
        description:
          mode === "create"
            ? `${formData.name} has been created successfully.`
            : `${formData.name} has been updated successfully.`,
        variant: "success",
      })

      // Call onSuccess callback with the result
      if (onSuccess) {
        onSuccess(formData)
      }

      // Close modal after a delay
      setTimeout(() => {
        onClose()
        // Refresh the page or redirect if needed
        if (mode === "create" && !onSuccess) {
          router.push("/admin/teams")
        }
      }, 1500)
    } catch (error) {
      console.error("Error submitting team:", error)
      setErrorMessage("An error occurred. Please try again.")

      // Show error toast
      toast({
        title: "Error",
        description: "Failed to save team. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>{mode === "create" ? "Create New Team" : "Edit Team"}</DialogTitle>
          <DialogDescription>
            {mode === "create" ? "Fill in the details to create a new team" : "Update the team information"}
          </DialogDescription>
        </DialogHeader>

        {errorMessage && (
          <Alert variant="destructive" className="mb-4">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        )}

        {successMessage && (
          <Alert className="mb-4 border-green-500 bg-green-500/10">
            <Check className="h-4 w-4 text-green-500" />
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>{successMessage}</AlertDescription>
          </Alert>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="mb-4">
            <TabsTrigger value="details">Team Details</TabsTrigger>
            <TabsTrigger value="players">Players</TabsTrigger>
            <TabsTrigger value="ground">Home Ground</TabsTrigger>
          </TabsList>

          <ScrollArea className="flex-1 pr-4">
            <TabsContent value="details" className="space-y-4 mt-0">
              <div className="flex justify-center mb-6">
                <div className="relative w-32 h-32 rounded-full bg-secondary flex items-center justify-center border-2 border-dashed border-muted-foreground cursor-pointer hover:bg-secondary/80 transition-colors">
                  {logoPreview ? (
                    <Avatar className="w-full h-full">
                      <AvatarImage src={logoPreview || "/placeholder.svg"} alt="Team logo" className="object-cover" />
                      <AvatarFallback>{formData.code}</AvatarFallback>
                    </Avatar>
                  ) : formData.code ? (
                    <span className="text-3xl font-bold">{formData.code}</span>
                  ) : (
                    <Upload className="h-6 w-6 text-muted-foreground" />
                  )}
                  <input
                    type="file"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    accept="image/*"
                    onChange={handleLogoChange}
                  />
                  <span className="sr-only">Upload team logo</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Team Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="e.g. India"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="code">
                    Team Code <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="code"
                    name="code"
                    placeholder="e.g. IND"
                    value={formData.code}
                    onChange={handleInputChange}
                    required
                    maxLength={3}
                  />
                  <p className="text-xs text-muted-foreground">Maximum 3 characters</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">
                    Team Type <span className="text-red-500">*</span>
                  </Label>
                  <Select value={formData.type} onValueChange={(value) => handleSelectChange("type", value)}>
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Select team type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="International">International</SelectItem>
                      <SelectItem value="Franchise">Franchise</SelectItem>
                      <SelectItem value="Domestic">Domestic</SelectItem>
                      <SelectItem value="Club">Club</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    name="country"
                    placeholder="e.g. India"
                    value={formData.country}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="founded">Founded Year</Label>
                  <Input
                    id="founded"
                    name="founded"
                    placeholder="e.g. 1932"
                    value={formData.founded}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="coach">Coach</Label>
                  <Input
                    id="coach"
                    name="coach"
                    placeholder="e.g. Rahul Dravid"
                    value={formData.coach}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="colors">Team Colors</Label>
                  <div className="flex gap-2">
                    <Input
                      id="colors"
                      name="colors"
                      type="color"
                      className="w-12 h-10 p-1"
                      value={formData.colors}
                      onChange={handleInputChange}
                    />
                    <Input value={formData.colors} onChange={handleInputChange} name="colors" className="flex-1" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Team Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Enter team description"
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                />
              </div>
            </TabsContent>

            <TabsContent value="players" className="space-y-4 mt-0">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium">
                  Selected Players: <Badge variant="outline">{formData.players.length}</Badge>
                </h3>
                <Button variant="outline" size="sm" type="button">
                  <Upload className="mr-2 h-4 w-4" /> Import Players
                </Button>
              </div>

              {/* Mobile number search section */}
              <div className="border rounded-md p-4 mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <UserPlus className="h-5 w-5 text-cricket-green-600" />
                  <h3 className="font-medium">Add Player by Mobile Number</h3>
                </div>
                <PlayerSearchByMobile
                  onPlayerFound={handlePlayerFound}
                  onCreateNewPlayer={(mobileNumber) => {
                    if (onAddPlayer) {
                      // Pass a temporary ID if we're creating a new team
                      const tempId = formData.id || `temp-team-${Date.now()}`
                      onAddPlayer(mobileNumber, tempId)
                    }
                  }}
                />
              </div>

              <div className="space-y-2 mb-4">
                <Label htmlFor="captain">Team Captain</Label>
                <Select
                  value={formData.captain}
                  onValueChange={(value) => handleSelectChange("captain", value)}
                  disabled={formData.players.length === 0}
                >
                  <SelectTrigger id="captain">
                    <SelectValue placeholder="Select captain" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedPlayers.map((player) => (
                      <SelectItem key={player.id} value={player.id}>
                        {player.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <h3 className="text-sm font-medium text-muted-foreground mb-2">All Players</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {mockPlayers.map((player) => (
                  <div
                    key={player.id}
                    className={`border rounded-md p-3 cursor-pointer transition-colors ${
                      formData.players.includes(player.id)
                        ? "border-cricket-green-600 bg-cricket-green-600/10"
                        : "hover:border-muted-foreground"
                    }`}
                    onClick={() => togglePlayerSelection(player.id)}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={player.image || "/placeholder.svg"} alt={player.name} />
                        <AvatarFallback>{player.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="font-medium">{player.name}</div>
                        <div className="text-xs text-muted-foreground">{player.role}</div>
                      </div>
                      {formData.players.includes(player.id) && <Check size={18} className="text-cricket-green-600" />}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="ground" className="space-y-4 mt-0">
              <div className="space-y-2">
                <Label htmlFor="homeGround">Home Ground</Label>
                <Select value={formData.homeGround} onValueChange={(value) => handleSelectChange("homeGround", value)}>
                  <SelectTrigger id="homeGround">
                    <SelectValue placeholder="Select home ground" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockGrounds.map((ground) => (
                      <SelectItem key={ground.id} value={ground.id}>
                        {ground.name}, {ground.location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.homeGround && (
                <div className="border rounded-md p-4 mt-4">
                  <h3 className="font-medium mb-2">Ground Details</h3>
                  {(() => {
                    const ground = mockGrounds.find((g) => g.id === formData.homeGround)
                    if (!ground) return null

                    return (
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Name:</span>
                          <span className="font-medium">{ground.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Location:</span>
                          <span className="font-medium">{ground.location}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Capacity:</span>
                          <span className="font-medium">{ground.capacity.toLocaleString()} spectators</span>
                        </div>
                      </div>
                    )
                  })()}
                </div>
              )}

              <Button
                variant="outline"
                className="w-full mt-4 border-dashed"
                type="button"
                onClick={() => {
                  // In a real app, this would open a modal to add a new ground
                  toast({
                    title: "Add Ground",
                    description: "This would open a form to add a new ground.",
                    variant: "default",
                  })
                }}
              >
                + Add New Ground
              </Button>
            </TabsContent>
          </ScrollArea>
        </Tabs>

        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-cricket-green-600 hover:bg-cricket-green-700"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {mode === "create" ? "Creating..." : "Updating..."}
              </>
            ) : mode === "create" ? (
              "Create Team"
            ) : (
              "Update Team"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
