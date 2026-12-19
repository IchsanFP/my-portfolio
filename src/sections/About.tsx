import { experience, profile, socials } from "../constants/data"
import Reveal from "../components/Reveal"
import Section from "../components/Section"

// "Now" follows the newest entry in `experience`, so a new job only needs adding there
const currentPlace = experience.find((e) => e.roles[0]?.type !== "Education")
const current = currentPlace && { role: currentPlace.roles[0].role, company: currentPlace.company }

const facts = [
    ...(current ? [{ label: "Now", value: `${current.role} at ${current.company}` }] : []),
    { label: "Education", value: "Informatics, Telkom University (GPA 3.76)" },
    { label: "Main stack", value: "React · Next.js · TypeScript" },
    { label: "Also into", value: "UI/UX design, Figma" },
]

export default function About() {
    return (
        <Section
            id="about"
            title="About me"
            side={
                <Reveal delay={0.2}>
                    <dl className="divide-y divide-line border-y border-line">
                        {facts.map((f) => (
                            <div key={f.label} className="flex justify-between gap-6 py-4">
                                <dt className="font-mono text-xs text-muted">{f.label}</dt>
                                <dd className="text-right">{f.value}</dd>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                        <a
                            href={profile.cvUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-85"
                        >
                            Download CV ↗
                        </a>
                        {socials.map((s) => (
                            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="font-mono text-sm transition-colors hover:text-accent">
                                {s.label}
                            </a>
                        ))}
                    </div>
                </Reveal>
            }
        >
            <div className="space-y-5">
                {profile.about.map((paragraph, i) => (
                    <Reveal key={i} delay={i * 0.1}>
                        <p className="text-lg leading-relaxed text-paper/85 xl:text-xl">{paragraph}</p>
                    </Reveal>
                ))}
            </div>
        </Section>
    )
}
