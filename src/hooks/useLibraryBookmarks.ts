import { useCallback, useMemo, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'sk-ac-library-bookmarks'
const CHANGE_EVENT = 'sk-ac-library-bookmarks-change'
const EMPTY: string[] = []

let cache: string[] | null = null

function read(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return EMPTY
    const slugs = parsed.filter((item): item is string => typeof item === 'string')
    return slugs.length ? [...new Set(slugs)] : EMPTY
  } catch {
    return EMPTY
  }
}

function getSnapshot(): string[] {
  if (cache === null) cache = read()
  return cache
}

function getServerSnapshot(): string[] {
  return EMPTY
}

function subscribe(onStoreChange: () => void) {
  const onLocalChange = () => onStoreChange()
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return
    cache = read()
    onStoreChange()
  }
  window.addEventListener(CHANGE_EVENT, onLocalChange)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(CHANGE_EVENT, onLocalChange)
    window.removeEventListener('storage', onStorage)
  }
}

function write(next: string[]) {
  cache = next.length ? next : EMPTY
  try {
    if (next.length) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } else {
      window.localStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    // Storage may be unavailable (private mode); the in-memory list still works.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

/** Bookmarks for AircondLounge summaries, stored locally in this browser. */
export function useLibraryBookmarks() {
  const bookmarks = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const bookmarkedSet = useMemo(() => new Set(bookmarks), [bookmarks])

  const toggleBookmark = useCallback((slug: string) => {
    const current = getSnapshot()
    write(current.includes(slug) ? current.filter((item) => item !== slug) : [slug, ...current])
  }, [])

  const clearBookmarks = useCallback(() => write([]), [])

  return {
    bookmarks,
    count: bookmarks.length,
    isBookmarked: useCallback((slug: string) => bookmarkedSet.has(slug), [bookmarkedSet]),
    toggleBookmark,
    clearBookmarks,
  }
}
