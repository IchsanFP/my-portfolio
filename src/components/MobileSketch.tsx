import { useEffect, useRef, useState } from "react"
import SketchPage from "../sketch/SketchPage"

/**
 * Small screens, where there's no middle column: the section's sketchbook page at the end of the
 * section. It starts drawing when it scrolls into view, so the animation isn't over before it's seen.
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
        <div ref={box} aria-hidden="true" className="mx-auto aspect-[528/672] w-full max-w-[320px] select-none lg:hidden">
            {seen && <SketchPage id={id} />}
        </div>
    )
}
