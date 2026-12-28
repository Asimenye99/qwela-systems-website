import { stages } from "@/lib/site"
import { Reveal } from "@/components/reveal"

export function StagesTimeline({
  inverted = false,
  detailed = false,
}: {
  inverted?: boolean
  detailed?: boolean
}) {
  const muted = inverted ? "text-primary-foreground/75" : "text-muted-foreground"
  const strong = inverted ? "text-primary-foreground" : "text-foreground"

  return (
    <ol className="relative grid gap-10 md:grid-cols-5 md:gap-6">
      <span
        aria-hidden
        className={`absolute left-[7px] top-2 bottom-2 w-px md:left-0 md:right-0 md:top-[7px] md:bottom-auto md:h-px md:w-auto ${
          inverted ? "bg-primary-foreground/25" : "bg-border"
        }`}
      />
      {stages.map((stage, i) => (
        <li key={stage.title} className="relative pl-10 md:pl-0">
          <Reveal delay={i * 120} className="flex flex-col gap-4">
            <span
              aria-hidden
              className={`absolute left-0 top-0 size-[15px] rounded-full border-2 border-accent md:static ${
                inverted ? "bg-primary" : "bg-background"
              }`}
            />
            <div className="flex flex-col gap-3 md:pt-4">
              <p className={`text-xs font-medium uppercase tracking-[0.2em] ${"text-accent"}`}>
                {`Stage ${i + 1}`}
              </p>
              <h3 className={`font-serif text-3xl tracking-tight ${strong}`}>{stage.title}</h3>
              <p className={`text-pretty text-sm leading-relaxed ${muted}`}>{stage.description}</p>
              {detailed && (
                <ul className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
                  {stage.activities.map((activity) => (
                    <li key={activity} className={`text-sm ${strong}`}>
                      {activity}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
