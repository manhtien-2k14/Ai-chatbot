#!/bin/bash

echo "🤖 AI Chatbot - Zweyx Open Source Project"
echo "==========================================="
echo "👨‍💻 Phát triển bởi: Zweyx (manhtien2k14@gmail.com)"
echo "🐙 GitHub: https://github.com/manhtien-2k14"
echo "📄 License: MIT"
echo "📅 Year: 2025"
echo "==========================================="

# Kiểm tra Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js chưa được cài đặt!"
    echo "Vui lòng cài đặt Node.js từ: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Kiểm tra npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm chưa được cài đặt!"
    exit 1
fi

echo "✅ npm version: $(npm --version)"

# Kiểm tra file .env
if [ ! -f ".env" ]; then
    echo "⚠️  File .env chưa tồn tại!"
    echo "📋 Sao chép từ .env.example..."
    cp .env.example .env
    echo "✅ Đã tạo file .env"
    echo ""
    echo "🔑 QUAN TRỌNG: Vui lòng chỉnh sửa file .env và thêm API key của bạn!"
    echo "   - OpenAI: https://platform.openai.com/api-keys"
    echo "   - Google Gemini: https://makersuite.google.com/"
    echo "   - Anthropic: https://console.anthropic.com/"
    echo ""
    read -p "Nhấn Enter sau khi đã cấu hình API key..."
fi

# Kiểm tra node_modules
if [ ! -d "node_modules" ]; then
    echo "📦 Cài đặt dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Lỗi khi cài đặt dependencies!"
        exit 1
    fi
    echo "✅ Đã cài đặt dependencies"
fi

# Kiểm tra API key trong .env
if grep -q "your_.*_api_key_here" .env; then
    echo "⚠️  Cảnh báo: API key chưa được cấu hình trong file .env"
    echo "Ứng dụng có thể không hoạt động đúng!"
    echo ""
fi

echo ""
echo "🚀 Khởi động server..."
echo "📱 Ứng dụng sẽ chạy tại: http://localhost:3000"
echo "🛑 Nhấn Ctrl+C để dừng server"
echo ""

# Khởi động server
if [ "$1" = "dev" ]; then
    echo "🔧 Chế độ development (auto-reload)"
    npm run dev
else
    echo "🏭 Chế độ production"
    npm start
fi