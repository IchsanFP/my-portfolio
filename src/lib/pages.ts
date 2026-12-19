import { useSyncExternalStore } from "react"
import { sections } from "../constants/data"

/*
 * The page works like a book: one section ("page") is on screen at a time and moving
 * between them turns the page. This tiny store holds which page is open, outside React
 * context, so any component (the book, the sketchbook, the navigation) can read it.
 */

export const pageIds = sections.map((s) => s.id)

export type PageState = {
    index: number
    /** 1 = turned forward, -1 = turned back. */
    direction: 1 | -1
}

const listeners = new Set<() => void>()
let state: PageState = { index: indexFromHash(), direction: 1 }
let locked = false

function indexFromHash() {
    const i = pageIds.indexOf(window.location.hash.slice(1))
    return i < 0 ? 0 : i
}

/* the tab title names the open page (except the first), e.g. "Skills — Ichsan Fadhlika" */
const baseTitle = document.title
function setTitle() {
    const label = sections[state.index]?.label
    document.title = state.index === 0 || !label ? baseTitle : `${label} — ${baseTitle.split(" — ")[0]}`
}
setTitle()

export const getPage = () => state

export function subscribePage(listener: () => void) {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}

/** Opens page `index`. Returns false when there's nothing to do (out of range, already open, locked). */
export function goToPage(index: number) {
    if (locked || index < 0 || index >= pageIds.length || index === state.index) return false
    state = { index, direction: index > state.index ? 1 : -1 }
    // keep the address shareable (#about etc.) without adding history entries
    const { pathname, search } = window.location
    window.history.replaceState(null, "", index === 0 ? pathname + search : `#${pageIds[index]}`)
    setTitle()
    listeners.forEach((l) => l())
    return true
}

export const goToId = (id: string) => goToPage(pageIds.indexOf(id))

// typing / following a #section link in the address bar opens that page
window.addEventListener("hashchange", () => goToPage(indexFromHash()))
export const nextPage = () => goToPage(state.index + 1)
export const prevPage = () => goToPage(state.index - 1)

/** Stops page turning, e.g. while an overlay is open. */
export function setPagesLocked(value: boolean) {
    locked = value
}
export const pagesLocked = () => locked

export const usePage = () => useSyncExternalStore(subscribePage, getPage)
/** Id of the open page. */
export const useActiveId = () => pageIds[usePage().index] ?? pageIds[0]!

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
