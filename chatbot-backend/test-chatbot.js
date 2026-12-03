require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
    console.error("ERROR: GEMINI_API_KEY missing");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const MEDICAL_PROMPT = `You are an AI Medical Assistant. 
Guidelines:
1. State you are an AI, not a doctor.
2. Provide general medical info only.
3. Advise seeing a doctor for specific diagnoses.
4. Be empathetic and concise.`;

async function testChat() {
    try {
        const userMessage = "What are common symptoms of a cold?";
        console.log("Testing with message:", userMessage);
        console.log("");

        const result = await model.generateContent(`${MEDICAL_PROMPT}\n\nUser: ${userMessage}`);
        const aiResponse = result.response.text();

        console.log("SUCCESS! AI Response:");
        console.log(aiResponse);
    } catch (error) {
        console.error("ERROR:", error.message);
        console.error("Status:", error.status);
        console.error("Status Text:", error.statusText);
        console.error("Error Details:", JSON.stringify(error.errorDetails, null, 2));
        console.error("Full error object:", error);
    }
}

testChat();
