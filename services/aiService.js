/**
 * AI Service - Tích hợp đa API AI
 * 
 * @author Zweyx <manhtien2k14@gmail.com>
 * @year 2025
 * @license MIT
 * @description Service xử lý tích hợp với các API AI khác nhau
 */

const axios = require('axios');
require('dotenv').config();

class AIService {
    constructor() {
        this.provider = process.env.AI_PROVIDER || 'openai';
        this.temperature = parseFloat(process.env.AI_TEMPERATURE) || 0.7;
        this.maxTokens = parseInt(process.env.AI_MAX_TOKENS) || 1000;
        this.systemMessage = process.env.AI_SYSTEM_MESSAGE || 'Bạn là một trợ lý AI thông minh và hữu ích.';
    }

    async generateResponse(userMessage, conversationHistory = []) {
        try {
            switch (this.provider) {
                case 'openai':
                    return await this.callOpenAI(userMessage, conversationHistory);
                case 'gemini':
                    return await this.callGemini(userMessage, conversationHistory);
                case 'anthropic':
                    return await this.callAnthropic(userMessage, conversationHistory);
                default:
                    throw new Error(`Unsupported AI provider: ${this.provider}`);
            }
        } catch (error) {
            console.error('AI Service Error:', error.message);
            
            // Handle specific error types
            if (error.response) {
                const status = error.response.status;
                if (status === 401) {
                    throw new Error('API key không hợp lệ. Vui lòng kiểm tra cấu hình.');
                } else if (status === 429) {
                    throw new Error('Quá nhiều yêu cầu. Vui lòng thử lại sau.');
                } else if (status >= 500) {
                    throw new Error('Dịch vụ AI đang gặp sự cố. Vui lòng thử lại sau.');
                }
            }
            
            throw new Error('Xin lỗi, tôi đang gặp sự cố kỹ thuật. Vui lòng thử lại sau.');
        }
    }

    async callOpenAI(userMessage, conversationHistory) {
        const apiKey = process.env.OPENAI_API_KEY;
        if (!apiKey || apiKey === 'your_openai_api_key_here') {
            throw new Error('OpenAI API key chưa được cấu hình');
        }

        const messages = [
            { role: 'system', content: this.systemMessage },
            ...conversationHistory,
            { role: 'user', content: userMessage }
        ];

        const response = await axios.post(
            'https://api.openai.com/v1/chat/completions',
            {
                model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
                messages: messages,
                temperature: this.temperature,
                max_tokens: this.maxTokens,
                stream: false
            },
            {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        return response.data.choices[0].message.content;
    }

    async callGemini(userMessage, conversationHistory) {
        const apiKey = process.env.GOOGLE_API_KEY;
        if (!apiKey || apiKey === 'your_google_api_key_here') {
            throw new Error('Google API key chưa được cấu hình');
        }

        // Tạo prompt từ lịch sử hội thoại
        let prompt = this.systemMessage + '\n\n';
        conversationHistory.forEach(msg => {
            prompt += `${msg.role === 'user' ? 'Người dùng' : 'AI'}: ${msg.content}\n`;
        });
        prompt += `Người dùng: ${userMessage}\nAI: `;

        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || 'gemini-pro'}:generateContent?key=${apiKey}`,
            {
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }],
                generationConfig: {
                    temperature: this.temperature,
                    maxOutputTokens: this.maxTokens
                }
            },
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        return response.data.candidates[0].content.parts[0].text;
    }

    async callAnthropic(userMessage, conversationHistory) {
        const apiKey = process.env.ANTHROPIC_API_KEY;
        if (!apiKey || apiKey === 'your_anthropic_api_key_here') {
            throw new Error('Anthropic API key chưa được cấu hình');
        }

        // Tạo prompt từ lịch sử hội thoại
        let prompt = `Human: ${this.systemMessage}\n\n`;
        conversationHistory.forEach(msg => {
            if (msg.role === 'user') {
                prompt += `Human: ${msg.content}\n`;
            } else {
                prompt += `Assistant: ${msg.content}\n`;
            }
        });
        prompt += `Human: ${userMessage}\n\nAssistant: `;

        const response = await axios.post(
            'https://api.anthropic.com/v1/messages',
            {
                model: 'claude-3-sonnet-20240229',
                max_tokens: this.maxTokens,
                temperature: this.temperature,
                messages: [
                    { role: 'user', content: prompt }
                ]
            },
            {
                headers: {
                    'x-api-key': apiKey,
                    'Content-Type': 'application/json',
                    'anthropic-version': '2023-06-01'
                }
            }
        );

        return response.data.content[0].text;
    }

    // Làm sạch lịch sử hội thoại để tránh vượt quá giới hạn token
    cleanConversationHistory(history, maxMessages = 10) {
        if (history.length > maxMessages) {
            return history.slice(-maxMessages);
        }
        return history;
    }
}

module.exports = new AIService();