/**
 * Chat Routes - API endpoints cho chat
 * 
 * @author Zweyx <manhtien2k14@gmail.com>
 * @year 2025
 * @license MIT
 * @description Routes xử lý các API endpoints cho chat
 */

const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

// Lưu trữ lịch sử hội thoại tạm thời (trong production nên dùng database)
const conversationHistory = new Map();

// API endpoint để gửi tin nhắn
router.post('/message', async (req, res) => {
    try {
        const { message, sessionId } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                success: false,
                error: 'Tin nhắn không được để trống'
            });
        }

        // Lấy lịch sử hội thoại của session
        const history = conversationHistory.get(sessionId) || [];
        
        // Làm sạch lịch sử nếu quá dài
        const cleanHistory = aiService.cleanConversationHistory(history, 10);

        // Gọi AI service
        const aiResponse = await aiService.generateResponse(message, cleanHistory);

        // Cập nhật lịch sử hội thoại
        const updatedHistory = [
            ...cleanHistory,
            { role: 'user', content: message },
            { role: 'assistant', content: aiResponse }
        ];
        
        conversationHistory.set(sessionId, updatedHistory);

        res.json({
            success: true,
            data: {
                userMessage: message,
                aiResponse: aiResponse,
                timestamp: new Date().toISOString()
            }
        });

    } catch (error) {
        console.error('Chat Error:', error);
        res.status(500).json({
            success: false,
            error: error.message || 'Đã xảy ra lỗi khi xử lý tin nhắn'
        });
    }
});

// API endpoint để lấy lịch sử hội thoại
router.get('/history/:sessionId', (req, res) => {
    try {
        const { sessionId } = req.params;
        const history = conversationHistory.get(sessionId) || [];
        
        res.json({
            success: true,
            data: history
        });
    } catch (error) {
        console.error('History Error:', error);
        res.status(500).json({
            success: false,
            error: 'Không thể lấy lịch sử hội thoại'
        });
    }
});

// API endpoint để xóa lịch sử hội thoại
router.delete('/history/:sessionId', (req, res) => {
    try {
        const { sessionId } = req.params;
        conversationHistory.delete(sessionId);
        
        res.json({
            success: true,
            message: 'Đã xóa lịch sử hội thoại'
        });
    } catch (error) {
        console.error('Clear History Error:', error);
        res.status(500).json({
            success: false,
            error: 'Không thể xóa lịch sử hội thoại'
        });
    }
});

// API endpoint để kiểm tra trạng thái
router.get('/status', (req, res) => {
    res.json({
        success: true,
        data: {
            status: 'online',
            provider: process.env.AI_PROVIDER || 'openai',
            timestamp: new Date().toISOString()
        }
    });
});

module.exports = router;