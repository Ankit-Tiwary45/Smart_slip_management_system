import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

window.MedicalChatbotConfig = {
  apiUrl: import.meta.env.VITE_CHATBOT_API_URL || 'http://localhost:5001/api/chat',
  apiKey: import.meta.env.VITE_CHATBOT_API_KEY || '',
  primaryColor: '#007bff',
  title: 'Medical Assistant',
  welcomeMessage: 'Hello! How can I help you with your health queries today?',
}

if (!document.getElementById('medical-chatbot-script')) {
  const script = document.createElement('script')
  script.id = 'medical-chatbot-script'
  script.src = '/chatbot-widget.js'
  document.body.appendChild(script)
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

