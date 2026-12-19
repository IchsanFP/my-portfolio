import type { AnchorHTMLAttributes } from "react"
import { goToId } from "../lib/pages"

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string }

/** In-page link that turns the book to the page (section) with id `to`. */
export default function PageLink({ to, onClick, ...rest }: Props) {
    return (
        <a
            href={`#${to}`}
            onClick={(e) => {
                e.preventDefault()
                goToId(to)
                onClick?.(e)
            }}
            {...rest}
        />
    )
}
