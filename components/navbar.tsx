"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { getAuth, clearAuth } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Dumbbell, LogOut, LayoutDashboard, User, Home } from "lucide-react"

export function Navbar() {
  const router = useRouter()
  const auth = getAuth()

  const handleLogout = () => {
    clearAuth()
    router.push("/")
  }

  return (
    <nav className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
            <Dumbbell className="h-6 w-6" />
            FitPlanHub
          </Link>

          <div className="flex items-center gap-4">
            {auth ? (
              <>
                <Link href="/">
                  <Button variant="ghost" size="sm">
                    <Home className="mr-2 h-4 w-4" />
                    Browse Plans
                  </Button>
                </Link>

                {auth.role === "TRAINER" ? (
                  <Link href="/trainer/dashboard">
                    <Button variant="ghost" size="sm">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Dashboard
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link href="/feed">
                      <Button variant="ghost" size="sm">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        My Feed
                      </Button>
                    </Link>
                    <Link href="/trainers">
                      <Button variant="ghost" size="sm">
                        <User className="mr-2 h-4 w-4" />
                        Trainers
                      </Button>
                    </Link>
                  </>
                )}

                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm">Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
