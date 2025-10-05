"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BottomNav } from "@/components/bottom-nav"
import { Leaf } from "lucide-react"

export default function HomePage() {
  const [budget, setBudget] = useState("")
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (budget) {
      router.push(`/meals?budget=${budget}`)
    }
  }

  return (
    <div className="min-h-screen pb-20">
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-5rem)] px-6 py-12">
        <div className="w-full max-w-md space-y-8 text-center">
          {/* Logo/Icon */}
          <div className="flex justify-center">
            <div className="rounded-full bg-primary/10 p-6">
              <Leaf className="h-16 w-16 text-primary" />
            </div>
          </div>

          {/* Heading */}
          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight text-balance">Healthy Meals, Whatever Your Budget 🍽️</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Enter your daily food budget (KES) and get healthy meal ideas within your price range.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="space-y-2">
              <Input
                type="number"
                placeholder="Enter Budget (KES)"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="h-14 text-lg text-center"
                min="100"
                required
              />
            </div>
            <Button type="submit" size="lg" className="w-full h-14 text-lg font-semibold">
              Find My Meals
            </Button>
          </form>

          {/* Motivational Copy */}
          <p className="text-sm text-muted-foreground italic pt-4">Every meal counts. Stay consistent.</p>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
