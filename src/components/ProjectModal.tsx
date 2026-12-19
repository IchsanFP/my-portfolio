import { useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "motion/react"
import type { Project } from "../types"
import { setPagesLocked } from "../lib/pages"

type Props = {
    project: Project | null
    onClose: () => void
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
                            <div className="overflow-hidden rounded-lg border border-line">
                                <img src={project.image} alt={`Screenshot of ${project.title}`} className="aspect-video w-full object-cover object-top" />
                            </div>

                            <p className="mt-8 font-mono text-xs text-accent">{project.context}</p>
                            <h3 id="project-title" className="mt-2 font-wide text-3xl font-extrabold uppercase md:text-4xl">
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

                            {(project.liveUrl || project.repoUrl) && (
                                <div className="mt-10 flex flex-wrap gap-3">
                                    {project.liveUrl && (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-85"
                                        >
                                            Live demo ↗
                                        </a>
                                    )}
                                    {project.repoUrl && (
                                        <a
                                            href={project.repoUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-paper"
                                        >
                                            Source code ↗
                                        </a>
                                    )}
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
