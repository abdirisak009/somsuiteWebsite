/** One measure across categories: a thin bar per row with its value written beside it. */
export function BarList({ items, empty }: { items: { name: string; value: number }[]; empty: string }) {
  if (items.length === 0) return <p className="text-sm text-muted-foreground">{empty}</p>;
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <ul className="space-y-3.5">
      {items.map((i) => (
        <li key={i.name} title={`${i.name}: ${i.value}`}>
          <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
            <span className="truncate">{i.name}</span>
            <span className="font-semibold tabular-nums">{i.value}</span>
          </div>
          <div className="h-2 rounded-r bg-muted">
            <div
              className="h-full rounded-r bg-[#3f8f2c]"
              style={{ width: `${(i.value / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
