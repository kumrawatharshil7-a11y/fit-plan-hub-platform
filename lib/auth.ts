import type { AuthResponse } from "./api"

export function saveAuth(data: AuthResponse) {
  localStorage.setItem("token", data.token)
  localStorage.setItem("userId", data.userId.toString())
  localStorage.setItem("email", data.email)
  localStorage.setItem("name", data.name)
  localStorage.setItem("role", data.role)
}

export function getAuth() {
  if (typeof window === "undefined") return null

  const token = localStorage.getItem("token")
  if (!token) return null

  return {
    token,
    userId: Number.parseInt(localStorage.getItem("userId") || "0"),
    email: localStorage.getItem("email") || "",
    name: localStorage.getItem("name") || "",
    role: (localStorage.getItem("role") || "USER") as "USER" | "TRAINER",
  }
}

export function clearAuth() {
  localStorage.removeItem("token")
  localStorage.removeItem("userId")
  localStorage.removeItem("email")
  localStorage.removeItem("name")
  localStorage.removeItem("role")
}

export function isAuthenticated() {
  return !!getAuth()?.token
}
