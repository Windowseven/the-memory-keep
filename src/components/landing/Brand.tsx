type BrandProps = {
  inverted?: boolean;
  compact?: boolean;
};

export function VaultMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="h-9 w-9 shrink-0"
      viewBox="0 0 40 40"
      fill="none"
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="19"
        className={inverted ? "fill-primary" : "fill-charcoal"}
      />
      <path
        d="M12 13.5 20 28l8-14.5M15.5 13.5 20 21l4.5-7.5"
        className={inverted ? "stroke-charcoal" : "stroke-background"}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 12h16"
        className={inverted ? "stroke-charcoal" : "stroke-background"}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Brand({ inverted = false, compact = false }: BrandProps) {
  return (
    <span className="inline-flex items-center gap-3">
      <VaultMark inverted={inverted} />
      <span className="flex flex-col">
        <span
          className={`font-display text-[1.65rem] leading-none tracking-[-0.02em] ${
            inverted ? "text-charcoal-foreground" : "text-foreground"
          }`}
        >
          MemoryVault
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[0.52rem] font-semibold tracking-[0.24em] ${
              inverted ? "text-charcoal-muted" : "text-muted-foreground"
            }`}
          >
            PRIVATE BY DESIGN
          </span>
        )}
      </span>
    </span>
  );
}
