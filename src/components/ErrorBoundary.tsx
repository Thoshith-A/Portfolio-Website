import { Component, ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
}

/**
 * Contains crashes from a subtree instead of blanking the whole app.
 * Used around the WebGL <Scene> so a failed renderer init (no/blocked WebGL —
 * some crawlers, remote desktops, GPU-blocklisted machines) degrades to
 * "no 3D backdrop" while every section of real content still renders
 * (and stays indexable).
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback ?? null
    return this.props.children
  }
}
