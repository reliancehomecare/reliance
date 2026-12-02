export function Wordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span
        className={`grid size-12 shrink-0 place-items-center rounded-full ${inverted ? "bg-white" : ""}`}
      >
        <img
          src="/images/logo.png"
          alt=""
          width={207}
          height={192}
          className="h-10 w-auto"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-2xl font-bold tracking-wide ${inverted ? "text-gold" : "text-navy"}`}
        >
          Reliance
        </span>
        <span
          className={`mt-1 text-[0.68rem] font-bold tracking-[0.14em] uppercase ${
            inverted ? "text-primary-foreground" : "text-leaf"
          }`}
        >
          Care and Wellness Agency
        </span>
      </span>
      <span className="sr-only">Reliance Care and Wellness Agency</span>
    </span>
  );
}
