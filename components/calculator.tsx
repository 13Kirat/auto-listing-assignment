"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { computeTotal } from "@/lib/pricing"

function currency(n: number) {
  return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(value)
  const startRef = useRef<number | null>(null)
  const fromRef = useRef(value)
  const toRef = useRef(value)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    fromRef.current = display
    toRef.current = value
    startRef.current = null

    function step(ts: number) {
      if (startRef.current === null) startRef.current = ts
      const p = clamp((ts - startRef.current) / 350, 0, 1)
      const current = fromRef.current + (toRef.current - fromRef.current) * p
      setDisplay(current)
      if (p < 1) {
        rafRef.current = requestAnimationFrame(step)
      }
    }
    rafRef.current = requestAnimationFrame(step)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [value, display])

  return <span aria-live="polite">{currency(Math.round(display))}</span>
}

export function Calculator({
  baseFee = 500,
  inviteRate = 25,
  durationRate = 100,
  unitLabel = "month",
}: {
  baseFee?: number
  inviteRate?: number
  durationRate?: number
  unitLabel?: string
}) {
  const [invites, setInvites] = useState(10)
  const [duration, setDuration] = useState(1)

  const breakdown = useMemo(() => {
    return computeTotal({ baseFee, inviteRate, durationRate, invites, duration })
  }, [baseFee, inviteRate, durationRate, invites, duration])

  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-6">
      <div className="flex flex-col gap-3">
        <label className="text-sm font-medium" htmlFor="invites">
          {"Number of Invites"}
        </label>
        <input
          id="invites"
          type="number"
          inputMode="numeric"
          min={0}
          step={1}
          value={invites}
          onChange={(e) => setInvites(Number(e.target.value))}
          aria-describedby="invites-help"
          className="rounded-md border bg-background px-3 py-2 outline-none ring-offset-background focus:ring-2 focus:ring-ring"
        />
        <span id="invites-help" className="text-xs text-muted-foreground">
          {"Enter number of invitees"}
        </span>

        <label className="mt-4 text-sm font-medium" htmlFor="duration">
          {`Duration (${unitLabel}s)`}
        </label>
        <input
          id="duration"
          type="number"
          inputMode="numeric"
          min={0}
          step={1}
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          aria-describedby="duration-help"
          className="rounded-md border bg-background px-3 py-2 outline-none ring-offset-background focus:ring-2 focus:ring-ring"
        />
        <span id="duration-help" className="text-xs text-muted-foreground">
          {`How many ${unitLabel}s`}
        </span>
      </div>

      <div className="rounded-md border bg-muted/30 p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{"Base Fee"}</span>
          <span>{currency(baseFee)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{"Invites Cost"}</span>
          <span>{currency(inviteRate * invites)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{"Duration Cost"}</span>
          <span>{currency(durationRate * duration)}</span>
        </div>
        <hr className="my-3 border-border" />
        <div className="flex items-center justify-between text-base font-semibold">
          <span>{"Total"}</span>
          <AnimatedNumber value={breakdown.total} />
        </div>
      </div>
    </div>
  )
}
