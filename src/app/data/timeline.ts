export interface TimelineEntry {
  year: string
  title: string
  subtitle: string
  description: string
  tags: string[]
}

export const timeline: TimelineEntry[] = [
  {
    year: "2023 – 2026",
    title: "BCA in Data Science",
    subtitle: "Acharya Institute of Graduate Studies, Bengaluru (BCU)",
    description:
      "Completed Bachelor of Computer Applications in Data Science with coursework across computer networks, DBMS, Java, data structures, web technologies, and data analysis. Built a Python/Flask OWASP Top 10 & CVSS vulnerability scanner as final-year project.",
    tags: ["Computer Networks", "DBMS", "Python / Flask", "Data Science"],
  },
  {
    year: "Oct – Nov 2025",
    title: "Web Development Intern",
    subtitle: "Connectfor · Carevia Foundation",
    description:
      "Gained hands-on experience in production web development workflows, debugging, and technical communication while contributing to live web platforms.",
    tags: ["Web Development", "Debugging", "Production"],
  },
  {
    year: "2025 – 2026",
    title: "Diploma in Cybersecurity (Offenso OCSP) & Hands-On Labs",
    subtitle: "Offenso, Calicut · PortSwigger · TryHackMe · HTB",
    description:
      "Completed Diploma in Cybersecurity (Offenso OCSP) alongside Datacom job simulation, Wazuh Docker Compose SIEM monitoring lab, Splunk SPL & alert triage drills, PortSwigger Web Security Academy, and Active Directory / BloodHound labs.",
    tags: ["Wazuh SIEM", "Splunk", "Burp Suite", "Active Directory"],
  },
  {
    year: "2026",
    title: "Targeting SOC Analyst L1, MDR, Incident Response & Junior VAPT",
    subtitle: "Kozhikode · Open to Bengaluru & Kochi (24x7 / Rotational)",
    description:
      "Actively pursuing entry-level SOC Analyst L1, Threat Monitoring / MDR, Junior Incident Response, Vulnerability Management, and Junior VAPT/AppSec roles while preparing for the ISC2 Certified in Cybersecurity (CC) exam.",
    tags: ["SOC L1", "Threat Monitoring", "Incident Response", "VAPT"],
  },
]
