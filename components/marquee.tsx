export function Marquee({
  items,
  reverse = false,
}: {
  items: readonly string[];
  reverse?: boolean;
}) {
  const sequence = [...items, ...items];

  return (
    <div
      className={`overflow-hidden bg-bg ${reverse ? "border-b border-line" : "border-y border-line"}`}
      aria-hidden="true"
    >
      <div className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}>
        {sequence.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-8 px-4 py-4 font-mono text-[11px] uppercase tracking-[0.24em] text-muted"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${reverse ? "bg-signal" : "bg-gold"}`} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
