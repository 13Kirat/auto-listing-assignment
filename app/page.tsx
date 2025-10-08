"use client"

import { useMemo, useState } from "react"
import { Carousel } from "@/components/carousel"
import { Viewer360 } from "@/components/viewer-360"
import { Calculator } from "@/components/calculator"
import { CarOverview } from "@/components/car-overview"
import { ShareControls } from "@/components/share-controls"
import { defaultPricing } from "@/lib/pricing"
import { cn } from "@/lib/utils"
import { CarSpecifications } from "@/components/car-specifications"
import { OverviewAndFeatures } from "@/components/overview-and-features"
import { SimilarCars } from "@/components/similar-cars"
import { FAQs } from "@/components/faqs"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  const car = {
    model: "Alpha S-Line",
    year: 2021,
    mileage: 24500,
    price: 18450,
    badges: ["Certified Warranty", "Single Owner", "Premium Variant"],
  }

  const images = [
    { src: "/images/car-1.jpg", alt: "Front three-quarter view of Alpha S-Line", thumb: "/images/car-1.jpg" },
    { src: "/images/car-2.jpg", alt: "Rear three-quarter view of Alpha S-Line", thumb: "/images/car-2.jpg" },
    { src: "/images/car-3.jpg", alt: "Side profile of Alpha S-Line", thumb: "/images/car-3.jpg" },
    { src: "/images/car-4.jpg", alt: "Interior dashboard of Alpha S-Line", thumb: "/images/car-4.jpg" },
    { src: "/images/car-5.jpg", alt: "Wheel and brake detail of Alpha S-Line", thumb: "/images/car-5.jpg" },
  ]

  const frames = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
        const n = i + 1
        const nn = n.toString().padStart(2, "0")
        return `/images/360/frame-${nn}.jpg`
      }),
    [],
  )

  const [viewerOpen, setViewerOpen] = useState(false)

  const specs = [
    { label: "Engine", value: "1.5L Turbo Petrol" },
    { label: "Transmission", value: "6-Speed Automatic" },
    { label: "Fuel Type", value: "Petrol" },
    { label: "Body Type", value: "Sedan" },
    { label: "Seating Capacity", value: "5" },
    { label: "Color", value: "Midnight Blue" },
    { label: "Ownership", value: "Single Owner" },
    { label: "Registration", value: "Valid till 2027" },
  ]

  const overviewText =
    "This Alpha S-Line blends performance and comfort with a refined turbocharged engine and a tech-forward interior. Meticulously maintained with service records, it's a perfect daily driver with excellent fuel efficiency and modern safety features."

  const topFeatures = [
    "Electric Sunroof",
    "Apple CarPlay & Android Auto",
    "Reverse Camera with Parking Sensors",
    "Cruise Control",
    "6 Airbags & ABS",
    "LED Headlamps with DRLs",
  ]

  const similarCars = [
    {
      id: "c1",
      model: "Alpha S-Line",
      year: 2020,
      mileage: 31500,
      price: 16950,
      image: "/images/car-2.jpg",
      alt: "Similar car 1",
    },
    {
      id: "c2",
      model: "Alpha S-Line Plus",
      year: 2022,
      mileage: 18200,
      price: 19990,
      image: "/images/car-3.jpg",
      alt: "Similar car 2",
    },
    {
      id: "c3",
      model: "Alpha S-Line Sport",
      year: 2019,
      mileage: 40500,
      price: 14990,
      image: "/images/car-4.jpg",
      alt: "Similar car 3",
    },
  ]

  const faqs = [
    {
      q: "Can I get a test drive?",
      a: "Yes, schedule a test drive at your preferred time. A representative will confirm availability.",
    },
    {
      q: "Is financing available?",
      a: "We support multiple lenders with flexible EMI options. Pre-approval can be completed online.",
    },
    {
      q: "Has the car been inspected?",
      a: "Yes, it has undergone a multi-point inspection with service history verification.",
    },
    {
      q: "What documents are required to purchase?",
      a: "A valid ID, address proof, and payment method. The team will help with exact requirements.",
    },
  ]

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 md:py-10">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className={cn("text-pretty text-2xl font-semibold md:text-3xl")}>{"Alpha-inspired Car Detail"}</h1>
          <p className="text-muted-foreground">Responsive gallery, 360° view, and live price calculator</p>
        </div>
        <ShareControls />
      </header>

      <section className="grid gap-6 md:gap-8 lg:grid-cols-2" aria-label="Car details and media">
        <div>
          <Carousel images={images} onOpen360={() => setViewerOpen(true)} />
        </div>
        <div className="flex flex-col gap-6">
          <CarOverview model={car.model} year={car.year} mileage={car.mileage} price={car.price} badges={car.badges} />
          <div className="rounded-lg border bg-card p-4 md:p-6">
            <h2 className="text-balance text-xl font-semibold md:text-2xl">Price / Cost Calculator</h2>
            <p className="text-muted-foreground">Adjust invites and duration to see total cost in real time.</p>
            <div className="mt-4">
              <Calculator
                baseFee={defaultPricing.baseFee}
                inviteRate={defaultPricing.inviteRate}
                durationRate={defaultPricing.durationRate}
                unitLabel="month"
              />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Formula: total = baseFee + (inviteRate × invites) + (durationRate × duration)
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8 md:mt-12" aria-label="Car specifications">
        <CarSpecifications specs={specs} />
      </section>

      <section className="mt-8 md:mt-12" aria-label="Car overview and top features">
        <OverviewAndFeatures overview={overviewText} features={topFeatures} />
      </section>

      <section className="mt-8 md:mt-12" aria-label="Similar cars">
        <SimilarCars items={similarCars} />
      </section>

      <section className="mt-8 md:mt-12" aria-label="Frequently asked questions">
        <FAQs items={faqs} />
      </section>

      <SiteFooter />

      <Viewer360
        isOpen={viewerOpen}
        frames={frames}
        onClose={() => setViewerOpen(false)}
        title="360° Alpha S-Line"
      />
    </main>
  )
}
