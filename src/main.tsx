import { createRoot } from 'react-dom/client'

// Fonts: editorial serif (display) + grotesk (body) + mono (labels)
import '@fontsource-variable/fraunces'
import '@fontsource-variable/inter'
import '@fontsource/jetbrains-mono'

import './styles/global.css'
import App from './App'

const container = document.getElementById('root')
if (!container) throw new Error('Root element #root not found')

createRoot(container).render(<App />)
