export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={`${hidden}-${item}`} className="label flex items-center whitespace-nowrap px-6">
          {item}<span aria-hidden="true" className="ml-12 opacity-50">/</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden" role="region" aria-label={label}>
      <div className="marquee__track">{row(false)}{row(true)}{row(true)}{row(true)}</div>
    </div>
  );
}
