const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api"

export interface AuthResponse {
  token: string
  userId: number
  email: string
  name: string
  role: "USER" | "TRAINER"
}

export interface FitnessPlan {
  id: number
  title: string
  description: string
  price: number
  duration: number
  trainerId: number
  trainerName: string
  trainerEmail: string
  createdAt: string
  updatedAt: string
  isSubscribed: boolean
  subscriberCount: number
}

export interface Trainer {
  id: number
  name: string
  email: string
  planCount: number
  followerCount: number
  isFollowing: boolean
}

class ApiClient {
  private getAuthHeader() {
    const token = localStorage.getItem("token")
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  // Auth endpoints
  async signup(data: { name: string; email: string; password: string; role: "USER" | "TRAINER" }) {
    const response = await fetch(`${API_URL}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error(await response.text())
    return response.json() as Promise<AuthResponse>
  }

  async login(email: string, password: string) {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
    if (!response.ok) throw new Error("Invalid credentials")
    return response.json() as Promise<AuthResponse>
  }

  // Plan endpoints
  async getAllPlans() {
    const response = await fetch(`${API_URL}/plans/all`, {
      headers: this.getAuthHeader(),
    })
    if (!response.ok) throw new Error("Failed to fetch plans")
    return response.json() as Promise<FitnessPlan[]>
  }

  async getPlanById(id: number) {
    const response = await fetch(`${API_URL}/plans/${id}`, {
      headers: this.getAuthHeader(),
    })
    if (!response.ok) throw new Error("Failed to fetch plan")
    return response.json() as Promise<FitnessPlan>
  }

  async getTrainerPlans(trainerId: number) {
    const response = await fetch(`${API_URL}/plans/trainer/${trainerId}`, {
      headers: this.getAuthHeader(),
    })
    if (!response.ok) throw new Error("Failed to fetch trainer plans")
    return response.json() as Promise<FitnessPlan[]>
  }

  async getFeedPlans() {
    const response = await fetch(`${API_URL}/plans/feed`, {
      headers: this.getAuthHeader(),
    })
    if (!response.ok) throw new Error("Failed to fetch feed")
    return response.json() as Promise<FitnessPlan[]>
  }

  async getSubscribedPlans() {
    const response = await fetch(`${API_URL}/plans/subscribed`, {
      headers: this.getAuthHeader(),
    })
    if (!response.ok) throw new Error("Failed to fetch subscribed plans")
    return response.json() as Promise<FitnessPlan[]>
  }

  async createPlan(data: { title: string; description: string; price: number; duration: number }) {
    const response = await fetch(`${API_URL}/plans`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error("Failed to create plan")
    return response.json() as Promise<FitnessPlan>
  }

  async updatePlan(id: number, data: { title: string; description: string; price: number; duration: number }) {
    const response = await fetch(`${API_URL}/plans/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error("Failed to update plan")
    return response.json() as Promise<FitnessPlan>
  }

  async deletePlan(id: number) {
    const response = await fetch(`${API_URL}/plans/${id}`, {
      method: "DELETE",
      headers: this.getAuthHeader(),
    })
    if (!response.ok) throw new Error("Failed to delete plan")
  }

  async subscribeToPlan(planId: number) {
    const response = await fetch(`${API_URL}/plans/${planId}/subscribe`, {
      method: "POST",
      headers: this.getAuthHeader(),
    })
    if (!response.ok) throw new Error("Failed to subscribe")
  }

  async unsubscribeFromPlan(planId: number) {
    const response = await fetch(`${API_URL}/plans/${planId}/subscribe`, {
      method: "DELETE",
      headers: this.getAuthHeader(),
    })
    if (!response.ok) throw new Error("Failed to unsubscribe")
  }

  // Trainer endpoints
  async getAllTrainers() {
    const response = await fetch(`${API_URL}/users/trainers`, {
      headers: this.getAuthHeader(),
    })
    if (!response.ok) throw new Error("Failed to fetch trainers")
    return response.json() as Promise<Trainer[]>
  }

  async getTrainerById(id: number) {
    const response = await fetch(`${API_URL}/users/trainers/${id}`, {
      headers: this.getAuthHeader(),
    })
    if (!response.ok) throw new Error("Failed to fetch trainer")
    return response.json() as Promise<Trainer>
  }

  async getFollowedTrainers() {
    const response = await fetch(`${API_URL}/users/following`, {
      headers: this.getAuthHeader(),
    })
    if (!response.ok) throw new Error("Failed to fetch followed trainers")
    return response.json() as Promise<Trainer[]>
  }

  async followTrainer(trainerId: number) {
    const response = await fetch(`${API_URL}/users/trainers/${trainerId}/follow`, {
      method: "POST",
      headers: this.getAuthHeader(),
    })
    if (!response.ok) throw new Error("Failed to follow trainer")
  }

  async unfollowTrainer(trainerId: number) {
    const response = await fetch(`${API_URL}/users/trainers/${trainerId}/follow`, {
      method: "DELETE",
      headers: this.getAuthHeader(),
    })
    if (!response.ok) throw new Error("Failed to unfollow trainer")
  }
}

export const api = new ApiClient()
