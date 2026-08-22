# 📥 SVK Downloader — Universal 1080p Media & 320kbps MP3 Extractor

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-20232A?style=for-the-badge&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Edge_Live-F38020?style=for-the-badge&logo=cloudflare)](https://svk-downloader.pages.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> **SVK Downloader** is a high-performance, ad-free universal media extraction web application built on **Next.js 16**, **React 19**, and **Tailwind CSS v4**. Deployed on **Cloudflare Edge**, it extracts and streams crisp **1080p/720p H.264 MP4 videos**, **320kbps MP3 audio tracks**, and **HD cover thumbnails** across YouTube, TikTok (No Watermark), Instagram Reels, Twitter/X, and Facebook with zero ads and zero redirects.

---

## 🌐 Live Application & Links

* 🚀 **Live Web App:** [https://svk-downloader.pages.dev](https://svk-downloader.pages.dev)
* 📖 **How-To Guides & Device Docs:** [https://svk-downloader.pages.dev/docs](https://svk-downloader.pages.dev/docs)
* 🗺️ **Sitemap:** [https://svk-downloader.pages.dev/sitemap.xml](https://svk-downloader.pages.dev/sitemap.xml)
* 🤖 **Robots.txt:** [https://svk-downloader.pages.dev/robots.txt](https://svk-downloader.pages.dev/robots.txt)
* 💼 **Developer Portfolio:** [https://shouvikdasportfolio.qzz.io](https://shouvikdasportfolio.qzz.io)

---

## ✨ Key Features

* 🎯 **Universal URL Classifier**: Automatically recognizes media links from YouTube (Shorts & Videos), TikTok, Instagram Reels, Twitter/X, and Facebook.
* 🎬 **In-App Universal Preview Player**: Preview video streams and verify audio in real-time inside an embedded HTML5 / YouTube player before downloading.
* 🛡️ **100% Cross-Device Playback Guarantee**: Outputs standardized **H.264 (AVC) video** and **AAC-LC / 320kbps MP3 audio** containers — 100% playable on iPhone (Camera Roll / Photos), Android (Samsung Gallery, Google Photos), macOS (QuickTime), and Windows Media Player / VLC.
* ⚡ **True Binary Stream Piping (`/api/stream`)**: Serverless Edge stream piping proxies real CDN streams with `Content-Type`, `Content-Length`, `Content-Disposition`, and `Accept-Ranges: bytes` headers to eliminate corrupt/partial downloads.
* 🎵 **Audio Extraction (320kbps MP3 & AAC)**: 1-Click extraction to high-bitrate MP3 for all music players and native Apple AAC (`.m4a`).
* 🖼️ **HD Cover Thumbnail Grabber**: Download original 1080p cover art and thumbnails in crisp JPG format.
* 🕒 **Client-Side Session History**: Stores recent downloads in browser `localStorage` for quick recall and offline re-downloading.
* 🔍 **Full SEO & Discoverability Suite**:
  - Open Graph (1200x630) & Twitter Summary Large Image cards
  - Schema.org `WebApplication` / `SoftwareApplication` JSON-LD structured data
  - Dynamic `sitemap.xml` & `robots.txt`
  - Canonical URL tags
  - Rich how-to guides and FAQ on `/docs`

---

## 🛠️ Tech Stack & Architecture

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js 16 (App Router) | Serverless edge routes, dynamic metadata, and SSR |
| **Frontend** | React 19 + TypeScript | Reactive state, custom media player, and type safety |
| **Styling** | Tailwind CSS v4 | Cyber neon dark theme, glassmorphism, and responsive UI |
| **Icons & Animation** | Lucide React | Clean, scalable modern icons |
| **Runtime & Hosting** | Cloudflare Pages / Workers | Edge runtime with sub-50ms global latency |
| **API Pipeline** | Edge Stream Proxy | Binary stream piping, byte-range seeking, and CORS bypass |

---

## 📂 Project Structure

```
svk-downloader/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── extract/route.ts      # Multi-platform media metadata extraction API
│   │   │   └── stream/route.ts       # Direct binary stream piping proxy
│   │   ├── docs/page.tsx             # Complete How-To guide, codec specs & device FAQ
│   │   ├── layout.tsx                # OpenGraph, Twitter Cards, Schema.org JSON-LD & meta
│   │   ├── page.tsx                  # Interactive Downloader dashboard & SEO content
│   │   ├── robots.ts                 # Dynamic robots.txt generation
│   │   ├── sitemap.ts                # Dynamic sitemap.xml generation
│   │   └── globals.css               # Cyber neon styling, glows, and animations
│   ├── components/
│   │   ├── Navbar.tsx                # Sticky header with live extractor status & docs
│   │   ├── UrlInputBar.tsx           # Auto-paste, input validation & platform badges
│   │   ├── MediaPreviewCard.tsx      # In-app universal video player & metadata card
│   │   ├── DownloadOptionsGrid.tsx   # Video/Audio/Cover tabs with client-side blob validation
│   │   ├── DownloadHistory.tsx       # LocalStorage session history widget
│   │   ├── PlatformGrid.tsx          # Supported social platforms showcase
│   │   └── Footer.tsx                # Disclaimer and developer links
│   └── lib/
│       ├── detector.ts               # Regex-based platform classification
│       ├── mediaResolver.ts          # Unified media metadata resolver
│       ├── streamResolver.ts         # Multi-tier CDN stream resolver
│       ├── types.ts                  # TypeScript interfaces and data models
│       └── extractors/               # Specialized platform extractors (YouTube, TikTok, IG, etc.)
├── public/                           # Static assets and icons
├── package.json                      # Dependencies and npm scripts
├── tsconfig.json                     # TypeScript configuration
└── README.md                         # Project documentation
```

---

## 📱 Device Playback & Compatibility Guide

All downloaded files are formatted for instant, native playback:

* **🍏 Apple iPhone, iPad & Mac**:
  - **Video**: H.264 (AVC) + AAC in `.mp4`
  - **Photos App Save**: In Safari, tap the downloaded file in the *Files app*, tap *Share*, and select **"Save Video"** to place it directly into your Camera Roll.
* **🤖 Android (Samsung, Pixel, Xiaomi, OnePlus, etc.)**:
  - Downloads directly into `/Download` folder; auto-indexed by Google Photos and Samsung Gallery.
* **💻 Windows & Linux PC**:
  - Natively playable on Windows Media Player, Movies & TV, Photos, VLC, and MPC-HC without external codec packs.

---

## 🚀 Getting Started (Local Development)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Shouvikdasprojects/svk-downloader.git
cd svk-downloader
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open **[http://localhost:3001](http://localhost:3001)** (or port 3000) in your browser.

### 3. Production Build & Test
```bash
npm run build
npm run start
```

---

## ☁️ Deployment Guide

### Deploy to Cloudflare Pages (Recommended)
1. Fork or push this repo to GitHub: `https://github.com/Shouvikdasprojects/svk-downloader`
2. Log into [Cloudflare Dashboard](https://dash.cloudflare.com) > **Compute (Workers & Pages)** > **Create application** > **Pages** > **Connect to Git**.
3. Select `svk-downloader`.
4. **Build Settings**:
   - **Framework preset**: `Next.js`
   - **Build command**: `npx @cloudflare/next-on-pages@1`
   - **Build output directory**: `.vercel/output/static`
   - **Environment Variable**: `NODE_VERSION = 20`
5. Click **Save and Deploy**.

### Deploy to Vercel
1. Import repository to [Vercel](https://vercel.com).
2. Framework: **Next.js**.
3. Click **Deploy**.

---

## 👨‍💻 Author & Maintainer

* **Architect & Developer**: Shouvik Das
* **GitHub**: [@Shouvikdasprojects](https://github.com/Shouvikdasprojects)
* **Portfolio**: [https://shouvikdasportfolio.qzz.io](https://shouvikdasportfolio.qzz.io)
* **YouTube**: [@shouvikdasvlogss](https://youtube.com/@shouvikdasvlogss?si=JxiajbZVf-s12mMU)
* **Email**: `shouvikdaswork@gmail.com`

---

## ⚖️ Disclaimer

SVK Downloader is created for personal archiving, educational, and fair-use research purposes. Please respect copyright laws and the terms of service of respective media platforms.
