"use client"

import { useState } from "react"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { usePoints } from "@/hooks/use-points"
import { CheckCircle2, Flame, Plus, Trophy } from "lucide-react"

export function PointsTracker() {
  const { totalPoints, progress, addPoints, resetPoints, dailyGoal, setDailyGoal } = usePoints()
  const [adjustOpen, setAdjustOpen] = useState(false)

  return (
    <div className="fixed bottom-16 left-0 right-0 z-40">
      <div className="mx-auto max-w-lg px-4">
        <div className="rounded-2xl border border-border bg-card/80 backdrop-blur p-3 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              <div className="text-sm font-medium">Points</div>
            </div>
            <div className="text-sm text-muted-foreground">{totalPoints} / {dailyGoal}</div>
          </div>
          <div className="mt-2">
            <Progress value={progress} />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <Button size="sm" variant="secondary" onClick={() => addPoints(10, "Logged healthy meal")}
              className="gap-1">
              <CheckCircle2 className="h-4 w-4" /> +10
            </Button>
            <Button size="sm" variant="secondary" onClick={() => addPoints(15, "Completed workout")}
              className="gap-1">
              <Flame className="h-4 w-4" /> +15
            </Button>
            <Button size="sm" variant="outline" onClick={() => setAdjustOpen((v) => !v)} className="gap-1">
              <Plus className="h-4 w-4" /> Goal
            </Button>
          </div>
          {adjustOpen && (
            <div className="mt-3 flex items-center gap-2 text-xs">
              <span className="text-muted-foreground">Set daily goal:</span>
              <div className="flex items-center gap-1">
                {[50, 100, 150].map((val) => (
                  <Button key={val} size="sm" variant={dailyGoal === val ? "default" : "outline"}
                    onClick={() => setDailyGoal(val)}>
                    {val}
                  </Button>
                ))}
                <Button size="sm" variant="ghost" onClick={() => resetPoints()}>
                  Reset
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
