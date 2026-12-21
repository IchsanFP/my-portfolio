import type { ReactNode } from "react"

type Props = {
    /** The live address, shown (without https://) in the bar; omitted for projects that aren't online. */
    url?: string
    /** Extra controls at the right end of the bar, e.g. pause and full-screen buttons for a video. */
    action?: ReactNode
    /** A thumbnail-sized window: a thin bar with the three dots only. */
    small?: boolean
    children: ReactNode
}

const host = (url: string) => {
    try {
        return new URL(url).host
    } catch {
        return url
    }
}

/**
 * A thin, dark browser window around a project's screenshot or recording. It echoes the window
 * drawn in the sketchbook and softens a bright page against the dark site.
 */
export default function BrowserFrame({ url, action, small = false, children }: Props) {
    if (small) {
        return (
            <span className="block overflow-hidden rounded-md border border-paper/15 bg-[#151513]">
                <span aria-hidden="true" className="flex h-3 items-center gap-[3px] border-b border-paper/10 px-1.5">
                    <span className="size-1 rounded-full bg-paper/25" />
                    <span className="size-1 rounded-full bg-paper/25" />
                    <span className="size-1 rounded-full bg-paper/25" />
                </span>
                {children}
            </span>
        )
    }

    return (
        <span className="block overflow-hidden rounded-[10px] border border-paper/15 bg-[#151513]">
            <span className="grid h-7 grid-cols-[minmax(3rem,auto)_1fr_minmax(3rem,auto)] items-center gap-3 border-b border-paper/10 px-2.5">
                <span aria-hidden="true" className="flex gap-1.5">
                    <span className="size-[7px] rounded-full bg-paper/25" />
                    <span className="size-[7px] rounded-full bg-paper/25" />
                    <span className="size-[7px] rounded-full bg-paper/25" />
                </span>
                <span className="truncate text-center font-mono text-[10px] text-muted">{url ? host(url) : ""}</span>
                <span className="flex justify-end gap-3">{action}</span>
            </span>
            {children}
        </span>
    )
}
