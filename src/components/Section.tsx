import type { ReactNode } from "react"
import { sections } from "../constants/data"
import WordsReveal from "./WordsReveal"
import PageLink from "./PageLink"
import MobileSketch from "./MobileSketch"

type Props = {
    id: string
    title: string
    /** Left column, under the header. */
    children: ReactNode
    /** Right column. */
    side?: ReactNode
}

/**
 * A full-height page section with a numbered header and a "Next" link to the following section
 * (below xl only: from xl the Pages bar at the bottom has its own "Next" link).
 * On large screens the content sits in two side columns and the middle is left empty for the sketchbook (Sketchbook.tsx);
 * on smaller screens the columns stack.
 */
export default function Section({ id, title, children, side }: Props) {
    const index = sections.findIndex((s) => s.id === id)
    const next = sections[index + 1]
    const headingId = `${id}-heading`

    return (
        <section
            id={id}
            aria-labelledby={headingId}
            className="relative grid min-h-screen gap-14 px-6 py-28 md:px-12 lg:grid-cols-[minmax(0,1fr)_40vw_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-0 lg:px-14 lg:py-24 xl:px-20"
        >
            <div className="lg:col-start-1 lg:row-start-1">
                {/* below lg the sketch follows the title (beside it on tablets), as the middle column does on large screens */}
                <div className="mb-10 md:mb-14 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-center md:gap-10 lg:block">
                    <header>
                        <p className="mb-3 font-mono text-xs text-muted">
                            <span className="text-accent">{String(index + 1).padStart(2, "0")}</span> / {sections[index]?.label}
                        </p>
                        <h2 id={headingId} className="font-wide text-4xl font-extrabold uppercase leading-none tracking-tight md:text-5xl xl:text-6xl">
                            <WordsReveal text={title} delay={0.3} />
                        </h2>
                    </header>
                    <MobileSketch id={id} />
                </div>

                {children}
            </div>

            {side && <div className="lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:pt-24">{side}</div>}

            {next && (
                <PageLink
                    to={next.id}
                    className="self-end justify-self-start border-b border-paper pb-0.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent lg:col-start-1 lg:row-start-2 lg:mt-14 xl:hidden"
                >
                    Next: {next.label} ↓
                </PageLink>
            )}
        </section>
    )
}
