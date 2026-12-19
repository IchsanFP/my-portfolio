import type { SkillGroup } from "../types"
import { skillGroups, workSteps } from "../constants/data"
import Reveal from "../components/Reveal"
import Section from "../components/Section"

function Group({ title, items, tags }: SkillGroup) {
    return (
        <div className="border-t border-line pt-5">
            <h3 className="mb-4 font-mono text-xs text-muted">{title}</h3>
            {items && items.length > 0 && (
                <ul className="grid grid-cols-2 gap-2.5">
                    {items.map((s) => (
                        <li
                            key={s.name}
                            className="group flex items-center gap-3 rounded-lg border border-line bg-ink/70 px-3.5 py-2.5 transition-colors hover:border-accent"
                        >
                            {/* icons are drawn as white silhouettes so mixed-colour logos fit the dark theme */}
                            <img
                                src={s.icon}
                                alt=""
                                className="size-5 shrink-0 opacity-70 [filter:brightness(0)_invert(1)] transition-opacity group-hover:opacity-100"
                            />
                            <span className="truncate text-sm font-medium">{s.name}</span>
                        </li>
                    ))}
                </ul>
            )}
            {tags && tags.length > 0 && (
                <ul className={`flex flex-wrap gap-2 ${items?.length ? "mt-3" : ""}`}>
                    {tags.map((t) => (
                        <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-paper/85">
                            {t}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

function HowIWork() {
    return (
        <div className="border-t border-line pt-5">
            <h3 className="mb-4 font-mono text-xs text-muted">How I work</h3>
            <ol className="space-y-3">
                {workSteps.map((step, i) => (
                    <li key={step.title} className="flex gap-4">
                        <span className="w-6 shrink-0 pt-0.5 font-mono text-xs text-accent">0{i + 1}</span>
                        <p className="text-sm leading-relaxed text-paper/85">
                            <span className="font-medium text-paper">{step.title}.</span> {step.text}
                        </p>
                    </li>
                ))}
            </ol>
        </div>
    )
}

const LEFT = ["Frontend", "Data & state"]

export default function Skills() {
    const left = skillGroups.filter((g) => LEFT.includes(g.title))
    const right = skillGroups.filter((g) => !LEFT.includes(g.title))

    return (
        <Section
            id="skills"
            title="What I use"
            side={
                <div className="space-y-10">
                    {right.map((group, gi) => (
                        <Reveal key={group.title} delay={0.1 + gi * 0.1}>
                            <Group {...group} />
                        </Reveal>
                    ))}
                </div>
            }
        >
            <div className="space-y-10">
                {left.map((group, gi) => (
                    <Reveal key={group.title} delay={gi * 0.1}>
                        <Group {...group} />
                    </Reveal>
                ))}
                <Reveal delay={0.2}>
                    <HowIWork />
                </Reveal>
            </div>
        </Section>
    )
}
