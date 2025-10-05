"use client"

import { useSearchParams } from "next/navigation"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

interface Meal {
  id: number
  title: string
  cost: number
  protein: string
  carbs: string
  fats: string
  tag: string
  tagVariant: "default" | "secondary" | "outline"
}

export default function MealsPage() {
  const searchParams = useSearchParams()
  const budget = searchParams.get("budget") || "500"

  // Sample meal data - in a real app, this would be filtered by budget
  const meals: Meal[] = [
    {
      id: 1,
      title: "Eggs + Sukuma Wiki + Ugali",
      cost: 150,
      protein: "25g",
      carbs: "45g",
      fats: "12g",
      tag: "Budget Meal",
      tagVariant: "default",
    },
    {
      id: 2,
      title: "Beans + Brown Rice + Avocado",
      cost: 180,
      protein: "18g",
      carbs: "52g",
      fats: "15g",
      tag: "Muscle Gain",
      tagVariant: "secondary",
    },
    {
      id: 3,
      title: "Omena + Kale + Sweet Potato",
      cost: 200,
      protein: "30g",
      carbs: "38g",
      fats: "10g",
      tag: "Fat Loss",
      tagVariant: "outline",
    },
    {
      id: 4,
      title: "Chicken + Ndengu + Cabbage",
      cost: 280,
      protein: "35g",
      carbs: "40g",
      fats: "14g",
      tag: "Muscle Gain",
      tagVariant: "secondary",
    },
    {
      id: 5,
      title: "Githeri + Spinach + Tomatoes",
      cost: 120,
      protein: "15g",
      carbs: "48g",
      fats: "8g",
      tag: "Budget Meal",
      tagVariant: "default",
    },
    {
      id: 6,
      title: "Beef Stew + Ugali + Managu",
      cost: 320,
      protein: "32g",
      carbs: "42g",
      fats: "16g",
      tag: "Muscle Gain",
      tagVariant: "secondary",
    },
  ]

  const filteredMeals = meals.filter((meal) => meal.cost <= Number(budget))

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="flex items-center gap-4 px-6 py-4 max-w-lg mx-auto">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-bold">Meal Suggestions</h1>
            <p className="text-sm text-muted-foreground">Budget: {budget} KES/day</p>
          </div>
        </div>
      </div>

      {/* Meals Grid */}
      <div className="px-6 py-6 max-w-lg mx-auto space-y-4">
        {filteredMeals.map((meal) => (
          <Card key={meal.id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-lg leading-tight text-balance">{meal.title}</CardTitle>
                <Badge variant={meal.tagVariant} className="shrink-0">
                  {meal.tag}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary">{meal.cost} KES</span>
                <span className="text-sm text-muted-foreground">Approx. cost</span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2">
                <div className="text-center p-2 rounded-lg bg-muted">
                  <div className="text-xs text-muted-foreground">Protein</div>
                  <div className="font-semibold text-sm">{meal.protein}</div>
                </div>
                <div className="text-center p-2 rounded-lg bg-muted">
                  <div className="text-xs text-muted-foreground">Carbs</div>
                  <div className="font-semibold text-sm">{meal.carbs}</div>
                </div>
                <div className="text-center p-2 rounded-lg bg-muted">
                  <div className="text-xs text-muted-foreground">Fats</div>
                  <div className="font-semibold text-sm">{meal.fats}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Update Prices CTA */}
        <div className="pt-4">
          <Link href="/prices">
            <Button variant="outline" className="w-full bg-transparent" size="lg">
              Update Food Prices in My Area
            </Button>
          </Link>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
