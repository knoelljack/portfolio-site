import { EMAIL, LOCATION, STACK, projects } from '@/lib/projects';

export interface Item {
  id: string;
  group: 'Work' | 'About';
  label: string;
  hint: string;
  /** Everything a search matches against, lower-cased. */
  keys: string;
}

const keys = (...parts: string[]) => parts.join(' ').toLowerCase();

/** Every entry in the palette, in list order. */
export const ITEMS: Item[] = [
  ...projects.map(
    (p): Item => ({
      id: p.slug,
      group: 'Work',
      label: p.title,
      hint: p.hint,
      keys: keys(p.title, p.context, p.summary, p.hint, ...p.technologies),
    })
  ),
  {
    id: 'stack',
    group: 'About',
    label: 'Stack',
    hint: 'Languages to platform',
    keys: keys('About Stack Languages to platform', ...STACK.flat(2)),
  },
  {
    id: 'contact',
    group: 'About',
    label: 'Contact',
    hint: EMAIL,
    keys: keys('About Contact', EMAIL, 'send a message email hire open to new projects', LOCATION),
  },
];

export const FIRST = ITEMS[0].id;

export function match(query: string) {
  const needle = query.trim().toLowerCase();
  return needle ? ITEMS.filter((i) => i.keys.includes(needle)) : ITEMS;
}

/** The item a URL hash names, or null for an empty or unknown hash. */
export function itemFromHash(hash: string) {
  const id = hash.replace(/^#/, '');
  return ITEMS.some((i) => i.id === id) ? id : null;
}

/** The item after `id` in list order, or null after the last. */
export function itemAfter(id: string) {
  const at = ITEMS.findIndex((i) => i.id === id);
  return at > -1 ? (ITEMS[at + 1] ?? null) : null;
}
