"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { PlanCard } from "@/components/plan-card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { type FitnessPlan, api } from "@/lib/api"
import { getAuth } from "@/lib/auth"
import { Users } from "lucide-react"
import Link from "next/link"

export default function FeedPage() {
  const router = useRouter()
  const auth = getAuth()
  const [feedPlans, setFeedPlans] = useState<FitnessPlan[]>([])
  const [subscribedPlans, setSubscribedPlans] = useState<FitnessPlan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!auth || auth.role !== "USER") {
      router.push("/login")
      return
    }
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [feed, subscribed] = await Promise.all([api.getFeedPlans(), api.getSubscribedPlans()])
      setFeedPlans(feed)
      setSubscribedPlans(subscribed)
    } catch (error) {
      console.error("Failed to load data:", error)
    } finally {
      setLoading(false)
    }
  }

  if (!auth) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">My Fitness Dashboard</h1>
          <p className="mt-2 text-muted-foreground">
            Track your subscriptions and discover new plans from trainers you follow
          </p>
        </div>

        <Tabs defaultValue="feed" className="space-y-6">
          <TabsList>
            <TabsTrigger value="feed">Following Feed</TabsTrigger>
            <TabsTrigger value="subscribed">My Subscriptions</TabsTrigger>
          </TabsList>

          <TabsContent value="feed" className="space-y-6">
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
              </div>
            ) : feedPlans.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-20">
                <Users className="mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="mb-2 text-lg font-semibold">No plans in your feed</h3>
                <p className="mb-4 text-sm text-muted-foreground">Follow trainers to see their plans here</p>
                <Link href="/trainers">
                  <Button>Browse Trainers</Button>
                </Link>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {feedPlans.map((plan) => (
                  <PlanCard key={plan.id} plan={plan} onUpdate={loadData} showFullDetails />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="subscribed" className="space-y-6">
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
              </div>
            ) : subscribedPlans.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-20">
                <h3 className="mb-2 text-lg font-semibold">No active subscriptions</h3>
                <p className="mb-4 text-sm text-muted-foreground">Subscribe to plans to start your fitness journey</p>
                <Link href="/">
                  <Button>Browse Plans</Button>
                </Link>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {subscribedPlans.map((plan) => (
                  <PlanCard key={plan.id} plan={plan} onUpdate={loadData} showFullDetails />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
