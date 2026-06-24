import { data as medicines } from '$lib/index';
import { slugify } from '$lib/utils/slugify';

export function load() {
  const counts = new Map<string, number>();
  for (const m of medicines) {
    const name = String((m as any).manufacturer ?? '').trim();
    if (!name) continue;
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }

  const groupsMap = new Map<string, { name: string; slug: string; count: number }[]>();

  for (const [name, count] of counts.entries()) {
    const slug = slugify(name);
    const first = name.trim().charAt(0).toUpperCase();
    const letter = /[A-Z]/.test(first) ? first : '#';
    const arr = groupsMap.get(letter) ?? [];
    arr.push({ name, slug, count });
    groupsMap.set(letter, arr);
  }

  const letters = Array.from(groupsMap.keys()).sort((a, b) => {
    if (a === '#') return 1;
    if (b === '#') return -1;
    return a.localeCompare(b);
  });

  const groups = letters.map((letter) => {
    const items = (groupsMap.get(letter) ?? []).sort((a, b) => a.name.localeCompare(b.name));
    return { letter, items };
  });

  return { groups, totalCount: counts.size };
}
