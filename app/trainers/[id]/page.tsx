"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { PlanCard } from "@/components/plan-card"
import { Button } from "@/components/ui/button"
import { type Trainer, type FitnessPlan, api } from "@/lib/api"
import { getAuth } from "@/lib/auth"
import { User, Users, FileText } from "lucide-react"

export default function TrainerProfilePage() {
  const params = useParams()
  const router = useRouter()
  const auth = getAuth()
  const trainerId = Number.parseInt(params.id as string)

  const [trainer, setTrainer] = useState<Trainer | null>(null)
  const [plans, setPlans] = useState<FitnessPlan[]>([])
  const [loading, setLoading] = useState(true)
  const [followLoading, setFollowLoading] = useState(false)

  useEffect(() => {
    if (!auth) {
      router.push("/login")
      return
    }
    loadData()
  }, [trainerId])

  const loadData = async () => {
    try {
      const [trainerData, plansData] = await Promise.all([
        api.getTrainerById(trainerId),
        api.getTrainerPlans(trainerId),
      ])
      setTrainer(trainerData)
      setPlans(plansData)
    } catch (error) {
      console.error("Failed to load trainer:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleFollow = async () => {
    if (!trainer) return

    setFollowLoading(true)
    try {
      if (trainer.isFollowing) {
        await api.unfollowTrainer(trainerId)
      } else {
        await api.followTrainer(trainerId)
      }
      await loadData()
    } catch (error) {
      console.error("Follow error:", error)
      alert("Failed to update follow status")
    } finally {
      setFollowLoading(false)
    }
  }

  if (!auth || loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
        </div>
      </div>
    )
  }

  if (!trainer) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <User className="h-10 w-10 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">{trainer.name}</h1>
                <p className="text-muted-foreground">{trainer.email}</p>
                <div className="mt-2 flex gap-4 text-sm">
                  <div className="flex items-center gap-1.5">
                    <FileText className="h-4 w-4" />
                    <span>{trainer.planCount} plans</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="h-4 w-4" />
                    <span>{trainer.followerCount} followers</span>
                  </div>
                </div>
              </div>
            </div>

            {auth.role === "USER" && (
              <Button
                onClick={handleFollow}
                disabled={followLoading}
                variant={trainer.isFollowing ? "outline" : "default"}
                size="lg"
              >
                {followLoading ? "Processing..." : trainer.isFollowing ? "Unfollow" : "Follow Trainer"}
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Fitness Plans</h2>
          <p className="text-muted-foreground">Explore programs created by {trainer.name}</p>
        </div>

        {plans.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-muted-foreground">This trainer hasn't created any plans yet.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} onUpdate={loadData} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
