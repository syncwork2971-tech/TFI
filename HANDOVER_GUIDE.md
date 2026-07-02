# Trend Fusion India — Full Project Handover Guide

This document is the definitive guide for maintaining, updating, and understanding the **Trend Fusion India** platform. It covers infrastructure, architecture, and most importantly, how to manage content.

---

## 🚀 1. Project Infrastructure

### Account Credentials
Consolidated accounts used for all third-party integrations.

| Service | Account / Email | Purpose |
| :--- | :--- | :--- |
| **Vercel** | `syncwork2971@gmail.com` | Hosting & Deployment |
| **Cloudinary** | `syncwork2971@gmail.com` | Image & Media Hosting |
| **Firebase** | `maheshcy09@gmail.com` | Primary Database (Firestore) |
| **Google Sheets** | `maheshchowdaryraavi04@gmail.com` | Registration & Contact Form Logs |
| **Razorpay** | *Client's Gmail* | Payment Gateway |
| **Resend** | `maheshcy09@gmail.com` | Transactional Emails |
| **GitHub** | `syncwork2971@gmail.com` | Source Control |

### Essential Links
- **Firebase Console:** [Manage Database](http://console.firebase.google.com/u/0/project/trend-fusion-india/firestore/databases/-default-/data)
- **Google Sheets:** [View Submissions](https://docs.google.com/spreadsheets/d/12W4_Y90jrat6l92xqViez6spXqp2GHCPIl3rNjWZRv0/edit?usp=sharing)
- **Google Script:** [Deployment URL](https://script.google.com/macros/s/AKfycbyVfVi25KZgb3ihiaxTI8qkzgqasgT8N7RtxKp-bnP0T1oG7AFAIuatcSM1sL-A-VVNIg/exec)

---

## 📁 2. Project Structure Breakdown

The project follows a standard Next.js 14 structure.

### `app/` (The Brain)
Contains all routes and server-side logic.
- `(pages)`: About, Categories, Cities, Gallery, Contact, and Legal pages.
- `api/`:
  - `create-order`: Initializes Razorpay payment.
  - `verify-payment`: Finalizes registration, saves to DB, sends emails/sheets.
  - `contact`: Handles form submissions.

### `components/` (The Body)
Organized by functional areas:
- `home/`: All sections seen on the landing page (Hero, Stats, CitiesGrid).
- `registration/`: The complex multi-step registration form and payment logic.
- `layout/`: Navbar, Footer, and the top scrolling Ticker.
- `shared/`: Generic cards and layout pieces used across multiple pages.

### `lib/` (The Nervous System)
Initialization of all third-party services.
- `firebase-admin.ts`: Backend Firestore access.
- `resend.ts`: Email templates and sending logic.
- `sheets.ts`: Utility for appending data to Google Sheets.
- **`site.config.ts`**: **The most important file for non-developers.**

---

## ⚙️ 3. Content Management (`site.config.ts`)

You can change almost everything on the website by editing `lib/site.config.ts`. **No coding knowledge required** — just update the text or links inside the quotes.

### How to Update Common Items:

#### 1. Registrations Ticker (Top Bar)
Locate `tickerConfig`. You can enable/disable the bar and change messages.
```typescript
export const tickerConfig = {
  enabled: true,
  messages: ['🔥 Registrations are LIVE!', '...'],
};
```

#### 2. Pricing and Categories
Locate `siteConfig.categories`. 
> [!IMPORTANT]
> **Prices are in PAISE.** To set ₹3,000, you must enter `300000`.
To hide a category without deleting it, set `active: false`.

#### 3. Images (Cloudinary)
Most images use Cloudinary URLs. When you upload a new image to Cloudinary:
1. Copy the "URL" or "Public ID".
2. Replace the existing URL in `site.config.ts`.
3. The site will automatically optimize it via the `next/image` component.

#### 4. Contact Details
Update `siteConfig.contact` to change the phone number, email, or physical address shown on the site.

---

## 🔄 4. System Workflows

### User Registration & Payment
1. **Initiate:** Frontend calls `create-order`.
2. **Pay:** User pays via Razorpay modal.
3. **Verify:** Razorpay signature is verified server-side.
4. **Save & Notify (Concurrent):**
   - Save to **Firebase** (`registrations` collection).
   - Post to **Google Sheets**.
   - Send **User Confirmation Email**.
   - Send **Admin Notification Email**.

---

## 🛠 5. Maintenance & Helper Scripts

### Image Compression
If you add new images to the `public/images` folder, run the compression script to keep the site fast:
```bash
node scripts/compress-images.cjs
```

### Rate Limiting (Upstash)
The contact form and registration process are rate-limited via **Upstash Redis** to prevent spam and high costs. If you are testing locally and get blocked, you may need to clear your local storage or wait a few minutes.

### Google Sheets Integration (Google Script)
If you need to change which sheet columns the data goes into, you must edit the Google Apps Script code (available at the Script URL provided) and re-deploy it. The website simply sends a JSON object to that URL.

---

## 📜 6. Future Handover Tip
If you ever want to transfer this project to a new owner:
1. Transfer the **GitHub Repository**.
2. Invite the new owner to the **Vercel Project**.
3. Update the `ADMIN_NOTIFY_EMAIL` in `.env.local` or Vercel Environment Variables.
4. Update the **Resend** and **Razorpay** keys to the new owner's account keys.

---
*Documented on April 20, 2026*
