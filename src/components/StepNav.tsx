import type { CSSProperties } from "react"
import { sections } from "../constants/data"
import { usePage } from "../lib/pages"
import PageLink from "./PageLink"

const number = (i: number) => String(i + 1).padStart(2, "0")

/** A loose pen loop that overshoots its start, drawn around the open page's tab. */
const LOOP = "M58 5 C 88 4, 99 13, 97 22 C 94 34, 62 38, 40 37 C 14 36, 2 28, 4 18 C 6 8, 30 3, 56 5 C 68 6, 76 8, 81 11"

/**
 * Fixed bottom navigation written like notes along the foot of a sketchbook page:
 * a dashed rule, one handwritten tab per section, and an orange pen loop that is
 * drawn again around whichever page is open. On small screens the tabs show only
 * their number, except the open one.
 */
export default function StepNav() {
    const activeIndex = usePage().index
    const next = sections[activeIndex + 1]

    return (
        <nav
            aria-label="Sections"
            className="fixed inset-x-0 bottom-0 z-30 bg-gradient-to-t from-ink from-65% to-transparent px-3 pb-2 pt-6 md:px-12 md:pb-3 lg:px-14 xl:px-20"
        >
            <div className="flex items-center gap-2 border-t border-dashed border-paper/20 pt-2 font-hand text-lg md:text-xl">
                <ol className="flex min-w-0 flex-1 items-center gap-1 md:gap-3">
                    {sections.map((s, i) => {
                        const isActive = i === activeIndex
                        return (
                            <li key={s.id} className={isActive ? "min-w-0" : ""}>
                                <PageLink
                                    to={s.id}
                                    aria-current={isActive ? "step" : undefined}
                                    className={`relative block whitespace-nowrap px-3 py-1.5 transition-colors ${
                                        isActive ? "font-semibold text-paper" : "text-muted hover:text-paper"
                                    }`}
                                >
                                    {isActive && (
                                        <svg
                                            key={activeIndex}
                                            aria-hidden
                                            viewBox="0 0 100 40"
                                            preserveAspectRatio="none"
                                            className="pointer-events-none absolute -inset-x-1 -inset-y-0.5 h-[calc(100%+4px)] w-[calc(100%+8px)] overflow-visible"
                                        >
                                            <path
                                                d={LOOP}
                                                pathLength={1}
                                                className="sk-pen"
                                                fill="none"
                                                stroke="rgb(var(--accent))"
                                                strokeWidth={1.6}
                                                strokeLinecap="round"
                                                vectorEffect="non-scaling-stroke"
                                                style={{ "--sk-start": "0s", "--t": "0.55s" } as CSSProperties}
                                            />
                                        </svg>
                                    )}
                                    {number(i)}
                                    {/* small screens: only the open tab shows its name */}
                                    <span className={isActive ? "" : "hidden lg:inline"}> {s.label.toLowerCase()}</span>
                                </PageLink>
                            </li>
                        )
                    })}
                </ol>
                {next && (
                    <PageLink
                        to={next.id}
                        className="ml-auto hidden whitespace-nowrap px-2 py-1.5 text-muted transition-colors hover:text-accent xl:block"
                    >
                        next: {next.label.toLowerCase()} →
                    </PageLink>
                )}
            </div>
        </nav>
    )
}
