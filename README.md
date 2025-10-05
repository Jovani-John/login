# 🛍️ Skip E-Commerce - Frontend Task

A modern, fully-featured e-commerce authentication system built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## 🌟 Features

- ✅ **Complete Authentication Flow**
  - User Registration with validation
  - Email/Password Login
  - Email Verification with 6-digit code
  - Secure token-based authentication
  
- 🎨 **Modern UI/UX**
  - Pixel-perfect responsive design
  - Smooth animations with Framer Motion
  - Dark/Light gradient themes
  - Mobile-first approach

- 🔒 **Security**
  - JWT Token authentication
  - Protected routes with middleware
  - Token stored in both localStorage and cookies
  - Automatic logout on token expiry

- 🚀 **Performance**
  - Server-side rendering (SSR)
  - Optimized images and assets
  - Fast page transitions
  - Turbopack for development

## 🛠️ Tech Stack

- **Framework:** Next.js 15.5.4 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **HTTP Client:** Axios
- **Icons:** Lucide React
- **Deployment:** Vercel

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Steps

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd skip-ecommerce
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_BASE_URL=https://skipapp.ae/api
```

4. **Run the development server**
```bash
npm run dev
# or
yarn dev
```

5. **Open your browser**
```
http://localhost:3000
```

## 🏗️ Project Structure

```
skip-ecommerce/
├── app/
│   ├── (auth)/
│   │   ├── register/        # Registration page
│   │   ├── login/           # Login page
│   │   └── verify/          # Email verification page
│   ├── dashboard/           # Protected dashboard
│   ├── product/[id]/        # Product details page
│   ├── layout.tsx
│   ├── page.tsx            # Home redirect page
│   └── globals.css
├── components/
│   ├── auth/               # Auth-related components
│   ├── product/            # Product components
│   └── ui/                 # Reusable UI components
├── lib/
│   ├── api/
│   │   ├── client.ts       # Axios configuration
│   │   └── auth.ts         # Authentication service
│   └── utils.ts
├── types/
│   └── index.ts            # TypeScript definitions
└── middleware.ts           # Route protection
```

## 🔐 Authentication Flow

### 1. Register
- Navigate to `/register`
- Fill in: Name, Email, Password, Phone Number, Country Code
- On success: Redirect to `/verify` with token

### 2. Verify Email
- Enter the 6-digit verification code
- **Test Code:** `123456`
- On success: Redirect to `/dashboard`

### 3. Login
- Navigate to `/login`
- Enter email and password
- On success: Redirect to `/dashboard`

### 4. Dashboard
- Protected route (requires authentication)
- Displays user info and quick actions
- Modern, animated interface

## 🧪 Testing Credentials

You can create a new account or use these test credentials:

```
Email: client1@test.com
Password: Password@123
Verification Code: 123456
```

## 🌐 API Integration

The app integrates with the Skip E-Commerce API:
- Base URL: `https://skipapp.ae/api`
- Authentication: Bearer Token
- Endpoints used:
  - `POST /auth/register`
  - `POST /auth/login`
  - `POST /auth/verify-email`
  - `POST /auth/verify-email/resend-code`
  - `GET /auth/user-data`
  - `POST /auth/logout`

## 🎯 Key Features Implementation

### Protected Routes
Routes are protected using Next.js middleware. Unauthenticated users are redirected to `/login`.

### Token Management
- Tokens are stored in both `localStorage` and `cookies`
- Middleware reads from cookies for SSR compatibility
- Automatic cleanup on logout

### Responsive Design
- Mobile-first approach
- Breakpoints: `sm: 640px`, `md: 768px`, `lg: 1024px`
- Fully responsive on all devices

### Error Handling
- Form validation with helpful error messages
- API error handling with user feedback
- Loading states for async operations

## 🚀 Deployment

### Deploy to Vercel

1. **Push code to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables
   - Deploy!

### Build for Production
```bash
npm run build
npm start
```

## 📱 Pages Overview

### `/register` - Registration Page
Full registration form with validation and error handling.

### `/login` - Login Page
Simple login with email and password.

### `/verify` - Email Verification
6-digit code input with resend functionality.

### `/dashboard` - User Dashboard
Modern dashboard with stats, quick actions, and smooth animations.

### `/product/[id]` - Product Details
Dynamic product page with image gallery and reviews.

## 🎨 Design Highlights

- **Modern Gradient Backgrounds**
- **Glassmorphism Effects**
- **Smooth Animations** (Framer Motion)
- **Interactive Hover Effects**
- **Professional Typography**
- **Accessible Color Schemes**

## 📝 Development Notes

- Built with Next.js 15 App Router
- Uses Server Components where possible
- Client Components marked with `'use client'`
- TypeScript for type safety
- Tailwind CSS for styling
- No external component libraries (pure custom UI)

## 🐛 Troubleshooting

### Issue: "Token not found"
- Clear localStorage and cookies
- Logout and login again

### Issue: "Middleware redirect loop"
- Make sure token is saved in cookies
- Check middleware.ts configuration

### Issue: "API errors"
- Verify API base URL in .env.local
- Check network connectivity
- Ensure API endpoints are accessible

## 📄 License

This project is created for a frontend development task.

## 👨‍💻 Author

Your Name - Frontend Developer Task

---

## 🎯 Task Completion Checklist

- ✅ Register Page with validation
- ✅ Login Page with authentication
- ✅ Verify Account Page with code input
- ✅ Dashboard with user welcome
- ✅ Token saved in localStorage + cookies
- ✅ API integration complete
- ✅ Responsive design (mobile & desktop)
- ✅ Modern UI with animations
- ✅ Protected routes with middleware
- ✅ Error handling
- ✅ Loading states
- ✅ README documentation
- ✅ Ready for deployment
