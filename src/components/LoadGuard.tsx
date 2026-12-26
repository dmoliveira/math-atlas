import { Component, type ReactNode } from 'react'

export class LoadGuard extends Component<{ children: ReactNode; notice: boolean }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      this.props.notice ? (
        <p role="status">The interactive supplement could not load. Refresh the page to try again.</p>
      ) : null
    ) : (
      this.props.children
    )
  }
}
