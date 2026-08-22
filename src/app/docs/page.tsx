import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Smartphone, 
  Monitor, 
  Apple, 
  ShieldCheck, 
  CheckCircle2, 
  HelpCircle, 
  Sparkles, 
  Download, 
  FileVideo, 
  FileAudio, 
  Zap,
  Layers,
  Terminal,
  ExternalLink,
  BookOpen
} from 'lucide-react';

export const metadata = {
  title: 'How-To Guide & Device Documentation',
  description: 'Step-by-step instructions on how to download YouTube videos, Instagram Reels, TikTok without watermark, and extract 320kbps MP3 audio on iPhone, Android, Mac, and Windows PC.',
  alternates: {
    canonical: 'https://svk-downloader.pages.dev/docs'
  }
};

export default function DocsPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-24 relative text-left">
        
        {/* Ambient Glows */}
        <div className="ambient-glow -top-32 -left-32 bg-cyan-500/15 pointer-events-none" />
        <div className="ambient-glow top-1/2 -right-32 bg-pink-500/15 pointer-events-none" />

        {/* Back navigation */}
        <div className="mb-8 relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-cyan-400 hover:text-white transition-all"
          >
            <ArrowLeft size={14} />
            <span>Back to SVK Downloader</span>
          </Link>
        </div>

        {/* Header */}
        <div className="mb-14 relative z-10">
          <span className="text-xs font-mono font-bold text-primary tracking-widest uppercase flex items-center gap-1.5 mb-2">
            <Zap size={14} /> HOW-TO GUIDES &amp; USER DOCUMENTATION
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            How to Download Videos &amp; Audio <br />
            <span className="gradient-text-primary">Complete Device Playback Guide</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
            Step-by-step instructions for downloading and playing YouTube 1080p/720p videos, Instagram Reels, TikTok without watermark, and extracting high-bitrate 320kbps MP3s across iOS, Android, macOS, and Windows.
          </p>
        </div>

        {/* SECTION 1: HOW TO GUIDES */}
        <section className="mb-14 relative z-10">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#090518]/90 border border-white/15 backdrop-blur-2xl shadow-2xl">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <BookOpen size={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Step-by-Step Download Guides</h2>
                <p className="text-xs text-gray-400 font-mono">Simple tutorials for all supported platforms</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
              
              {/* YouTube Guide */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/8 flex flex-col gap-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FileVideo size={16} className="text-red-400" />
                  How to Download YouTube Videos to MP4
                </h3>
                <ol className="text-xs text-gray-300 space-y-1.5 list-decimal list-inside leading-relaxed">
                  <li>Open YouTube and copy the link of the video or Short.</li>
                  <li>Paste the URL into the input bar on SVK Downloader.</li>
                  <li>Click <strong>&quot;Extract Media&quot;</strong> and preview the video in the player.</li>
                  <li>Under the Video tab, select <strong>720p HD</strong> or <strong>1080p Full HD</strong> and click <strong>Download</strong>.</li>
                </ol>
              </div>

              {/* TikTok Guide */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/8 flex flex-col gap-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sparkles size={16} className="text-pink-400" />
                  How to Download TikTok Without Watermark
                </h3>
                <ol className="text-xs text-gray-300 space-y-1.5 list-decimal list-inside leading-relaxed">
                  <li>In the TikTok app, tap <strong>Share</strong> and then <strong>&quot;Copy Link&quot;</strong>.</li>
                  <li>Paste the link into SVK Downloader.</li>
                  <li>Click <strong>&quot;Extract Media&quot;</strong>.</li>
                  <li>Select <strong>&quot;No-Watermark Clean HD (MP4)&quot;</strong> to save the original high-definition video directly to your phone gallery.</li>
                </ol>
              </div>

              {/* Instagram Reels Guide */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/8 flex flex-col gap-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FileVideo size={16} className="text-purple-400" />
                  How to Download Instagram Reels with Audio
                </h3>
                <ol className="text-xs text-gray-300 space-y-1.5 list-decimal list-inside leading-relaxed">
                  <li>On Instagram, tap the three dots on the Reel and select <strong>&quot;Copy link&quot;</strong>.</li>
                  <li>Paste the URL into SVK Downloader and extract.</li>
                  <li>Download the 1080p MP4 file with synced original audio or choose the <strong>320kbps MP3</strong> tab to extract only the sound.</li>
                </ol>
              </div>

              {/* Audio MP3 Guide */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/8 flex flex-col gap-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FileAudio size={16} className="text-secondary" />
                  How to Convert &amp; Extract 320kbps MP3 Audio
                </h3>
                <ol className="text-xs text-gray-300 space-y-1.5 list-decimal list-inside leading-relaxed">
                  <li>Paste any supported video link (YouTube, TikTok, Instagram, Twitter).</li>
                  <li>Switch to the <strong>Audio (MP3)</strong> tab in the format selector.</li>
                  <li>Click <strong>Download</strong> to get a crystal-clear 320kbps MP3 track compatible with Apple Music, Spotify local files, and car audio players.</li>
                </ol>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 2: DEVICE COMPATIBILITY MATRIX */}
        <section className="mb-14 relative z-10">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#090518]/90 border border-white/15 backdrop-blur-2xl shadow-2xl">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">100% Universal Device Playback Matrix</h2>
                <p className="text-xs text-gray-400 font-mono">Standardized H.264 Video + AAC/MP3 Audio codecs</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Apple iOS & macOS */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/8 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <Apple size={18} className="text-white" />
                  <span>Apple iPhone, iPad &amp; Mac</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Apple devices strictly require <strong className="text-gray-200">H.264 video streams</strong> with <strong className="text-gray-200">AAC-LC audio</strong>. SVK Downloader ensures all MP4 downloads conform to Apple QuickTime specifications.
                </p>
                <div className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 p-2.5 rounded-xl border border-cyan-500/20">
                  📱 <strong>Tip for iPhone:</strong> Files save to your <em>Files app</em>. Tap the share button and select <em>&quot;Save Video&quot;</em> to move it directly to your Camera Roll (Photos app).
                </div>
              </div>

              {/* Android Devices */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/8 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <Smartphone size={18} className="text-green-400" />
                  <span>Android (Samsung, Xiaomi, Pixel, etc.)</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Supported natively by Google Photos, Samsung Gallery, VLC, and MX Player. Files download straight into your <em>/Download</em> directory and appear instantly in your phone gallery.
                </p>
                <div className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20">
                  ⚡ <strong>Auto-Indexing:</strong> Android media scanner automatically tags downloaded videos with artist and title tags.
                </div>
              </div>

              {/* Windows & PC */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/8 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <Monitor size={18} className="text-cyan-400" />
                  <span>Windows PC &amp; Laptops</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Playable with Windows Media Player, Movies &amp; TV, Photos, VLC, and MPC-HC. No external codec packs or third-party drivers needed.
                </p>
              </div>

              {/* Smart TVs & Car Consoles */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/8 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <FileVideo size={18} className="text-yellow-400" />
                  <span>Smart TVs &amp; USB Drives</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Transfer MP4 files to USB flash drives to play on Samsung, LG, Sony, Android TV, or in-car infotainment displays without buffering.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 3: FORMAT SPECIFICATIONS */}
        <section className="mb-14 relative z-10">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#090518]/90 border border-white/15 backdrop-blur-2xl shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Layers size={18} className="text-primary" /> Supported Codecs &amp; Audio Profiles
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400">
                    <th className="py-3 px-4">Profile</th>
                    <th className="py-3 px-4">Container</th>
                    <th className="py-3 px-4">Video Codec</th>
                    <th className="py-3 px-4">Audio Codec</th>
                    <th className="py-3 px-4">Compatibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-gray-300">
                  <tr>
                    <td className="py-3 px-4 font-bold text-white">Full HD 1080p</td>
                    <td className="py-3 px-4 text-cyan-400">.mp4</td>
                    <td className="py-3 px-4">H.264 (High@L4.1)</td>
                    <td className="py-3 px-4">AAC-LC 192kbps</td>
                    <td className="py-3 px-4 text-emerald-400">100% Universal</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-white">HD 720p</td>
                    <td className="py-3 px-4 text-cyan-400">.mp4</td>
                    <td className="py-3 px-4">H.264 (Main@L3.1)</td>
                    <td className="py-3 px-4">AAC-LC 128kbps</td>
                    <td className="py-3 px-4 text-emerald-400">100% Universal</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-white">High-Res Audio</td>
                    <td className="py-3 px-4 text-secondary">.mp3</td>
                    <td className="py-3 px-4 text-gray-500">N/A</td>
                    <td className="py-3 px-4">MPEG-1 Layer 3 (320kbps)</td>
                    <td className="py-3 px-4 text-emerald-400">All Music Players</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-white">Cover Art</td>
                    <td className="py-3 px-4 text-yellow-400">.jpg</td>
                    <td className="py-3 px-4">sRGB Bitmap</td>
                    <td className="py-3 px-4 text-gray-500">N/A</td>
                    <td className="py-3 px-4 text-emerald-400">All Image Viewers</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 4: FREQUENTLY ASKED QUESTIONS */}
        <section className="relative z-10">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#090518]/90 border border-white/15 backdrop-blur-2xl shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <HelpCircle size={18} className="text-primary" /> Frequently Asked Questions (FAQ)
            </h2>

            <div className="flex flex-col gap-4 text-xs leading-relaxed">
              
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="font-bold text-white text-sm mb-1">
                  Q: Is SVK Downloader completely free and ad-free?
                </h3>
                <p className="text-gray-400">
                  Yes! SVK Downloader is 100% free to use with zero pop-up advertisements, zero malware redirects, and zero subscription paywalls.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="font-bold text-white text-sm mb-1">
                  Q: Why did my video open in a new tab instead of downloading directly?
                </h3>
                <p className="text-gray-400">
                  Some mobile browsers (like iOS Safari or Chrome on Android) attempt to stream media in a native player rather than triggering an instant file save. If this happens, simply tap the browser&apos;s <strong>Share</strong> icon and tap <strong>&quot;Save to Files&quot;</strong> or <strong>&quot;Download video&quot;</strong>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="font-bold text-white text-sm mb-1">
                  Q: Does SVK Downloader store copies of my downloaded videos?
                </h3>
                <p className="text-gray-400">
                  No. SVK Downloader operates on a serverless stream architecture deployed to Cloudflare Edge. Media is streamed directly from source pipelines to your browser buffer with zero permanent server-side logging.
                </p>
              </div>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
