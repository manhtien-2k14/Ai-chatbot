# 🤝 Contributing to AI Chatbot

> **Project Year:** 2025 🎆

Cảm ơn bạn đã quan tâm đến việc đóng góp cho dự án AI Chatbot của Zweyx! Chúng tôi hoan nghênh mọi đóng góp từ cộng đồng.

## 📋 Mục lục

- [Code of Conduct](#-code-of-conduct)
- [Cách đóng góp](#-cách-đóng-góp)
- [Báo cáo bugs](#-báo-cáo-bugs)
- [Đề xuất tính năng](#-đề-xuất-tính-năng)
- [Pull Requests](#-pull-requests)
- [Coding Standards](#-coding-standards)
- [Development Setup](#-development-setup)
- [Testing](#-testing)
- [Documentation](#-documentation)

## 📜 Code of Conduct

Dự án này tuân thủ [Contributor Covenant Code of Conduct](https://www.contributor-covenant.org/). Bằng cách tham gia, bạn đồng ý tuân thủ các quy tắc này.

### Nguyên tắc cơ bản:
- 🤝 Tôn trọng lẫn nhau
- 💬 Giao tiếp lịch sự và xây dựng
- 🌍 Chào đón mọi người từ mọi background
- 🎯 Tập trung vào những gì tốt nhất cho cộng đồng
- 🚫 Không chấp nhận hành vi quấy rối

## 🚀 Cách đóng góp

### 1. Fork Repository
```bash
# Fork repository trên GitHub
# Clone fork của bạn
git clone https://github.com/your-username/ai-chatbot.git
cd ai-chatbot

# Thêm upstream remote
git remote add upstream https://github.com/manhtien-2k14/ai-chatbot.git
```

### 2. Tạo Branch mới
```bash
# Tạo branch từ main
git checkout -b feature/ten-tinh-nang-moi

# Hoặc cho bug fix
git checkout -b fix/ten-bug-can-sua
```

### 3. Thực hiện thay đổi
- Viết code theo [Coding Standards](#-coding-standards)
- Thêm tests nếu cần thiết
- Cập nhật documentation
- Commit với message rõ ràng

### 4. Push và tạo Pull Request
```bash
git push origin feature/ten-tinh-nang-moi
```

## 🐛 Báo cáo bugs

Trước khi báo cáo bug, hãy:
1. Kiểm tra [Issues](https://github.com/manhtien-2k14/ai-chatbot/issues) xem bug đã được báo cáo chưa
2. Đảm bảo bạn đang sử dụng phiên bản mới nhất

### Template báo cáo bug:
```markdown
**Mô tả bug**
Mô tả ngắn gọn về bug.

**Cách tái hiện**
1. Vào '...'
2. Click vào '....'
3. Scroll xuống '....'
4. Thấy lỗi

**Kết quả mong đợi**
Mô tả những gì bạn mong đợi sẽ xảy ra.

**Kết quả thực tế**
Mô tả những gì thực sự xảy ra.

**Screenshots**
Nếu có, thêm screenshots để giải thích vấn đề.

**Môi trường:**
- OS: [e.g. Windows 10, macOS, Ubuntu]
- Browser: [e.g. Chrome, Firefox, Safari]
- Node.js version: [e.g. 18.17.0]
- Project version: [e.g. 1.0.0]

**Thông tin bổ sung**
Thêm bất kỳ thông tin nào khác về vấn đề.
```

## 💡 Đề xuất tính năng

Chúng tôi hoan nghênh ý tưởng mới! Trước khi đề xuất:
1. Kiểm tra [Issues](https://github.com/manhtien-2k14/ai-chatbot/issues) xem tính năng đã được đề xuất chưa
2. Thảo luận trong [Discussions](https://github.com/manhtien-2k14/ai-chatbot/discussions)

### Template đề xuất tính năng:
```markdown
**Tính năng đề xuất**
Mô tả ngắn gọn về tính năng.

**Vấn đề cần giải quyết**
Mô tả vấn đề mà tính năng này sẽ giải quyết.

**Giải pháp đề xuất**
Mô tả chi tiết về cách bạn muốn tính năng hoạt động.

**Giải pháp thay thế**
Mô tả các giải pháp thay thế khác bạn đã cân nhắc.

**Thông tin bổ sung**
Thêm bất kỳ thông tin nào khác về đề xuất.
```

## 🔄 Pull Requests

### Quy trình PR:
1. **Đảm bảo PR của bạn:**
   - Có mô tả rõ ràng về thay đổi
   - Link đến issue liên quan (nếu có)
   - Bao gồm tests (nếu cần)
   - Cập nhật documentation
   - Tuân thủ coding standards

2. **PR Template:**
```markdown
## Mô tả
Mô tả ngắn gọn về thay đổi.

## Loại thay đổi
- [ ] Bug fix (non-breaking change)
- [ ] New feature (non-breaking change)
- [ ] Breaking change
- [ ] Documentation update

## Checklist
- [ ] Code tuân thủ style guidelines
- [ ] Đã self-review code
- [ ] Đã comment code ở những chỗ khó hiểu
- [ ] Đã cập nhật documentation
- [ ] Thay đổi không tạo ra warnings mới
- [ ] Đã thêm tests
- [ ] Tests mới và cũ đều pass

## Testing
Mô tả cách bạn đã test thay đổi.

## Screenshots (nếu có)
Thêm screenshots nếu có thay đổi UI.
```

### Review Process:
1. Maintainer sẽ review PR trong vòng 48h
2. Feedback sẽ được cung cấp nếu cần thay đổi
3. PR sẽ được merge sau khi approved

## 📝 Coding Standards

### JavaScript/Node.js:
```javascript
// Sử dụng const/let thay vì var
const apiKey = process.env.API_KEY;
let userMessage = '';

// Function naming: camelCase
function generateResponse(message) {
    // Code here
}

// Class naming: PascalCase
class AIService {
    constructor() {
        // Code here
    }
}

// Constants: UPPER_SNAKE_CASE
const MAX_TOKENS = 1000;
const API_BASE_URL = 'https://api.example.com';
```

### CSS:
```css
/* BEM methodology */
.chat-container {
    /* Block */
}

.chat-container__message {
    /* Element */
}

.chat-container__message--sent {
    /* Modifier */
}

/* CSS Variables */
:root {
    --primary-color: #2563eb;
    --text-color: #1e293b;
}
```

### Commit Messages:
```bash
# Format: type(scope): description

feat(chat): thêm tính năng voice message
fix(api): sửa lỗi rate limiting
docs(readme): cập nhật hướng dẫn cài đặt
style(css): cải thiện responsive design
refactor(server): tối ưu hóa socket handling
test(api): thêm unit tests cho AI service
```

### File Structure:
```
src/
├── components/     # React components (future)
├── services/      # Business logic
├── routes/        # API routes
├── utils/         # Utility functions
├── config/        # Configuration files
└── tests/         # Test files
```

## 🛠️ Development Setup

### Prerequisites:
- Node.js 16+ 
- npm hoặc yarn
- Git

### Setup:
```bash
# Clone repository
git clone https://github.com/manhtien-2k14/ai-chatbot.git
cd ai-chatbot

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env với API keys của bạn
# Chạy development server
npm run dev
```

### Environment Variables:
```env
# Required
OPENAI_API_KEY=your_key_here
AI_PROVIDER=openai

# Optional
PORT=3000
NODE_ENV=development
AI_TEMPERATURE=0.7
```

## 🧪 Testing

### Chạy tests:
```bash
# Chạy tất cả tests
npm test

# Chạy tests với coverage
npm run test:coverage

# Chạy tests trong watch mode
npm run test:watch
```

### Viết tests:
```javascript
// tests/services/aiService.test.js
const aiService = require('../../services/aiService');

describe('AIService', () => {
    test('should generate response', async () => {
        const response = await aiService.generateResponse('Hello');
        expect(response).toBeDefined();
        expect(typeof response).toBe('string');
    });
});
```

## 📚 Documentation

### Cập nhật Documentation:
- README.md cho thông tin tổng quan
- API.md cho API documentation
- CHANGELOG.md cho thay đổi phiên bản
- Comments trong code cho logic phức tạp

### JSDoc cho functions:
```javascript
/**
 * Generates AI response for user message
 * @param {string} userMessage - The user's input message
 * @param {Array} conversationHistory - Previous conversation context
 * @returns {Promise<string>} AI generated response
 * @throws {Error} When API call fails
 */
async function generateResponse(userMessage, conversationHistory = []) {
    // Implementation
}
```

## 🎯 Areas for Contribution

### High Priority:
- 🐛 Bug fixes
- 📱 Mobile responsiveness improvements
- 🔒 Security enhancements
- ⚡ Performance optimizations

### Medium Priority:
- 🎨 UI/UX improvements
- 🌐 Internationalization (i18n)
- 📊 Analytics integration
- 🔊 Voice chat features

### Low Priority:
- 🎮 Fun features
- 🎨 Themes and customization
- 📱 Mobile app version
- 🤖 Additional AI providers

## 📞 Liên hệ

Nếu có câu hỏi về contributing:
- 📧 Email: [manhtien2k14@gmail.com](mailto:manhtien2k14@gmail.com)
- 💬 GitHub Discussions: [Join Discussion](https://github.com/manhtien-2k14/ai-chatbot/discussions)
- 🐛 Issues: [Create Issue](https://github.com/manhtien-2k14/ai-chatbot/issues)

## 🙏 Cảm ơn

Cảm ơn bạn đã dành thời gian đóng góp cho dự án! Mọi đóng góp, dù lớn hay nhỏ, đều được trân trọng.

---

<div align="center">
  <p><strong>Happy Coding! 🚀</strong></p>
  <p><em>Made with ❤️ by Zweyx and the community</em></p>
</div>