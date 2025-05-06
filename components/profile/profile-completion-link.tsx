"use client"

import { Button } from "@/components/ui/button"
import { UserCog } from "lucide-react"
import Link from "next/link"

export default function ProfileCompletionLink() {
  return (
    <Link href="/profile/complete">
      <Button variant="outline" className="w-full">
        <UserCog className="mr-2 h-4 w-4" />
        Complete Your Player Profile
      </Button>
    </Link>
  )
}
