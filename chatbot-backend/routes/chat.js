const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const { validateApiKey } = require('../middleware/auth');

// Apply API key validation to chat endpoint
router.post('/', validateApiKey, chatController.handleChat);

module.exports = router;
