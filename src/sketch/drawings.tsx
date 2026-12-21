import { useId, useRef, type ReactNode } from "react"
import portrait from "../assets/img/portrait-line.webp"
import { experience, projects } from "../constants/data"
import { usePreviewedProject } from "../lib/preview"
import { Note, Pen, Rise, Shade } from "./ink"
import { ACCENT, INK, box, pill } from "./paths"

/*
 * One sketchbook page per section, drawn in a 528 × 672 page (see Sketchbook.tsx).
 * Each is a pencil sketch of the section's idea with one or two orange notes, no more:
 * the notes are the accent, so they stay few.
 */

/* --------------------------------------------------------------- Intro */

export function Intro() {
    return (
        <>
            {/* the portrait as a line drawing, rising in from the bottom like ink soaking up */}
            <Rise href={portrait} x={114} y={100} width={300} height={413} at={0.1} />
            <Note x={420} y={160} at={1.5} rotate={-4}>
                {"that's me"}
            </Note>
            <Pen d="M450 170 C 440 205, 420 225, 372 238" at={1.7} w={2} accent />
            <Pen d="M378 230 l-8 8 l11 3" at={2.1} w={2} dur={0.3} accent />
            <Note x={150} y={540} at={2.3} size={28}>
                designs it, then builds it
            </Note>
            <Pen d="M146 552 C 220 560, 330 548, 392 556" at={2.9} w={2} dur={0.6} accent />
        </>
    )
}

/* --------------------------------------------------------------- About */

export function About() {
    const steps = ["screens", "flow", "data"]
    return (
        <>
            {/* how I work: screens → flow → data */}
            {steps.map((label, i) => (
                <g key={label}>
                    <Pen d={box(70 + i * 140, 112, 104, 56)} at={0.1 + i * 0.25} dur={0.8} />
                    <Shade at={0.6 + i * 0.25}>
                        <text x={122 + i * 140} y={148} textAnchor="middle" fill={INK} fontSize={24}>
                            {label}
                        </text>
                    </Shade>
                </g>
            ))}
            <Pen d="M178 140 h28 M201 134 l6 6 l-6 6" at={0.9} dur={0.4} />
            <Pen d="M318 140 h28 M341 134 l6 6 l-6 6" at={1.1} dur={0.4} />

            {/* laptop with a wireframe on screen, and a mug */}
            <Pen d={box(150, 300, 250, 160)} at={1} />
            <Pen d="M118 482 L150 460 H400 L432 482 Z" at={1.3} />
            <Pen d={box(166, 316, 100, 60)} at={1.6} dur={0.7} />
            <Pen d="M174 326 l84 42 M258 326 l-84 42" at={1.8} dur={0.6} w={0.9} />
            <Pen d="M282 320 h100 M282 336 h76 M282 352 h90 M166 392 h216 M166 408 h170 M166 424 h196" at={1.9} dur={0.9} w={1} />
            <Shade at={2.2}>
                <path d="M118 482 L150 460 H400 L432 482 Z" fill="url(#sk-hatch2)" opacity={0.7} />
            </Shade>
            <Pen d="M440 430 h40 v50 q0 8 -8 8 h-24 q-8 0 -8 -8z M480 442 q16 0 16 14 q0 14 -16 14" at={1.6} dur={0.8} />

            <Note x={96} y={222} at={2.6} size={28} rotate={-2}>
                plan first, then build
            </Note>
            <Pen d="M92 234 C 170 244, 300 230, 362 238" at={3.2} w={2} dur={0.6} accent />
            <Pen d="M250 250 C 255 270, 262 282, 272 296" at={3.4} w={2} dur={0.4} accent />
            <Pen d="M264 290 l9 7 l2 -11" at={3.7} w={2} dur={0.3} accent />
        </>
    )
}

/* -------------------------------------------------------------- Skills */

