"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { PlanCard } from "@/components/plan-card"
import { Button } from "@/components/ui/button"
import { type FitnessPlan, api } from "@/lib/api"
import { Dumbbell, Target, Zap, Users } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [plans, setPlans] = useState<FitnessPlan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPlans()
  }, [])

  const loadPlans = async () => {
    try {
      const data = await api.getAllPlans()
      setPlans(data)
    } catch (error) {
      console.error("Failed to load plans:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
              Transform Your Fitness Journey
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Connect with certified trainers and access premium fitness plans tailored to your goals. Start your
              transformation today.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Link href="/signup">
                <Button size="lg">Get Started Free</Button>
              </Link>
              <Link href="#plans">
                <Button size="lg" variant="outline">
                  Browse Plans
                </Button>
              </Link>
            </div>
          </div>

          {/* Features */}
          <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Dumbbell className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Expert Trainers</h3>
              <p className="text-sm text-muted-foreground">Certified professionals with proven results</p>
            </div>

            <div className="flex flex-col items-center gap-3 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Custom Plans</h3>
              <p className="text-sm text-muted-foreground">Tailored programs for your specific goals</p>
            </div>

            <div className="flex flex-col items-center gap-3 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Fast Results</h3>
              <p className="text-sm text-muted-foreground">See progress in as little as 30 days</p>
            </div>

            <div className="flex flex-col items-center gap-3 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Community</h3>
              <p className="text-sm text-muted-foreground">Join thousands of successful members</p>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">Available Fitness Plans</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Browse our collection of expert-designed fitness programs
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
            </div>
          ) : plans.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-muted-foreground">No fitness plans available yet.</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {plans.map((plan) => (
                <PlanCard key={plan.id} plan={plan} onUpdate={loadPlans} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
