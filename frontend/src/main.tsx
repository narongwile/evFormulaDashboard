import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { WebSocketProvider } from './context/WebSocketProvider'
import { GlobalStyles } from './styles/GlobalStyles'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <WebSocketProvider>
        <GlobalStyles />
        <App />
      </WebSocketProvider>
    </BrowserRouter>
  </React.StrictMode>
)
