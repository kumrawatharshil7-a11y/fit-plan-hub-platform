"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { type FitnessPlan, api } from "@/lib/api"
import { getAuth } from "@/lib/auth"
import { Calendar, DollarSign, User, Users, Lock, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function PlanDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const auth = getAuth()
  const planId = Number.parseInt(params.id as string)

  const [plan, setPlan] = useState<FitnessPlan | null>(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)

  useEffect(() => {
    if (!auth) {
      router.push("/login")
      return
    }
    loadPlan()
  }, [planId])

  const loadPlan = async () => {
    try {
      const data = await api.getPlanById(planId)
      setPlan(data)
    } catch (error) {
      console.error("Failed to load plan:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubscribe = async () => {
    if (!plan) return

    setActionLoading(true)
    try {
      if (plan.isSubscribed) {
        await api.unsubscribeFromPlan(planId)
      } else {
        await api.subscribeToPlan(planId)
      }
      await loadPlan()
    } catch (error) {
      console.error("Subscription error:", error)
      alert("Failed to update subscription")
    } finally {
      setActionLoading(false)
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

  if (!plan) return null

  const canViewFull = plan.isSubscribed || auth.role === "TRAINER"

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Plans
          </Button>
        </Link>

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-3xl">{plan.title}</CardTitle>
                <Link href={`/trainers/${plan.trainerId}`}>
                  <div className="mt-2 flex items-center gap-1.5 text-muted-foreground hover:text-primary">
                    <User className="h-4 w-4" />
                    <span>{plan.trainerName}</span>
                  </div>
                </Link>
              </div>
              {plan.isSubscribed && (
                <Badge variant="secondary" className="text-base">
                  Subscribed
                </Badge>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-lg">
                <DollarSign className="h-5 w-5 text-primary" />
                <span className="font-bold">${plan.price}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-5 w-5" />
                <span>{plan.duration} days program</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="h-5 w-5" />
                <span>{plan.subscriberCount} active subscribers</span>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <div>
              <h3 className="mb-3 text-xl font-semibold">Program Details</h3>
              {canViewFull ? (
                <p className="text-pretty leading-relaxed text-muted-foreground">{plan.description}</p>
              ) : (
                <div className="flex items-center gap-3 rounded-md border border-border bg-muted/50 p-6">
                  <Lock className="h-6 w-6 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Subscribe to unlock full details</p>
                    <p className="text-sm text-muted-foreground">
                      Get complete access to this training program and start your transformation
                    </p>
                  </div>
                </div>
              )}
            </div>

            {auth.role === "USER" && (
              <Button
                onClick={handleSubscribe}
                disabled={actionLoading}
                variant={plan.isSubscribed ? "outline" : "default"}
                size="lg"
                className="w-full"
              >
                {actionLoading
                  ? "Processing..."
                  : plan.isSubscribed
                    ? "Unsubscribe from Plan"
                    : `Subscribe for $${plan.price}`}
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
