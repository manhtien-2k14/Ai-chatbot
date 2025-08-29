# 📝 Changelog

Tất cả các thay đổi đáng chú ý của dự án AI Chatbot sẽ được ghi lại trong file này.

Format dựa trên [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
và dự án này tuân thủ [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- 🎤 Voice chat integration
- 📱 Mobile app version
- 🌐 Multi-language support
- 📊 Analytics dashboard
- 🔐 User authentication system

## [1.0.0] - 2025-08-29

### 🎉 Initial Release

#### Added
- ✨ **Core Features**
  - Real-time chat với Socket.io
  - Multi-provider AI integration (OpenAI, Google Gemini, Anthropic Claude)
  - Responsive web interface
  - Dark/Light theme support
  - Conversation history management
  - Typing indicators
  - Character count và message validation

- 🎨 **User Interface**
  - Modern, clean design với Inter font
  - Mobile-responsive layout
  - Customizable font sizes (small, medium, large)
  - Settings modal với theme preferences
  - Toast notifications cho errors
  - Keyboard shortcuts support
  - Smooth animations và transitions

- 🔧 **Technical Features**
  - Express.js server với middleware stack
  - Rate limiting để prevent abuse
  - CORS và Helmet security
  - Environment-based configuration
  - Error handling và logging
  - Auto-resizing textarea
  - Session-based conversation storage

- 📱 **Accessibility & UX**
  - Keyboard navigation support
  - Screen reader friendly
  - Touch-friendly mobile interface
  - Sound notifications (có thể tắt)
  - Intuitive user experience
  - Vietnamese language support

- 🛠️ **Developer Experience**
  - Comprehensive documentation
  - Easy setup với start.sh script
  - Environment configuration với .env
  - Modular code structure
  - Clear API endpoints
  - Development và production modes

- 📚 **Documentation**
  - Detailed README với setup instructions
  - API documentation
  - Contributing guidelines
  - License information
  - Code examples và usage guides

#### Technical Stack
- **Backend**: Node.js, Express.js, Socket.io
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **AI Integration**: OpenAI GPT, Google Gemini, Anthropic Claude
- **Security**: Helmet, CORS, Rate Limiting
- **Styling**: CSS Variables, Flexbox, Grid
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter)

#### File Structure
```
ai-chatbot/
├── public/
│   ├── css/style.css
│   ├── js/app.js
│   └── index.html
├── routes/chat.js
├── services/aiService.js
├── server.js
├── config.js
├── package.json
├── .env.example
└── documentation files
```

#### Configuration Options
- Multiple AI providers support
- Customizable rate limiting
- Environment-specific settings
- Security configurations
- Chat behavior settings

#### Author Information
- **Developer**: Zweyx (Mạnh Tiến)
- **Birth Year**: 2014
- **Nationality**: Vietnam 🇻🇳
- **Email**: manhtien2k14@gmail.com
- **GitHub**: [@manhtien-2k14](https://github.com/manhtien-2k14)
- **Teky Profile**: [teky-379342](https://teky.edu.vn/profile/teky-379342)

#### License
- MIT License - Open source project
- Free to use, modify, and distribute
- Commercial use allowed

---

## 📋 Version Format

Dự án sử dụng [Semantic Versioning](https://semver.org/):
- **MAJOR**: Breaking changes
- **MINOR**: New features (backward compatible)
- **PATCH**: Bug fixes (backward compatible)

## 🏷️ Types of Changes

- `Added` - Tính năng mới
- `Changed` - Thay đổi trong tính năng hiện có
- `Deprecated` - Tính năng sẽ bị loại bỏ
- `Removed` - Tính năng đã bị loại bỏ
- `Fixed` - Bug fixes
- `Security` - Cập nhật bảo mật

## 🔗 Links

- [Repository](https://github.com/manhtien-2k14/ai-chatbot)
- [Issues](https://github.com/manhtien-2k14/ai-chatbot/issues)
- [Discussions](https://github.com/manhtien-2k14/ai-chatbot/discussions)
- [Releases](https://github.com/manhtien-2k14/ai-chatbot/releases)

---

<div align="center">
  <p><strong>Made with ❤️ by Zweyx from Vietnam 🇻🇳</strong></p>
</div>