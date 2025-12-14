"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { TrainerCard } from "@/components/trainer-card"
import { type Trainer, api } from "@/lib/api"
import { getAuth } from "@/lib/auth"

export default function TrainersPage() {
  const router = useRouter()
  const auth = getAuth()
  const [trainers, setTrainers] = useState<Trainer[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!auth) {
      router.push("/login")
      return
    }
    loadTrainers()
  }, [])

  const loadTrainers = async () => {
    try {
      const data = await api.getAllTrainers()
      setTrainers(data)
    } catch (error) {
      console.error("Failed to load trainers:", error)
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
          <h1 className="text-3xl font-bold tracking-tight">Explore Trainers</h1>
          <p className="mt-2 text-muted-foreground">
            Discover certified fitness professionals and follow them to see their plans
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          </div>
        ) : trainers.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-muted-foreground">No trainers available yet.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trainers.map((trainer) => (
              <TrainerCard key={trainer.id} trainer={trainer} onUpdate={loadTrainers} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
