import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import BMICalculator from './components/Bmicalculator.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BMICalculator />
  </StrictMode>,
)
