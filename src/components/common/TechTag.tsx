export function TechTag({ name }: { name: string }) {
  return (
    <li className="rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-xs text-ink-2">
      {name}
    </li>
  );
}
