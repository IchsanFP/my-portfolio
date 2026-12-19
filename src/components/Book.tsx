import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react"
import { animate, motion, useMotionValue, useTransform } from "motion/react"
import { nextPage, pagesLocked, prefersReducedMotion, prevPage, usePage } from "../lib/pages"

/*
 * Shows one page (section) at a time and turns pages like a book: going forward the open page
 * lifts off its left edge and swings away, uncovering the next one underneath; going back the
 * previous page swings in from the left and lands on top.
 * Each page scrolls on its own when it's taller than the screen; scrolling past its end turns the page.
 */

const TURN_SECONDS = 0.95
const TURN_EASE = [0.65, 0, 0.35, 1] as const

/**
 * none: lying open. out: turning away (forward). in: turning in from the left (back).
 * reveal: underneath a page turning away; its content appears once that page has lifted.
 * cover: underneath a page turning in; its content fades before it's covered.
 */
type Flip = "none" | "out" | "in" | "reveal" | "cover"

function Leaf({
    flip,
    onTurned,
    scrollerRef,
    children,
}: {
    flip: Flip
    onTurned: () => void
    scrollerRef?: RefObject<HTMLDivElement>
    children: ReactNode
}) {
    const reduced = prefersReducedMotion()
    const turning = flip === "out" || flip === "in"
    // rotation around the left edge: 0 = lying open, -180 = turned over to the left
    const rot = useMotionValue(flip === "in" && !reduced ? -180 : 0)
    const fade = useMotionValue(flip === "in" && reduced ? 0 : 1)
    const content = useMotionValue(flip === "reveal" && !reduced ? 0 : 1)
    // While lifted the page gets a light, see-through paper tint: the sketchbook behind stays in view
    // the whole time, so its page being drawn reads as part of the same motion.
    const paper = useTransform(rot, [0, -20, -160, -180], [0, 0.45, 0.45, 0])
    // light falls off as the page turns towards the reader
    const shade = useTransform(rot, [0, -90, -180], [0, 0.35, 0])
    const backShade = useTransform(rot, [-90, -180], [0.5, 0])
    // the page's text fades as it stands up edge-on, so two pages of text never pile up
    const text = useTransform(rot, [0, -70, -110, -180], [1, 0, 0, 0])
    const contentOpacity = useTransform(() => content.get() * (turning ? text.get() : 1))

    useEffect(() => {
        if (flip === "none") {
            content.set(1)
            return
        }
        if (flip === "reveal" || flip === "cover") {
            if (reduced) return
            const controls =
                flip === "reveal"
                    ? animate(content, 1, { delay: TURN_SECONDS * 0.3, duration: TURN_SECONDS * 0.6, ease: "easeOut" })
                    : animate(content, 0, { delay: TURN_SECONDS * 0.35, duration: TURN_SECONDS * 0.45, ease: "easeIn" })
            return () => controls.stop()
        }
        const done = () => onTurned()
        const controls = reduced
            ? animate(fade, flip === "out" ? 0 : 1, { duration: 0.35, onComplete: done })
            : animate(rot, flip === "out" ? -180 : 0, { duration: TURN_SECONDS, ease: TURN_EASE, onComplete: done })
        return () => controls.stop()
        // run once per turn; onTurned changes identity every render
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [flip])

    // a page that is turning can't be used (React 18 has no `inert` prop yet)
    const sheet = useRef<HTMLDivElement>(null)
    useEffect(() => {
        sheet.current?.toggleAttribute("inert", turning)
    }, [turning])

    return (
        <motion.div
            ref={sheet}
            className={`absolute inset-0 [transform-style:preserve-3d] ${turning ? "z-10 will-change-transform" : ""}`}
            style={{ rotateY: rot, opacity: fade, transformOrigin: "0% 50%" }}
        >
            {/* front */}
            <div className="absolute inset-0 [backface-visibility:hidden]">
                <motion.div aria-hidden="true" className="absolute inset-0 bg-ink" style={{ opacity: paper }} />
                <motion.div
                    ref={scrollerRef}
                    tabIndex={-1}
                    data-page-scroller
                    className="relative h-full overflow-y-auto overflow-x-hidden overscroll-none outline-none"
                    style={{ opacity: contentOpacity }}
                >
                    {children}
                </motion.div>
                {/* the sheet's free edge catches the light while it turns */}
                {turning && <div aria-hidden="true" className="absolute inset-y-0 right-0 w-px bg-paper/40" />}
                <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/80"
                    style={{ opacity: shade }}
                />
            </div>

            {/* back of the sheet, seen once it has turned past halfway */}
            {turning && (
                <div aria-hidden="true" className="absolute inset-0 border-l border-paper/20 bg-surface/50 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_31px,rgb(var(--paper)/.05)_32px)]" />
                    <motion.div className="absolute inset-0 bg-gradient-to-l from-black/70 to-black/20" style={{ opacity: backShade }} />
                </div>
            )}
        </motion.div>
    )
}

type Turn = { from: number; to: number; direction: 1 | -1 }

/** Wheel, keyboard and swipe input: scrolls inside a page, turns the page past its ends. */
function usePageInput(scroller: RefObject<HTMLDivElement>, busy: RefObject<boolean>, index: number) {
    // Where the open page rested before the current wheel gesture. Read from this snapshot rather than
    // live: with a passive wheel listener the browser may already have scrolled by the time it runs.
    const settled = useRef({ top: true, bottom: true })

    // snapshot when a page opens, whenever its content resizes, and once scrolling has come to rest
    useEffect(() => {
        const el = scroller.current
        if (!el) return
        const snapshot = () => {
            settled.current = {
                top: el.scrollTop <= 1,
                bottom: el.scrollTop + el.clientHeight >= el.scrollHeight - 2,
            }
        }
        snapshot()
        let timer = 0
        const onScroll = () => {
            window.clearTimeout(timer)
            timer = window.setTimeout(snapshot, 150)
        }
        const resize = new ResizeObserver(snapshot)
        resize.observe(el)
        if (el.firstElementChild) resize.observe(el.firstElementChild)
        el.addEventListener("scroll", onScroll, { passive: true })
        return () => {
            window.clearTimeout(timer)
            resize.disconnect()
            el.removeEventListener("scroll", onScroll)
        }
    }, [scroller, index])

    useEffect(() => {
        const atTop = () => (scroller.current?.scrollTop ?? 0) <= 1
        const atBottom = () => {
            const el = scroller.current
            return !el || el.scrollTop + el.clientHeight >= el.scrollHeight - 2
        }
        const blocked = () => busy.current || pagesLocked()

        // --- wheel / trackpad ---
        // One gesture = wheel events less than 220ms apart. A page only turns on a gesture that
        // *started* at the page's end, so scrolling through a page never runs straight into the next,
        // and the trackpad's inertia after a turn doesn't turn a second page.
        let lastWheel = 0
        let gestureEdge: 1 | -1 | 0 = 0
        let gestureUsed = false
        let pull = 0
        const onWheel = (e: WheelEvent) => {
            const now = performance.now()
            if (now - lastWheel > 220) {
                const { top, bottom } = settled.current
                gestureEdge = top && bottom ? (e.deltaY > 0 ? 1 : -1) : bottom ? 1 : top ? -1 : 0
                gestureUsed = false
                pull = 0
            }
            lastWheel = now
            if (blocked() || gestureUsed || (e.target as HTMLElement).closest("[role=dialog]")) return
            const dir = Math.sign(e.deltaY)
            if (dir === 0 || dir !== gestureEdge) return
            pull += Math.abs(e.deltaY)
            if (pull < 40) return
            gestureUsed = true
            if (dir > 0) nextPage()
            else prevPage()
        }

        // --- keyboard ---
        const onKey = (e: KeyboardEvent) => {
            if (blocked() || e.altKey || e.ctrlKey || e.metaKey) return
            const target = e.target as HTMLElement
            if (target.closest("input, textarea, select, [contenteditable=true], [role=dialog]")) return
            const onControl = !!target.closest("a, button")
            let dir = 0
            if (e.key === "ArrowRight") dir = 1
            else if (e.key === "ArrowLeft") dir = -1
            else if ((e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !onControl && !e.shiftKey)) && atBottom()) dir = 1
            else if ((e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && !onControl && e.shiftKey)) && atTop()) dir = -1
            if (!dir) return
            e.preventDefault()
            if (dir > 0) nextPage()
            else prevPage()
        }

        // --- touch: swipe past the end of a page, or sideways like a book ---
        let start: { x: number; y: number; top: boolean; bottom: boolean } | null = null
        const onTouchStart = (e: TouchEvent) => {
            const t = e.touches[0]
            start = t && e.touches.length === 1 ? { x: t.clientX, y: t.clientY, top: atTop(), bottom: atBottom() } : null
        }
        const onTouchEnd = (e: TouchEvent) => {
            const t = e.changedTouches[0]
            if (!start || !t || blocked() || (e.target as HTMLElement).closest("[role=dialog]")) return
            const dx = t.clientX - start.x
            const dy = t.clientY - start.y
            let dir = 0
            if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) dir = dx < 0 ? 1 : -1
            else if (dy < -70 && start.bottom) dir = 1
            else if (dy > 70 && start.top) dir = -1
            start = null
            if (dir > 0) nextPage()
            else if (dir < 0) prevPage()
        }

        window.addEventListener("wheel", onWheel, { passive: true })
        window.addEventListener("keydown", onKey)
        window.addEventListener("touchstart", onTouchStart, { passive: true })
        window.addEventListener("touchend", onTouchEnd, { passive: true })
        return () => {
            window.removeEventListener("wheel", onWheel)
            window.removeEventListener("keydown", onKey)
            window.removeEventListener("touchstart", onTouchStart)
            window.removeEventListener("touchend", onTouchEnd)
        }
    }, [scroller, busy])
}

