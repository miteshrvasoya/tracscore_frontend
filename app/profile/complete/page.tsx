"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Loader2, Upload } from "lucide-react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "@/components/ui/use-toast"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { updatePlayerProfile } from "@/services/playerService"
import PageContainer from "@/components/page-container"

// Define the fielding positions
const fieldingPositions = [
  { id: "wicketkeeper", label: "Wicketkeeper" },
  { id: "slip", label: "Slip" },
  { id: "point", label: "Point" },
  { id: "cover", label: "Cover" },
  { id: "mid-on", label: "Mid-on" },
  { id: "mid-off", label: "Off" },
  { id: "long-on", label: "Long-on" },
  { id: "long-off", label: "Long-off" },
  { id: "boundary", label: "Boundary" },
  { id: "gully", label: "Gully" },
  { id: "square-leg", label: "Square Leg" },
  { id: "fine-leg", label: "Fine Leg" },
  { id: "third-man", label: "Third Man" },
  { id: "deep-mid-wicket", label: "Deep Mid-wicket" },
]

// Form validation schema
const formSchema = z.object({
  dateOfBirth: z.date({
    required_error: "Date of birth is required",
  }),
  gender: z.string({
    required_error: "Gender is required",
  }),
  mobileNumber: z.string().optional(),
  profilePhoto: z.any().optional(),
  battingHand: z.string({
    required_error: "Batting hand is required",
  }),
  battingStyle: z.string({
    required_error: "Batting style is required",
  }),
  battingRole: z.string({
    required_error: "Batting role is required",
  }),
  bowlingHand: z.string({
    required_error: "Bowling hand is required",
  }),
  bowlingStyle: z.string({
    required_error: "Bowling style is required",
  }),
  bowlingRole: z.string({
    required_error: "Bowling role is required",
  }),
  fieldingPositions: z.array(z.string()).min(1, {
    message: "Select at least one fielding position",
  }),
  fieldingStrength: z.string({
    required_error: "Fielding strength is required",
  }),
  fitnessLevel: z.string().optional(),
  experienceLevel: z.string().optional(),
  previousTeams: z.string().optional(),
})

