(function (window, document) {
    // Configuration with defaults
    const config = window.MedicalChatbotConfig || {};
    const API_URL = config.apiUrl || 'http://localhost:5000/api/chat'; // Default to local dev
    const API_KEY = config.apiKey || '';
    const PRIMARY_COLOR = config.primaryColor || '#007bff';
    const TITLE = config.title || 'Medical Assistant';
    const WELCOME_MSG = config.welcomeMessage || 'Hello! I am your AI Medical Assistant. How can I help you today?';

    // Create Styles
    const style = document.createElement('style');
    style.textContent = `
        #medical-chatbot-container {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 9999;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        #medical-chatbot-toggle {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background-color: ${PRIMARY_COLOR};
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.3s ease;
        }
        
        #medical-chatbot-toggle:hover {
            transform: scale(1.05);
        }
        
        #medical-chatbot-toggle svg {
            width: 30px;
            height: 30px;
            fill: white;
        }
        
        #medical-chatbot-window {
            position: absolute;
            bottom: 80px;
            right: 0;
            width: 350px;
            height: 500px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.15);
            display: none;
            flex-direction: column;
            overflow: hidden;
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.3s, transform 0.3s;
        }
        
        #medical-chatbot-window.open {
            display: flex;
            opacity: 1;
            transform: translateY(0);
        }
        
        .chat-header {
            background-color: ${PRIMARY_COLOR};
            color: white;
            padding: 15px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-weight: 600;
        }
        
        .chat-close {
            cursor: pointer;
            font-size: 20px;
            opacity: 0.8;
        }
        
        .chat-messages {
            flex: 1;
            padding: 15px;
            overflow-y: auto;
            background-color: #f9f9f9;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        
        .message {
            max-width: 80%;
            padding: 10px 14px;
            border-radius: 14px;
            font-size: 14px;
            line-height: 1.4;
            word-wrap: break-word;
        }
        
        .message.user {
            align-self: flex-end;
            background-color: ${PRIMARY_COLOR};
            color: white;
            border-bottom-right-radius: 2px;
        }
        
        .message.bot {
            align-self: flex-start;
            background-color: #e9ecef;
            color: #333;
            border-bottom-left-radius: 2px;
        }
        
        .chat-input-area {
            padding: 15px;
            border-top: 1px solid #eee;
            display: flex;
            gap: 10px;
            background: white;
        }
        
        #chat-input {
            flex: 1;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 20px;
            outline: none;
            font-size: 14px;
        }
        
        #chat-input:focus {
            border-color: ${PRIMARY_COLOR};
        }
        
        #chat-send {
            background: none;
            border: none;
            cursor: pointer;
            color: ${PRIMARY_COLOR};
            font-weight: 600;
        }
        
        .typing-indicator {
            display: flex;
            gap: 4px;
            padding: 10px;
            background: #e9ecef;
            border-radius: 14px;
            align-self: flex-start;
            width: fit-content;
        }
        
        .dot {
            width: 6px;
            height: 6px;
            background: #888;
            border-radius: 50%;
            animation: bounce 1.4s infinite ease-in-out;
        }
        
        .dot:nth-child(1) { animation-delay: -0.32s; }
        .dot:nth-child(2) { animation-delay: -0.16s; }
        
        @keyframes bounce {
            0%, 80%, 100% { transform: scale(0); }
            40% { transform: scale(1); }
        }
        
        @media (max-width: 480px) {
            #medical-chatbot-window {
                width: calc(100vw - 40px);
                right: 0;
                bottom: 90px;
                height: 60vh;
            }
        }
    `;
    document.head.appendChild(style);

    // Create DOM Elements
    const container = document.createElement('div');
    container.id = 'medical-chatbot-container';

    container.innerHTML = `
        <div id="medical-chatbot-window">
            <div class="chat-header">
                <span>${TITLE}</span>
                <span class="chat-close">&times;</span>
            </div>
            <div class="chat-messages" id="chat-messages">
                <div class="message bot">${WELCOME_MSG}</div>
            </div>
            <div class="chat-input-area">
                <input type="text" id="chat-input" placeholder="Type a message..." />
                <button id="chat-send">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="${PRIMARY_COLOR}">
                        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path>
                    </svg>
                </button>
            </div>
        </div>
        <div id="medical-chatbot-toggle">
            <svg viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
            </svg>
        </div>
    `;

    document.body.appendChild(container);

    // Logic
    const toggle = document.getElementById('medical-chatbot-toggle');
    const chatWindow = document.getElementById('medical-chatbot-window');
    const closeBtn = document.querySelector('.chat-close');
    const input = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send');
    const messagesContainer = document.getElementById('chat-messages');

    let sessionId = localStorage.getItem('medical_chat_session_id');

    function toggleChat() {
        if (chatWindow.classList.contains('open')) {
            chatWindow.classList.remove('open');
        } else {
            chatWindow.classList.add('open');
            input.focus();
        }
    }

    toggle.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', toggleChat);

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.className = `message ${sender}`;
        div.textContent = text;
        messagesContainer.appendChild(div);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function showTyping() {
        const div = document.createElement('div');
        div.className = 'typing-indicator';
        div.id = 'typing-indicator';
        div.innerHTML = '<div class="dot"></div><div class="dot"></div><div class="dot"></div>';
        messagesContainer.appendChild(div);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function removeTyping() {
        const el = document.getElementById('typing-indicator');
        if (el) el.remove();
    }

    async function sendMessage() {
        const text = input.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        input.value = '';
        showTyping();

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': API_KEY
                },
                body: JSON.stringify({
                    message: text,
                    sessionId: sessionId
                })
            });

            const data = await response.json();
            removeTyping();

            if (data.error) {
                addMessage('Sorry, something went wrong. Please try again.', 'bot');
                console.error(data.error);
            } else {
                addMessage(data.response, 'bot');
                if (data.sessionId) {
                    sessionId = data.sessionId;
                    localStorage.setItem('medical_chat_session_id', sessionId);
                }
            }

        } catch (error) {
            removeTyping();
            addMessage('Network error. Please check your connection.', 'bot');
            console.error(error);
        }
    }

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

})(window, document);
