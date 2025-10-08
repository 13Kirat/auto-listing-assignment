"use client"

import { useCallback, useState } from "react"

export function ShareControls() {
  const [copied, setCopied] = useState(false)

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    } catch {
    }
  }, [])

  return (
    <div className="flex items-center gap-2" aria-label="Share and copy controls">
      <button
        type="button"
        aria-label="Copy link"
        onClick={copy}
        className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90"
      >
        {copied ? "Copied!" : "Copy Link"}
      </button>
    </div>
  )
}