/** `pages[i]` is the page for `pageIds[i]`. */
export default function Book({ pages }: { pages: ReactNode[] }) {
    const { index, direction } = usePage()
    const [shown, setShown] = useState(index)
    const [turn, setTurn] = useState<Turn | null>(null)
    const scroller = useRef<HTMLDivElement>(null)
    const busy = useRef(false)

    // Start a turn whenever the open page changes. Done during render (not in an effect) so the
    // page being turned stays mounted throughout and never flashes or replays its entrance.
    if (index !== shown) {
        setShown(index)
        setTurn({ from: shown, to: index, direction })
    }

    busy.current = turn !== null
    usePageInput(scroller, busy, index)

    // the new page gets keyboard focus, so arrows/space scroll it and screen readers land on it
    useEffect(() => {
        scroller.current?.focus({ preventScroll: true })
    }, [index])

    const finish = () => setTurn(null)

    // Same key for the same page in every state, so a page isn't remounted when its turn ends.
    let leaves: ReactNode[]
    if (!turn) {
        leaves = [
            <Leaf key={index} flip="none" onTurned={finish} scrollerRef={scroller}>
                {pages[index]}
            </Leaf>,
        ]
    } else if (turn.direction === 1) {
        // forward: new page underneath, old page turns away on top
        leaves = [
            <Leaf key={turn.to} flip="reveal" onTurned={finish} scrollerRef={scroller}>
                {pages[turn.to]}
            </Leaf>,
            <Leaf key={turn.from} flip="out" onTurned={finish}>
                {pages[turn.from]}
            </Leaf>,
        ]
    } else {
        // back: old page stays underneath, new page turns in over it
        leaves = [
            <Leaf key={turn.from} flip="cover" onTurned={finish}>
                {pages[turn.from]}
            </Leaf>,
            <Leaf key={turn.to} flip="in" onTurned={finish} scrollerRef={scroller}>
                {pages[turn.to]}
            </Leaf>,
        ]
    }

    return <main className="fixed inset-0 overflow-hidden [perspective:2400px]">{leaves}</main>
}
