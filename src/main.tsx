import { createRoot } from 'react-dom/client'
import '@fontsource/big-shoulders-display/latin-900'
import '@fontsource/funnel-sans/latin-400'
import '@fontsource/funnel-sans/latin-500'
import '@fontsource/funnel-sans/latin-700'
import './styles/global.css'
import App from './App'

createRoot(document.getElementById('root') as HTMLElement).render(<App />)
