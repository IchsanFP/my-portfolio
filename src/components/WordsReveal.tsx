import { motion } from "motion/react"

type Props = {
    text: string
    /** seconds before the first word starts */
    delay?: number
}

/** Each word slides up into place from behind a mask, one after another. */
export default function WordsReveal({ text, delay = 0 }: Props) {
    const words = text.split(" ")
    return (
        <>
            {words.map((word, i) => (
                <span key={i}>
                    {/* the small vertical padding keeps glyph edges from being clipped by the mask */}
                    <span className="-my-[0.1em] inline-block overflow-hidden py-[0.1em] align-bottom">
                        <motion.span
                            className="inline-block"
                            initial={{ y: "110%" }}
                            animate={{ y: 0 }}
                            transition={{ duration: 0.8, delay: delay + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        >
                            {word}
                        </motion.span>
                    </span>
                    {i < words.length - 1 && " "}
                </span>
            ))}
        </>
    )
}
