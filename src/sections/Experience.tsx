import { experience } from "../constants/data"
import type { Experience as Item, Role } from "../types"
import Reveal from "../components/Reveal"
import Section from "../components/Section"

function Details({ role }: { role: Role }) {
    return (
        <>
            {role.stack && <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-muted">{role.stack.join(" · ")}</p>}
            <ul className="mt-4 space-y-1.5 text-sm">
                {role.points.map((point) => (
                    <li key={point} className="flex gap-3 text-paper/85">
                        <span aria-hidden="true" className="text-muted">
                            —
                        </span>
                        <span>{point}</span>
                    </li>
                ))}
            </ul>
        </>
    )
}

function Entry({ item, highlight }: { item: Item; highlight: boolean }) {
    const [only, ...more] = item.roles
    const single = more.length === 0

    return (
        <li className="border-t border-line py-7">
            <Reveal>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className={`whitespace-nowrap font-wide text-3xl font-extrabold xl:text-4xl ${highlight ? "text-accent" : "text-paper/40"}`}>{item.period}</p>
                    {single && (
                        <p className="font-mono text-xs text-muted">
                            {only.dates} · {only.type}
                        </p>
                    )}
                </div>

                {single ? (
                    <>
                        <h3 className="mt-3 text-xl font-bold">{only.role}</h3>
                        <p className="mt-1 text-sm text-paper/70">{item.company}</p>
                        <Details role={only} />
                    </>
                ) : (
                    <>
                        <h3 className="mt-3 text-xl font-bold">{item.company}</h3>
                        {/* several roles at one place, newest first, joined by a line to show the progression */}
                        <ol className="mt-5 space-y-6 border-l border-line pl-5">
                            {item.roles.map((role, i) => (
                                <li key={role.role} className="relative">
                                    <span
                                        aria-hidden="true"
                                        className={`absolute -left-[25px] top-1.5 size-2 rounded-full ${i === 0 && highlight ? "bg-accent" : "bg-line"}`}
                                    />
                                    <p className="text-base font-semibold">{role.role}</p>
                                    <p className="mt-1 font-mono text-xs text-muted">
                                        {role.dates} · {role.type}
                                    </p>
                                    <Details role={role} />
                                </li>
                            ))}
                        </ol>
                    </>
                )}
            </Reveal>
        </li>
    )
}

export default function Experience() {
    // newest first: the current place on the left under the header, the rest continue on the right
    const left = experience.slice(0, 1)
    const right = experience.slice(1)

    return (
        <Section
            id="experience"
            title="Where I've been"
            side={
                <ol>
                    {right.map((item) => (
                        <Entry key={item.company} item={item} highlight={false} />
                    ))}
                </ol>
            }
        >
            <ol>
                {left.map((item, i) => (
                    <Entry key={item.company} item={item} highlight={i === 0} />
                ))}
            </ol>
        </Section>
    )
}
