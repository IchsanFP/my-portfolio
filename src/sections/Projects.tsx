import { useCallback, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import type { Project } from "../types"
import { projects } from "../constants/data"
import { setPreviewedProject, usePreviewedProject } from "../lib/preview"
import BrowserFrame from "../components/BrowserFrame"
import ProjectModal from "../components/ProjectModal"
import Reveal from "../components/Reveal"
import Section from "../components/Section"

/** Large-screen preview of the project under the pointer / keyboard focus. */
function Preview({ project, onOpen }: { project: Project; onOpen: () => void }) {
    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
            >
                <BrowserFrame url={project.liveUrl}>
                    <img src={project.image} alt="" className="block aspect-[16/10] w-full object-cover object-top" />
                </BrowserFrame>
                <p className="mt-5 font-mono text-xs text-accent">{project.context}</p>
                <h3 className="mt-1.5 text-2xl font-bold">{project.title}</h3>
                <p className="mt-2 text-paper/75">{project.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                        <li key={s.name} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-paper/80">
                            {s.name}
                        </li>
                    ))}
                </ul>
                <button
                    type="button"
                    onClick={onOpen}
                    className="mt-6 rounded-full bg-paper px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-accent"
                >
                    View details →
                </button>
            </motion.div>
        </AnimatePresence>
    )
}

export default function Projects() {
    const [selected, setSelected] = useState<Project | null>(null)
    // shared with the sketchbook, whose note follows the previewed project
    const previewedTitle = usePreviewedProject()
    const previewed = projects.find((p) => p.title === previewedTitle) ?? projects[0]!
    const setPreviewed = (p: Project) => setPreviewedProject(p.title)
    const close = useCallback(() => setSelected(null), [])

    return (
        <Section
            id="projects"
            title="Things I built"
            side={
                <div className="hidden lg:block">
                    <Preview project={previewed} onOpen={() => setSelected(previewed)} />
                </div>
            }
        >
            <ol className="border-b border-line">
                {projects.map((p, i) => {
                    const active = p === previewed
                    return (
                        <li key={p.title} className="border-t border-line">
                            <Reveal delay={Math.min(i, 3) * 0.05}>
                                <button
                                    type="button"
                                    onClick={() => setSelected(p)}
                                    onMouseEnter={() => setPreviewed(p)}
                                    onFocus={() => setPreviewed(p)}
                                    className="group grid w-full grid-cols-[2rem_1fr_auto] items-center gap-3 py-4 text-left"
                                >
                                    <span className={`font-mono text-xs ${active ? "text-accent" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
                                    <span>
                                        <span
                                            className={`block text-xl font-bold transition-colors group-hover:text-accent xl:text-2xl ${active ? "lg:text-accent" : ""}`}
                                        >
                                            {p.title}
                                        </span>
                                        <span className="mt-1 block font-mono text-[11px] text-muted">{p.context}</span>
                                        {/* on large screens the summary lives in the preview column */}
                                        <span className="mt-1 block text-sm text-paper/70 lg:hidden">{p.summary}</span>
                                    </span>
                                    <span aria-hidden="true" className="text-xl transition-transform group-hover:translate-x-1 group-hover:text-accent">
                                        →
                                    </span>
                                </button>
                            </Reveal>
                        </li>
                    )
                })}
            </ol>

            <ProjectModal project={selected} onClose={close} />
        </Section>
    )
}
