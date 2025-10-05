"use client"

import { useState } from "react"
import { BottomNav } from "@/components/bottom-nav"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { usePoints } from "@/hooks/use-points"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

interface FoodItem {
  id: number
  name: string
  currentPrice: number
}

export default function PricesPage() {
  const { toast } = useToast()
  const { addPoints } = usePoints()
  const [foodItems, setFoodItems] = useState<FoodItem[]>([
    { id: 1, name: "Eggs (tray of 30)", currentPrice: 450 },
    { id: 2, name: "Sukuma Wiki (bunch)", currentPrice: 20 },
    { id: 3, name: "Ugali Flour (2kg)", currentPrice: 120 },
    { id: 4, name: "Beans (1kg)", currentPrice: 150 },
    { id: 5, name: "Rice (1kg)", currentPrice: 180 },
    { id: 6, name: "Omena (500g)", currentPrice: 200 },
    { id: 7, name: "Avocado (each)", currentPrice: 30 },
    { id: 8, name: "Ndengu (1kg)", currentPrice: 160 },
    { id: 9, name: "Chicken (1kg)", currentPrice: 400 },
    { id: 10, name: "Beef (1kg)", currentPrice: 600 },
  ])

  const handlePriceChange = (id: number, newPrice: string) => {
    setFoodItems((items) => items.map((item) => (item.id === id ? { ...item, currentPrice: Number(newPrice) } : item)))
  }

  const handleSave = () => {
    toast({
      title: "Prices Updated Successfully ✅",
      description: "Your local food prices have been saved.",
    })
    addPoints(10, "Updated local food prices")
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="flex items-center gap-4 px-6 py-4 max-w-lg mx-auto">
          <Link href="/meals">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-bold">Update Food Prices</h1>
            <p className="text-sm text-muted-foreground">Set prices in your area</p>
          </div>
        </div>
      </div>

      {/* Price List */}
      <div className="px-6 py-6 max-w-lg mx-auto space-y-4">
        <div className="space-y-3">
          {foodItems.map((item) => (
            <div key={item.id} className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card">
              <div className="flex-1">
                <div className="font-medium">{item.name}</div>
                <div className="text-sm text-muted-foreground">Current: {item.currentPrice} KES</div>
              </div>
              <div className="w-28">
                <Input
                  type="number"
                  value={item.currentPrice}
                  onChange={(e) => handlePriceChange(item.id, e.target.value)}
                  className="text-right"
                  min="0"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Save Button */}
        <div className="pt-4">
          <Button onClick={handleSave} className="w-full" size="lg">
            Save Prices
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
