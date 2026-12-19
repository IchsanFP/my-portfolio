import { useEffect, useState } from "react"
import { pageIds } from "../lib/pages"
import { profile, socials } from "../constants/data"
import type { SocialLink } from "../types"
import PageLink from "../components/PageLink"
import Reveal from "../components/Reveal"
import Section from "../components/Section"

/** Copies the email address, for visitors without a mail app set up. */
function CopyEmail() {
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        if (!copied) return
        const id = window.setTimeout(() => setCopied(false), 2000)
        return () => window.clearTimeout(id)
    }, [copied])

    return (
        <button
            type="button"
            onClick={() => {
                navigator.clipboard?.writeText(profile.email).then(
                    () => setCopied(true),
                    () => {},
                )
            }}
            className="rounded-full border border-line px-3.5 py-1.5 font-mono text-xs text-paper/85 transition-colors hover:border-accent hover:text-accent"
        >
            <span aria-live="polite">{copied ? "Copied ✓" : "Copy email"}</span>
        </button>
    )
}

export default function Contact() {
    const links: SocialLink[] = [...socials, { label: "CV", href: profile.cvUrl, handle: "Google Drive" }]

    return (
        <Section
            id="contact"
            title="Let's talk"
            side={
                <Reveal delay={0.15}>
                    <ul className="border-b border-line">
                        {links.map((s) => (
                            <li key={s.label} className="border-t border-line">
                                <a
                                    href={s.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-accent"
                                >
                                    <span className="text-xl font-bold">{s.label}</span>
                                    <span className="flex items-center gap-3">
                                        {s.handle && <span className="font-mono text-xs text-muted">{s.handle}</span>}
                                        <span aria-hidden="true" className="text-xl transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                                            ↗
                                        </span>
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                    <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-muted">
                        <span>
                            Designed &amp; built by {profile.name} · {new Date().getFullYear()}
                        </span>
                        <PageLink to={pageIds[0]} className="text-paper/85 transition-colors hover:text-accent">
                            Back to start ↑
                        </PageLink>
                    </footer>
                </Reveal>
            }
        >
            <Reveal>
                <p className="text-lg leading-relaxed text-paper/85 xl:text-xl">
                    Want to work together, have a question, or just want to say hi? My inbox is open, and email is the fastest way to reach me.
                </p>
                <a
                    href={`mailto:${profile.email}?subject=Hello%20Ichsan`}
                    className="mt-8 inline-block break-all border-b-2 border-accent pb-1 text-lg font-bold transition-colors hover:text-accent 2xl:text-2xl"
                >
                    {profile.email}
                </a>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                    <CopyEmail />
                    <span className="font-mono text-xs text-muted">Based in {profile.location}</span>
                </div>
            </Reveal>
        </Section>
    )
}
