import type { ReactNode } from "react"
import { motion } from "motion/react"

type Props = {
    children: ReactNode
    className?: string
    /** seconds */
    delay?: number
}

/** Fades + slides its children up when their page opens (each page of the book mounts as it's opened). */
export default function Reveal({ children, className, delay = 0 }: Props) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    )
}
