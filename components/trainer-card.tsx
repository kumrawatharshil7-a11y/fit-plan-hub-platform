"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import type { Trainer } from "@/lib/api"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { User, Users, FileText } from "lucide-react"
import { api } from "@/lib/api"

interface TrainerCardProps {
  trainer: Trainer
  onUpdate?: () => void
}

export function TrainerCard({ trainer, onUpdate }: TrainerCardProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleFollow = async () => {
    setLoading(true)
    try {
      if (trainer.isFollowing) {
        await api.unfollowTrainer(trainer.id)
      } else {
        await api.followTrainer(trainer.id)
      }
      onUpdate?.()
    } catch (error) {
      console.error("Follow error:", error)
      alert("Failed to update follow status")
    } finally {
      setLoading(false)
    }
  }

  const handleViewProfile = () => {
    router.push(`/trainers/${trainer.id}`)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">{trainer.name}</CardTitle>
              <p className="text-sm text-muted-foreground">{trainer.email}</p>
            </div>
          </div>
          {trainer.isFollowing && <Badge variant="secondary">Following</Badge>}
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-1.5">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span>{trainer.planCount} plans</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span>{trainer.followerCount} followers</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="gap-2">
        <Button
          onClick={handleFollow}
          disabled={loading}
          variant={trainer.isFollowing ? "outline" : "default"}
          className="flex-1"
        >
          {loading ? "Processing..." : trainer.isFollowing ? "Unfollow" : "Follow"}
        </Button>
        <Button onClick={handleViewProfile} variant="outline">
          View Profile
        </Button>
      </CardFooter>
    </Card>
  )
}
