# Medical Chatbot Integration Guide

This guide explains how to deploy the AI Medical Chatbot backend and integrate the widget into your website.

## 1. Backend Deployment

The chatbot requires a backend server to handle AI processing securely.

### Prerequisites
- Node.js installed (if running locally)
- A [Google Gemini API Key](https://aistudio.google.com/app/apikey) (Free)

### Setup Steps
1. Navigate to `chatbot-backend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   - Rename `.env.example` to `.env`
   - Add your `GEMINI_API_KEY`
   - Set a secure `CHATBOT_API_KEY` (you create this yourself to secure your API)

### Cloud Deployment (Recommended)
You can deploy this to Vercel, Railway, Render, or Heroku.
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Environment Variables**: Add `GEMINI_API_KEY` and `CHATBOT_API_KEY` in your cloud dashboard.

---

## 2. Widget Integration

Add the chatbot to your website by including the script and configuration.

### Step 1: Add Configuration
Add this code before the closing `</body>` tag of your website. Customize the values as needed.

```html
<script>
    window.MedicalChatbotConfig = {
        // URL of your deployed backend (e.g., https://my-chatbot-api.onrender.com/api/chat)
        apiUrl: 'http://localhost:5000/api/chat', 
        
        // Your secure key defined in backend .env
        apiKey: 'your_secure_api_key_here',
        
        // Customization
        primaryColor: '#007bff',
        title: 'Medical Assistant',
        welcomeMessage: 'Hello! How can I help you with your health queries today?'
    };
</script>
```

### Step 2: Load the Widget
Add the script tag immediately after the configuration.

```html
<!-- Host this file on your server or CDN -->
<script src="path/to/chatbot-widget.js"></script>
```

---

## 3. Customization Options

| Option | Description | Default |
|--------|-------------|---------|
| `apiUrl` | Backend API endpoint | `http://localhost:5000/api/chat` |
| `apiKey` | Security key for API access | `''` |
| `primaryColor` | Main color for header and user bubbles | `#007bff` (Blue) |
| `title` | Text displayed in the widget header | `Medical Assistant` |
| `welcomeMessage` | First message shown to user | `Hello! ...` |

## 4. Security Notes

- **HTTPS**: Always use HTTPS for your backend in production to protect the API key.
- **CORS**: Update `ALLOWED_ORIGINS` in `server.js` or `.env` to only allow your website domain.
- **Rate Limiting**: The server is pre-configured to limit requests to prevent abuse.
