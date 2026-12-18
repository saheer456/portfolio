export interface SkillCategory {
  title: string
  icon: "radar" | "bug" | "lock" | "server"
  skills: { name: string }[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: "SOC & Defensive Operations",
    icon: "radar",
    skills: [
      { name: "Microsoft Sentinel" },
      { name: "Azure Log Analytics & KQL" },
      { name: "Wazuh SIEM" },
      { name: "Splunk (SPL & Dashboards)" },
      { name: "Alert Triage & Investigation" },
      { name: "Incident Response" },
      { name: "Threat Hunting" },
      { name: "MITRE ATT&CK Mapping" },
      { name: "Windows Event Logs" },
      { name: "Linux Log Analysis" },
      { name: "Phishing Email Analysis" },
    ],
  },
  {
    title: "VAPT & Web AppSec",
    icon: "bug",
    skills: [
      { name: "Burp Suite" },
      { name: "PortSwigger Academy" },
      { name: "OWASP Top 10" },
      { name: "SQLi & XSS Testing" },
      { name: "Auth & API Security" },
      { name: "Nmap" },
      { name: "Nuclei" },
      { name: "Nessus (Intro)" },
      { name: "OWASP ZAP & Nikto" },
      { name: "Gobuster & Dirsearch" },
      { name: "CVSS Scoring" },
    ],
  },
  {
    title: "Identity, Endpoint & Network",
    icon: "lock",
    skills: [
      { name: "Active Directory" },
      { name: "BloodHound / SharpHound" },
      { name: "Kerberos / LDAP / SMB" },
      { name: "Microsoft Entra ID (MFA / SSO)" },
      { name: "CrowdStrike & Defender (Lab)" },
      { name: "Wireshark" },
      { name: "TCP/IP & DNS" },
      { name: "Kali Linux" },
      { name: "Cisco Packet Tracer" },
    ],
  },
  {
    title: "Automation, Code & Tooling",
    icon: "server",
    skills: [
      { name: "Python & Flask" },
      { name: "Docker & Docker Compose" },
      { name: "OpenSearch" },
      { name: "PowerShell (Basic)" },
      { name: "SQL" },
      { name: "JavaScript / Node.js" },
      { name: "Git & GitHub" },
      { name: "ServiceNow & Jira" },
    ],
  },
]
