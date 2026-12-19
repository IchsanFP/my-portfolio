import type { ReactElement } from "react"
import { About, Contact, Experience, Intro, Projects, Skills } from "./drawings"

/** The sketchbook page for each section: its handwritten page title and its drawing. */
export const drawings: Record<string, { title: string; Drawing: () => ReactElement }> = {
    home: { title: "hello", Drawing: Intro },
    about: { title: "how I work", Drawing: About },
    skills: { title: "ui blocks", Drawing: Skills },
    projects: { title: "things I built", Drawing: Projects },
    experience: { title: "the way up", Drawing: Experience },
    contact: { title: "say hi", Drawing: Contact },
}
