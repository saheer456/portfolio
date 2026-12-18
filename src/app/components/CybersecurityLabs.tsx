import ScrollReveal from "./ScrollReveal"
import { IconRadar, IconBug, IconTerminal, IconAward } from "./Icons"

const labCards = [
  {
    title: "SOC & Threat Monitoring",
    subtitle: "Sentinel · Wazuh · Splunk · MITRE ATT&CK",
    icon: IconRadar,
    items: [
      "Cloud SOC home lab & Azure Windows VM honeypot with Microsoft Sentinel + Workbooks",
      "Single-node Wazuh SIEM lab via Docker Compose (manager, indexer, dashboard)",
      "Splunk SPL searches, KQL queries, alert triage & Windows Event ID / Linux log analysis",
      "Phishing email header & payload inspection with MITRE ATT&CK mapping",
    ],
  },
  {
    title: "Web AppSec & VAPT Labs",
    subtitle: "PortSwigger · Burp Suite · OWASP",
    icon: IconBug,
    items: [
      "PortSwigger Web Security Academy: SQLi, XSS, auth & session testing",
      "API security testing and HTTP request manipulation in Burp Suite",
      "Scanning & recon with Nmap, Nuclei, Nessus (intro), OWASP ZAP & Nikto",
    ],
  },
  {
    title: "Active Directory, THM & HTB",
    subtitle: "Identity · Network · CTFs",
    icon: IconTerminal,
    items: [
      "Active Directory & Domain Controller lab concepts (Kerberos, LDAP, SMB)",
      "BloodHound / SharpHound enumeration and Wireshark packet inspection",
      "Hands-on offensive & defensive practice across TryHackMe and Hack The Box",
    ],
  },
  {
    title: "Certifications & Education",
    subtitle: "Credentials & Training",
    icon: IconAward,
    items: [
      "Diploma in Cybersecurity — Offenso Cybersecurity Professional (OCSP)",
      "BCA in Data Science (2026) — Acharya Institute of Graduate Studies, Bengaluru",
      "ISC2 Certified in Cybersecurity (CC) — Exam scheduled Dec 2026",
      "Datacom Cybersecurity Job Simulation (Completed) · IBM & EC-Council certs",
    ],
  },
]

export default function CybersecurityLabs() {
  return (
    <section
      className="py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 bg-[#0d0d0d]"
      id="security"
      aria-label="Cybersecurity labs and credentials"
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="eyebrow">Security Practice</div>
          <h2 className="section-title">Cybersecurity Labs &amp; Credentials</h2>
          <p className="text-[#b5b5b5] mt-4 max-w-2xl leading-relaxed">
            Practical defensive monitoring, vulnerability assessment, and offensive security labs supporting SOC L1, MDR, Incident Response, and Junior VAPT roles.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-5 mt-12">
          {labCards.map((card, i) => {
            const Icon = card.icon
            return (
              <ScrollReveal key={card.title} delay={0.07 * i}>
                <div className="h-full bg-white/[.035] border border-white/[.09] rounded-xl p-6 transition-colors duration-300 hover:border-gold/25">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 bg-gold-dim rounded-lg flex items-center justify-center text-gold shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#ede9e3]">{card.title}</h3>
                      <p className="text-[0.68rem] text-[#9a9a9a] uppercase tracking-[.1em]">{card.subtitle}</p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {card.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#b5b5b5]">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold/80 flex-shrink-0 mt-2" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
