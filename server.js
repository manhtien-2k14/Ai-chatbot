/**
 * AI Chatbot Server
 * 
 * @author Zweyx <manhtien2k14@gmail.com>
 * @year 2025
 * @license MIT
 * @description Server chính cho ứng dụng AI Chatbot
 */

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const chatRoutes = require('./routes/chat');
const aiService = require('./services/aiService');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Middleware bảo mật
app.use(helmet({
    contentSecurityPolicy: false // Tắt CSP để cho phép inline scripts
}));

// CORS
app.use(cors());

// Rate limiting
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 phút
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // giới hạn 100 requests mỗi windowMs
    message: {
        success: false,
        error: 'Quá nhiều yêu cầu, vui lòng thử lại sau.'
    }
});
app.use('/api/', limiter);

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/chat', chatRoutes);

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Lưu trữ lịch sử hội thoại cho Socket.IO
const socketConversations = new Map();

// Socket.IO connection handling
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Xử lý tin nhắn từ client
    socket.on('sendMessage', async (data) => {
        try {
            const { message, sessionId } = data;

            if (!message || !message.trim()) {
                socket.emit('error', { message: 'Tin nhắn không được để trống' });
                return;
            }

            // Phát tin nhắn của user
            socket.emit('userMessage', {
                message: message,
                timestamp: new Date().toISOString()
            });

            // Lấy lịch sử hội thoại
            const history = socketConversations.get(sessionId) || [];
            const cleanHistory = aiService.cleanConversationHistory(history, 10);

            // Hiển thị typing indicator
            socket.emit('aiTyping', true);

            // Gọi AI service
            const aiResponse = await aiService.generateResponse(message, cleanHistory);

            // Tắt typing indicator
            socket.emit('aiTyping', false);

            // Phát phản hồi của AI
            socket.emit('aiMessage', {
                message: aiResponse,
                timestamp: new Date().toISOString()
            });

            // Cập nhật lịch sử hội thoại
            const updatedHistory = [
                ...cleanHistory,
                { role: 'user', content: message },
                { role: 'assistant', content: aiResponse }
            ];
            
            socketConversations.set(sessionId, updatedHistory);

        } catch (error) {
            console.error('Socket Message Error:', error);
            socket.emit('aiTyping', false);
            socket.emit('error', { 
                message: error.message || 'Đã xảy ra lỗi khi xử lý tin nhắn' 
            });
        }
    });

    // Xử lý yêu cầu lấy lịch sử
    socket.on('getHistory', (data) => {
        const { sessionId } = data;
        const history = socketConversations.get(sessionId) || [];
        socket.emit('chatHistory', { history });
    });

    // Xử lý yêu cầu xóa lịch sử
    socket.on('clearHistory', (data) => {
        const { sessionId } = data;
        socketConversations.delete(sessionId);
        socket.emit('historyCleared');
    });

    // Xử lý disconnect
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        error: 'Đã xảy ra lỗi server'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Không tìm thấy trang'
    });
});

// Validate environment
let PORT = parseInt(process.env.PORT) || 3000;
if (isNaN(PORT) || PORT < 1 || PORT > 65535) {
    console.error('❌ Invalid PORT value. Using default port 3000.');
    PORT = 3000;
}

server.listen(PORT, () => {
    console.log('\n' + '='.repeat(50));
    console.log('🤖 AI Chatbot - Zweyx Open Source Project');
    console.log('='.repeat(50));
    console.log(`🚀 Server đang chạy tại: http://localhost:${PORT}`);
    console.log(`🤖 AI Provider: ${process.env.AI_PROVIDER || 'openai'}`);
    console.log(`📝 Môi trường: ${process.env.NODE_ENV || 'development'}`);
    console.log(`👨‍💻 Phát triển bởi: Zweyx (manhtien2k14@gmail.com)`);
    console.log(`🐙 GitHub: https://github.com/manhtien-2k14`);
    console.log(`📄 License: MIT`);
    console.log(`📅 Year: 2025`);
    console.log('='.repeat(50) + '\n');
});