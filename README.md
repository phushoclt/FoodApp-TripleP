# FoodApp - Ứng dụng đặt đồ ăn online

Ứng dụng web đặt đồ ăn được xây dựng với Next.js 14, TypeScript, và Tailwind CSS.

## 🚀 Tính năng

- 🍽️ Duyệt danh sách món ăn đa dạng
- 🔍 Tìm kiếm món ăn theo tên
- 📂 Lọc món ăn theo danh mục
- 🛒 Thêm món vào giỏ hàng
- 💾 Lưu giỏ hàng vào localStorage
- ✨ Giao diện đẹp với animations mượt mà

## 🛠️ Công nghệ sử dụng

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (Animations)
- **Lucide React** (Icons)

## 📦 Cài đặt

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build cho production
npm run build

# Chạy production server
npm start
```

Mở [http://localhost:3000](http://localhost:3000) để xem ứng dụng.

## 📁 Cấu trúc dự án

```
FoodApp/
├── app/
│   ├── layout.tsx       # Root layout với CartProvider
│   ├── page.tsx         # Trang chủ
│   └── globals.css      # Global styles
├── components/
│   ├── Header.tsx       # Header với logo, search, cart
│   ├── CategoryFilter.tsx # Bộ lọc danh mục
│   ├── FoodCard.tsx     # Card hiển thị món ăn
│   └── CartSidebar.tsx  # Sidebar giỏ hàng
├── context/
│   └── CartContext.tsx  # Context quản lý giỏ hàng
└── lib/
    └── data.ts          # Mock data món ăn
```

## 🎨 Design System

- **Màu chủ đạo**: Orange-500/600
- **Nền**: Gray-50
- **Bo góc**: Rounded-2xl
- **Đổ bóng**: Shadow-lg


