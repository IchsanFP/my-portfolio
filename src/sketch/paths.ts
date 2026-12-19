/** Colours and path helpers for the sketchbook drawings. */

export const INK = "#f2f2ee"
export const ACCENT = "#ff6a1a"
export const MUTED = "#9a9a94"

/** Path of a w × h rectangle at (x, y), for tracing. */
export const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`

/** Path of a w × h pill (fully rounded ends) at (x, y). */
export const pill = (x: number, y: number, w: number, h: number) => {
    const r = h / 2
    return `M${x + r} ${y}h${w - h}a${r} ${r} 0 0 1 0 ${h}h${-(w - h)}a${r} ${r} 0 0 1 0 ${-h}z`
}
