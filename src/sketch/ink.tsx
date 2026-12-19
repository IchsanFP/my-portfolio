import { useId, type CSSProperties, type ReactNode, type SVGProps } from "react"
import { ACCENT, INK } from "./paths"

/*
 * Building blocks for the sketchbook drawings. Everything draws itself in with CSS (see index.css):
 * pencil lines are traced, shading fades in, and the orange notes are written left to right.
 * `at` is when (seconds after the page opens) each piece starts.
 */


const timing = (at: number, dur?: number) => ({ "--d": `${at}s`, ...(dur ? { "--t": `${dur}s` } : {}) }) as CSSProperties

type PenProps = { d: string; at: number; dur?: number; w?: number; accent?: boolean } & Omit<SVGProps<SVGPathElement>, "d">

/** A pencil (or, with `accent`, orange pen) line that traces itself. */
export function Pen({ d, at, dur, w = 1.3, accent, style, ...rest }: PenProps) {
    return (
        <path
            className="sk-pen"
            pathLength={1}
            d={d}
            fill="none"
            stroke={accent ? ACCENT : INK}
            strokeWidth={w}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ ...timing(at, dur), ...style }}
            {...rest}
        />
    )
}

/** Shading, fills and printed type: fade in. */
export function Shade({ at, children }: { at: number; children: ReactNode }) {
    return (
        <g className="sk-shade" style={timing(at)}>
            {children}
        </g>
    )
}

/** A mask id that is unique on the page (React's ids contain colons, which don't belong in url(#...)). */
function useMaskId(prefix: string) {
    return prefix + useId().replace(/:/g, "")
}

/**
 * A handwritten orange note, written left to right: a mask in front of it widens over the text.
 * (A mask with a CSS transform works in every browser, unlike clip-path on SVG text.)
 */
export function Note({ x, y, at, size = 24, rotate = 0, children }: { x: number; y: number; at: number; size?: number; rotate?: number; children: string }) {
    const id = useMaskId("sk-note")
    // roughly the width of the handwriting, so the pen moves at a steady pace whatever the length
    const width = children.length * size * 0.45 + 24
    return (
        <g transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}>
            <mask id={id} maskUnits="userSpaceOnUse">
                <rect className="sk-wipe" x={x - 8} y={y - size} width={width} height={size * 1.6} fill="#fff" style={timing(at)} />
            </mask>
            <text x={x} y={y} fill={ACCENT} fontSize={size} fontWeight={600} mask={`url(#${id})`}>
                {children}
            </text>
        </g>
    )
}

/** An image that appears from the bottom up, like ink soaking into the paper. */
export function Rise({ href, x, y, width, height, at }: { href: string; x: number; y: number; width: number; height: number; at: number }) {
    const id = useMaskId("sk-rise")
    return (
        <>
            <mask id={id} maskUnits="userSpaceOnUse">
                <rect className="sk-grow" x={x} y={y} width={width} height={height} fill="#fff" style={timing(at)} />
            </mask>
            <image href={href} x={x} y={y} width={width} height={height} mask={`url(#${id})`} />
        </>
    )
}
