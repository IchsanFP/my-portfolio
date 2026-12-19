import { AnimatePresence, motion } from "motion/react"
import { useActiveId } from "../lib/pages"
import SketchPage from "../sketch/SketchPage"

/*
 * The middle of every page on large screens: a sketchbook page with a pencil sketch of the section's
 * idea and a few handwritten orange notes. When the site turns a page, the sketchbook turns too: the
 * old page flips up over its spiral binding while the new one, underneath, draws itself in.
 * Decorative only: everything it says is also in the page's text.
 */

export default function Sketchbook() {
    const active = useActiveId()
    return (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 hidden select-none lg:block">
            {/* the middle column of the page layout (see Section.tsx) */}
            <div className="absolute bottom-[96px] left-[calc(30vw+24px)] right-[calc(30vw+24px)] top-[96px] [perspective:1800px]">
                <AnimatePresence initial={false}>
                    <motion.div
                        key={active}
                        className="absolute inset-0 origin-top [backface-visibility:hidden]"
                        style={{ zIndex: 0 }}
                        exit={{
                            rotateX: 105,
                            opacity: [1, 1, 0],
                            zIndex: 1,
                            transition: { duration: 0.75, ease: [0.55, 0, 0.75, 0.4], zIndex: { duration: 0 } },
                        }}
                    >
                        <SketchPage id={active} />
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    )
}
