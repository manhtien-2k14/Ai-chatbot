/**
 * AI Chatbot Configuration
 * 
 * @author Zweyx <manhtien2k14@gmail.com>
 * @description Cấu hình tổng thể cho ứng dụng AI Chatbot
 * @license MIT
 * @version 1.0.0
 * @year 2025
 */

require('dotenv').config();

const config = {
    // Server Configuration
    server: {
        port: process.env.PORT || 3000,
        host: process.env.HOST || 'localhost',
        environment: process.env.NODE_ENV || 'development'
    },

    // AI Configuration
    ai: {
        provider: process.env.AI_PROVIDER || 'openai',
        temperature: parseFloat(process.env.AI_TEMPERATURE) || 0.7,
        maxTokens: parseInt(process.env.AI_MAX_TOKENS) || 1000,
        systemMessage: process.env.AI_SYSTEM_MESSAGE || 'Bạn là một trợ lý AI thông minh và hữu ích. Hãy trả lời bằng tiếng Việt một cách tự nhiên và thân thiện.',
        
        // Provider specific configs
        openai: {
            apiKey: process.env.OPENAI_API_KEY,
            model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
            baseURL: process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1'
        },
        
        gemini: {
            apiKey: process.env.GOOGLE_API_KEY,
            model: process.env.GEMINI_MODEL || 'gemini-pro',
            baseURL: process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com/v1beta'
        },
        
        anthropic: {
            apiKey: process.env.ANTHROPIC_API_KEY,
            model: process.env.ANTHROPIC_MODEL || 'claude-3-sonnet-20240229',
            baseURL: process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com/v1'
        }
    },

    // Chat Configuration
    chat: {
        maxMessagesHistory: parseInt(process.env.MAX_MESSAGES_HISTORY) || 50,
        sessionTimeout: parseInt(process.env.SESSION_TIMEOUT) || 3600000, // 1 hour
        maxMessageLength: parseInt(process.env.MAX_MESSAGE_LENGTH) || 2000
    },

    // Rate Limiting
    rateLimit: {
        windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000, // 15 minutes
        maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
        skipSuccessfulRequests: process.env.RATE_LIMIT_SKIP_SUCCESS === 'true'
    },

    // Security
    security: {
        corsOrigin: process.env.CORS_ORIGIN || '*',
        helmetEnabled: process.env.HELMET_ENABLED !== 'false',
        trustProxy: process.env.TRUST_PROXY === 'true'
    },

    // Logging
    logging: {
        level: process.env.LOG_LEVEL || 'info',
        format: process.env.LOG_FORMAT || 'combined',
        file: process.env.LOG_FILE || null
    },

    // Database (for future use)
    database: {
        url: process.env.DATABASE_URL || null,
        type: process.env.DB_TYPE || 'memory', // memory, mongodb, postgresql
        options: {
            maxConnections: parseInt(process.env.DB_MAX_CONNECTIONS) || 10,
            timeout: parseInt(process.env.DB_TIMEOUT) || 30000
        }
    },

    // Redis (for session storage)
    redis: {
        url: process.env.REDIS_URL || null,
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT) || 6379,
        password: process.env.REDIS_PASSWORD || null,
        db: parseInt(process.env.REDIS_DB) || 0
    },

    // Features
    features: {
        socketIO: process.env.ENABLE_SOCKET_IO !== 'false',
        restAPI: process.env.ENABLE_REST_API !== 'false',
        fileUpload: process.env.ENABLE_FILE_UPLOAD === 'true',
        voiceChat: process.env.ENABLE_VOICE_CHAT === 'true',
        analytics: process.env.ENABLE_ANALYTICS === 'true'
    }
};

// Validation
function validateConfig() {
    const errors = [];

    // Check AI provider configuration
    if (!config.ai[config.ai.provider]?.apiKey || 
        config.ai[config.ai.provider].apiKey.includes('your_') ||
        config.ai[config.ai.provider].apiKey.includes('_here')) {
        errors.push(`API key for ${config.ai.provider} is not configured properly`);
    }

    // Check port
    if (isNaN(config.server.port) || config.server.port < 1 || config.server.port > 65535) {
        errors.push('Invalid port number');
    }

    // Check temperature
    if (config.ai.temperature < 0 || config.ai.temperature > 2) {
        errors.push('AI temperature must be between 0 and 2');
    }

    // Check max tokens
    if (config.ai.maxTokens < 1 || config.ai.maxTokens > 4000) {
        errors.push('AI max tokens must be between 1 and 4000');
    }

    return errors;
}

// Environment specific overrides
if (config.server.environment === 'production') {
    // Production overrides
    config.logging.level = 'warn';
    config.security.corsOrigin = process.env.CORS_ORIGIN || 'https://yourdomain.com';
    config.features.analytics = true;
} else if (config.server.environment === 'development') {
    // Development overrides
    config.logging.level = 'debug';
    config.security.corsOrigin = '*';
    config.features.analytics = false;
}

// Validate configuration
const configErrors = validateConfig();
if (configErrors.length > 0) {
    console.error('❌ Configuration errors:');
    configErrors.forEach(error => console.error(`   - ${error}`));
    
    if (config.server.environment === 'production') {
        process.exit(1);
    } else {
        console.warn('⚠️  Continuing in development mode with configuration warnings');
    }
}

module.exports = config;