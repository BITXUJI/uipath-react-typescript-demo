import { useEffect, useMemo, useState } from 'react'
import { UiPath, getAppBase, getErrorDetails } from '@uipath/uipath-typescript'
import './App.css'

type ConnectionState = 'idle' | 'loading' | 'ready' | 'error'

const workItems = [
  {
    title: 'New vendor request',
    owner: 'Procurement',
    priority: 'High',
    status: 'Review',
  },
  {
    title: 'Invoice exception',
    owner: 'Finance',
    priority: 'Medium',
    status: 'Queued',
  },
  {
    title: 'Customer onboarding',
    owner: 'Operations',
    priority: 'Low',
    status: 'Ready',
  },
]

function App() {
  const [sdk] = useState(() => new UiPath())
  const appBase = useMemo(() => getAppBase(), [])
  const [connectionState, setConnectionState] =
    useState<ConnectionState>('idle')
  const [connectionMessage, setConnectionMessage] = useState(
    'Configure uipath.json, then initialize the SDK.',
  )

  useEffect(() => () => sdk.destroy(), [sdk])

  const connect = async () => {
    setConnectionState('loading')
    setConnectionMessage('Initializing UiPath SDK...')

    try {
      await sdk.initialize()
      setConnectionState('ready')
      setConnectionMessage(
        sdk.isAuthenticated()
          ? 'SDK initialized and authenticated.'
          : 'SDK initialized. Authentication is not active in this session.',
      )
    } catch (error) {
      const details = getErrorDetails(error)
      setConnectionState('error')
      setConnectionMessage(details.message)
    }
  }

  const disconnect = () => {
    sdk.logout()
    setConnectionState('idle')
    setConnectionMessage('Authentication state cleared for this browser.')
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">UiPath Coded Apps</p>
          <h1>Automation operations workspace</h1>
        </div>
        <div className={`status-pill status-${connectionState}`}>
          {connectionState}
        </div>
      </header>

      <section className="hero-grid" aria-label="Project overview">
        <div className="intro-panel">
          <p className="section-label">Starter project</p>
          <h2>React, Vite, TypeScript, and UiPath SDK wiring are ready.</h2>
          <p>
            This project includes the Coded Apps Vite plugin, relative asset
            paths, OAuth configuration placeholders, and a small connection flow
            that can be replaced with your process, queue, task, or asset calls.
          </p>
          <div className="actions">
            <button
              type="button"
              className="primary-action"
              onClick={connect}
              disabled={connectionState === 'loading'}
            >
              {connectionState === 'loading' ? 'Initializing' : 'Initialize SDK'}
            </button>
            <button type="button" className="secondary-action" onClick={disconnect}>
              Clear session
            </button>
          </div>
        </div>

        <div className="connection-panel">
          <p className="section-label">SDK status</p>
          <strong>{connectionMessage}</strong>
          <dl>
            <div>
              <dt>App base</dt>
              <dd>{appBase}</dd>
            </div>
            <div>
              <dt>Local redirect</dt>
              <dd>{window.location.origin}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="dashboard-grid" aria-label="Sample workspace">
        <div className="metric-card">
          <span>Open actions</span>
          <strong>18</strong>
          <p>Five require human validation.</p>
        </div>
        <div className="metric-card">
          <span>Queue health</span>
          <strong>96%</strong>
          <p>Average SLA across active queues.</p>
        </div>
        <div className="metric-card">
          <span>Robot capacity</span>
          <strong>12</strong>
          <p>Available runtimes for attended handoff.</p>
        </div>
      </section>

      <section className="worklist" aria-label="Sample work items">
        <div className="worklist-heading">
          <div>
            <p className="section-label">Sample data</p>
            <h2>Work item intake</h2>
          </div>
          <button type="button" className="secondary-action">
            Refresh
          </button>
        </div>
        <div className="table">
          {workItems.map((item) => (
            <div className="table-row" key={item.title}>
              <span>{item.title}</span>
              <span>{item.owner}</span>
              <span>{item.priority}</span>
              <span>{item.status}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
