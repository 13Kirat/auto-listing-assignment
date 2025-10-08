import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

function currency(n: number) {
  return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
}

function formatMileage(miles: number) {
  return new Intl.NumberFormat(undefined).format(miles) + " mi"
}

export type SimilarCar = {
  id: string
  model: string
  year: number
  mileage: number
  price: number
  image: string
  alt: string
}

export function SimilarCars({ items }: { items: SimilarCar[] }) {
  return (
    <div className="rounded-lg border bg-card p-4 md:p-6">
      <h2 className="text-balance text-xl font-semibold md:text-2xl">Similar Cars</h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {items.map((car) => (
          <Card key={car.id} className="overflow-hidden">
            <CardHeader className="p-0">
              <img
                src={car.image || "/placeholder.svg"}
                alt={car.alt}
                className="h-40 w-full object-cover"
                width={640}
                height={320}
              />
            </CardHeader>
            <CardContent className="p-4">
              <CardTitle className="text-base font-semibold">{car.model}</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                {car.year} • {formatMileage(car.mileage)}
              </p>
              <div className="mt-2 text-sm font-semibold">{currency(car.price)}</div>
              <div className="mt-3">
                <Button variant="secondary" className="w-full">
                  View details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
