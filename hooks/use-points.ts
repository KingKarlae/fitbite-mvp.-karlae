"use client"

import { useCallback, useEffect, useMemo, useState } from "react"

const STORAGE_KEY = "fitbite.points.v1"

export type PointsLedgerEntry = {
  id: string
  points: number
  reason: string
  timestamp: number
}

export type PointsState = {
  totalPoints: number
  dailyGoal: number
  ledger: PointsLedgerEntry[]
}

const DEFAULT_STATE: PointsState = {
  totalPoints: 0,
  dailyGoal: 100,
  ledger: [],
}

function readFromStorage(): PointsState {
  if (typeof window === "undefined") return DEFAULT_STATE
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw) as PointsState
    if (!parsed || typeof parsed.totalPoints !== "number") return DEFAULT_STATE
    return {
      totalPoints: Math.max(0, parsed.totalPoints),
      dailyGoal: parsed.dailyGoal && parsed.dailyGoal > 0 ? parsed.dailyGoal : DEFAULT_STATE.dailyGoal,
      ledger: Array.isArray(parsed.ledger) ? parsed.ledger : [],
    }
  } catch {
    return DEFAULT_STATE
  }
}

function writeToStorage(state: PointsState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore write errors
  }
}

export function usePoints() {
  const [state, setState] = useState<PointsState>(DEFAULT_STATE)

  useEffect(() => {
    setState(readFromStorage())
  }, [])

  useEffect(() => {
    writeToStorage(state)
  }, [state])

  const addPoints = useCallback((points: number, reason: string) => {
    setState((prev) => {
      const entry: PointsLedgerEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        points: Math.floor(points),
        reason,
        timestamp: Date.now(),
      }
      return {
        ...prev,
        totalPoints: Math.max(0, prev.totalPoints + Math.floor(points)),
        ledger: [entry, ...prev.ledger].slice(0, 100),
      }
    })
  }, [])

  const resetPoints = useCallback(() => {
    setState((prev) => ({ ...prev, totalPoints: 0 }))
  }, [])

  const setDailyGoal = useCallback((goal: number) => {
    setState((prev) => ({ ...prev, dailyGoal: Math.max(10, Math.floor(goal)) }))
  }, [])

  const progress = useMemo(() => {
    if (state.dailyGoal <= 0) return 0
    return Math.min(100, Math.round((state.totalPoints / state.dailyGoal) * 100))
  }, [state.totalPoints, state.dailyGoal])

  return {
    totalPoints: state.totalPoints,
    dailyGoal: state.dailyGoal,
    progress,
    ledger: state.ledger,
    addPoints,
    resetPoints,
    setDailyGoal,
  }
}
