import { profile } from "../constants/data"
import PageLink from "./PageLink"

const linkClass = "transition-colors hover:text-accent"

/** Fixed top bar: name (back to the start) and the two quickest ways to reach me; the other links are on Contact. */
export default function TopBar() {
    return (
        <header className="fixed inset-x-0 top-0 z-30 bg-gradient-to-b from-ink via-ink/80 to-transparent">
            <div className="flex items-center justify-between px-6 py-5 font-mono text-[13px] md:px-12 lg:px-20">
                <PageLink to="home" className={`font-medium ${linkClass}`}>
                    {profile.name}
                </PageLink>
                <nav aria-label="External links">
                    <ul className="flex items-center gap-5">
                        <li>
                            <a href={profile.cvUrl} target="_blank" rel="noreferrer" className={linkClass}>
                                CV
                            </a>
                        </li>
                        <li>
                            <a href={`mailto:${profile.email}`} className={linkClass}>
                                Email
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}
