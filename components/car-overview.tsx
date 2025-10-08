"use client"

function currency(n: number) {
  return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
}

function formatMileage(miles: number) {
  return new Intl.NumberFormat(undefined).format(miles) + " mi"
}

export function CarOverview({
  model,
  year,
  mileage,
  price,
  badges = [],
}: {
  model: string
  year: number
  mileage: number
  price: number
  badges?: string[]
}) {
  return (
    <section aria-label="Car overview" className="rounded-lg border bg-card p-4 md:p-6">
      <h2 className="text-balance text-xl font-semibold md:text-2xl">{model}</h2>
      <p className="text-muted-foreground">
        {year} • {formatMileage(mileage)}
      </p>
      <div className="mt-3 text-lg font-semibold">{currency(price)}</div>

      {!!badges?.length && (
        <ul className="mt-4 flex flex-wrap items-center gap-2">
          {badges.map((b) => (
            <li key={b} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              {b}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
