import { Fragment } from 'react';
import { ChevronRight, Search as SearchIcon } from 'lucide-react';
import type { Item } from '@/lib/palette';
import { IDS, type Palette } from './usePalette';

const SUGGESTIONS = ['React', 'CMS', 'Shopify'];

export function SearchRow({ palette, mobile }: { palette: Palette; mobile: boolean }) {
  const { query, count, setQuery, onSearchKey } = palette;
  return (
    <div className="search">
      <SearchIcon className="search-icon" size={18} strokeWidth={2} aria-hidden="true" />
      <label htmlFor={IDS.query} className="sr-only">
        Search by client or technology
      </label>
      <input
        id={IDS.query}
        className="search-input"
        type="search"
        autoComplete="off"
        spellCheck={false}
        aria-controls={IDS.list}
        aria-describedby={mobile ? undefined : IDS.keys}
        placeholder={
          mobile
            ? 'Search by client or tech'
            : 'Search by client or technology, like Next.js or Shopify'
        }
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={onSearchKey}
      />
      {!query.trim() && (
        <span className="search-hint" aria-hidden="true">
          Arrow keys to browse, Enter to open
        </span>
      )}
      <span className="search-count" role="status" aria-atomic="true">
        {count}
      </span>
      <span id={IDS.keys} className="sr-only">
        Use the arrow keys to browse, Enter to open and Escape to clear.
      </span>
    </div>
  );
}

export function List({ palette, mobile }: { palette: Palette; mobile: boolean }) {
  const { shown, sel, onRowClick, onRowMouseDown, onRowKey, suggest } = palette;

  const groups: { label: Item['group']; items: Item[] }[] = [];
  for (const item of shown) {
    const last = groups.at(-1);
    if (last?.label === item.group) last.items.push(item);
    else groups.push({ label: item.group, items: [item] });
  }

  return (
    <div id={IDS.list} className="list">
      {groups.map(({ label, items }) => {
        const headingId = `group-${label.toLowerCase()}`;
        return (
          <Fragment key={label}>
            <h2 id={headingId} className="group-label">
              {label}
            </h2>
            {/* Safari drops list semantics from an unstyled list without the role. */}
            <ul role="list" aria-labelledby={headingId} className="rows">
              {items.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    id={IDS.row(item.id)}
                    className="tap row"
                    aria-current={!mobile && item.id === sel ? 'true' : undefined}
                    onClick={() => onRowClick(item.id)}
                    onMouseDown={onRowMouseDown}
                    onKeyDown={(e) => onRowKey(e, item.id)}
                  >
                    <span className="row-label">{item.label}</span>
                    <span className="row-hint">{item.hint}</span>
                    <ChevronRight
                      className="row-chevron"
                      size={14}
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </Fragment>
        );
      })}
      {!shown.length && (
        <p className="no-match">
          No matches. Try{' '}
          {SUGGESTIONS.map((term, i) => (
            <Fragment key={term}>
              <button type="button" className="text-button" onClick={() => suggest(term)}>
                {term}
              </button>
              {i === 0 ? ', ' : i === 1 ? ' or ' : '.'}
            </Fragment>
          ))}
        </p>
      )}
    </div>
  );
}
