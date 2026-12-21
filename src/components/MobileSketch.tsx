import { useEffect, useRef, useState } from "react"
import SketchPage from "../sketch/SketchPage"

/**
 * Small screens, where there's no middle column: the section's sketchbook page, trimmed to its
 * drawing, under the section title (beside it on tablets), so the page reads in the same order as
 * on large screens. It starts drawing when it scrolls into view, so the animation isn't over before it's seen.
 */
export default function MobileSketch({ id }: { id: string }) {
    const box = useRef<HTMLDivElement>(null)
    const [seen, setSeen] = useState(false)

    useEffect(() => {
        const el = box.current
        if (!el || seen) return
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry?.isIntersecting) setSeen(true)
            },
            { threshold: 0.35 },
        )
        io.observe(el)
        return () => io.disconnect()
    }, [seen])

    return (
        <div
            ref={box}
            aria-hidden="true"
            className="mx-auto mt-10 aspect-[528/512] w-full max-w-[400px] -rotate-1 select-none md:mx-0 md:mt-0 md:max-w-none md:rotate-1 lg:hidden"
        >
            {seen && <SketchPage id={id} short />}
        </div>
    )
}
