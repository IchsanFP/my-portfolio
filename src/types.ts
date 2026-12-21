/** A tech/tool with its icon (an imported asset URL). */
export type Skill = {
    name: string
    icon: string
}

/** A skill group: main tools as icon cards, supporting ones as plain tags. */
export type SkillGroup = {
    title: string
    items?: Skill[]
    tags?: string[]
}

export type Project = {
    title: string
    /** One line shown in the list. */
    summary: string
    /** Who / why, e.g. "Solo · Undergraduate thesis". */
    context: string
    /** Full text shown in the detail overlay. */
    description: string
    image: string
    stack: Skill[]
    /** Live demo link, omit when not deployed. */
    liveUrl?: string
    /** Short looping screen recording (MP4) shown in the detail panel instead of the image. */
    video?: string
}

/** One position held at a place (a job, an internship or a degree). */
export type Role = {
    role: string
    /** Kind of position, e.g. "Contract", "Internship", "Education". */
    type: string
    /** Exact dates, e.g. "Jul — Sep 2023". */
    dates: string
    points: string[]
    /** Main tools used there. */
    stack?: string[]
}

/** A place on the timeline; several roles there (newest first) show as a progression. */
export type Experience = {
    /** Shown big on the timeline, e.g. "2023" or "2020 — 24". */
    period: string
    company: string
    roles: Role[]
}

export type SocialLink = {
    label: string
    href: string
    /** Short hint of where the link goes, e.g. "@IchsanFP". */
    handle?: string
}

/** One stop of the numbered step navigation = one page section. */
export type NavSection = {
    id: string
    /** Small label above, e.g. "Hi". */
    eyebrow: string
    /** Main label, e.g. "Intro". */
    label: string
}
