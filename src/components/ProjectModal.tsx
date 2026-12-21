import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import type { Project } from "../types"
import { setPagesLocked } from "../lib/pages"
import BrowserFrame from "./BrowserFrame"

type Props = {
    project: Project | null
    onClose: () => void
}

/**
 * The project's recording when it has one (looping, muted, with a pause button since it runs for
 * more than a few seconds), otherwise its screenshot. Reduced motion gets the screenshot.
 */
function ProjectMedia({ project }: { project: Project }) {
    const reduce = useReducedMotion()
    const video = useRef<HTMLVideoElement>(null)
    const [paused, setPaused] = useState(false)
    const showVideo = project.video && !reduce
    const media = "block aspect-[16/10] w-full object-cover object-top"

    const toggle = () => {
        const v = video.current
        if (!v) return
        if (v.paused) void v.play()
        else v.pause()
    }

    // a desktop recording is small on a phone: full screen (turned sideways) makes it readable.
    // iPhone Safari has no Fullscreen API on elements, only its own video player.
    const fullScreen = () => {
        const v = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
        if (!v) return
        if (typeof v.requestFullscreen === "function") {
            v.requestFullscreen()
                .then(() => (screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }).lock?.("landscape"))
                .catch(() => {})
        } else v.webkitEnterFullscreen?.()
    }

    const barButton = "font-mono text-[10px] text-muted transition-colors hover:text-accent"

    return (
        <BrowserFrame
            url={project.liveUrl}
            action={
                showVideo && (
                    <>
                        <button
                            type="button"
                            onClick={toggle}
                            aria-label={paused ? "Play the recording" : "Pause the recording"}
                            className={barButton}
                        >
                            {paused ? "Play" : "Pause"}
                        </button>
                        <button type="button" onClick={fullScreen} aria-label="Watch the recording full screen" className={barButton}>
                            Full screen
                        </button>
                    </>
                )
            }
        >
            {showVideo ? (
                <span className="relative block">
                    <video
                        ref={video}
                        src={project.video}
                        poster={project.image}
                        autoPlay
                        muted
                        loop
                        playsInline
                        onPlay={() => setPaused(false)}
                        onPause={() => setPaused(true)}
                        aria-label={`Screen recording of ${project.title}`}
                        className={media}
                    />
                    {/* phones: the whole recording is the button (the bar's own one is tiny there) */}
                    <button
                        type="button"
                        onClick={fullScreen}
                        aria-label="Watch the recording full screen"
                        className="absolute inset-0 flex items-end justify-end p-2.5 md:hidden"
                    >
                        <span className="rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] text-paper">Tap to watch full screen</span>
                    </button>
                </span>
            ) : (
                <img src={project.image} alt={`Screenshot of ${project.title}`} className={media} />
            )}
        </BrowserFrame>
    )
}

/** Side panel with a project's details. Closes on Esc, backdrop click or the Close button. */
export default function ProjectModal({ project, onClose }: Props) {
    const closeRef = useRef<HTMLButtonElement>(null)
    const open = project !== null

    useEffect(() => {
        if (!open) return
        const previouslyFocused = document.activeElement as HTMLElement | null
        setPagesLocked(true)
        closeRef.current?.focus()
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose()
        }
        window.addEventListener("keydown", onKey)
        return () => {
            window.removeEventListener("keydown", onKey)
            setPagesLocked(false)
            previouslyFocused?.focus()
        }
    }, [open, onClose])

    // rendered on <body>: the pages sit in transformed (3D) layers that would trap a fixed overlay
    return createPortal(
        <AnimatePresence>
            {project && (
                <div className="fixed inset-0 z-50">
                    <motion.div
                        className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
                        onClick={onClose}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    />
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="project-title"
                        className="absolute inset-y-0 right-0 w-full max-w-2xl overflow-y-auto border-l border-line bg-surface"
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", stiffness: 260, damping: 32 }}
                    >
                        <div className="sticky top-0 z-10 flex justify-end bg-gradient-to-b from-surface to-transparent p-5">
                            <button
                                ref={closeRef}
                                type="button"
                                onClick={onClose}
                                className="font-mono text-sm transition-colors hover:text-accent"
                            >
                                Close ✕
                            </button>
                        </div>

                        <div className="px-6 pb-12 md:px-10">
                            <ProjectMedia project={project} />

                            <p className="mt-8 font-mono text-xs text-accent">{project.context}</p>
                            <h3 id="project-title" className="mt-2 break-words font-wide text-[1.625rem] font-extrabold uppercase leading-tight md:text-4xl">
                                {project.title}
                            </h3>
                            <p className="mt-4 text-lg leading-relaxed text-paper/80">{project.description}</p>

                            <p className="mt-8 font-mono text-xs text-muted">Stack</p>
                            <ul className="mt-3 flex flex-wrap gap-2">
                                {project.stack.map((s) => (
                                    <li key={s.name} className="rounded-full border border-line px-3 py-1 font-mono text-xs">
                                        {s.name}
                                    </li>
                                ))}
                            </ul>

                            {project.liveUrl && (
                                <div className="mt-10 flex flex-wrap gap-3">
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-85"
                                    >
                                        Live demo ↗
                                    </a>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body,
    )
}
