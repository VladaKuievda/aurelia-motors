import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CarSelectionProvider from "./context/CarSelectionProvider";

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <CarSelectionProvider>
    <App />
  </CarSelectionProvider>
</StrictMode>,
)
