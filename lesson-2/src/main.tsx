import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const rootEl = document.getElementById('root')
const renderRoot = createRoot(rootEl!)
renderRoot.render(<App/>)
