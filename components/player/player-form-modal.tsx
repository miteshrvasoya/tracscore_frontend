"use client"

import type React from "react"

import { useState } from "react"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Check, Loader2 } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { addNewPlayer } from "@/mock/player-data"

interface PlayerFormModalProps {
  isOpen: boolean
  onClose: () => void
  mobileNumber: string
  onSuccess?: (player: any) => void
}

export function PlayerFormModal({ isOpen, onClose, mobileNumber, onSuccess }: PlayerFormModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const [formData, setFormData] = useState({
    name: "",
    fullName: "",
    role: "",
    battingStyle: "",
    bowlingStyle: "",
    country: "India",
    countryCode: "IND",
    mobile: mobileNumber,
    isRegistered: false,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true)
      setErrorMessage("")
      setSuccessMessage("")

      // Validate form
      if (!formData.name || !formData.role) {
        setErrorMessage("Please fill in all required fields")
        setIsSubmitting(false)
        return
      }

      // In a real app, this would be an API call
      // For now, we'll simulate with a timeout
      await new Promise((resolve) => setTimeout(resolve, 800))

      // Add the new player
      const newPlayer = addNewPlayer(formData)

      // Show success message
      setSuccessMessage(`${formData.name} has been added successfully.`)

      // Call onSuccess callback with the new player
      if (onSuccess) {
        onSuccess(newPlayer)
      }

      // Close modal after a delay
      setTimeout(() => {
        onClose()
      }, 1500)
    } catch (error) {
      console.error("Error adding player:", error)
      setErrorMessage("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Player</DialogTitle>
          <DialogDescription>Add a new player with mobile number {mobileNumber}</DialogDescription>
        </DialogHeader>

        {errorMessage && (
          <Alert variant="destructive" className="mt-4">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        )}

        {successMessage && (
          <Alert className="mt-4 border-green-500 bg-green-500/10">
            <Check className="h-4 w-4 text-green-500" />
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>{successMessage}</AlertDescription>
          </Alert>
        )}

        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              name="name"
              placeholder="Player name"
              className="col-span-3"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="fullName" className="text-right">
              Full Name
            </Label>
            <Input
              id="fullName"
              name="fullName"
              placeholder="Player's full name"
              className="col-span-3"
              value={formData.fullName}
              onChange={handleInputChange}
            />
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="role" className="text-right">
              Role <span className="text-red-500">*</span>
            </Label>
            <div className="col-span-3">
              <Select value={formData.role} onValueChange={(value) => handleSelectChange("role", value)}>
                <SelectTrigger id="role">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Batsman">Batsman</SelectItem>
                  <SelectItem value="Bowler">Bowler</SelectItem>
                  <SelectItem value="All-rounder">All-rounder</SelectItem>
                  <SelectItem value="Wicket-keeper">Wicket-keeper</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="battingStyle" className="text-right">
              Batting Style
            </Label>
            <div className="col-span-3">
              <Select
                value={formData.battingStyle}
                onValueChange={(value) => handleSelectChange("battingStyle", value)}
              >
                <SelectTrigger id="battingStyle">
                  <SelectValue placeholder="Select batting style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Right-handed">Right-handed</SelectItem>
                  <SelectItem value="Left-handed">Left-handed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="bowlingStyle" className="text-right">
              Bowling Style
            </Label>
            <div className="col-span-3">
              <Select
                value={formData.bowlingStyle}
                onValueChange={(value) => handleSelectChange("bowlingStyle", value)}
              >
                <SelectTrigger id="bowlingStyle">
                  <SelectValue placeholder="Select bowling style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Right-arm fast">Right-arm fast</SelectItem>
                  <SelectItem value="Right-arm medium">Right-arm medium</SelectItem>
                  <SelectItem value="Right-arm off break">Right-arm off break</SelectItem>
                  <SelectItem value="Right-arm leg break">Right-arm leg break</SelectItem>
                  <SelectItem value="Left-arm fast">Left-arm fast</SelectItem>
                  <SelectItem value="Left-arm medium">Left-arm medium</SelectItem>
                  <SelectItem value="Left-arm orthodox">Left-arm orthodox</SelectItem>
                  <SelectItem value="Left-arm chinaman">Left-arm chinaman</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="country" className="text-right">
              Country
            </Label>
            <div className="col-span-3">
              <Select value={formData.country} onValueChange={(value) => handleSelectChange("country", value)}>
                <SelectTrigger id="country">
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="India">India</SelectItem>
                  <SelectItem value="Australia">Australia</SelectItem>
                  <SelectItem value="England">England</SelectItem>
                  <SelectItem value="Pakistan">Pakistan</SelectItem>
                  <SelectItem value="New Zealand">New Zealand</SelectItem>
                  <SelectItem value="South Africa">South Africa</SelectItem>
                  <SelectItem value="West Indies">West Indies</SelectItem>
                  <SelectItem value="Sri Lanka">Sri Lanka</SelectItem>
                  <SelectItem value="Bangladesh">Bangladesh</SelectItem>
                  <SelectItem value="Afghanistan">Afghanistan</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <DialogFooter>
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
                Creating...
              </>
            ) : (
              "Create Player"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
