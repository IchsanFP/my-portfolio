import { useSyncExternalStore } from "react"
import { projects } from "../constants/data"

/*
 * Which project the visitor is looking at on the Projects page (hovered or focused).
 * A store outside React context, like the page store, so the sketchbook can follow it too.
 */

const listeners = new Set<() => void>()
let previewed = projects[0]?.title ?? ""

function subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}

export function setPreviewedProject(title: string) {
    if (title === previewed) return
    previewed = title
    listeners.forEach((l) => l())
}

/** Title of the project being previewed. */
export function usePreviewedProject() {
    return useSyncExternalStore(subscribe, () => previewed)
}
