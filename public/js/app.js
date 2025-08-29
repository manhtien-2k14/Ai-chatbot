/**
 * AI Chatbot Frontend Application - Modern UI
 * 
 * @author Zweyx <manhtien2k14@gmail.com>
 * @year 2025
 * @license MIT
 * @description Advanced frontend JavaScript cho AI Chatbot với giao diện hiện đại
 */

class ChatApp {
    constructor() {
        this.socket = null;
        this.sessionId = this.generateSessionId();
        this.isConnected = false;
        this.settings = this.loadSettings();
        this.chatHistory = [];
        this.currentChatId = null;
        
        this.initializeElements();
        this.initializeSocket();
        this.bindEvents();
        this.applySettings();
        this.showLoadingOverlay();
    }

    generateSessionId() {
        return 'session_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    }

    initializeElements() {
        // Main elements
        this.sidebar = document.getElementById('sidebar');
        this.mobileMenuBtn = document.getElementById('mobileMenuBtn');
        this.sidebarToggle = document.getElementById('sidebarToggle');
        this.newChatBtn = document.getElementById('newChatBtn');
        this.historyList = document.getElementById('historyList');
        
        // Chat elements
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.typingIndicator = document.getElementById('typingIndicator');
        this.statusText = document.getElementById('statusText');
        this.charCount = document.getElementById('charCount');
        
        // Header buttons
        this.clearChatBtn = document.getElementById('clearChatBtn');
        this.exportBtn = document.getElementById('exportBtn');
        this.shareBtn = document.getElementById('shareBtn');
        
        // Settings
        this.themeToggle = document.getElementById('themeToggle');
        this.themeSwitch = document.getElementById('themeSwitch');
        this.settingsBtn = document.getElementById('settingsBtn');
        this.aboutBtn = document.getElementById('aboutBtn');
        
        // Modals
        this.settingsModal = document.getElementById('settingsModal');
        this.aboutModal = document.getElementById('aboutModal');
        this.closeSettingsBtn = document.getElementById('closeSettingsBtn');
        this.closeAboutBtn = document.getElementById('closeAboutBtn');
        
        // Settings controls
        this.themeSelect = document.getElementById('themeSelect');
        this.fontSizeSelect = document.getElementById('fontSizeSelect');
        this.soundEnabled = document.getElementById('soundEnabled');
        this.aiProviderSelect = document.getElementById('aiProviderSelect');
        
        // Other elements
        this.toastContainer = document.getElementById('toastContainer');
        this.loadingOverlay = document.getElementById('loadingOverlay');
        this.attachBtn = document.getElementById('attachBtn');
        this.voiceBtn = document.getElementById('voiceBtn');
    }

    initializeSocket() {
        this.socket = io();
        
        this.socket.on('connect', () => {
            this.isConnected = true;
            this.updateConnectionStatus('online', 'Trực tuyến');
            this.hideLoadingOverlay();
            this.showToast('Đã kết nối thành công!', 'success');
            console.log('Connected to server');
        });

        this.socket.on('disconnect', () => {
            this.isConnected = false;
            this.updateConnectionStatus('offline', 'Mất kết nối');
            this.showToast('Mất kết nối với server', 'error');
            console.log('Disconnected from server');
        });

        this.socket.on('userMessage', (data) => {
            this.addMessage('user', data.message, data.timestamp);
        });

        this.socket.on('aiMessage', (data) => {
            this.hideTypingIndicator();
            this.addMessage('ai', data.message, data.timestamp);
            this.playNotificationSound();
        });

        this.socket.on('aiTyping', (isTyping) => {
            if (isTyping) {
                this.showTypingIndicator();
            } else {
                this.hideTypingIndicator();
            }
        });

        this.socket.on('error', (data) => {
            this.hideTypingIndicator();
            this.showToast(data.message, 'error');
        });

        this.socket.on('chatHistory', (data) => {
            this.loadChatHistory(data.history);
        });

        this.socket.on('historyCleared', () => {
            this.clearMessages();
            this.showToast('Đã xóa lịch sử chat', 'success');
        });
    }

    bindEvents() {
        // Mobile menu
        this.mobileMenuBtn?.addEventListener('click', () => this.toggleSidebar());
        this.sidebarToggle?.addEventListener('click', () => this.toggleSidebar());
        
        // New chat
        this.newChatBtn?.addEventListener('click', () => this.startNewChat());
        
        // Send message events
        this.sendBtn?.addEventListener('click', () => this.sendMessage());
        this.messageInput?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Input events
        this.messageInput?.addEventListener('input', () => {
            this.updateCharCount();
            this.toggleSendButton();
            this.autoResize();
        });

        // Header button events
        this.clearChatBtn?.addEventListener('click', () => this.clearChat());
        this.exportBtn?.addEventListener('click', () => this.exportChat());
        this.shareBtn?.addEventListener('click', () => this.shareChat());
        
        // Quick actions
        document.addEventListener('click', (e) => {
            if (e.target.closest('.quick-action')) {
                const prompt = e.target.closest('.quick-action').dataset.prompt;
                if (prompt) {
                    this.messageInput.value = prompt;
                    this.updateCharCount();
                    this.toggleSendButton();
                    this.messageInput.focus();
                }
            }
        });

        // Theme toggle
        this.themeToggle?.addEventListener('click', () => this.toggleTheme());
        this.themeSwitch?.addEventListener('change', () => this.toggleTheme());
        
        // Settings and about
        this.settingsBtn?.addEventListener('click', () => this.openSettings());
        this.aboutBtn?.addEventListener('click', () => this.openAbout());

        // Modal events
        this.closeSettingsBtn?.addEventListener('click', () => this.closeSettings());
        this.closeAboutBtn?.addEventListener('click', () => this.closeAbout());
        
        // Modal overlay clicks
        this.settingsModal?.addEventListener('click', (e) => {
            if (e.target === this.settingsModal) this.closeSettings();
        });
        this.aboutModal?.addEventListener('click', (e) => {
            if (e.target === this.aboutModal) this.closeAbout();
        });

        // Settings controls
        this.themeSelect?.addEventListener('change', () => this.changeTheme());
        this.fontSizeSelect?.addEventListener('change', () => this.changeFontSize());
        this.soundEnabled?.addEventListener('change', () => this.toggleSound());
        this.aiProviderSelect?.addEventListener('change', () => this.changeAIProvider());

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case 'k':
                        e.preventDefault();
                        this.clearChat();
                        break;
                    case 'n':
                        e.preventDefault();
                        this.startNewChat();
                        break;
                    case ',':
                        e.preventDefault();
                        this.openSettings();
                        break;
                    case '/':
                        e.preventDefault();
                        this.messageInput?.focus();
                        break;
                }
            }
            if (e.key === 'Escape') {
                this.closeAllModals();
            }
        });

        // Window events
        window.addEventListener('beforeunload', () => {
            this.saveSettings();
        });

        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // Click outside sidebar on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && 
                this.sidebar?.classList.contains('open') && 
                !this.sidebar.contains(e.target) && 
                !this.mobileMenuBtn?.contains(e.target)) {
                this.closeSidebar();
            }
        });
    }

    // UI Methods
    toggleSidebar() {
        this.sidebar?.classList.toggle('open');
    }

    closeSidebar() {
        this.sidebar?.classList.remove('open');
    }

    showLoadingOverlay() {
        if (this.loadingOverlay) this.loadingOverlay.style.display = 'flex';
    }

    hideLoadingOverlay() {
        if (this.loadingOverlay) this.loadingOverlay.style.display = 'none';
    }

    startNewChat() {
        this.currentChatId = this.generateSessionId();
        this.sessionId = this.currentChatId;
        this.clearMessages();
        this.showWelcomeMessage();
        this.messageInput?.focus();
        this.closeSidebar();
    }

    showWelcomeMessage() {
        const welcomeSection = document.querySelector('.welcome-section');
        if (welcomeSection) {
            welcomeSection.style.display = 'flex';
        }
    }

    hideWelcomeMessage() {
        const welcomeSection = document.querySelector('.welcome-section');
        if (welcomeSection) {
            welcomeSection.style.display = 'none';
        }
    }

    sendMessage() {
        const message = this.messageInput?.value.trim();
        if (!message || !this.isConnected) return;

        this.hideWelcomeMessage();

        this.socket.emit('sendMessage', {
            message: message,
            sessionId: this.sessionId
        });

        this.messageInput.value = '';
        this.updateCharCount();
        this.toggleSendButton();
        this.autoResize();
        this.messageInput?.focus();
    }

    addMessage(type, content, timestamp) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = type === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';

        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';
        
        const messageContent = document.createElement('div');
        messageContent.innerHTML = this.formatMessageContent(content);
        
        const timeDiv = document.createElement('div');
        timeDiv.className = 'message-time';
        timeDiv.textContent = this.formatTime(timestamp);

        bubble.appendChild(messageContent);
        bubble.appendChild(timeDiv);
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(bubble);

        this.chatMessages?.appendChild(messageDiv);
        this.scrollToBottom();
    }

    formatMessageContent(content) {
        // Basic markdown-like formatting
        return content
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/\n/g, '<br>');
    }

    showTypingIndicator() {
        if (this.typingIndicator) this.typingIndicator.style.display = 'flex';
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        if (this.typingIndicator) this.typingIndicator.style.display = 'none';
    }

    updateConnectionStatus(status, text) {
        this.statusText.textContent = text;
        const indicator = document.querySelector('.status-indicator');
        if (indicator) {
            indicator.className = `status-indicator ${status}`;
        }
    }

    updateCharCount() {
        const count = this.messageInput?.value.length || 0;
        if (this.charCount) {
            this.charCount.textContent = count;
        }
    }

    toggleSendButton() {
        const hasText = this.messageInput?.value.trim().length > 0;
        if (this.sendBtn) {
            this.sendBtn.disabled = !hasText || !this.isConnected;
        }
    }

    autoResize() {
        if (this.messageInput) {
            this.messageInput.style.height = 'auto';
            this.messageInput.style.height = Math.min(this.messageInput.scrollHeight, 120) + 'px';
        }
    }

    scrollToBottom() {
        setTimeout(() => {
            if (this.chatMessages) {
                this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
            }
        }, 100);
    }

    clearChat() {
        if (confirm('Bạn có chắc muốn xóa toàn bộ cuộc trò chuyện này?')) {
            this.socket?.emit('clearHistory', { sessionId: this.sessionId });
        }
    }

    clearMessages() {
        const messages = this.chatMessages?.querySelectorAll('.message');
        messages?.forEach(msg => msg.remove());
        this.showWelcomeMessage();
    }

    exportChat() {
        const messages = Array.from(this.chatMessages?.querySelectorAll('.message') || []);
        const chatData = messages.map(msg => {
            const isUser = msg.classList.contains('user');
            const content = msg.querySelector('.message-bubble').textContent.trim();
            const time = msg.querySelector('.message-time').textContent;
            return {
                type: isUser ? 'user' : 'ai',
                content: content.replace(time, '').trim(),
                timestamp: time
            };
        });

        const dataStr = JSON.stringify(chatData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `chat-export-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
        this.showToast('Đã xuất cuộc trò chuyện!', 'success');
    }

    shareChat() {
        if (navigator.share) {
            navigator.share({
                title: 'AI Chatbot - Zweyx',
                text: 'Hãy thử AI Chatbot tuyệt vời này!',
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            this.showToast('Đã sao chép link!', 'success');
        }
    }

    // Theme and Settings
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(newTheme);
        this.settings.theme = newTheme;
        this.saveSettings();
    }

    openSettings() {
        if (this.settingsModal) this.settingsModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeSettings() {
        if (this.settingsModal) this.settingsModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        this.saveSettings();
    }

    openAbout() {
        if (this.aboutModal) this.aboutModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeAbout() {
        if (this.aboutModal) this.aboutModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    closeAllModals() {
        this.closeSettings();
        this.closeAbout();
    }

    changeTheme() {
        const theme = this.themeSelect?.value;
        if (theme) {
            this.settings.theme = theme;
            this.applyTheme(theme);
        }
    }

    changeFontSize() {
        const fontSize = this.fontSizeSelect?.value;
        if (fontSize) {
            this.settings.fontSize = fontSize;
            this.applyFontSize(fontSize);
        }
    }

    toggleSound() {
        this.settings.soundEnabled = this.soundEnabled?.checked || false;
    }

    changeAIProvider() {
        const provider = this.aiProviderSelect?.value;
        if (provider) {
            this.settings.aiProvider = provider;
            this.showToast(`Đã chuyển sang ${provider}`, 'success');
        }
    }

    applySettings() {
        if (this.themeSelect) this.themeSelect.value = this.settings.theme;
        if (this.fontSizeSelect) this.fontSizeSelect.value = this.settings.fontSize;
        if (this.soundEnabled) this.soundEnabled.checked = this.settings.soundEnabled;
        if (this.aiProviderSelect) this.aiProviderSelect.value = this.settings.aiProvider;
        
        this.applyTheme(this.settings.theme);
        this.applyFontSize(this.settings.fontSize);
        
        // Update theme switch
        if (this.themeSwitch) {
            this.themeSwitch.checked = this.settings.theme === 'dark';
        }
    }

    applyTheme(theme) {
        if (theme === 'auto') {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
        } else {
            document.documentElement.setAttribute('data-theme', theme);
        }
    }

    applyFontSize(fontSize) {
        document.body.className = document.body.className.replace(/font-\w+/g, '');
        document.body.classList.add(`font-${fontSize}`);
    }

    loadSettings() {
        const defaultSettings = {
            theme: 'light',
            fontSize: 'medium',
            soundEnabled: true,
            aiProvider: 'openai'
        };

        try {
            const saved = localStorage.getItem('chatSettings');
            return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
        } catch (error) {
            console.error('Error loading settings:', error);
            return defaultSettings;
        }
    }

    saveSettings() {
        try {
            localStorage.setItem('chatSettings', JSON.stringify(this.settings));
        } catch (error) {
            console.error('Error saving settings:', error);
        }
    }

    // Toast Notifications
    showToast(message, type = 'info', duration = 5000) {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = this.getToastIcon(type);
        toast.innerHTML = `
            <i class="${icon}"></i>
            <span>${message}</span>
        `;
        
        this.toastContainer?.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, duration);
    }

    getToastIcon(type) {
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };
        return icons[type] || icons.info;
    }

    playNotificationSound() {
        if (!this.settings.soundEnabled) return;
        
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.2);
        } catch (error) {
            console.log('Could not play notification sound:', error);
        }
    }

    formatTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;
        
        if (diff < 60000) { // < 1 phút
            return 'Vừa xong';
        } else if (diff < 3600000) { // < 1 giờ
            const minutes = Math.floor(diff / 60000);
            return `${minutes} phút trước`;
        } else if (date.toDateString() === now.toDateString()) { // Cùng ngày
            return date.toLocaleTimeString('vi-VN', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });
        } else {
            return date.toLocaleDateString('vi-VN', { 
                day: '2-digit', 
                month: '2-digit',
                hour: '2-digit', 
                minute: '2-digit' 
            });
        }
    }

    loadChatHistory(history) {
        this.clearMessages();
        if (history.length === 0) {
            this.showWelcomeMessage();
            return;
        }
        
        this.hideWelcomeMessage();
        history.forEach(msg => {
            if (msg.role === 'user') {
                this.addMessage('user', msg.content, new Date().toISOString());
            } else if (msg.role === 'assistant') {
                this.addMessage('ai', msg.content, new Date().toISOString());
            }
        });
    }

    handleResize() {
        if (window.innerWidth > 768) {
            this.closeSidebar();
        }
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.chatApp = new ChatApp();
});

// Handle theme auto-detection
if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addListener(() => {
        if (window.chatApp && window.chatApp.settings.theme === 'auto') {
            window.chatApp.applyTheme('auto');
        }
    });
}

// Service Worker Registration (for PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}