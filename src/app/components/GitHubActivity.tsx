import ScrollReveal from "./ScrollReveal"
import { IconFolder, IconGitHub } from "./Icons"

const repositories = [
  {
    name: "Web Application Vulnerability Scanner",
    desc: "Python & Flask OWASP Top 10 scanner with CVSS severity scoring to prioritize remediation.",
    lang: "Python",
    dotColor: "bg-blue-400",
    category: "AppSec · Final-Year BCA Project",
  },
  {
    name: "Wazuh SIEM & SOC Lab Work",
    desc: "Docker Compose single-node Wazuh deployment, alert triage drills, and Kali telemetry testing.",
    lang: "YAML / Shell",
    dotColor: "bg-gold",
    category: "SOC · SIEM Monitoring",
  },
  {
    name: "FRIDAY-AI",
    desc: "Multi-agent AI assistant with ChromaDB semantic memory, RAG retrieval, and provider routing.",
    lang: "TypeScript / Python",
    dotColor: "bg-emerald-400",
    category: "AI Systems · Security Automation",
  },
  {
    name: "CTF & Security Automation Scripts",
    desc: "Log-analysis utilities, Python security scripts, and documented TryHackMe & HTB writeups.",
    lang: "Python",
    dotColor: "bg-blue-400",
    category: "CTF · Security Tooling",
  },
]

export default function GitHubActivity() {
  return (
    <section className="py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 bg-[#0d0d0d]" id="github" aria-label="GitHub activity">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="eyebrow">Open Source</div>
              <h2 className="section-title">GitHub &amp; Technical Activity</h2>
            </div>
            <a
              href="https://github.com/saheer456"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border border-white/[.16] rounded text-xs uppercase tracking-wider text-[#b5b5b5] hover:border-gold hover:text-gold transition-colors self-start sm:self-auto"
            >
              <IconGitHub className="w-4 h-4" />
              @saheer456
            </a>
          </div>
        </ScrollReveal>

        <div className="mt-12 space-y-8">
          <ScrollReveal delay={0.1}>
            <div className="bg-white/[.035] border border-white/[.09] rounded-xl p-6">
              <h3 className="font-display text-sm font-bold mb-4 text-[#ede9e3]">Contribution Activity</h3>
              <div className="overflow-x-auto pb-2 -mx-2 px-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://ghchart.rshah.org/c8a44a/saheer456"
                  alt="Saheer Khan MK GitHub contribution chart"
                  className="min-w-[600px] md:min-w-[720px] w-full h-auto rounded"
                  loading="lazy"
                />
              </div>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-4">
            {repositories.map((repo, i) => (
              <ScrollReveal key={repo.name} delay={0.05 * i}>
                <a
                  href="https://github.com/saheer456?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full bg-white/[.035] border border-white/[.09] rounded-xl p-5 transition-all duration-300 hover:border-gold/30 hover:-translate-y-1 group"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <IconFolder className="w-4 h-4 text-gold shrink-0" />
                    <span className="font-display text-sm font-bold text-[#ede9e3] group-hover:text-gold transition-colors">
                      {repo.name}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#b5b5b5] mb-3 leading-relaxed">{repo.desc}</p>
                  <div className="flex items-center justify-between gap-4 text-[0.68rem] text-[#9a9a9a]">
                    <span className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${repo.dotColor}`} />
                      {repo.lang}
                    </span>
                    <span>{repo.category}</span>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
