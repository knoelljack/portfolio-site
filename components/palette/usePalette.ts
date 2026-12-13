'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { FormEvent, KeyboardEvent, MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { projects } from '@/lib/projects';
import { FIRST, ITEMS, itemAfter, itemFromHash, match } from '@/lib/palette';
import { preloadShots } from './Shot';

/** The layout switch. `app/globals.css` breaks at the same width. */
const MOBILE = '(max-width: 767.98px)';

export const IDS = {
  query: 'palette-q',
  keys: 'palette-keys',
  list: 'palette-list',
  title: 'palette-title',
  open: 'palette-open',
  name: 'contact-name',
  email: 'contact-email',
  message: 'contact-message',
  sent: 'contact-sent',
  row: (id: string) => `row-${id}`,
};

export type Field = 'name' | 'email' | 'message';
export type Values = Record<Field, string>;
export type Errors = Partial<Record<Field, boolean>>;
export type Status = 'idle' | 'sending' | 'sent' | 'error';

const FIELDS: Field[] = ['name', 'email', 'message'];
const EMPTY: Values = { name: '', email: '', message: '' };

const isMobile = () => window.matchMedia(MOBILE).matches;
const focus = (id: string) => document.getElementById(id)?.focus();

function subscribeMobile(onChange: () => void) {
  const query = window.matchMedia(MOBILE);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/** Whether the phone layout is showing. The server renders the desktop answer. */
export function useMobile() {
  return useSyncExternalStore(subscribeMobile, isMobile, () => false);
}

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
  );
}

/**
 * Everything the palette knows. On desktop one item is always selected and
 * shown beside the list; on a phone the card shows the list or one item's
 * detail, and the detail is a history entry so the back gesture leaves it.
 */
