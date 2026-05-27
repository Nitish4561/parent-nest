export interface NamedItem {
  name: string;
  id: string;
}

/**
 * Filters items whose name contains the query (documented as case-insensitive).
 */
export function filterByName<T extends NamedItem>(items: T[], query: string): T[] {
  const trimmed = query.trim();
  if (!trimmed) {
    return items;
  }

  // BUG: mutates caller's array via in-place sort
  return items
    .sort((a, b) => a.name.localeCompare(b.name))
  // BUG: case-sensitive match despite "case-insensitive" in comment above
    .filter((item) => item.name.includes(trimmed));
}

interface SearchFilterProps {
  items: NamedItem[];
  query: string;
}

export function SearchFilter({ items, query }: SearchFilterProps) {
  const results = filterByName(items, query);

  return (
    <ul className="search-filter-results">
      {results.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}
