import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { sections } from "../constants/data"
import { drawings } from "./pages"
import { MUTED } from "./paths"

/*
 * A page draws itself in when it mounts (CSS animations, see index.css), so remounting it replays it.
 * The shared patterns it uses live in SketchDefs.
 */

const W = 528
const H = 672
/** The shorter page used on small screens, where it sits under the section title: the tallest drawing still fits. */
const SHORT_H = 512
/** The drawing area of the page, under its handwritten title: drawings are centred in it. */
const AREA_TOP = 80

const HAND_FONT = '600 24px "Caveat"'

/**
 * Whether the handwriting font has loaded. The notes wait for it, so they aren't written in a
 * fallback face and then swapped; after a short wait they go ahead anyway.
 */
function useHandFont() {
    const [ready, setReady] = useState(() => !("fonts" in document) || document.fonts.check(HAND_FONT))
    useEffect(() => {
        if (ready) return
        let done = false
        const go = () => {
            if (!done) setReady(true)
            done = true
        }
        document.fonts.load(HAND_FONT).then(go, go)
        const timer = window.setTimeout(go, 1500)
        return () => {
            done = true
            window.clearTimeout(timer)
        }
    }, [ready])
    return ready
}

/** Moves a drawing up or down so it sits in the middle of the page, whatever its own layout. */
function Centred({ bottom, children }: { bottom: number; children: ReactNode }) {
    const group = useRef<SVGGElement>(null)
    useLayoutEffect(() => {
        const g = group.current
        if (!g) return
        const box = g.getBBox()
        if (!box.height) return
        const dy = (AREA_TOP + bottom) / 2 - (box.y + box.height / 2)
        g.setAttribute("transform", `translate(0 ${Math.round(dy)})`)
    }, [bottom])
    return <g ref={group}>{children}</g>
}

/**
 * One sketchbook page: paper, spiral binding, handwritten page title and the section's drawing.
 * `short` trims the empty paper above and below the drawing (small screens).
 */
export default function SketchPage({ id, short = false }: { id: string; short?: boolean }) {
    const fontReady = useHandFont()
    const page = drawings[id]
    if (!page) return null
    const number = String(sections.findIndex((s) => s.id === id) + 1).padStart(2, "0")
    const { Drawing } = page
    const h = short ? SHORT_H : H

    return (
        <svg viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="xMidYMid meet" className="h-full w-full overflow-visible font-hand">
            {/* the page: squared paper with a spiral binding */}
            <rect x="0.5" y="14.5" width={W - 1} height={h - 16} rx="6" fill="#11110f" stroke="#34342f" />
            <rect x="1" y="15" width={W - 2} height={h - 17} rx="6" fill="url(#sk-grid)" />
            <g fill="none" stroke="#6a6a64" strokeWidth="2">
                {Array.from({ length: 12 }, (_, i) => (
                    <ellipse key={i} cx={40 + i * 40} cy="16" rx="5" ry="11" />
                ))}
            </g>
            <text x="26" y="62" fill={MUTED} fontSize="22">
                p. {number} — {page.title}
            </text>

            {fontReady && (
                <Centred bottom={h - 16}>
                    <Drawing />
                </Centred>
            )}
        </svg>
    )
}
