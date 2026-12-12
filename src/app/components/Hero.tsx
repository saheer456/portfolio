"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section
      className="min-h-screen flex items-center relative overflow-hidden pt-[96px] pb-16 px-4 sm:px-6 md:px-12"
      aria-label="Hero introduction"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.022) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
          WebkitMaskImage: "radial-gradient(ellipse 75% 80% at 50% 50%, black 30%, transparent 100%)",
          maskImage: "radial-gradient(ellipse 75% 80% at 50% 50%, black 30%, transparent 100%)",
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        {/* Left: Identity */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/[.16] rounded-full text-[0.65rem] sm:text-xs tracking-[.1em] uppercase text-[#b5b5b5] mb-6">
              <span className="w-[7px] h-[7px] bg-gold rounded-full animate-pulse" />
              SOC Operations · Defensive Security · VAPT
            </div>
          </motion.div>

          <motion.h1
            className="font-display text-[clamp(2.6rem,6.5vw,4.7rem)] font-extrabold leading-[.94] tracking-[-.04em] mb-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
          >
            <span className="block">Saheer</span>
            <span className="block">
              Khan <span className="text-gold">MK</span>
            </span>
          </motion.h1>

          <motion.p
            className="text-base md:text-lg text-[#b5b5b5] leading-relaxed max-w-lg mb-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.23, 1, 0.32, 1] }}
          >
            <span className="text-[#ede9e3] font-medium">
              SOC Analyst L1 &amp; Cybersecurity Analyst
            </span>
            <br />
            BCA Data Science graduate &amp; Offenso OCSP diploma holder focused on Wazuh &amp; Splunk alert triage, incident response, MITRE ATT&amp;CK mapping, and web application security.
          </motion.p>

          <motion.ul
            className="text-sm text-[#a3a3a3] mb-8 space-y-1.5"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.23, 1, 0.32, 1] }}
          >
            <li className="flex items-center gap-2">
              <span className="text-gold" aria-hidden="true">▸</span>
              SOC Monitoring, Alert Triage &amp; Threat Hunting (Wazuh, Splunk)
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold" aria-hidden="true">▸</span>
              Incident Response, Phishing Analysis &amp; MITRE ATT&amp;CK
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold" aria-hidden="true">▸</span>
              Web AppSec &amp; VAPT (Burp Suite, PortSwigger, Nmap, OWASP Top 10)
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold" aria-hidden="true">▸</span>
              Security Automation &amp; AI Engineering (Python, Flask, Docker)
            </li>
          </motion.ul>

          <motion.div
            className="flex flex-wrap gap-2.5 sm:gap-3"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: [0.23, 1, 0.32, 1] }}
          >
            <a
              href="#projects"
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-5 sm:px-6 py-3 min-h-[48px] bg-gold text-black font-display font-bold text-sm rounded-[4px] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_16px_32px_rgba(200,164,74,.28)]"
            >
              View Labs &amp; Projects
            </a>
            <Link
              href="/resume"
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-5 sm:px-6 py-3 min-h-[48px] border border-gold/50 text-[#ede9e3] text-sm rounded-[4px] transition-all duration-300 hover:border-gold hover:text-gold hover:-translate-y-[2px]"
            >
              Resume
            </Link>
            <a
              href="https://github.com/saheer456"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-5 sm:px-6 py-3 min-h-[48px] border border-white/[.18] text-[#b5b5b5] text-sm rounded-[4px] transition-all duration-300 hover:border-gold hover:text-gold hover:-translate-y-[2px]"
            >
              GitHub
            </a>
          </motion.div>
        </div>

        {/* Right: Terminal-style SOC Profile Card */}
        <div>
          <motion.div
            className="bg-white/[.035] border border-white/[.09] rounded-xl overflow-hidden font-mono text-sm"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[.08] bg-black/40">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="text-[#9a9a9a] text-xs ml-2">~/soc-analyst-profile</span>
            </div>

            <div className="p-5 space-y-3 text-xs sm:text-[13px] leading-relaxed">
              <div>
                <span className="text-green-400">saheer@secops</span>
                <span className="text-[#9a9a9a]">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-[#9a9a9a]">$ </span>
                <span className="text-[#ede9e3]">cat ./target-profile.yml</span>
              </div>

              <div className="text-[#b5b5b5] space-y-2 pt-2 border-t border-white/[.06]">
                <div className="flex justify-between gap-4">
                  <span className="text-[#9a9a9a] shrink-0">target_roles</span>
                  <span className="text-[#ede9e3] text-right">SOC L1 · MDR · IR · Jr VAPT</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#9a9a9a] shrink-0">credentials</span>
                  <span className="text-[#ede9e3] text-right">BCA Data Science · Offenso OCSP</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#9a9a9a] shrink-0">siem_stack</span>
                  <span className="text-[#ede9e3] text-right">Wazuh · Splunk SPL · OpenSearch</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#9a9a9a] shrink-0">appsec_vapt</span>
                  <span className="text-[#ede9e3] text-right">Burp Suite · OWASP · Nmap · Nessus</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#9a9a9a] shrink-0">location</span>
                  <span className="text-[#ede9e3] text-right">Kozhikode · Bengaluru / Kochi</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#9a9a9a] shrink-0">shifts</span>
                  <span className="text-green-400 text-right">Open to 24x7 / Rotational</span>
                </div>
              </div>

              <div className="pt-1">
                <span className="text-green-400">saheer@secops</span>
                <span className="text-[#9a9a9a]">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-[#9a9a9a]">$ </span>
                <span className="animate-pulse text-[#ede9e3]">▊</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[#9a9a9a] text-[0.65rem] tracking-[.18em] uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.7 }}
        aria-hidden="true"
      >
        <span>Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-gold to-transparent animate-scroll" />
      </motion.div>
    </section>
  )
}