export default function PlayerProfileCompletePage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)

  // Initialize form
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      gender: "",
      mobileNumber: "",
      battingHand: "",
      battingStyle: "",
      battingRole: "",
      bowlingHand: "",
      bowlingStyle: "",
      bowlingRole: "",
      fieldingPositions: [],
      fieldingStrength: "",
      fitnessLevel: "",
      experienceLevel: "",
      previousTeams: "",
    },
  })

  // Handle file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      form.setValue("profilePhoto", file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  // Handle form submission
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true)
    try {
      // Create FormData for file upload
      const formData = new FormData()

      // Add all form values to FormData
      Object.entries(values).forEach(([key, value]) => {
        if (key === "dateOfBirth") {
          formData.append(key, (value as Date).toISOString())
        } else if (key === "fieldingPositions") {
          formData.append(key, JSON.stringify(value))
        } else if (key === "profilePhoto" && value instanceof File) {
          formData.append(key, value)
        } else {
          formData.append(key, String(value))
        }
      })

      // Submit the form data
      await updatePlayerProfile(formData)

      toast({
        title: "Profile Updated",
        description: "Your player profile has been successfully updated.",
      })

      // Redirect to profile page
      router.push("/profile")
    } catch (error) {
      console.error("Error updating profile:", error)
      toast({
        title: "Error",
        description: "There was an error updating your profile. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <PageContainer>
      <div className="container mx-auto py-6">
        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Complete Your Player Profile</CardTitle>
            <CardDescription>
              Add your cricket skills and attributes to enhance your visibility in matches and tournaments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* Personal Details Section */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Personal Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="dateOfBirth"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Date of Birth</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button variant={"outline"} className="w-full pl-3 text-left font-normal">
                                  {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) => date > new Date() || date < new Date("1940-01-01")}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="gender"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gender</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select gender" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="mobileNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mobile Number (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your mobile number" {...field} />
                          </FormControl>
                          <FormDescription>This will only be visible to team managers</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="profilePhoto"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Profile Photo (Optional)</FormLabel>
                          <div className="flex items-center gap-4">
                            <div className="relative w-24 h-24 border rounded-md overflow-hidden bg-muted">
                              {photoPreview ? (
                                <img
                                  src={photoPreview || "/placeholder.svg"}
                                  alt="Profile preview"
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="flex items-center justify-center w-full h-full text-muted-foreground">
                                  <Upload size={24} />
                                </div>
                              )}
                            </div>
                            <FormControl>
                              <Input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="max-w-xs"
                                disabled={field.disabled}
                              />
                            </FormControl>
                          </div>
                          <FormDescription>Upload a profile photo (JPG, PNG, max 5MB)</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Separator />

                {/* Batting Details Section */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Batting Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="battingHand"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel>Batting Hand</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="flex flex-col space-y-1"
                            >
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="right-handed" />
                                </FormControl>
                                <FormLabel className="font-normal">Right-handed</FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="left-handed" />
                                </FormControl>
                                <FormLabel className="font-normal">Left-handed</FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="battingStyle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Batting Style</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select style" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="aggressive">Aggressive</SelectItem>
                              <SelectItem value="defensive">Defensive</SelectItem>
                              <SelectItem value="balanced">Balanced</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="battingRole"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Batting Role</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select role" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="opener">Opener</SelectItem>
                              <SelectItem value="middle-order">Middle Order</SelectItem>
                              <SelectItem value="finisher">Finisher</SelectItem>
                              <SelectItem value="all-rounder">All-rounder</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Separator />

                {/* Bowling Details Section */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Bowling Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="bowlingHand"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel>Bowling Hand</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="flex flex-col space-y-1"
                            >
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="right-arm" />
                                </FormControl>
                                <FormLabel className="font-normal">Right-arm</FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="left-arm" />
                                </FormControl>
                                <FormLabel className="font-normal">Left-arm</FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="none" />
                                </FormControl>
                                <FormLabel className="font-normal">None</FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="bowlingStyle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bowling Style</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select style" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="pace">Pace</SelectItem>
                              <SelectItem value="medium-pace">Medium Pace</SelectItem>
                              <SelectItem value="off-spin">Off Spin</SelectItem>
                              <SelectItem value="leg-spin">Leg Spin</SelectItem>
                              <SelectItem value="none">None</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="bowlingRole"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bowling Role</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select role" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="strike-bowler">Strike Bowler</SelectItem>
                              <SelectItem value="support-bowler">Support Bowler</SelectItem>
                              <SelectItem value="part-time">Part-time</SelectItem>
                              <SelectItem value="none">None</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Separator />

                {/* Fielding Details Section */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Fielding Details</h3>
                  <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="fieldingPositions"
                      render={({ field }) => (
                        <FormItem>
                          <div className="mb-4">
                            <FormLabel className="text-base">Preferred Fielding Position(s)</FormLabel>
                            <FormDescription>Select all positions you are comfortable fielding in</FormDescription>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                            {fieldingPositions.map((position) => (
                              <div key={position.id} className="flex flex-row items-start space-x-3 space-y-0">
                                <Checkbox
                                  checked={field.value?.includes(position.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, position.id])
                                      : field.onChange(field.value?.filter((value) => value !== position.id))
                                  }}
                                  id={position.id}
                                />
                                <label
                                  htmlFor={position.id}
                                  className="text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                  {position.label}
                                </label>
                              </div>
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="fieldingStrength"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Fielding Strength</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select strength" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="throwing">Throwing</SelectItem>
                              <SelectItem value="catching">Catching</SelectItem>
                              <SelectItem value="ground-fielding">Ground Fielding</SelectItem>
                              <SelectItem value="wicketkeeping">Wicketkeeping</SelectItem>
                              <SelectItem value="none">None</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Separator />

                {/* Optional Player Metrics Section */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Optional Player Metrics</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="fitnessLevel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Fitness Level</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select fitness level" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="basic">Basic</SelectItem>
                              <SelectItem value="average">Average</SelectItem>
                              <SelectItem value="athlete">Athlete</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="experienceLevel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Experience Level</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select experience level" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="beginner">Beginner</SelectItem>
                              <SelectItem value="intermediate">Intermediate</SelectItem>
                              <SelectItem value="advanced">Advanced</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="previousTeams"
                      render={({ field }) => (
                        <FormItem className="col-span-1 md:col-span-2">
                          <FormLabel>Previous Teams / Clubs</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="List your previous teams or clubs"
                              className="resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Enter the names of teams or clubs you have played for previously
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-4">
                  <Button type="button" variant="outline" onClick={() => router.push("/profile")}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save Profile
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  )
}
