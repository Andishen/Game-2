import React, { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './Start.css'
import Home from './home.jsx'
import Start from './Start.jsx'

function getCurrentPath() {
  if (typeof window === 'undefined') return '/'
  return window.location.pathname || '/'
}

function navigateTo(path, options = {}) {
  if (typeof window === 'undefined') return

  const replace = Boolean(options.replace)
  if (replace) {
    window.history.replaceState({}, '', path)
  } else {
    window.history.pushState({}, '', path)
  }

  window.dispatchEvent(new Event('app:navigate'))
}

function usePathname() {
  const [pathname, setPathname] = useState(getCurrentPath())

  useEffect(() => {
    const handleNavigation = () => setPathname(getCurrentPath())
    window.addEventListener('popstate', handleNavigation)
    window.addEventListener('app:navigate', handleNavigation)

    return () => {
      window.removeEventListener('popstate', handleNavigation)
      window.removeEventListener('app:navigate', handleNavigation)
    }
  }, [])

  return pathname
}

function AppRoutes() {
  const pathname = usePathname()

  if (pathname === '/game-2') {
    return <Start />
  }

  return <Home onOpenGame={() => navigateTo('/game-2')} />
}

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: '1rem' }}>
          <h2>Application Error</h2>
          <p>{this.state.error.message || String(this.state.error)}</p>
        </div>
      )
    }
    return this.props.children
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppErrorBoundary>
      <AppRoutes />
    </AppErrorBoundary>
  </StrictMode>,
)