export function usePalette() {
  const [query, setQueryValue] = useState('');
  const [sel, setSel] = useState(FIRST);
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [returned, setReturned] = useState(false);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const hashTimer = useRef(0);
  /** The row a phone's detail was opened from, for focus to return to. */
  const opened = useRef(FIRST);

  const shown = match(query);
  const project = projects.find((p) => p.slug === sel) ?? null;
  const after = itemAfter(sel);

  function select(id: string) {
    setSel(id);
    if (isMobile()) return;
    // Debounced: Safari throws past 100 replaceState calls in ten seconds,
    // which a held arrow key reaches.
    window.clearTimeout(hashTimer.current);
    hashTimer.current = window.setTimeout(() => {
      if (location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`);
    }, 250);
  }

  function setQuery(next: string) {
    setQueryValue(next);
    const first = match(next)[0];
    if (first) select(first.id);
  }

  /** From the field, steps from the selection; from a row, steps from that row and takes focus along. */
  function move(step: 1 | -1, fromRow?: string) {
    if (!shown.length) return;
    const at = shown.findIndex((i) => i.id === (fromRow ?? sel));
    const to = shown[Math.min(shown.length - 1, Math.max(0, at + step))];
    select(to.id);
    if (fromRow) focus(IDS.row(to.id));
  }

  function open(id: string) {
    const fromList = view === 'list';
    flushSync(() => {
      setSel(id);
      setView('detail');
    });
    if (fromList) {
      opened.current = id;
      if (itemFromHash(location.hash))
        history.replaceState(history.state, '', location.pathname + location.search);
      history.pushState({ palette: 'detail' }, '', `#${id}`);
    } else {
      history.replaceState({ palette: history.state?.palette }, '', `#${id}`);
    }
    focus(IDS.title);
  }

  function close() {
    flushSync(() => {
      setView('list');
      setReturned(true);
    });
    (
      document.getElementById(IDS.row(opened.current)) ?? document.getElementById(IDS.query)
    )?.focus();
  }

  function back() {
    if (history.state?.palette === 'detail') {
      history.back();
    } else {
      history.replaceState(null, '', location.pathname + location.search);
      close();
    }
  }

  function syncFromHash(initial = false) {
    const id = itemFromHash(location.hash);
    if (!isMobile()) {
      if (id) setSel(id);
    } else if (id && initial) {
      opened.current = id;
      setSel(id);
      setView('detail');
    } else if (id) {
      opened.current = id;
      flushSync(() => {
        setSel(id);
        setView('detail');
      });
      focus(IDS.title);
    } else if (view === 'detail') {
      close();
    }
  }

  const latestSync = useRef(syncFromHash);
  useEffect(() => {
    latestSync.current = syncFromHash;
  });

  useEffect(() => {
    // The hash never reaches the server, so the first render cannot know it.
    latestSync.current(true);
    // Not popstate: a traversal to a fragment entry can clear focus after
    // popstate, while hashchange fires once the traversal is done.
    const sync = () => latestSync.current();
    window.addEventListener('hashchange', sync);

    if (window.matchMedia('(pointer: fine)').matches) {
      document.getElementById(IDS.query)?.focus({ preventScroll: true });
    }

    const onKey = (e: globalThis.KeyboardEvent) => {
      const command = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
      const slash = e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !isTyping(e.target);
      const input = document.getElementById(IDS.query) as HTMLInputElement | null;
      if (!(command || slash) || !input?.getClientRects().length) return;
      e.preventDefault();
      input.focus();
      input.select();
    };
    window.addEventListener('keydown', onKey);

    const cancelPreload = preloadShots();

    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('keydown', onKey);
      cancelPreload();
      window.clearTimeout(hashTimer.current);
    };
  }, []);

  function onSearchKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (isMobile()) return;
      e.preventDefault();
      move(e.key === 'ArrowDown' ? 1 : -1);
    } else if (e.key === 'Escape') {
      if (!query) return;
      e.preventDefault();
      setQuery('');
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (!shown.length) return;
      if (isMobile()) open(shown[0].id);
      else if (project) document.getElementById(IDS.open)?.click();
      else focus(sel === 'contact' ? (status === 'sent' ? IDS.sent : IDS.name) : IDS.title);
    }
  }

  function onRowClick(id: string) {
    if (isMobile()) open(id);
    else select(id);
  }

  /** A click on a row keeps the caret in the search field if it was there. */
  function onRowMouseDown(e: MouseEvent) {
    if (document.activeElement?.id === IDS.query) e.preventDefault();
  }

  function onRowKey(e: KeyboardEvent, id: string) {
    if ((e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || isMobile()) return;
    e.preventDefault();
    move(e.key === 'ArrowDown' ? 1 : -1, id);
  }

  function suggest(term: string) {
    flushSync(() => setQuery(term));
    focus(IDS.query);
  }

  function next() {
    if (after) open(after.id);
  }

  function goContact() {
    if (isMobile()) {
      open('contact');
      return;
    }
    flushSync(() => {
      setQueryValue('');
      select('contact');
    });
    focus(status === 'sent' ? IDS.sent : IDS.name);
  }

  function setValue(field: Field, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const bad: Errors = {
      name: !values.name.trim(),
      email: !/^\S+@\S+\.\S+$/.test(values.email.trim()),
      message: !values.message.trim(),
    };
    const first = FIELDS.find((f) => bad[f]);
    if (first) {
      flushSync(() => setErrors(bad));
      focus(IDS[first]);
      return;
    }
    setErrors({});
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });
      if (!res.ok) throw new Error(`Contact form failed with ${res.status}`);
      flushSync(() => setStatus('sent'));
      focus(IDS.sent);
    } catch {
      setStatus('error');
    }
  }

  function again() {
    flushSync(() => {
      setValues(EMPTY);
      setErrors({});
      setStatus('idle');
    });
    focus(IDS.name);
  }

  return {
    query,
    shown,
    sel,
    view,
    returned,
    project,
    after,
    count: query.trim() && shown.length ? `${shown.length} of ${ITEMS.length}` : '',
    values,
    errors,
    status,
    setQuery,
    onSearchKey,
    onRowClick,
    onRowMouseDown,
    onRowKey,
    suggest,
    back,
    next,
    goContact,
    setValue,
    submit,
    again,
  };
}

export type Palette = ReturnType<typeof usePalette>;