export function Skills() {
    const y = 60
    return (
        <>
            {/* blocks printed with UI pieces */}
            <Pen d={box(114, 326 + y, 100, 100)} at={0.1} />
            <Pen d={box(214, 326 + y, 100, 100)} at={0.25} />
            <Pen d={box(314, 326 + y, 100, 100)} at={0.4} />
            <Pen d={box(164, 226 + y, 100, 100)} at={0.55} />
            <Pen d={box(264, 226 + y, 100, 100)} at={0.7} />
            <Pen d={`M112 ${328 + y} l3 99 M212 ${324 + y} h103 M166 ${224 + y} l97 3 M362 ${228 + y} v97`} at={1} w={1} opacity={0.5} />
            <Shade at={1.3}>
                <path d={`M414 ${326 + y} l18 -12 v100 l-18 12z M364 ${226 + y} l18 -12 v100 l-18 12z`} fill="url(#sk-hatch)" stroke={INK} strokeWidth={1.2} />
                <path d={`M164 ${226 + y} l18 -12 h100 l-18 12z M264 ${226 + y} l18 -12 h100 l-18 12z`} fill="url(#sk-hatch2)" stroke={INK} strokeWidth={1.2} />
            </Shade>
            <Pen d={box(134, 352 + y, 60, 46)} at={1.4} w={2} dur={0.6} />
            <Pen d={`M138 ${395 + y} l16 -20 l10 9 l8 -6 l18 17z`} at={1.6} dur={0.6} />
            <Pen d={pill(232, 366 + y, 64, 20)} at={1.6} w={2} dur={0.6} />
            <Pen d={pill(334, 364 + y, 60, 24)} at={1.7} w={1.6} dur={0.6} />
            <Pen d={box(294, 256 + y, 40, 40)} at={1.6} w={2} dur={0.5} />
            <Pen d={`M302 ${276 + y} l9 9 l17 -19`} at={1.9} w={3} dur={0.4} />
            <Shade at={1.5}>
                <text x={214} y={290 + y} textAnchor="middle" fill="none" stroke={INK} strokeWidth={1.2} fontFamily="Archivo Variable, Archivo, sans-serif" fontWeight={900} fontSize={34} style={{ fontStretch: "125%" }}>
                    AA
                </text>
            </Shade>

            {/* the orange pen path */}
            <Pen d="M120 190 C 190 110, 300 250, 420 150" at={2} w={4} dur={1} accent />
            <Shade at={2}>
                <circle cx={120} cy={190} r={6} fill={ACCENT} />
            </Shade>
            <Shade at={2.9}>
                <circle cx={420} cy={150} r={6} fill={ACCENT} />
            </Shade>

            <Pen d={`M172 ${278 + y} a42 27 -6 1 0 84 0 a42 27 -6 1 0 -84 0`} at={3} w={2} dur={0.6} accent />
            {/* blocks = components: designed once, used everywhere */}
            <Note x={44} y={262} at={3.4} rotate={-3}>
                build once,
            </Note>
            <Note x={56} y={290} at={3.7} rotate={-3}>
                reuse it
            </Note>
            <Pen d="M122 300 C 138 312, 152 322, 170 332" at={4} w={2} dur={0.3} accent />
            <Note x={382} y={270} at={4.2} rotate={-4}>
                states ✓
            </Note>
        </>
    )
}

/* ------------------------------------------------------------ Projects */

function BrowserWindow({ x, y, w, h, at, rotate, children }: { x: number; y: number; w: number; h: number; at: number; rotate: number; children?: ReactNode }) {
    return (
        <g transform={`rotate(${rotate} ${x + w / 2} ${y + h / 2})`}>
            <Pen d={box(x, y, w, h)} at={at} />
            <Pen d={`M${x} ${y + 18} h${w}`} at={at + 0.5} dur={0.5} />
            <Shade at={at + 0.6}>
                <g fill={INK}>
                    <circle cx={x + 10} cy={y + 9} r={3} />
                    <circle cx={x + 20} cy={y + 9} r={3} />
                    <circle cx={x + 30} cy={y + 9} r={3} />
                </g>
            </Shade>
            {children}
        </g>
    )
}

/** Where the cursor's tip clicks: (x, y) → the arrow path. */
const cursorAt = (x: number, y: number) => `M${x} ${y} l0 34 l9 -8 l7 13 l5 -2 l-6 -13 l11 0 z`

/**
 * What the front window shows for each project: a wireframe of its real first screen, and where the
 * cursor clicks on it. The window's inside is x 160–380, y 348–480. `t` is when its drawing starts.
 */
