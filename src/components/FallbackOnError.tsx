import { Component, type ReactNode } from "react"

type Props = {
    fallback: ReactNode
    onError?: () => void
    children: ReactNode
}

/** Renders `fallback` if anything below throws (e.g. WebGL context creation fails). */
export default class FallbackOnError extends Component<Props, { failed: boolean }> {
    state = { failed: false }

    static getDerivedStateFromError() {
        return { failed: true }
    }

    componentDidCatch(error: unknown) {
        console.warn("3D scene disabled:", error)
        this.props.onError?.()
    }

    render() {
        return this.state.failed ? this.props.fallback : this.props.children
    }
}
