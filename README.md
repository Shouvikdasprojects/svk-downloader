# 📥 SVK Downloader — Universal Media Extraction Engine

SVK Downloader is a full-stack, hardware-accelerated universal media extraction engine built with **Next.js 16**, **React 19**, and **Tailwind CSS v4**. It allows users to quickly paste video links from YouTube, Instagram Reels, TikTok, Twitter/X, and Facebook to extract and download high-definition MP4 videos, 320kbps MP3 audio, and HD thumbnails.

---

## ⚡ Features

- 🎯 **Universal URL Classifier**: Automatically identifies YouTube, Instagram, TikTok, Twitter/X, and Facebook URLs.
- 🎬 **Quality Selection**: Download in 1080p, 720p, 480p MP4 or direct stream.
- 🎵 **Audio Extraction**: 1-Click extraction to crisp MP3 audio tracks.
- 🖼️ **Thumbnail Downloader**: Grab maximum resolution cover art / thumbnails.
- 🛡️ **Stream Piping Proxy**: Serverless proxy bypasses browser CORS barriers for instant local downloads.
- 🕒 **Offline History**: Stores your download history securely in browser `localStorage`.
- 🎨 **Cyber Neon Dark UI**: Glassmorphism with responsive mobile bottom action bar.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3001](http://localhost:3001) in your browser.

### 3. Production Build
```bash
npm run build
npm run start
```

---

## ☁️ Deployment Guide

### Deploying to Vercel
1. Push this repository to your GitHub account: `https://github.com/Shouvikdasprojects/svk-downloader`
2. Connect your GitHub repository to [Vercel](https://vercel.com).
3. Framework preset: **Next.js**.
4. Click **Deploy**.

### Deploying to Cloudflare Workers (OpenNext)
```bash
npm i -D @opennextjs/cloudflare
npx @opennextjs/cloudflare build
npx wrangler deploy
```

---

## 👨‍💻 Developer & Author
- **Architect**: Shouvik Das ([@Shouvikdasprojects](https://github.com/Shouvikdasprojects))
- **Portfolio**: [https://shouvikdasportfolio.qzz.io](https://shouvikdasportfolio.qzz.io)
- **Contact**: `shouvikdaswork@gmail.com`