const screens: Record<string, (t: number) => { sketch: ReactNode; click: [number, number] }> = {
    // hero card: title and two buttons on the left, code → diagram on the right; then the chapters strip
    sqDiagramLearn: (t) => ({
        sketch: (
            <>
                <Pen d="M172 359 h20 M318 359 h14 M338 359 h14 M358 359 h14" at={t} w={1.2} dur={0.4} />
                <Pen d={`${box(170, 368, 202, 70)} M272 368 v70`} at={t + 0.1} w={1.2} dur={0.5} />
                <Pen d="M180 382 h72 M180 392 h64" at={t + 0.3} w={2.4} dur={0.4} />
                <Pen d="M180 403 h82 M180 409 h68" at={t + 0.45} w={0.9} dur={0.4} />
                <Shade at={t + 0.7}>
                    <rect x={180} y={418} width={36} height={11} fill="url(#sk-hatch)" opacity={0.7} />
                </Shade>
                <Pen d={`${box(180, 418, 36, 11)} ${box(221, 418, 30, 11)}`} at={t + 0.55} w={1.2} dur={0.4} />
                {/* code box → arrow → the diagram it draws: two lifelines, a message and its reply */}
                <Pen d={`${box(280, 386, 36, 34)} M285 394 h22 M285 401 h17 M285 408 h24 M285 415 h14`} at={t + 0.5} w={1} dur={0.5} />
                <Pen d="M320 403 h8 m-3 -3 l3 3 l-3 3" at={t + 0.75} w={1.2} dur={0.3} accent />
                <Pen d={`${box(332, 386, 32, 34)} M340 394 v22 M356 394 v22`} at={t + 0.85} w={1} dur={0.4} />
                <Pen d="M340 401 h16 m-3 -2 l3 2 l-3 2 M356 409 h-16" at={t + 1.05} w={1} dur={0.4} />
                {/* "new to sequence diagrams?": text, nine chapter boxes, a button */}
                <Pen d={`${box(170, 446, 202, 24)} M178 455 h52 M178 462 h72`} at={t + 0.9} w={1} dur={0.5} />
                <Pen d={Array.from({ length: 9 }, (_, i) => box(262 + i * 8, 456, 5, 5)).join(" ")} at={t + 1.1} w={0.9} dur={0.5} />
                <Pen d={box(338, 452, 26, 12)} at={t + 1.2} w={1.2} dur={0.3} />
            </>
        ),
        click: [198, 424],
    }),
    // title, search bar and a grid of surah cards
    "Al-Quran Online": (t) => ({
        sketch: (
            <>
                <Pen d="M232 366 h76" at={t} w={2.4} dur={0.4} />
                <Pen d={box(206, 376, 128, 12)} at={t + 0.2} w={1.2} dur={0.4} />
                {[0, 1, 2].flatMap((col) =>
                    [0, 1].map((row) => (
                        <g key={`${col}-${row}`}>
                            <Pen d={box(174 + col * 66, 400 + row * 32, 58, 24)} at={t + 0.4 + (col + row) * 0.1} w={1.2} dur={0.4} />
                            <Pen d={`M${186 + col * 66} ${412 + row * 32} m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M${196 + col * 66} ${409 + row * 32} h22 M${196 + col * 66} ${416 + row * 32} h14`} at={t + 0.6 + (col + row) * 0.1} w={1} dur={0.4} />
                        </g>
                    )),
                )}
            </>
        ),
        click: [296, 418],
    }),
    // nav bar, and a dark form card with a select, an input and a button
    "Website Attendance": (t) => ({
        sketch: (
            <>
                <Pen d="M172 362 h28 M246 362 h16 M270 362 h14 M292 362 h18 M346 362 h22" at={t} w={1.2} dur={0.5} />
                <Shade at={t + 0.3}>
                    <rect x={174} y={374} width={192} height={92} fill="url(#sk-hatch2)" opacity={0.5} />
                </Shade>
                <Pen d={box(174, 374, 192, 92)} at={t + 0.2} w={1.2} dur={0.5} />
                <Pen d="M186 388 h56 M186 418 h40" at={t + 0.4} w={1} dur={0.4} />
                <Pen d={`${box(186, 394, 70, 12)} M246 398 l4 4 l4 -4`} at={t + 0.5} w={1.2} dur={0.4} />
                <Pen d={box(186, 424, 168, 12)} at={t + 0.6} w={1.2} dur={0.4} />
                <Pen d={box(186, 444, 36, 14)} at={t + 0.7} w={1.6} dur={0.3} />
            </>
        ),
        click: [210, 452],
    }),
    // big title, text and a button on the left; a photo of a mountain on the right
    Travelgo: (t) => ({
        sketch: (
            <>
                <Pen d="M174 364 h48" at={t} w={1.2} dur={0.3} />
                <Pen d="M178 390 h72" at={t + 0.1} w={3} dur={0.4} />
                <Pen d="M178 404 h82 M178 412 h78 M178 420 h62" at={t + 0.3} w={1} dur={0.5} />
                <Pen d={box(178, 432, 42, 14)} at={t + 0.5} w={1.6} dur={0.3} />
                <Pen d={box(276, 374, 92, 70)} at={t + 0.2} w={1.2} dur={0.5} />
                <Shade at={t + 0.6}>
                    <path d="M276 444 v-14 l26 -24 l14 10 l20 -18 l32 30 v16 z" fill="url(#sk-hatch)" opacity={0.8} />
                </Shade>
                <Pen d="M276 430 l26 -24 l14 10 l20 -18 l32 30" at={t + 0.5} w={1.2} dur={0.5} />
            </>
        ),
        click: [204, 440],
    }),
}

