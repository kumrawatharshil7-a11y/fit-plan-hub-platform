"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { type FitnessPlan, api } from "@/lib/api"
import { getAuth } from "@/lib/auth"
import { Plus, Edit, Trash2, Calendar, DollarSign, Users } from "lucide-react"

export default function TrainerDashboardPage() {
  const router = useRouter()
  const auth = getAuth()
  const [plans, setPlans] = useState<FitnessPlan[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingPlan, setEditingPlan] = useState<FitnessPlan | null>(null)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    duration: "",
  })

  useEffect(() => {
    if (!auth || auth.role !== "TRAINER") {
      router.push("/login")
      return
    }
    loadPlans()
  }, [])

  const loadPlans = async () => {
    try {
      const data = await api.getTrainerPlans(auth!.userId)
      setPlans(data)
    } catch (error) {
      console.error("Failed to load plans:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleOpenDialog = (plan?: FitnessPlan) => {
    if (plan) {
      setEditingPlan(plan)
      setFormData({
        title: plan.title,
        description: plan.description,
        price: plan.price.toString(),
        duration: plan.duration.toString(),
      })
    } else {
      setEditingPlan(null)
      setFormData({ title: "", description: "", price: "", duration: "" })
    }
    setDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
    setEditingPlan(null)
    setFormData({ title: "", description: "", price: "", duration: "" })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const data = {
        title: formData.title,
        description: formData.description,
        price: Number.parseFloat(formData.price),
        duration: Number.parseInt(formData.duration),
      }

      if (editingPlan) {
        await api.updatePlan(editingPlan.id, data)
      } else {
        await api.createPlan(data)
      }

      await loadPlans()
      handleCloseDialog()
    } catch (error) {
      console.error("Failed to save plan:", error)
      alert("Failed to save plan")
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this plan?")) return

    try {
      await api.deletePlan(id)
      await loadPlans()
    } catch (error) {
      console.error("Failed to delete plan:", error)
      alert("Failed to delete plan")
    }
  }

  if (!auth || auth.role !== "TRAINER") return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Trainer Dashboard</h1>
            <p className="mt-2 text-muted-foreground">Manage your fitness plans and grow your client base</p>
          </div>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => handleOpenDialog()}>
                <Plus className="mr-2 h-4 w-4" />
                Create Plan
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <form onSubmit={handleSubmit}>
                <DialogHeader>
                  <DialogTitle>{editingPlan ? "Edit Plan" : "Create New Plan"}</DialogTitle>
                  <DialogDescription>
                    {editingPlan ? "Update your fitness plan details" : "Add a new fitness plan for your clients"}
                  </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Plan Title</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="e.g., Fat Loss Beginner Plan"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe your fitness plan..."
                      rows={4}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="price">Price ($)</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        placeholder="29.99"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="duration">Duration (days)</Label>
                      <Input
                        id="duration"
                        type="number"
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                        placeholder="30"
                        required
                      />
                    </div>
                  </div>
                </div>

                <DialogFooter>
                  <Button type="button" variant="outline" onClick={handleCloseDialog}>
                    Cancel
                  </Button>
                  <Button type="submit">{editingPlan ? "Save Changes" : "Create Plan"}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          </div>
        ) : plans.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-20">
            <h3 className="mb-2 text-lg font-semibold">No fitness plans yet</h3>
            <p className="mb-4 text-sm text-muted-foreground">Create your first plan to start helping clients</p>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              Create Your First Plan
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
              <Card key={plan.id}>
                <CardHeader>
                  <CardTitle className="text-balance">{plan.title}</CardTitle>
                  <CardDescription className="line-clamp-2 text-pretty">{plan.description}</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-wrap gap-3 text-sm">
                    <div className="flex items-center gap-1.5">
                      <DollarSign className="h-4 w-4 text-primary" />
                      <span className="font-semibold">${plan.price}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{plan.duration} days</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{plan.subscriberCount} subscribers</span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleOpenDialog(plan)} className="flex-1">
                    <Edit className="mr-2 h-3 w-3" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDelete(plan.id)} className="flex-1">
                    <Trash2 className="mr-2 h-3 w-3" />
                    Delete
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
