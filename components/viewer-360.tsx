"use client"

import type React from "react"

import { useCallback, useEffect, useState } from "react"

export function Viewer360({
  isOpen,
  onClose,
  frames,
  title = "360° Viewer",
}: {
  isOpen: boolean
  onClose: () => void
  frames: string[]
  title?: string
}) {
  const [index, setIndex] = useState(0)

  const handleClose = useCallback(() => {
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return
    setIndex(0)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose()
      if (e.key === "ArrowLeft") {
        setIndex((i) => (i - 1 + frames.length) % frames.length)
      }
      if (e.key === "ArrowRight") {
        setIndex((i) => (i + 1) % frames.length)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [isOpen, handleClose, frames.length])

  useEffect(() => {
    if (index >= frames.length) setIndex(0)
  }, [frames.length, index])

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      <div className="absolute inset-0 bg-black/60" onClick={handleClose} aria-hidden="true" />
      <div className="relative z-10 w-[92vw] max-w-3xl rounded-lg border bg-card p-3 md:p-4">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-lg font-medium">{title}</h2>
          <button
            type="button"
            aria-label="Close 360 viewer"
            onClick={handleClose}
            className="rounded bg-secondary px-2 py-1 text-sm text-secondary-foreground hover:opacity-90"
          >
            {"Close"}
          </button>
        </div>

        {frames.length === 0 ? (
          <div className="flex aspect-[16/10] w-full items-center justify-center rounded-md border text-sm text-muted-foreground">
            No valid 360° frames found.
          </div>
        ) : (
          <div
            className="relative aspect-[16/10] w-full overflow-hidden rounded-md border"
          >
            <img
              src={frames[index] || "/placeholder.svg"}
              alt={`360 frame ${index + 1} of ${frames.length}`}
              loading="eager"
              className="h-full w-full select-none object-cover"
              draggable={false}
            />
          </div>
        )}

        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous frame"
              onClick={() => {
                setIndex((i) => (i - 1 + Math.max(1, frames.length)) % Math.max(1, frames.length))
              }}
              className="rounded bg-secondary px-2 py-1 text-sm text-secondary-foreground hover:opacity-90"
              disabled={frames.length === 0}
            >
              {"Prev"}
            </button>
            <button
              type="button"
              aria-label="Next frame"
              onClick={() => {
                setIndex((i) => (i + 1) % Math.max(1, frames.length))
              }}
              className="rounded bg-secondary px-2 py-1 text-sm text-secondary-foreground hover:opacity-90"
              disabled={frames.length === 0}
            >
              {"Next"}
            </button>
          </div>

          <div className="text-xs text-muted-foreground">
            {frames.length > 0 ? (
              <>
                Frame {index + 1} / {frames.length}
              </>
            ) : (
              "No frames"
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