export function Projects() {
    // the front window and the note follow the project being looked at in the list
    const title = usePreviewedProject()
    const project = projects.find((p) => p.title === title) ?? projects[0]
    const context = project?.context ?? ""
    // on the page's first draw the screen comes after the windows; when the visitor moves to another
    // project it is redrawn straight away (with the page's own start delay taken off)
    const firstTitle = useRef(title)
    const changed = useRef(false)
    if (title !== firstTitle.current) changed.current = true
    const t = changed.current ? -0.35 : 1.4
    const screen = (project && screens[project.title]?.(t)) ?? null
    const cursor = screen ? cursorAt(...screen.click) : ""

    return (
        <>
            <BrowserWindow x={60} y={250} w={190} h={130} at={0.1} rotate={-4}>
                <Pen d="M76 290 h90 M76 304 h120 M76 318 h70" at={0.9} dur={0.6} w={1} />
            </BrowserWindow>
            <BrowserWindow x={290} y={236} w={190} h={130} at={0.35} rotate={4}>
                <Pen d="M306 276 h70 M306 290 h130 M306 304 h100 M306 318 h120" at={1.1} dur={0.6} w={1} />
            </BrowserWindow>
            <BrowserWindow x={160} y={330} w={220} h={150} at={0.6} rotate={0} />

            {screen && (
                <g key={title}>
                    {screen.sketch}
                    {/* the orange cursor, clicking */}
                    <Pen d={cursor} at={t + 0.7} w={2} dur={0.5} accent />
                    <Shade at={t + 1.1}>
                        <path d={cursor} fill={ACCENT} />
                    </Shade>
                    <Note x={96} y={548} at={changed.current ? t + 0.4 : 2.8} size={26} rotate={-2}>
                        {context.toLowerCase()}
                    </Note>
                </g>
            )}
            <Pen d="M200 528 C 214 510, 232 496, 250 486" at={3.4} w={2} dur={0.4} accent />
            <Pen d="M240 484 l11 1 l-3 10" at={3.7} w={2} dur={0.3} accent />
        </>
    )
}

/* ---------------------------------------------------------- Experience */

/**
 * The steps of the stairs: the years work started (roles on the Experience page, education left out),
 * oldest first. With more than four, the first one stays (it has its own note) and the latest three follow.
 */
const stepYears = (() => {
    const years = [
        ...new Set(
            experience
                .flatMap((e) => e.roles)
                .filter((r) => r.type !== "Education")
                .map((r) => r.dates.match(/\d{4}/)?.[0])
                .filter((y): y is string => Boolean(y)),
        ),
    ].sort()
    return years.length > 4 ? [years[0]!, ...years.slice(-3)] : years
})()

