export interface Project {
  title: string
  type: string
  description: string
  tech: string[]
  status: "live" | "lab"
  url: string
  linkLabel?: string
  gradient: string
  icon: string
}

export const flagshipProject: Project = {
  title: "Wazuh Security Monitoring Lab",
  type: "SOC Operations · Self-Hosted SIEM Lab",
  description:
    "Deployed a single-node Wazuh SIEM environment using Docker Compose (manager, OpenSearch indexer, and dashboard). Resolved TLS certificate and resource-allocation issues, generated controlled lab telemetry from Kali Linux, and triaged resulting security alerts.",
  tech: ["Wazuh SIEM", "Docker Compose", "OpenSearch", "Kali Linux", "Alert Triage", "MITRE ATT&CK"],
  status: "lab",
  url: "https://github.com/saheer456?tab=repositories",
  linkLabel: "GitHub Repositories",
  gradient: "from-amber-950/60 via-zinc-900 to-black",
  icon: "radar",
}

export const otherProjects: Project[] = [
  {
    title: "Cloud SOC Home Lab & Honeypot (Microsoft Sentinel)",
    type: "Cloud Security · Azure SIEM & Threat Detection",
    description:
      "Deployed an isolated Azure Windows VM honeypot connected to Log Analytics Workspace and Microsoft Sentinel to ingest unauthorized login telemetry, enrich attacker IPs with geolocation data, and visualize live attack origins via Sentinel Workbooks.",
    tech: ["Microsoft Sentinel", "Azure Log Analytics", "KQL", "Sentinel Workbooks", "Windows Honeypot"],
    status: "lab",
    url: "/blog/microsoft-sentinel-soc-honeypot-lab",
    linkLabel: "Read Lab Architecture",
    gradient: "from-sky-950/70 via-blue-950/40 to-zinc-950",
    icon: "shield",
  },
  {
    title: "Web Application Vulnerability Scanner",
    type: "Final-Year BCA Project · AppSec & VAPT",
    description:
      "Python and Flask scanner built to test web applications for selected OWASP Top 10 weaknesses (SQLi, XSS, security headers) and prioritize findings using CVSS severity scoring.",
    tech: ["Python", "Flask", "OWASP Top 10", "CVSS", "BeautifulSoup"],
    status: "lab",
    url: "/blog/web-vulnerability-scanning-python",
    linkLabel: "Read Architecture Breakdown",
    gradient: "from-red-950/70 via-rose-950/40 to-zinc-950",
    icon: "bug",
  },
  {
    title: "SOC Monitoring & Threat Hunting Drills",
    type: "Defensive Security · Wazuh & Splunk",
    description:
      "Hands-on alert triage, Splunk SPL queries and dashboards, Windows Event ID & Linux log analysis, phishing email inspection, and MITRE ATT&CK technique mapping in training scenarios.",
    tech: ["Splunk SPL", "Wazuh", "Windows Event Logs", "MITRE ATT&CK", "Phishing Analysis"],
    status: "lab",
    url: "/resume",
    linkLabel: "View Lab & Skill Details",
    gradient: "from-amber-950/50 via-stone-900 to-zinc-950",
    icon: "shield",
  },
  {
    title: "Web AppSec Testing (Burp & PortSwigger)",
    type: "Application Security · Offensive Testing",
    description:
      "Completed hands-on PortSwigger Web Security Academy labs covering SQL injection, XSS, authentication/session flaws, API security testing, and HTTP request manipulation in Burp Suite.",
    tech: ["Burp Suite", "PortSwigger", "SQLi", "XSS", "API Security"],
    status: "lab",
    url: "https://github.com/saheer456?tab=repositories",
    linkLabel: "View GitHub Profile",
    gradient: "from-orange-950/60 via-zinc-900 to-zinc-950",
    icon: "lock",
  },
  {
    title: "Active Directory & Network Security Labs",
    type: "Identity & Network · Kali & Wireshark",
    description:
      "Lab exploration of Active Directory & Domain Controller concepts, BloodHound/SharpHound enumeration, Kerberos/LDAP/SMB, Wireshark packet inspection, and Cisco Packet Tracer topologies.",
    tech: ["Active Directory", "BloodHound", "Wireshark", "Kali Linux", "Nmap"],
    status: "lab",
    url: "/blog/tryhackme-workflow-ctf",
    linkLabel: "Read CTF Methodology",
    gradient: "from-emerald-950/60 via-teal-950/30 to-zinc-950",
    icon: "network",
  },
  {
    title: "FRIDAY AI",
    type: "AI Systems · Autonomous Assistant",
    description:
      "Multi-agent AI assistant with semantic memory, local ChromaDB RAG, multi-provider LLM routing, tool orchestration, and containerized Docker + Cloudflare deployment.",
    tech: ["React", "TypeScript", "Python", "RAG", "Docker"],
    status: "live",
    url: "https://friday-ai.saheerkhan.app/",
    linkLabel: "Live Site",
    gradient: "from-indigo-950/70 via-purple-950/40 to-zinc-950",
    icon: "cpu",
  },
  {
    title: "ZeroLogic",
    type: "Personal · Python Learning Platform",
    description:
      "Mobile-first Python learning platform with interactive lessons, Monaco Editor code playground, progress tracking, and Supabase authentication.",
    tech: ["React", "TypeScript", "Vite", "Supabase", "Monaco Editor"],
    status: "live",
    url: "https://saheer456.github.io/Zerologic/",
    linkLabel: "Live Site",
    gradient: "from-slate-900 via-blue-950/50 to-zinc-950",
    icon: "code",
  },
  {
    title: "Carevia Foundation",
    type: "Internship · NGO Web Platform",
    description:
      "Production website for a Section 8 NGO focused on empowering women and healthcare access, contributed to during my web development internship with Connectfor.",
    tech: ["HTML/CSS", "JavaScript", "Full Stack"],
    status: "live",
    url: "https://www.carevia.net/",
    linkLabel: "Live Site",
    gradient: "from-zinc-900 via-slate-800/60 to-zinc-950",
    icon: "heart",
  },
  {
    title: "UV Sign",
    type: "Client · Business Website",
    description:
      "Mobile-first lead-generation website for a UV printing business in Kozhikode, Kerala, engineered for fast load speed and local search visibility.",
    tech: ["HTML5", "CSS3", "JavaScript", "SEO"],
    status: "live",
    url: "https://www.uvsign.in/",
    linkLabel: "Live Site",
    gradient: "from-teal-950/70 via-emerald-950/40 to-zinc-950",
    icon: "globe",
  },
]
