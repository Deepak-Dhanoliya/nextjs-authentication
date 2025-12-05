🚀 **Next.js Authentication System (Email OTP + Protected Routes)**

A production-ready authentication system built using Next.js App Router,
MongoDB, JWT, and Email OTP verification.

This project includes: - Signup with Name, Email, Password - Email OTP
verification - Login with secure HTTP-only cookies - Protected dashboard
routes - Automatic route protection using Next.js Middleware - Resend
OTP, logout, token validation - Clean UI with Tailwind CSS

✨ **Features**

-   User Signup with OTP sent to email
-   Email Verification
-   Login with JWT (HttpOnly Cookie)
-   Protected Routes → /dashboard, /dashboard/analytics, /profile
-   Auto-redirect if unauthenticated
-   MongoDB + Mongoose schema
-   Nodemailer Email Sending
-   Tailwind UI for forms


🛠️ **Tech Stack**

-   Next.js 15 (App Router)
-   TypeScript
-   MongoDB + Mongoose
-   JWT Authentication
-   Nodemailer (OTP Emails)
-   Middleware-based Protection
-   TailwindCSS

🔧 **Environment Variables**

- MONGO_URI=your_mongo_uri_here
- JWT_SECRET=your_secret_key_here
- EMAIL_USER=your_email@example.com
- EMAIL_PASS=your_app_password
- NEXT_PUBLIC_APP_URL=http://localhost:3000

▶️ **Run Locally**

npm install npm run dev

App runs at: http://localhost:3000

🔐 **Protected Routes**

/dashboard /dashboard/analytic /dashboard/user /dashboard/user/[id]

🤝 **Contributing**

Contributions and PRs are welcome!

📜 **License**

MIT License
