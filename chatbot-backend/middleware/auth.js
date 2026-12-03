const validateApiKey = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    const configuredApiKey = process.env.CHATBOT_API_KEY;

    if (!configuredApiKey) {
        console.warn('CHATBOT_API_KEY is not set in environment variables');
        return next(); // Skip validation if not configured (dev mode warning)
    }

    if (!apiKey || apiKey !== configuredApiKey) {
        return res.status(401).json({ error: 'Unauthorized: Invalid API Key' });
    }

    next();
};

module.exports = { validateApiKey };
