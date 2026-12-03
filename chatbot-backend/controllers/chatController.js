const { GoogleGenerativeAI } = require("@google/generative-ai");

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("ERROR: GEMINI_API_KEY missing");
}

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const MEDICAL_PROMPT = `You are an AI Medical Assistant. 
Guidelines:
1. State you are an AI, not a doctor.
2. Provide general medical info only.
3. Advise seeing a doctor for specific diagnoses.
4. Be empathetic and concise.`;

exports.handleChat = async (req, res) => {
  try {
    const userMessage = req.body.message;
    if (!userMessage) {
      return res.status(400).json({ error: "Message is required" });
    }

    console.log("USER MESSAGE:", userMessage);

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `${MEDICAL_PROMPT}\n\nUser: ${userMessage}`
            }
          ]
        }
      ]
    });

    const aiResponse =
      result.response.candidates?.[0]?.content?.parts?.[0]?.text ||
      "I couldn't generate a response.";

    console.log("AI RESPONSE:", aiResponse);

    return res.json({ response: aiResponse });

  } catch (error) {
    console.error("Chat Error:", error.response?.data || error.message);
    return res.status(500).json({
      error: "AI failed to respond.",
      details: error.message,
    });
  }
};
