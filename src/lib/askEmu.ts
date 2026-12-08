import { useSyncExternalStore } from 'react'

// Lets any button open the Ask Emu chat. "Book A Call" buttons open it with intent 'book',
// which starts by asking for the best way to get in touch.

export type OpenRequest = { intent: 'book' | 'chat'; cta?: string; id: number }
type State = { open: boolean; request: OpenRequest | null }

let state: State = { open: false, request: null }
let nextId = 1
const listeners = new Set<() => void>()
const emit = (next: State) => {
  state = next
  listeners.forEach((l) => l())
}

export const askEmu = {
  open(request: Omit<OpenRequest, 'id'>) {
    emit({ open: true, request: { ...request, id: nextId++ } })
  },
  close() {
    emit({ ...state, open: false })
  },
  toggle() {
    if (state.open) askEmu.close()
    else askEmu.open({ intent: 'chat', cta: 'Ask Emu' })
  },
}

const serverState: State = { open: false, request: null }

export function useAskEmu(): State {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => state,
    () => serverState,
  )
}
