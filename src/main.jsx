import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // Ensure this is imported
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* This BrowserRouter component MUST wrap everything */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)