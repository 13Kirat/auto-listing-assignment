import { CheckCircle2 } from "lucide-react"

export function OverviewAndFeatures({
  overview,
  features,
}: {
  overview: string
  features: string[]
}) {
  return (
    <div className="rounded-lg border bg-card p-4 md:p-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="text-balance text-xl font-semibold md:text-2xl">Car Overview</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">{overview}</p>
        </div>

        <div>
          <h3 className="text-balance text-lg font-semibold md:text-xl">Top Features</h3>
          <ul className="mt-3 space-y-2">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 size-5 text-primary" aria-hidden="true" />
                <span className="text-foreground">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
