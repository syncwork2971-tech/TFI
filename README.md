# Trend Fusion India

A premium e-commerce and registration platform for **Trend Fusion India**, built with modern web technologies for a seamless, high-performance user experience.

## ✨ Features

- **Premium UI/UX:** Built with Next.js 14, Tailwind CSS, and Framer Motion for smooth animations and transitions.
- **Dynamic Registrations:** Multi-step city and category-based registration flows.
- **Secure Payments:** Integrated with Razorpay for safe transactions.
- **Automated Workflows:** Registrations/Contacts logged to Google Sheets and Firebase.
- **Email Notifications:** Instant transactional emails via Resend.
- **Optimized Media:** High-performance image delivery via Cloudinary.

---

## 📁 Project Folder Structure

- `app/`: **Next.js App Router.** Contains all frontend pages and backend API routes.
- `components/`: **UI Components.**
  - `home/`: Sections for the main landing page.
  - `registration/`: Logic and UI for the multi-step registration & payment process.
  - `layout/`: Global elements like Navbar, Footer, and Ticker.
  - `shared/`: Generic UI components (Cards, Buttons, etc.).
- `lib/`: **Logic & Config.**
  - `site.config.ts`: **Central Configuration.** Edit this to change site content/prices.
  - `firebase-admin.ts`, `razorpay.ts`, `resend.ts`: Service initializations.
- `public/`: Static assets and local images.
- `scripts/`: Development utility scripts (e.g., image compression).

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18+ 
- npm / yarn / pnpm

### 2. Local Setup
1. Clone the repository.
2. Install dependencies: `npm install`
3. Set up environment: Copy `.env.example` to `.env.local` and fill in credentials.
4. Start dev server: `npm run dev`

---

## 📖 Complete Documentation

For a full-fledged guide on how to update site content, manage prices, and handle infrastructure, please refer to the:

👉 **[HANDOVER_GUIDE.md](./HANDOVER_GUIDE.md)**

---

## 📄 License

Internal use only for **Trend Fusion India**. All rights reserved.
