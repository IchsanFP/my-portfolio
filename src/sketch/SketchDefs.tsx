import { INK } from "./paths"

/**
 * Patterns the sketches share (paper grid and pencil hatching). Rendered once for the whole page in a
 * zero-size SVG that is never display:none, so sketches anywhere (also hidden ones) can use them.
 */
export default function SketchDefs() {
    return (
        <svg aria-hidden="true" width="0" height="0" className="absolute">
            <defs>
                <pattern id="sk-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M20 0H0V20" fill="none" stroke="#1b1b19" strokeWidth="1" />
                </pattern>
                <pattern id="sk-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="5" stroke={INK} strokeWidth="0.8" />
                </pattern>
                <pattern id="sk-hatch2" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
                    <line x1="0" y1="0" x2="0" y2="7" stroke={INK} strokeWidth="0.6" />
                </pattern>
            </defs>
        </svg>
    )
}
