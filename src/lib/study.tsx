import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { fresh, key, restore, type Study } from './progress.ts'

type State = { s: Study; change: (update: (s: Study) => Study) => void; problem: string }
const Context = createContext<State | null>(null)
export function useStudy() {
  return useContext(Context)!
}
function load() {
  try {
    const raw = localStorage.getItem(key)
    return { data: raw === null ? fresh() : restore(raw), issue: '' }
  } catch {
    return {
      data: fresh(),
      issue:
        'Stored progress is unavailable. This tab will keep your work until you close it. Export a backup from My progress.',
    }
  }
}
export function StudyProvider({ children }: { children: ReactNode }) {
  const [source] = useState(load)
  const [s, set] = useState(source.data)
  const [problem, warn] = useState(source.issue)
  useEffect(() => {
    if (source.issue || s === source.data) return
    try {
      const json = JSON.stringify(s)
      if (localStorage.getItem(key) !== json) localStorage.setItem(key, json)
      warn('')
    } catch {
      warn(
        'This browser could not save the latest changes. Export your work from My progress before closing this tab.',
      )
    }
  }, [s, source])
  useEffect(() => {
    function sync(e: StorageEvent) {
      if (e.key === key && e.newValue && e.newValue === localStorage.getItem(key)) {
        try {
          set(restore(e.newValue))
        } catch {
          warn('This tab could not read an update from another window.')
        }
      }
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  return <Context.Provider value={{ s, change: set, problem }}>{children}</Context.Provider>
}