export function Experience() {
    const base = 500
    const n = stepYears.length
    // the stairs always fill the same space, however many steps there are
    const stride = 360 / n
    const w = stride - 10
    const scale = w / 110
    const steps = stepYears.map((year, i) => ({ year, x: 90 + i * stride, h: (210 * (i + 1)) / n }))
    const first = steps[0]
    const last = steps[n - 1]
    if (!first || !last) return <></>
    const flagX = last.x + w * 0.64
    const top = base - last.h
    const flag = `M${flagX} ${top - 122} c 20 -8 40 8 64 0 v40 c -24 8 -44 -8 -64 0`
    return (
        <>
            {steps.map(({ year, x, h }, i) => {
                const at = 0.1 + i * 0.3
                return (
                    <g key={year}>
                        <Pen d={box(x, base - h, w, h)} at={at} />
                        <Shade at={at + 0.8}>
                            <path d={`M${x + w} ${base - h} l16 -12 v${h} l-16 12z`} fill="url(#sk-hatch)" stroke={INK} strokeWidth={1.2} />
                            <path d={`M${x} ${base - h} l16 -12 h${w} l-16 12z`} fill="url(#sk-hatch2)" stroke={INK} strokeWidth={1.2} />
                        </Shade>
                        <Shade at={at + 0.7}>
                            <text x={x + w / 2} y={base - h + 38 * Math.min(1, scale)} textAnchor="middle" fill="none" stroke={INK} strokeWidth={1.1} fontFamily="Archivo Variable, Archivo, sans-serif" fontWeight={900} fontSize={28 * Math.min(1, scale)} style={{ fontStretch: "125%" }}>
                                {year}
                            </text>
                        </Shade>
                    </g>
                )
            })}
            <Pen d={`M${flagX} ${top - 12} v-110`} at={1.6} dur={0.6} />
            <Pen d={flag} at={2} w={2} dur={0.7} accent />
            <Shade at={2.5}>
                <path d={`${flag}z`} fill={ACCENT} opacity={0.85} />
            </Shade>

            {/* the latest year circled: where I am now */}
            <Pen d={`M${last.x + w / 2 - 48 * scale} ${top + 26 * Math.min(1, scale)} a${48 * scale} 26 -4 1 0 ${96 * scale} 0 a${48 * scale} 26 -4 1 0 ${-96 * scale} 0`} at={2.9} w={2} dur={0.6} accent />
            <Note x={90} y={262} at={3.3} size={26} rotate={-3}>
                now: designing + building
            </Note>
            <Note x={66} y={560} at={3.7}>
                {`${first.year} — first time from Figma to code`}
            </Note>
            <Pen d={`M${first.x + 50 * scale} 540 C ${first.x + 46 * scale} 528, ${first.x + 48 * scale} 520, ${first.x + 52 * scale} 506`} at={4.2} w={2} dur={0.3} accent />
        </>
    )
}

/* ------------------------------------------------------------- Contact */

export function Contact() {
    const maskId = "sk-trail" + useId().replace(/:/g, "")
    const trail = "M190 420 C 240 330, 250 300, 320 300 S 372 274, 386 252"
    return (
        <>
            {/* an envelope that turned into a paper plane, leaving a dashed trail */}
            <Pen d={box(90, 400, 200, 130)} at={0.1} />
            <Pen d="M90 400 l100 72 l100 -72" at={0.6} dur={0.7} />
            <Shade at={1}>
                <path d="M90 530 l78 -60 M290 530 l-78 -60" stroke={INK} strokeWidth={1} opacity={0.6} fill="none" />
            </Shade>

            {/* the trail is dashed, so it's revealed through a traced mask */}
            <mask id={maskId}>
                <Pen d={trail} at={1.2} dur={1.1} w={6} style={{ stroke: "#fff" }} />
            </mask>
            <path d={trail} fill="none" stroke={ACCENT} strokeWidth={2} strokeDasharray="6 7" strokeLinecap="round" mask={`url(#${maskId})`} />

            <g>
                <Pen d="M350 220 L470 160 L408 262 L392 230 Z M392 230 L470 160 M392 230 L386 252 L408 262" at={2.1} w={1.6} dur={0.9} />
                <Shade at={2.8}>
                    <path d="M392 230 L470 160 L386 252 Z" fill="url(#sk-hatch2)" />
                </Shade>
            </g>

            <Note x={300} y={380} at={3.1} size={30} rotate={-4}>
                say hi →
            </Note>
        </>
    )
}
