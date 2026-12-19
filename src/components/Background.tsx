/** Fixed decorative backdrop: a dotted design canvas and a soft accent glow. */
export default function Background() {
    return (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: "radial-gradient(rgb(var(--dot)) 1px, transparent 1.2px)",
                    backgroundSize: "24px 24px",
                }}
            />
            <div className="absolute left-1/2 top-[-20%] h-[60vh] w-[60vw] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
        </div>
    )
}
