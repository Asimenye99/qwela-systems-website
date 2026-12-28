export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-3" aria-hidden>
      <svg viewBox="0 0 32 32" className="size-8" fill="none">
        <circle
          cx="13"
          cy="16"
          r="9"
          className={inverted ? "stroke-primary-foreground" : "stroke-primary"}
          strokeWidth="2"
        />
        <circle cx="19" cy="16" r="9" className="stroke-accent" strokeWidth="2" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-xl tracking-tight ${
            inverted ? "text-primary-foreground" : "text-foreground"
          }`}
        >
          Qwela Systems
        </span>
      </span>
    </span>
  )
}
