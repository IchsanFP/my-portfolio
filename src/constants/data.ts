import type { Experience, NavSection, Project, Skill, SkillGroup, SocialLink } from "../types"
import ReactJS from "../assets/icon/react.svg"
import Laravel from "../assets/icon/laravel.svg"
import HTML5 from "../assets/icon/html5.svg"
import PHP from "../assets/icon/php.svg"
import Javascript from "../assets/icon/javascript.svg"
import CSS from "../assets/icon/css.svg"
import TailwindCSS from "../assets/icon/tailwindcss.svg"
import Bootstrap from "../assets/icon/bootstrap.svg"
import Figma from "../assets/icon/figma-color.svg"
import GitHub from "../assets/icon/github-color.svg"
import Git from "../assets/icon/git-color.svg"
import TypeScript from "../assets/icon/typescript-color.svg"
import NextJS from "../assets/icon/nextdotjs-color.svg"
import SqDiagramLearn from "../assets/img/projectCreated/sqdiagramlearn.webp"
import SqDiagramLearnVideo from "../assets/video/sqdiagramlearn.mp4"
import Project4 from "../assets/img/projectCreated/P4.png"
import Project5 from "../assets/img/projectCreated/P5.png"
import Project6 from "../assets/img/projectCreated/P6.png"

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export const profile = {
    name: "Ichsan Fadhlika",
    fullName: "Ichsan Fadhlika Pangestu",
    role: "Frontend Developer",
    intro: "I design and build web apps, from the UI in Figma to a working, API-integrated frontend with React, Next.js and TypeScript.",
    about: [
        "I'm a frontend developer with a background in UI/UX design. I usually work on both: designing the interface in Figma and building it with React and Next.js. Before building, I like to plan how the app will work, the screens, the flow and the data each part needs, so the team is on the same page early.",
    ],
    email: "ichsanfadhlikaa24@gmail.com",
    location: "Bandung, Indonesia",
    cvUrl: "https://drive.google.com/file/d/1k3UU_haOuhqqQv3dNhDuz86xcLkM6jHH/view?usp=sharing",
}

export const socials: SocialLink[] = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ichsanfadhlika/", handle: "/in/ichsanfadhlika" },
    { label: "GitHub", href: "https://github.com/IchsanFP", handle: "@IchsanFP" },
    { label: "Instagram", href: "https://www.instagram.com/ichsanfadhlika/", handle: "@ichsanfadhlika" },
]

/* ------------------------------------------------------------------ */
/* Sections (order = order on the page and in the step nav)            */
/* ------------------------------------------------------------------ */

export const sections: NavSection[] = [
    { id: "home", eyebrow: "Hi", label: "Intro" },
    { id: "about", eyebrow: "Who", label: "About" },
    { id: "skills", eyebrow: "Tools", label: "Skills" },
    { id: "projects", eyebrow: "Built", label: "Projects" },
    { id: "experience", eyebrow: "Path", label: "Experience" },
    { id: "contact", eyebrow: "Say hi", label: "Contact" },
]

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

const skill = {
    react: { name: "React", icon: ReactJS },
    next: { name: "Next.js", icon: NextJS },
    ts: { name: "TypeScript", icon: TypeScript },
    js: { name: "JavaScript", icon: Javascript },
    html: { name: "HTML", icon: HTML5 },
    css: { name: "CSS", icon: CSS },
    tailwind: { name: "Tailwind CSS", icon: TailwindCSS },
    bootstrap: { name: "Bootstrap", icon: Bootstrap },
    laravel: { name: "Laravel", icon: Laravel },
    php: { name: "PHP", icon: PHP },
    git: { name: "Git", icon: Git },
    figma: { name: "Figma", icon: Figma },
    github: { name: "GitHub", icon: GitHub },
} satisfies Record<string, Skill>

/** Main tools get an icon card; supporting libraries and tools are plain tags. */
export const skillGroups: SkillGroup[] = [
    {
        title: "Frontend",
        items: [skill.react, skill.next, skill.ts, skill.js, skill.tailwind],
        tags: ["shadcn/ui"],
    },
    {
        title: "Data & state",
        tags: ["REST API", "Axios", "React Query", "SWR", "Zustand", "Redux", "Context API"],
    },
    {
        title: "Design",
        items: [skill.figma],
        tags: ["UI design", "User flow", "Wireframing", "Prototyping"],
    },
    {
        title: "Tools",
        items: [skill.git, skill.github],
        tags: ["Postman", "VS Code", "Jira", "Trello"],
    },
    {
        title: "Also worked with",
        tags: ["Laravel", "PHP", "Bootstrap", "Python"],
    },
]

