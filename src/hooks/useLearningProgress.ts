import { useCallback, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'sk-learning-path-progress'
const CHANGE_EVENT = 'sk-learning-path-progress-change'
const EMPTY: Record<string, string[]> = {}

let cache: Record<string, string[]> | null = null

function read(): Record<string, string[]> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return EMPTY
    const result: Record<string, string[]> = {}
    for (const [pathId, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!Array.isArray(value)) continue
      const slugs = [...new Set(value.filter((item): item is string => typeof item === 'string'))]
      if (slugs.length) result[pathId] = slugs
    }
    return Object.keys(result).length ? result : EMPTY
  } catch {
    return EMPTY
  }
}

function getSnapshot(): Record<string, string[]> {
  if (cache === null) cache = read()
  return cache
}

function getServerSnapshot(): Record<string, string[]> {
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

function write(next: Record<string, string[]>) {
  cache = Object.keys(next).length ? next : EMPTY
  try {
    if (Object.keys(next).length) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } else {
      window.localStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    // Storage can be blocked; progress still works for this page view.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

/** Completed article slugs per learning path, saved in this browser only. */
export function useLearningProgress() {
  const progress = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const isStepComplete = useCallback(
    (pathId: string, slug: string) => (progress[pathId] ?? []).includes(slug),
    [progress],
  )

  const completedCount = useCallback(
    (pathId: string, validSlugs?: string[]) => {
      const completed = progress[pathId] ?? []
      if (!validSlugs) return completed.length
      const valid = new Set(validSlugs)
      return completed.filter((slug) => valid.has(slug)).length
    },
    [progress],
  )

  const toggleStep = useCallback((pathId: string, slug: string) => {
    const current = getSnapshot()
    const existing = current[pathId] ?? []
    const nextForPath = existing.includes(slug)
      ? existing.filter((item) => item !== slug)
      : [...existing, slug]
    const next = { ...current }
    if (nextForPath.length) {
      next[pathId] = nextForPath
    } else {
      delete next[pathId]
    }
    write(next)
  }, [])

  const clearPath = useCallback((pathId: string) => {
    const current = getSnapshot()
    if (!current[pathId]) return
    const next = { ...current }
    delete next[pathId]
    write(next)
  }, [])

  const resetAll = useCallback(() => write({}), [])

  return {
    progress,
    isStepComplete,
    completedCount,
    toggleStep,
    clearPath,
    resetAll,
  }
}
