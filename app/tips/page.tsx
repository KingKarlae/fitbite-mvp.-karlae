"use client"

import type React from "react"

import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Apple, Dumbbell, Heart, Moon, Zap, Users, TrendingUp } from "lucide-react"

interface Tip {
  id: number
  title: string
  description: string
  category: string
  icon: React.ElementType
}

export default function TipsPage() {
  const tips: Tip[] = [
    {
      id: 1,
      title: "Protein First",
      description:
        "Start each meal with protein to build muscle and stay full longer. Aim for 1.6-2.2g per kg of body weight daily.",
      category: "Nutrition",
      icon: Apple,
    },
    {
      id: 2,
      title: "High-Intensity Training",
      description:
        "Mike Mentzer style: Train to failure with perfect form. One intense set is better than multiple half-hearted sets.",
      category: "Training",
      icon: Dumbbell,
    },
    {
      id: 3,
      title: "Recovery is Growth",
      description:
        "Muscles grow during rest, not training. Get 7-9 hours of quality sleep and take rest days seriously.",
      category: "Recovery",
      icon: Moon,
    },
    {
      id: 4,
      title: "Intermittent Fasting",
      description: "Try 16:8 fasting to improve insulin sensitivity and fat loss. Eat within an 8-hour window daily.",
      category: "Nutrition",
      icon: Zap,
    },
    {
      id: 5,
      title: "Hydration Matters",
      description: "Drink at least 2-3 liters of water daily. Proper hydration improves performance and recovery.",
      category: "Health",
      icon: Heart,
    },
    {
      id: 6,
      title: "Women's Fitness",
      description:
        "Strength training is essential for women. It builds bone density, boosts metabolism, and creates lean muscle.",
      category: "Women",
      icon: Users,
    },
    {
      id: 7,
      title: "Men's Muscle Building",
      description:
        "Focus on compound movements: squats, deadlifts, bench press. Progressive overload is key to growth.",
      category: "Men",
      icon: TrendingUp,
    },
  ]

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="px-6 py-4 max-w-lg mx-auto">
          <h1 className="text-xl font-bold">Health & Fitness Tips</h1>
          <p className="text-sm text-muted-foreground">Expert insights for your journey</p>
        </div>
      </div>

      {/* Tips Grid */}
      <div className="px-6 py-6 max-w-lg mx-auto space-y-4">
        {tips.map((tip) => {
          const Icon = tip.icon
          return (
            <Card key={tip.id}>
              <CardHeader className="pb-3">
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-primary/10 p-2 shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-lg">{tip.title}</CardTitle>
                      <Badge variant="secondary" className="text-xs">
                        {tip.category}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{tip.description}</p>
              </CardContent>
            </Card>
          )
        })}

        {/* Motivational Message */}
        <div className="pt-4 text-center">
          <p className="text-lg font-semibold text-primary">Let&apos;s Eat Smart 💪</p>
          <p className="text-sm text-muted-foreground mt-1">Consistency beats perfection every time</p>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
