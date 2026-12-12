import Link from "next/link"
import ScrollReveal from "./ScrollReveal"

export default function FlagshipProject() {
  return (
    <section
      className="py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 bg-[#0d0d0d]"
      id="projects"
      aria-label="Flagship SOC security lab"
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="eyebrow">Featured Security Lab</div>
          <h2 className="section-title">SOC &amp; Defensive Operations</h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mt-12 items-center">
          {/* Left: Architecture flow card */}
          <ScrollReveal delay={0.1}>
            <div className="bg-white/[.035] border border-white/[.09] rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[.08] bg-black/40">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="text-[#9a9a9a] text-xs ml-2 font-mono">wazuh-soc-lab · docker-compose.yml</span>
              </div>
              <div className="p-6 sm:p-8 flex flex-col items-center justify-center min-h-[290px] bg-gradient-to-br from-amber-950/30 via-zinc-900/80 to-black">
                <div className="text-center space-y-4 w-full">
                  <div className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#ede9e3] via-gold-l to-gold">
                    WAZUH SIEM
                  </div>
                  <div className="text-xs tracking-[.2em] uppercase text-[#a3a3a3]">
                    Self-Hosted Security Monitoring Pipeline
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2 pt-4">
                    {[
                      "Kali Attack Sim",
                      "Wazuh Manager",
                      "OpenSearch Indexer",
                      "Wazuh Dashboard",
                      "MITRE Triage",
                    ].map((label, i) => (
                      <div key={label} className="flex flex-col sm:flex-row items-center gap-1.5">
                        <span className="inline-flex items-center px-3 py-1.5 rounded border border-white/[.14] bg-white/[.05] text-[11px] font-mono text-[#ede9e3] whitespace-nowrap">
                          {label}
                        </span>
                        {i < 4 && (
                          <>
                            <span className="text-gold text-xs hidden sm:inline" aria-hidden="true">→</span>
                            <span className="text-gold text-xs sm:hidden" aria-hidden="true">↓</span>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Lab details */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl md:text-3xl font-display font-bold tracking-tight">
                  Wazuh Security Monitoring Lab
                </h3>
                <p className="text-sm text-gold uppercase tracking-[.1em] mt-1">
                  SIEM Deployment · Log Analysis · Alert Triage
                </p>
              </div>

              <p className="text-[#b5b5b5] leading-relaxed">
                Deployed a containerized single-node Wazuh SIEM stack (manager, OpenSearch indexer, and dashboard)
                with Docker Compose to simulate SOC alert triage, log correlation, and incident investigation.
              </p>

              <div className="space-y-3">
                <h4 className="text-xs tracking-[.15em] uppercase text-[#9a9a9a]">
                  Implementation &amp; Triage Workflow
                </h4>
                <ul className="space-y-2 text-sm text-[#b5b5b5]">
                  {[
                    "Provisioned Wazuh Manager, Indexer, and Dashboard via Docker Compose",
                    "Troubleshot inter-container connectivity, TLS certificates, and memory/resource limits",
                    "Generated controlled attack telemetry from Kali Linux against monitored endpoints",
                    "Investigated alerts in the Wazuh Dashboard and mapped activity to MITRE ATT&CK",
                    "Practised Windows Event ID, Linux syslog, and suspicious process investigation",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-gold mt-0.5 flex-shrink-0" aria-hidden="true">▸</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {["Wazuh SIEM", "Docker Compose", "OpenSearch", "Kali Linux", "Linux Logs", "MITRE ATT&CK"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-white/[.04] border border-white/[.1] rounded text-xs text-[#b5b5b5]"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-black font-display font-bold text-sm rounded-[4px] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_12px_24px_rgba(200,164,74,.25)]"
                >
                  View Full SOC Profile
                  <span className="text-xs" aria-hidden="true">→</span>
                </Link>
                <a
                  href="https://github.com/saheer456?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/[.18] text-[#b5b5b5] text-sm rounded-[4px] transition-all duration-300 hover:border-gold hover:text-gold"
                >
                  GitHub Repositories
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
