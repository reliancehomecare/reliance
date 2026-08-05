export function Wordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span
        className={`font-display text-2xl font-bold ${inverted ? "text-gold" : "text-navy"}`}
      >
        Reliance
      </span>
      <span
        className={`font-display text-[0.95rem] font-semibold tracking-wide ${
          inverted ? "text-primary-foreground" : "text-sky"
        }`}
      >
        Homecare
      </span>
    </span>
  );
}
