import { create } from 'zustand'

const STORAGE_KEY = 'super_app_state'

const defaultState = {
  user: null,
  categories: [],
  notes: [],
}

const readState = () => {
  if (typeof window === 'undefined') return defaultState

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved ? { ...defaultState, ...JSON.parse(saved) } : defaultState
  } catch {
    return defaultState
  }
}

const writeState = (state) => {
  if (typeof window === 'undefined') return

  const data = {
    user: state.user,
    categories: state.categories,
    notes: state.notes,
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export const useStore = create((set, get) => ({
  ...readState(),

  setUser: (user) =>
    set((state) => {
      const next = { ...state, user }
      writeState(next)
      return { user }
    }),

  setCategories: (categories) =>
    set((state) => {
      const next = { ...state, categories }
      writeState(next)
      return { categories }
    }),

  addNote: (body) =>
    set((state) => {
      const note = {
        id: crypto.randomUUID(),
        body: body.trim(),
        updatedAt: new Date().toISOString(),
      }
      const notes = [note, ...state.notes]
      writeState({ ...state, notes })
      return { notes }
    }),

  updateNote: (id, body) =>
    set((state) => {
      const notes = state.notes.map((note) =>
        note.id === id
          ? { ...note, body, updatedAt: new Date().toISOString() }
          : note,
      )
      writeState({ ...state, notes })
      return { notes }
    }),

  deleteNote: (id) =>
    set((state) => {
      const notes = state.notes.filter((note) => note.id !== id)
      writeState({ ...state, notes })
      return { notes }
    }),

  clearNotes: () =>
    set((state) => {
      writeState({ ...state, notes: [] })
      return { notes: [] }
    }),

  resetApp: () => {
    const next = { ...defaultState }
    writeState(next)
    set(next)
  },

  hasRegistration: () => Boolean(get().user?.email),
  hasOnboarding: () => get().categories.length >= 3,
}))
