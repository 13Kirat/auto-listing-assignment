export function CarSpecifications({
  specs,
}: {
  specs: { label: string; value: string }[]
}) {
  return (
    <div className="rounded-lg border bg-card p-4 md:p-6">
      <h2 className="text-balance text-xl font-semibold md:text-2xl">Specifications</h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {specs.map((item) => (
          <div key={item.label} className="rounded-md border bg-background p-3">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">{item.label}</div>
            <div className="mt-1 text-sm font-medium text-foreground">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
