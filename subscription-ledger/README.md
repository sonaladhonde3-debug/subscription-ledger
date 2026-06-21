# Subscription Ledger

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

A privacy-first, client-side application designed to track and aggregate recurring subscription costs. It provides analytics by category, normalizes billing cycles into monthly-equivalent metrics, and persists data strictly via local storage.

[**Live Demo**](#) • [**Report Bug**](#) • [**Request Feature**](#)

---

## 📖 Table of Contents

- [Motivation](#-motivation)
- [Architecture & Design](#-architecture--design)
- [Technology Stack](#-technology-stack)
- [Directory Structure](#-directory-structure)
- [Getting Started](#-getting-started)
- [Configuration](#-configuration)
- [Deployment](#-deployment)
- [Future Roadmap](#-future-roadmap)

---

## 🎯 Motivation

Managing recurring charges across varied billing cycles (monthly, weekly, annually) creates friction when attempting to understand aggregate continuous expenditure. Most existing tools require bank OAuth integrations or cloud accounts, introducing unnecessary security and privacy risks.

**Subscription Ledger** solves this by providing a zero-backend, client-side-only tool that securely maintains your data locally while offering standard financial analytics (spend breakdown, high-impact identification).

---

## 🏗 Architecture & Design

### Technical Decisions & Trade-offs

- **Zero-Backend Architecture:** The application operates entirely client-side. Data is strictly written to `localStorage`. This eliminates the need for an authentication layer or a database, optimizing for maximum user privacy at the cost of cross-device synchronization.
- **Client Components (`"use client"`):** Given that the application acts essentially as a persistent state manager over `localStorage`, rendering defaults to the client. This bypasses Next.js 14 server-first defaults since there is no remote data fetching involved.
- **State Normalization:** All inputs (regardless of billing cycle) are normalized to a consistent monthly metric internally via `/lib/calculations.ts` before rendering to the chart or ledger components, allowing predictable performance rendering across UI components.
- **Storage Engine:** For a flat, low-volume schema (a personal subscription list), synchronous `localStorage` was chosen over IndexedDB to minimize complexity while providing adequate performance bounds.

---

## 💻 Technology Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Data Visualization:** [Recharts](https://recharts.org/)
- **Icons:** [Lucide React](https://lucide.dev/)

---

## 📂 Directory Structure

```text
├── app/
│   ├── globals.css          # Tailwind directives and core theme variables
│   ├── layout.tsx           # Global HTML shell, font declarations, metadata
│   └── page.tsx             # Root composition and state initialization
├── components/
│   ├── AddSubscriptionForm  # Data ingestion and validation layer
│   ├── BurnGauge            # Aggregate metrics visualization
│   ├── Credits              # Footer attribution component
│   ├── LedgerList           # Sortable, editable subscription table
│   └── SpendChart           # Recharts-based categorical breakdown
├── lib/
│   ├── calculations.ts      # Pure functions for financial math
│   ├── categories.ts        # Category metadata and color bindings
│   ├── storage.ts           # Storage controller for localStorage I/O
│   └── types.ts             # Global TypeScript interfaces
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js `v18.x` or higher
- npm `v9.x` or higher

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/subscription-ledger.git
   cd subscription-ledger
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```

4. Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚙️ Configuration

> **Critical Setup Step:**
> Prior to deployment, you must initialize the ownership attribution block.
> Open `components/Credits.tsx` and replace `FULL_NAME` and `EMAIL` constants with your respective details.

---

## ☁️ Deployment

This project is optimized for zero-config deployments on [Vercel](https://vercel.com/).

1. Ensure all local configuration steps are complete.
2. Push your repository to GitHub.
3. Import the project in your Vercel dashboard.
4. Deploy using the default Next.js build settings (`next build`).

---

## 🗺 Future Roadmap

- [ ] **Cross-Device Sync:** Implement an opt-in synchronization layer via an encrypted backend (e.g., Supabase).
- [ ] **Proactive Alerts:** Implement push notifications for impending subscription renewals or free-trial expirations.
- [ ] **Historical Analytics:** Track changes in subscription spend over temporal metrics to visualize inflation and lifestyle creep.
