import { motion } from "motion/react"
import portrait from "../assets/img/portrait-line.webp"
import { profile } from "../constants/data"
import WordsReveal from "../components/WordsReveal"
import PageLink from "../components/PageLink"

const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export default function Hero() {
    return (
        <section id="home" aria-labelledby="home-heading" className="relative flex min-h-screen flex-col overflow-hidden px-6 pb-28 pt-24 md:px-12 lg:px-14 xl:px-20">
            {/* intro text, in the left column */}
            <div className="relative z-10 max-w-sm lg:max-w-[calc(30vw-5rem)]">
                <motion.p {...fadeUp(0.1)} className="mb-3 font-mono text-xs text-muted">
                    <span className="text-accent">01</span> / Intro
                </motion.p>
                <h1 id="home-heading" className="font-wide text-4xl font-black uppercase leading-[0.95] tracking-tight md:text-5xl 2xl:text-6xl">
                    <WordsReveal text={profile.name} delay={0.2} />
                </h1>
                <motion.p {...fadeUp(0.35)} className="mt-6 text-2xl font-semibold leading-tight text-paper/70 md:text-3xl">
                    {profile.role}.
                </motion.p>
                <motion.p {...fadeUp(0.45)} className="mt-4 text-base leading-relaxed text-paper/80 md:text-lg">
                    {profile.intro}
                </motion.p>
                <motion.div {...fadeUp(0.55)} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <PageLink
                        to="about"
                        className="whitespace-nowrap rounded-full bg-paper px-6 py-3 font-semibold text-ink transition-colors hover:bg-accent"
                    >
                        Start here ↓
                    </PageLink>
                    <span className="font-mono text-xs text-muted">or scroll to turn the page</span>
                </motion.div>
            </div>

            {/* small screens: the line portrait under the intro (on large screens it's in the sketchbook) */}
            <motion.img
                {...fadeUp(0.65)}
                src={portrait}
                alt={`Line drawing of ${profile.fullName}`}
                width={600}
                height={826}
                className="mx-auto mt-14 h-auto w-full max-w-[300px] [mask-image:linear-gradient(to_bottom,#000_75%,transparent)] lg:hidden"
            />

        </section>
    )
}
