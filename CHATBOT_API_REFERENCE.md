# Medical Chatbot API Reference

## Base URL
Local: `http://localhost:5000/api`
Production: `https://your-app-url.com/api`

## Authentication
All requests to the chat endpoint must include the `x-api-key` header.

```http
x-api-key: your_secure_api_key_here
```

---

## Endpoints

### 1. Send Message
Process a user message and get an AI response.

- **URL**: `/chat`
- **Method**: `POST`
- **Auth Required**: Yes

#### Request Body
```json
{
  "message": "I have a headache and fever.",
  "sessionId": "optional-uuid-string"
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `message` | string | Yes | The user's input text. |
| `sessionId` | string | No | ID to maintain conversation context. If omitted, a new one is returned. |

#### Success Response (200 OK)
```json
{
  "response": "I understand you are experiencing a headache and fever. As an AI assistant...",
  "sessionId": "550e8400-e29b-41d4-a716-446655440000"
}
```

#### Error Responses
- **400 Bad Request**: Missing message field.
- **401 Unauthorized**: Invalid or missing API key.
- **429 Too Many Requests**: Rate limit exceeded.
- **500 Internal Server Error**: Server or AI provider error.

---

### 2. Health Check
Verify the server is running.

- **URL**: `/health`
- **Method**: `GET`
- **Auth Required**: No

#### Response (200 OK)
```json
{
  "status": "ok",
  "service": "Medical Chatbot API"
}
```
