"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import type { FitnessPlan } from "@/lib/api"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, DollarSign, User, Users, Lock } from "lucide-react"
import { api } from "@/lib/api"
import { getAuth } from "@/lib/auth"

interface PlanCardProps {
  plan: FitnessPlan
  onUpdate?: () => void
  showFullDetails?: boolean
}

export function PlanCard({ plan, onUpdate, showFullDetails = false }: PlanCardProps) {
  const router = useRouter()
  const auth = getAuth()
  const [loading, setLoading] = useState(false)

  const canViewFull = showFullDetails || plan.isSubscribed || auth?.role === "TRAINER"

  const handleSubscribe = async () => {
    if (!auth) {
      router.push("/login")
      return
    }

    setLoading(true)
    try {
      if (plan.isSubscribed) {
        await api.unsubscribeFromPlan(plan.id)
      } else {
        await api.subscribeToPlan(plan.id)
      }
      onUpdate?.()
    } catch (error) {
      console.error("Subscription error:", error)
      alert("Failed to update subscription")
    } finally {
      setLoading(false)
    }
  }

  const handleViewDetails = () => {
    router.push(`/plans/${plan.id}`)
  }

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-balance">{plan.title}</CardTitle>
            <CardDescription className="mt-1 flex items-center gap-1">
              <User className="h-3 w-3" />
              {plan.trainerName}
            </CardDescription>
          </div>
          {plan.isSubscribed && <Badge variant="secondary">Subscribed</Badge>}
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        {canViewFull ? (
          <p className="text-pretty text-sm text-muted-foreground">{plan.description}</p>
        ) : (
          <div className="flex items-center gap-2 rounded-md border border-border bg-muted/50 p-4">
            <Lock className="h-5 w-5 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Subscribe to view full details</p>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-3">
          <div className="flex items-center gap-1.5 text-sm">
            <DollarSign className="h-4 w-4 text-primary" />
            <span className="font-semibold">${plan.price}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{plan.duration} days</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{plan.subscriberCount} subscribers</span>
          </div>
        </div>
      </CardContent>

      {auth?.role === "USER" && (
        <CardFooter className="gap-2">
          <Button
            onClick={handleSubscribe}
            disabled={loading}
            variant={plan.isSubscribed ? "outline" : "default"}
            className="flex-1"
          >
            {loading ? "Processing..." : plan.isSubscribed ? "Unsubscribe" : "Subscribe Now"}
          </Button>
          <Button onClick={handleViewDetails} variant="outline">
            View Details
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}
