import { useRef, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'

import {
  DocumentEditorContainerComponent,
  Ribbon,
  Toolbar,
} from '@syncfusion/ej2-react-documenteditor'

import '@syncfusion/ej2-base/styles/material.css'
import '@syncfusion/ej2-buttons/styles/material.css'
import '@syncfusion/ej2-inputs/styles/material.css'
import '@syncfusion/ej2-popups/styles/material.css'
import '@syncfusion/ej2-lists/styles/material.css'
import '@syncfusion/ej2-navigations/styles/material.css'
import '@syncfusion/ej2-splitbuttons/styles/material.css'
import '@syncfusion/ej2-dropdowns/styles/material.css'
import '@syncfusion/ej2-notifications/styles/material.css'
import '@syncfusion/ej2-ribbon/styles/material.css'
import '@syncfusion/ej2-react-documenteditor/styles/material.css'

DocumentEditorContainerComponent.Inject(Toolbar, Ribbon)

function Editor() {
  return (
    <DocumentEditorContainerComponent
      serviceUrl="https://services.syncfusion.com/react/production/api/documenteditor/"
      height="600px"
      width="100%"
      enableToolbar={true}
      toolbarMode="Ribbon"
    />
  )
}

function App() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const rootRef = useRef<Root | null>(null)
  const [mounted, setMounted] = useState(false)

  const mount = () => {
    if (!containerRef.current || rootRef.current) return
    const root = createRoot(containerRef.current)
    root.render(<Editor />)
    rootRef.current = root
    setMounted(true)
  }

  const unmount = () => {
    if (!rootRef.current) return
    rootRef.current.unmount()
    rootRef.current = null
    setMounted(false)
  }

  // Simulates dockview's teardown: detach the panel's DOM subtree from the
  // document BEFORE calling root.unmount(). Syncfusion's destroyControl uses
  // document.getElementById, which returns null once the node is orphaned.
  const unmountDetachFirst = () => {
    if (!rootRef.current || !containerRef.current) return
    const container = containerRef.current
    const parent = container.parentNode
    const nextSibling = container.nextSibling
    parent?.removeChild(container)
    rootRef.current.unmount()
    rootRef.current = null
    // Re-attach the empty container so the layout survives for the next run.
    if (parent) parent.insertBefore(container, nextSibling)
    setMounted(false)
  }

  return (
    <div
      style={{
        padding: 16,
        fontFamily: 'sans-serif',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        boxSizing: 'border-box',
      }}
    >
      <h2>Syncfusion DocumentEditor pure-React teardown repro</h2>
      <p>
        1. Click <b>Mount</b>. A child React root is created via{' '}
        <code>createRoot()</code> and renders a Ribbon-mode DocumentEditor.
        <br />
        2. Wait for the editor to fully render.
        <br />
        3. Click <b>Unmount</b> (calls <code>root.unmount()</code>) and watch
        the console.
      </p>
      <p>
        Expected: clean unmount. Actual bug:{' '}
        <code>
          null is not an object (evaluating
          'document.getElementById(this.ribbonId + FONT_SIZE_ID).value')
        </code>
      </p>
      <div style={{ marginBottom: 12, display: 'flex', gap: 8 }}>
        <button
          onClick={mount}
          disabled={mounted}
          style={{ padding: '8px 16px' }}
        >
          Mount
        </button>
        <button
          onClick={unmount}
          disabled={!mounted}
          style={{ padding: '8px 16px' }}
        >
          Unmount
        </button>
        <button
          onClick={unmountDetachFirst}
          disabled={!mounted}
          style={{ padding: '8px 16px' }}
        >
          Unmount (detach DOM first)
        </button>
      </div>
      <div
        ref={containerRef}
        style={{
          flex: 1,
          border: '1px solid #ccc',
          minHeight: 600,
        }}
      />
    </div>
  )
}

export default App
