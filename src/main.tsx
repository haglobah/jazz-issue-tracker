import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { JazzProvider } from 'jazz-react'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <JazzProvider
      sync={{ peer: "wss://cloud.jazz.tools/?key=bah@posteo.de" }}>
      <App />
    </JazzProvider>
  </React.StrictMode>,
)
