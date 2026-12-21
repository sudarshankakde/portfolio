import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import Background from "../Background";
import { PageSeo } from "../Seo";

const INSTAGRAM_HANDLE = "sudarshan_kakde_";
const INSTAGRAM_DM_URL = "https://www.instagram.com/sudarshan_kakde_/";
const EMAIL_ADDRESS = "sudarshankakde1111@gmail.com";
const LINKEDIN_URL = "https://linkedin.com/in/sudarshan-kakde-510b15194";
const GITHUB_URL = "https://github.com/sudarshankakde";
const DEFAULT_WHATSAPP_NUMBER = "919021767520";
const DEFAULT_MESSAGE = "Hey Sudarshan! I came across your portfolio and wanted to connect.";

function getCleanWhatsAppNumber() {
  const raw = process.env.REACT_APP_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER;
  return raw.replace(/\D/g, "") || DEFAULT_WHATSAPP_NUMBER;
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.87 9.87 0 0 1-1.52-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.9-9.88 9.9Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.11.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [istTime, setIstTime] = useState("");

  const whatsappNumber = getCleanWhatsAppNumber();
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;
  const mailtoHref = `mailto:${EMAIL_ADDRESS}`;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Contact | Sudarshan Kakde";

    const tick = () => {
      setIstTime(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(EMAIL_ADDRESS).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <>
      <PageSeo
        title="Contact"
        description="Skip the form — DM Sudarshan directly on WhatsApp, Instagram, LinkedIn, or email."
      />
      <div className="min-h-[85vh] w-full flex flex-col items-center px-4 md:px-6 pt-8 pb-24 relative">
        <Background />

        <div className="z-10 w-full max-w-4xl flex flex-col gap-8">
          {/* Warm Hero Header */}
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center flex flex-col items-center gap-3"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 text-emerald-200 text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              Open to projects &amp; collaborations
            </div>

            <h1 className="text-5xl md:text-6xl font-Kalnia mt-1">
              Let&apos;s Just Chat
            </h1>
            <p className="text-sm md:text-base text-white/70 max-w-xl leading-relaxed">
              No boring contact forms here. Drop a direct DM on WhatsApp or
              Instagram — I&apos;d genuinely love to hear from you.
            </p>
          </motion.header>

          {/* Primary DM Cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* WhatsApp Card */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="rounded-3xl border border-emerald-400/35 bg-gradient-to-br from-emerald-500/15 via-[#12101a]/90 to-[#12101a] p-6 flex flex-col justify-between gap-6 shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center">
                    <WhatsAppIcon />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-200 border border-emerald-400/30">
                    Fastest Reply
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-white mb-1.5">
                  DM on WhatsApp
                </h2>
                <p className="text-sm text-white/70 leading-relaxed">
                  Quickest way to reach me for freelance work, collaborations,
                  or project discussions.
                </p>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-2xl bg-emerald-500/90 hover:bg-emerald-500 text-[#052e16] font-semibold text-sm text-center transition-colors"
              >
                Open WhatsApp Chat →
              </a>
            </motion.div>

            {/* Instagram DM Card */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="rounded-3xl border border-pink-400/35 bg-gradient-to-br from-pink-500/15 via-[#9676ce]/15 to-[#12101a] p-6 flex flex-col justify-between gap-6 shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-pink-500/20 border border-pink-400/40 text-pink-200 flex items-center justify-center">
                    <InstagramIcon />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-pink-500/15 text-pink-200 border border-pink-400/30">
                    @{INSTAGRAM_HANDLE}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-white mb-1.5">
                  DM on Instagram
                </h2>
                <p className="text-sm text-white/70 leading-relaxed">
                  Casual, direct, and personal. Say hi or share what
                  you&apos;re building.
                </p>
              </div>

              <a
                href={INSTAGRAM_DM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#9676ce] to-pink-500 hover:opacity-90 text-white font-semibold text-sm text-center transition-opacity"
              >
                Open Instagram DM →
              </a>
            </motion.div>
          </section>

          {/* Secondary Quick Links: Email, LinkedIn, GitHub */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex flex-col justify-between gap-3">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-[#aed2ff]">
                  Email
                </p>
                <p className="text-xs font-mono text-white/80 mt-1 break-all">
                  {EMAIL_ADDRESS}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={mailtoHref}
                  className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  Send
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-xs font-mono px-3 py-1.5 rounded-lg border border-white/15 text-white/75 hover:text-white transition-colors"
                >
                  {copiedEmail ? "Copied ✓" : "Copy"}
                </button>
              </div>
            </div>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex flex-col justify-between gap-3 hover:border-[#9676ce]/50 hover:bg-white/[0.05] transition-all"
            >
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-[#aed2ff]">
                  LinkedIn
                </p>
                <p className="text-sm font-semibold text-white mt-1">
                  Sudarshan Kakde
                </p>
              </div>
              <span className="text-xs font-mono text-white/60">
                Connect professionally →
              </span>
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex flex-col justify-between gap-3 hover:border-[#9676ce]/50 hover:bg-white/[0.05] transition-all"
            >
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-[#aed2ff]">
                  GitHub
                </p>
                <p className="text-sm font-semibold text-white mt-1">
                  @sudarshankakde
                </p>
              </div>
              <span className="text-xs font-mono text-white/60">
                Explore repositories →
              </span>
            </a>
          </section>

          {/* Gratitude Note */}
          <footer className="rounded-3xl border border-[#9676ce]/30 bg-gradient-to-r from-[#9676ce]/10 via-[#12101a]/80 to-[#aed2ff]/10 p-6 md:p-8 text-center flex flex-col items-center gap-3">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#aed2ff]">
              A Quick Thank You
            </p>
            <h2 className="text-2xl md:text-3xl font-Kalnia text-white">
              Appreciate you stopping by.
            </h2>
            <p className="text-sm text-white/70 max-w-xl leading-relaxed">
              Every visit, message, feedback note, and project share means a
              lot. Whether you&apos;re hiring, building something ambitious, or
              just exploring the internet — thanks for spending a few minutes
              here.
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-white/55">
              <span>Nagpur, India &middot; {istTime || "IST"}</span>
              <span aria-hidden="true">&bull;</span>
              <span>Usually replies within 24h</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
              <NavLink
                to="/project"
                className="px-4 py-2 rounded-xl text-xs font-mono border border-white/15 bg-white/5 text-white/85 hover:bg-white/10 transition-colors"
              >
                Browse Projects
              </NavLink>
              <NavLink
                to="/arcade"
                className="px-4 py-2 rounded-xl text-xs font-mono border border-[#9676ce]/40 bg-[#9676ce]/15 text-[#aed2ff] hover:bg-[#9676ce]/25 transition-colors"
              >
                Play in Arcade
              </NavLink>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}
