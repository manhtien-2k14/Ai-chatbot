# 🤖 AI Chatbot Web Application

> Dự án mã nguồn mở được phát triển bởi **Zweyx** 🇻🇳

Ứng dụng web chat AI hiện đại được xây dựng với Node.js, Express, Socket.io và tích hợp nhiều API AI khác nhau.

## ✨ Tính năng

### 💬 Chat & AI
- **Chat real-time** với Socket.io và typing indicators
- **Tích hợp đa API AI**: OpenAI GPT, Google Gemini, Anthropic Claude
- **Quick Actions** cho các câu hỏi phổ biến
- **Lịch sử chat** được lưu trữ và quản lý
- **Xuất chat** ra file JSON

### 🎨 Giao diện hiện đại
- **Sidebar navigation** với lịch sử chat
- **Dark/Light theme** với auto-detection
- **Gradient backgrounds** và animations mượt mà
- **Modern UI components** với shadows và blur effects
- **Toast notifications** cho feedback

### 📱 Responsive & PWA
- **Mobile-first design** với touch-friendly interface
- **Progressive Web App** (PWA) support
- **Offline capabilities** với Service Worker
- **App-like experience** trên mobile

### ⚙️ Tính năng nâng cao
- **Keyboard shortcuts** (⌘K, ⌘N, ⌘/, etc.)
- **Settings panel** với nhiều tùy chọn
- **Font size adjustment**
- **Sound notifications**
- **Share & Export** functionality

### 🔒 Bảo mật & Performance
- **Rate limiting** và security headers
- **Environment-based configuration**
- **Error handling** và validation
- **Optimized assets** và caching

## 🚀 Cài đặt và Chạy

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Cấu hình API Keys

Sao chép file `.env.example` thành `.env`:

```bash
cp .env.example .env
```

Chỉnh sửa file `.env` và thêm API key của bạn:

```env
# Chọn một trong các API sau:

# OpenAI (Khuyến nghị)
OPENAI_API_KEY=sk-your-openai-api-key-here
AI_PROVIDER=openai

# Hoặc Google Gemini
GOOGLE_API_KEY=your-google-api-key-here
AI_PROVIDER=gemini

# Hoặc Anthropic Claude
ANTHROPIC_API_KEY=your-anthropic-api-key-here
AI_PROVIDER=anthropic
```

### 3. Chạy ứng dụng

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Ứng dụng sẽ chạy tại: `http://localhost:3000`

## 🔑 Lấy API Keys