/** Written to fit both cases: building from scratch, or joining with designs and APIs already in place. */
export const workSteps: { title: string; text: string }[] = [
    { title: "Design", text: "Sketch the screens and flow in Figma, or start from a teammate's design." },
    { title: "Plan", text: "Work out the pages, states and data each part needs." },
    { title: "Build", text: "Turn it into responsive, reusable components." },
    {
        title: "Connect",
        text: "Hook it up to the backend: use the APIs that already exist, or agree with the backend team on what's needed.",
    },
]

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
    {
        title: "sqDiagramLearn",
        context: "Solo · Undergraduate thesis",
        summary: "Type PlantUML or Mermaid code and the sequence diagram draws itself, with lessons and case studies to practise on.",
        description:
            "Started as my undergraduate thesis at Telkom University, and since reworked. You write PlantUML or Mermaid code and a correct UML sequence diagram is drawn as you type, ready to download as PNG or SVG. Nine short chapters with quick checks teach the basics, and case-study exercises put the question next to the editor, with a worked answer to compare against. Designed and built on my own.",
        image: SqDiagramLearn,
        video: SqDiagramLearnVideo,
        stack: [skill.next, skill.ts, skill.tailwind],
        liveUrl: "https://sq-diagram-learn.vercel.app/",
    },
    {
        title: "Al-Quran Online",
        context: "Solo · Personal project",
        summary: "Read the Quran online with translation, murottal audio and search.",
        description:
            "A personal project to practise React: a website for reading the Quran online, with translations, murottal audio and search for surahs and verses, to make reading and learning easier.",
        image: Project6,
        stack: [skill.react, skill.tailwind],
        liveUrl: "https://alquran-three.vercel.app/",
    },
    {
        title: "Website Attendance",
        context: "Solo · Course project",
        summary: "Attendance app with admin user management.",
        description:
            "Built while following a course to learn full-stack web development: administrators manage users, and users submit their attendance records.",
        image: Project5,
        stack: [skill.laravel, skill.php, skill.react, skill.tailwind],
    },
    {
        title: "Travelgo",
        context: "Team · University course project",
        summary: "Marketplace for trips offered by travel agents.",
        description:
            "A team project for a university course and my first web app built with Laravel: a marketplace where various travel agents offer trips to their customers.",
        image: Project4,
        stack: [skill.laravel, skill.php, skill.js, skill.html, skill.css, skill.bootstrap],
    },
]

/* ------------------------------------------------------------------ */
/* Experience & education (newest first)                               */
/* ------------------------------------------------------------------ */

export const experience: Experience[] = [
    {
        period: "2025 — Now",
        company: "Azuba Tech",
        roles: [
            {
                role: "Frontend Developer",
                type: "Contract",
                dates: "Jan 2026 — Now",
                points: [
                    "Handle my own projects: usually designing the screens in Figma, then building them into a working, responsive frontend connected to the backend APIs.",
                    "Work closely with the backend team: fitting the UI to APIs that already exist, or planning the pages and data together when a feature is new.",
                ],
                stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Figma"],
            },
            {
                role: "Frontend Developer Intern",
                type: "Internship",
                dates: "Oct — Dec 2025",
                points: [
                    "Supported senior developers by building pages and UI components for the company's web projects.",
                    "Worked in the team's Git workflow, with code reviews before changes were merged.",
                    "Earned a contract offer at the end of the internship.",
                ],
                stack: ["React", "Next.js", "Figma", "Git & GitHub"],
            },
        ],
    },
    {
        period: "2025",
        company: "Otoritas Jasa Keuangan — OJK Institute (DPES)",
        roles: [
            {
                role: "Data Processing & Verification Intern",
                type: "Internship",
                dates: "Apr 2025",
                points: [
                    "Processed professional-certification (LSP) data to count the graduates of each institution per year.",
                    "Summarised webinar data: participating financing institutions, number of participants and average post-test scores.",
                ],
                stack: ["Python", "Excel"],
            },
        ],
    },
    {
        period: "2023",
        company: "PT. Multipilar Balantika",
        roles: [
            {
                role: "UI/UX Designer & Frontend Developer Intern",
                type: "Internship",
                dates: "Jul — Sep 2023",
                points: [
                    "Designed a website in Figma based on an existing mobile app design.",
                    "Implemented it with HTML, CSS and JavaScript on the Laravel framework.",
                    "Worked with the design team to keep the implementation faithful to the UI/UX design.",
                ],
                stack: ["Figma", "Laravel", "HTML", "CSS", "JavaScript"],
            },
        ],
    },
    {
        period: "2020 — 24",
        company: "Telkom University",
        roles: [
            {
                role: "Bachelor of Informatics",
                type: "Education",
                dates: "2020 — 2024",
                points: [
                    "GPA 3.76 / 4.00",
                    "Thesis: Interface Design of a Learning Application for UML Modelling: Sequence Diagram (seqDiagramLearn).",
                ],
            },
        ],
    },
]
