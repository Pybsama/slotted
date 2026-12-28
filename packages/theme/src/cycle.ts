/** The first cycle of a graph of names, from a name back to itself, or `null`. */
export function cycleIn(reads: ReadonlyMap<string, ReadonlySet<string>>): string[] | null {
  const done = new Set<string>();
  const visit = (name: string, path: readonly string[]): string[] | null => {
    if (path.includes(name)) return [...path.slice(path.indexOf(name)), name];
    if (done.has(name)) return null;
    for (const next of reads.get(name) ?? []) {
      const cycle = visit(next, [...path, name]);
      if (cycle !== null) return cycle;
    }
    done.add(name);
    return null;
  };

  for (const name of reads.keys()) {
    const cycle = visit(name, []);
    if (cycle !== null) return cycle;
  }

  return null;
}