### OpenAI API Key
1. Truy cập [OpenAI Platform](https://platform.openai.com/)
2. Đăng ký/Đăng nhập tài khoản
3. Vào **API Keys** → **Create new secret key**
4. Sao chép key và dán vào file `.env`

### Google Gemini API Key
1. Truy cập [Google AI Studio](https://makersuite.google.com/)
2. Đăng nhập với Google account
3. Tạo API key mới
4. Sao chép key và dán vào file `.env`

### Anthropic Claude API Key
1. Truy cập [Anthropic Console](https://console.anthropic.com/)
2. Đăng ký tài khoản
3. Tạo API key mới
4. Sao chép key và dán vào file `.env`

## 📁 Cấu trúc dự án

```
zweyx-ai-chatbot/
├── public/                 # Static files
│   ├── css/
│   │   └── style.css      # Styles chính
│   ├── js/
│   │   └── app.js         # JavaScript frontend
│   └── index.html         # Trang chính
├── routes/
│   └── chat.js            # API routes cho chat
├── services/
│   └── aiService.js       # Service tích hợp AI APIs
├── .env                   # Cấu hình môi trường
├── .env.example          # Template cấu hình
├── .gitignore            # Git ignore rules
├── package.json          # Dependencies
├── server.js             # Server chính
└── README.md             # Tài liệu này
```

## ⚙️ Cấu hình

### Biến môi trường (.env)

| Biến | Mô tả | Mặc định |
|------|-------|----------|
| `PORT` | Port server | `3000` |
| `NODE_ENV` | Môi trường | `development` |
| `AI_PROVIDER` | Nhà cung cấp AI | `openai` |
| `AI_TEMPERATURE` | Độ sáng tạo AI | `0.7` |
| `AI_MAX_TOKENS` | Số token tối đa | `1000` |
| `AI_SYSTEM_MESSAGE` | Tin nhắn hệ thống | Tiếng Việt |
| `MAX_MESSAGES_HISTORY` | Lịch sử tối đa | `50` |
| `RATE_LIMIT_WINDOW_MS` | Cửa sổ rate limit | `900000` |
| `RATE_LIMIT_MAX_REQUESTS` | Requests tối đa | `100` |

### Providers hỗ trợ

- `openai` - OpenAI GPT models
- `gemini` - Google Gemini Pro
- `anthropic` - Anthropic Claude

## 🎮 Sử dụng

### Keyboard Shortcuts

- `Ctrl/Cmd + K` - Xóa chat
- `Ctrl/Cmd + ,` - Mở cài đặt
- `Esc` - Đóng modal
- `Enter` - Gửi tin nhắn
- `Shift + Enter` - Xuống dòng

### API Endpoints

#### REST API

- `POST /api/chat/message` - Gửi tin nhắn
- `GET /api/chat/history/:sessionId` - Lấy lịch sử
- `DELETE /api/chat/history/:sessionId` - Xóa lịch sử
- `GET /api/chat/status` - Kiểm tra trạng thái

#### Socket.io Events

**Client → Server:**
- `sendMessage` - Gửi tin nhắn
- `getHistory` - Lấy lịch sử
- `clearHistory` - Xóa lịch sử

**Server → Client:**
- `userMessage` - Tin nhắn user
- `aiMessage` - Phản hồi AI
- `aiTyping` - AI đang gõ
- `error` - Lỗi
- `chatHistory` - Lịch sử chat

## 🔧 Development

### Cài đặt development dependencies

```bash
npm install --save-dev nodemon
```

### Chạy với auto-reload

```bash
npm run dev
```

### Debugging

Bật debug logs:

```bash
DEBUG=* npm run dev
```

## 🚀 Deployment

### Heroku

1. Tạo app Heroku:
```bash
heroku create your-app-name
```

2. Set environment variables:
```bash
heroku config:set OPENAI_API_KEY=your-key
heroku config:set NODE_ENV=production
```

3. Deploy:
```bash
git push heroku main
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

### Vercel/Netlify

Cấu hình cho serverless deployment có sẵn trong `package.json`.

## 🛠️ Troubleshooting

### Lỗi thường gặp

1. **"API key chưa được cấu hình"**
   - Kiểm tra file `.env` có đúng API key
   - Đảm bảo `AI_PROVIDER` khớp với API key

2. **"Mất kết nối"**
   - Kiểm tra network connection
   - Restart server

3. **"Rate limit exceeded"**
   - Đợi một lúc rồi thử lại
   - Kiểm tra cấu hình rate limiting

4. **Giao diện không load**
   - Xóa cache browser
   - Kiểm tra console errors

### Debug mode

```bash
NODE_ENV=development DEBUG=* npm start
```

## 👨‍💻 Tác giả

**Zweyx** - Nhà phát triển Việt Nam 🇻🇳
- 📧 Email: [manhtien2k14@gmail.com](mailto:manhtien2k14@gmail.com)
- 🐙 GitHub: [@manhtien-2k14](https://github.com/manhtien-2k14)
- 🎓 Teky Profile: [teky-379342](https://teky.edu.vn/profile/teky-379342)
- 🎂 Sinh năm: 2014

## 📝 License

MIT License - Dự án mã nguồn mở, tự do sử dụng và phát triển.

```
MIT License

Copyright (c) 2025 Zweyx

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🤝 Contributing

Dự án này hoan nghênh mọi đóng góp từ cộng đồng!

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/TinhNangMoi`)
3. Commit changes (`git commit -m 'Thêm tính năng mới'`)
4. Push to branch (`git push origin feature/TinhNangMoi`)
5. Tạo Pull Request

### Hướng dẫn đóng góp:
- Viết code rõ ràng và có comment
- Tuân thủ coding style hiện tại
- Test kỹ trước khi submit PR
- Viết commit message bằng tiếng Việt hoặc tiếng Anh

## 📞 Hỗ trợ

Nếu gặp vấn đề hoặc có câu hỏi:
- 🐛 Tạo [Issue](https://github.com/manhtien-2k14/ai-chatbot/issues) trên GitHub
- 📧 Gửi email: [manhtien2k14@gmail.com](mailto:manhtien2k14@gmail.com)
- 💬 Thảo luận trong [Discussions](https://github.com/manhtien-2k14/ai-chatbot/discussions)

## 🙏 Acknowledgments

- [OpenAI](https://openai.com/) - GPT API
- [Google](https://ai.google.dev/) - Gemini API
- [Anthropic](https://www.anthropic.com/) - Claude API
- [Socket.io](https://socket.io/) - Real-time communication
- [Express.js](https://expressjs.com/) - Web framework
- [Teky](https://teky.edu.vn/) - Nền tảng giáo dục công nghệ

## ⭐ Ủng hộ dự án

Nếu bạn thấy dự án này hữu ích, hãy:
- ⭐ Star repository trên GitHub
- 🍴 Fork và phát triển thêm
- 📢 Chia sẻ với bạn bè
- 🐛 Báo cáo bug hoặc đề xuất tính năng mới

---

<div align="center">
  <p><strong>Made with ❤️ by Zweyx from Vietnam 🇻🇳</strong></p>
  <p><em>"Coding is not just about solving problems, it's about creating possibilities"</em></p>
</div>