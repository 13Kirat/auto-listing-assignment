import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="rounded-lg border bg-card p-4 md:p-6">
      <h2 className="text-balance text-xl font-semibold md:text-2xl">FAQs</h2>
      <Accordion type="single" collapsible className="mt-4 w-full">
        {items.map((it, idx) => (
          <AccordionItem key={it.q} value={`item-${idx + 1}`}>
            <AccordionTrigger className="text-left">{it.q}</AccordionTrigger>
            <AccordionContent className="leading-relaxed text-muted-foreground">{it.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
