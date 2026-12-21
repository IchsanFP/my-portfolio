import type { ReactNode } from "react"

type Props = {
    /** The live address, shown (without https://) in the bar; omitted for projects that aren't online. */
    url?: string
    /** Extra control at the right end of the bar, e.g. a pause button for a video. */
    action?: ReactNode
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
export default function BrowserFrame({ url, action, children }: Props) {
    return (
        <div className="overflow-hidden rounded-[10px] border border-paper/15 bg-[#151513]">
            <div className="grid h-7 grid-cols-[3rem_1fr_3rem] items-center border-b border-paper/10 px-2.5">
                <span aria-hidden="true" className="flex gap-1.5">
                    <span className="size-[7px] rounded-full bg-paper/25" />
                    <span className="size-[7px] rounded-full bg-paper/25" />
                    <span className="size-[7px] rounded-full bg-paper/25" />
                </span>
                <span className="truncate text-center font-mono text-[10px] text-muted">{url ? host(url) : ""}</span>
                <span className="flex justify-end">{action}</span>
            </div>
            {children}
        </div>
    )
}
