"use client"

import type React from "react"

import { useCallback, useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type ImageItem = {
  src: string
  alt: string
  thumb?: string
}

export function Carousel({
  images,
  onOpen360,
}: {
  images: ImageItem[]
  onOpen360?: () => void
}) {
  const [index, setIndex] = useState(0)
  const mainRef = useRef<HTMLDivElement>(null)
  const total = images.length

  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total])
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total])

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault()
        prev()
      } else if (e.key === "ArrowRight") {
        e.preventDefault()
        next()
      }
    },
    [prev, next],
  )

  useEffect(() => {
    const el = mainRef.current
    if (!el) return
    el.focus()
  }, [])

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Car image gallery" className="w-full">
      <div
        ref={mainRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="relative aspect-[16/10] overflow-hidden rounded-lg border outline-none"
      >
        <img
          src={images[index]?.src || "/placeholder.svg"}
          alt={images[index]?.alt}
          loading="eager"
          className="h-full w-full object-cover"
        />

        <button
          type="button"
          aria-label="Previous image"
          onClick={prev}
          className="group absolute left-2 top-1/2 -translate-y-1/2 rounded-md bg-background/70 p-2 backdrop-blur transition hover:bg-background"
        >
          <span className="sr-only">{"Previous"}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" className="text-foreground">
            <path fill="currentColor" d="M15.41 7.41L14 6l-6 6l6 6l1.41-1.41L10.83 12z" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Next image"
          onClick={next}
          className="group absolute right-2 top-1/2 -translate-y-1/2 rounded-md bg-background/70 p-2 backdrop-blur transition hover:bg-background"
        >
          <span className="sr-only">{"Next"}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" className="text-foreground">
            <path fill="currentColor" d="m10 6l-1.41 1.41L13.17 12l-4.58 4.59L10 18l6-6z" />
          </svg>
        </button>

        {onOpen360 ? (
          <button
            type="button"
            onClick={onOpen360}
            aria-label="Open 360 degree view"
            className="absolute right-3 top-3 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground shadow transition hover:opacity-90"
          >
            {"360° View"}
          </button>
        ) : null}

        <div className="pointer-events-none absolute bottom-3 right-3 rounded bg-background/80 px-2 py-1 text-xs text-foreground">
          {index + 1} / {total}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3 overflow-x-auto" aria-label="Image thumbnails">
        {images.map((img, i) => (
          <button
            key={img.src + i}
            type="button"
            aria-label={`Select image ${i + 1}`}
            onClick={() => setIndex(i)}
            className={cn(
              "relative h-16 w-24 shrink-0 overflow-hidden rounded border",
              i === index ? "ring-2 ring-primary" : "opacity-80 hover:opacity-100",
            )}
          >
            <img src={img.thumb || img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
