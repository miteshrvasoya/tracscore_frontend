"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { TeamFormModal } from "@/components/team/team-form-modal"

export default function CreateTeamPage() {
  const { isAdmin } = useAuth()
  const router = useRouter()
  const [isModalOpen, setIsModalOpen] = useState(true)

  if (!isAdmin) {
    router.push("/dashboard")
    return null
  }

  const handleCloseModal = () => {
    // Navigate back to teams page when modal is closed
    router.push("/admin/teams")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link href="/admin/teams" className="flex items-center gap-2">
              <ArrowLeft size={16} />
              Back to Teams
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Create Team</h1>
        </div>
      </div>

      <TeamFormModal isOpen={isModalOpen} onClose={handleCloseModal} mode="create" />
    </div>
  )
}
