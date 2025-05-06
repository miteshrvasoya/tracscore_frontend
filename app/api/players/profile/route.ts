import { type NextRequest, NextResponse } from "next/server"
import { updatePlayerProfile } from "@/services/playerService"

export async function POST(request: NextRequest) {
  try {
    // Check if the request is a FormData request
    if (!request.headers.get("content-type")?.includes("multipart/form-data")) {
      return NextResponse.json({ error: "Request must be multipart/form-data" }, { status: 400 })
    }

    // Parse the form data
    const formData = await request.formData()

    // Process the form data
    // For fields that need special handling (like dates or arrays)
    const fieldingPositions = formData.get("fieldingPositions")
    if (fieldingPositions && typeof fieldingPositions === "string") {
      formData.set("fieldingPositions", fieldingPositions)
    }

    // Call the player service to update the profile
    const result = await updatePlayerProfile(formData)

    return NextResponse.json({ success: true, data: result })
  } catch (error) {
    console.error("Error updating player profile:", error)
    return NextResponse.json({ error: "Failed to update player profile" }, { status: 500 })
  }
}
