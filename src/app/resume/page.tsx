import type { Metadata } from "next"
import Link from "next/link"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import PrintButton from "@/app/components/PrintButton"
import { IconDownload } from "@/app/components/Icons"

export const metadata: Metadata = {
  title: "Resume — SOC Analyst L1 & Cybersecurity",
  description:
    "Master resume of Saheer Khan MK — BCA Data Science graduate & Offenso OCSP Diploma holder targeting SOC Analyst L1, Threat Monitoring / MDR, Junior Incident Response, and Junior VAPT / AppSec roles.",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: "Saheer Khan MK — Cybersecurity & SOC Analyst L1 Resume",
    description:
      "Wazuh SIEM, Splunk SPL, MITRE ATT&CK, Burp Suite, PortSwigger, OWASP Top 10, Active Directory labs, Offenso OCSP, and Python security automation.",
    url: "/resume",
    type: "profile",
  },
}

const skillGroups = [
  {
    label: "SOC & Defensive Operations",
    items:
      "Microsoft Sentinel, Azure Log Analytics (KQL), Sentinel Workbooks, Wazuh SIEM, Splunk (SPL searches & dashboards), Alert triage & investigation, Windows Event Logs, Linux log analysis, Threat-hunting exercises, Incident-response simulations, Phishing email analysis, MITRE ATT&CK mapping",
  },
  {
    label: "Web & Vulnerability Assessment",
    items:
      "Burp Suite, PortSwigger Web Security Academy, OWASP Top 10, SQL injection, XSS, Auth & session testing, API security testing, Nmap, Nuclei, Nessus (basic exposure), Nikto, OWASP ZAP, Gobuster, Dirsearch, CVSS scoring",
  },
  {
    label: "Identity & Endpoint Security",
    items:
      "Active Directory, Domain Controller concepts, BloodHound / SharpHound (lab exposure), Kerberos, LDAP, SMB, Microsoft Entra ID, MFA, Conditional Access, SSO, CrowdStrike & Microsoft Defender (practice exposure)",
  },
  {
    label: "Network & Systems",
    items:
      "TCP/IP, DNS, OSI model, common ports, Wireshark, Cisco Packet Tracer, Kali Linux, Linux CLI, Windows, VirtualBox, VMware",
  },
  {
    label: "Security Testing & Auditing",
    items:
      "Metasploit fundamentals, Hydra, John the Ripper, Hashcat, Mimikatz (authorized lab exposure), OSINT, CTFs",
  },
  {
    label: "Programming & Tooling",
    items:
      "Python, Flask, Java, JavaScript, Node.js, SQL, PowerShell (basic), Git, GitHub, Docker, Docker Compose, ServiceNow, Jira",
  },
]

const labs = [
  {
    title: "Cloud-Based SOC Home Lab & Honeypot Deployment",
    stack: "Microsoft Sentinel, Azure Log Analytics, KQL, Sentinel Workbooks, Windows VM",
    detail:
      "Deployed an isolated Azure Windows VM honeypot and integrated it with Log Analytics Workspace and Microsoft Sentinel to ingest unauthorized login telemetry, enrich attacker source IPs with geolocation data, and visualize live attack origins via a custom Sentinel attack map workbook.",
  },
  {
    title: "Wazuh Security Monitoring Lab",
    stack: "Wazuh, Docker Compose, Linux, OpenSearch",
    detail:
      "Deployed a single-node Wazuh environment using Docker Compose (manager, indexer, dashboard). Troubleshot connectivity, certificate, and resource-allocation issues; generated controlled lab activity from Kali Linux and investigated alerts in the Wazuh dashboard.",
  },
  {
    title: "Web Application Vulnerability Scanner",
    stack: "Python, Flask, OWASP Top 10, CVSS",
    detail:
      "Built as final-year BCA project to check web applications for selected OWASP Top 10 issues and rate findings using CVSS to support remediation prioritization.",
  },
  {
    title: "SOC Monitoring, Threat Hunting & Incident-Response Exercises",
    stack: "Wazuh, Splunk",
    detail:
      "Practised Wazuh alert investigation, Splunk SPL searches and dashboards, Windows Event ID review, Linux log analysis, suspicious process and network investigation, phishing analysis, IR simulations, and MITRE ATT&CK mapping.",
  },
  {
    title: "Web Application Security Testing",
    stack: "Burp Suite, PortSwigger Web Security Academy",
    detail:
      "Completed hands-on PortSwigger labs covering SQL injection, XSS, authentication/session flaws, API security testing, and HTTP request manipulation via Burp Suite.",
  },
  {
    title: "Web Vulnerability Assessment & Active Directory Labs",
    stack: "Nmap, Nuclei, Nessus, OWASP ZAP, Nikto, BloodHound, Wireshark",
    detail:
      "Practised service enumeration, vulnerability scanning, remediation reporting, Wireshark packet inspection, and lab-based Active Directory / BloodHound exploration.",
  },
]

const targetRoles = [
  "SOC Analyst L1 / Security Operations Analyst",
  "Junior Security Analyst / Cybersecurity Analyst",
  "Threat Monitoring / MDR Analyst",
  "Junior Incident Response Analyst",
  "Junior VAPT Analyst / Penetration Tester",
  "Vulnerability Management Analyst",
  "Email / Phishing Analyst",
  "Threat Intelligence Analyst (Junior)",
  "Application Security Trainee",
]

export default function ResumePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#070707] pt-[70px] flex-1">
        {/* Header */}
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 mb-6 text-sm text-[#a3a3a3] hover:text-gold transition-colors no-print"
            >
              <span aria-hidden="true">←</span>
              Back to Portfolio
            </Link>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold mb-3 text-[#ede9e3]">
              Saheer Khan MK
            </h1>
            <p className="text-gold text-sm sm:text-base uppercase tracking-[.12em] font-medium mb-3">
              Entry-Level Cybersecurity · SOC Operations · Network Security
            </p>
            <p className="text-[#b5b5b5] text-sm mb-8">
              Kozhikode, Kerala, India · Open to Bengaluru &amp; Kochi · Open to 24x7 / Rotational Shifts
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 no-print">
              <a
                href="/resume.docx"
                download="Saheer_Khan_MK_Resume.docx"
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] bg-gold text-black font-display font-bold text-sm rounded-[4px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(200,164,74,.28)]"
              >
                <IconDownload className="w-4 h-4" />
                Download Resume (.docx)
              </a>
              <PrintButton />
            </div>
          </div>
        </section>

        {/* Master Resume Body */}
        <section className="py-6 px-4 sm:px-6 md:px-12">
          <div className="max-w-4xl mx-auto bg-white/[.035] border border-white/[.09] rounded-xl p-6 sm:p-10 md:p-12 space-y-10">
            {/* Summary */}
            <div>
              <h2 className="text-xl font-display font-bold text-[#ede9e3] mb-3 flex items-center gap-2">
                <span className="text-gold" aria-hidden="true">▸</span>
                Professional Summary
              </h2>
              <p className="text-sm sm:text-base text-[#b5b5b5] leading-relaxed">
                BCA graduate in Data Science with a completed Diploma in Cybersecurity (Offenso OCSP) and hands-on
                practice across defensive security operations, web application security, vulnerability assessment, and
                security automation. Practised Wazuh and Splunk alert investigation, Windows and Linux log review,
                threat-hunting exercises, incident-response simulations, and MITRE ATT&amp;CK mapping. Built a
                Python/Flask web application vulnerability scanner and a self-hosted Wazuh monitoring lab, alongside
                practical exercises on PortSwigger Web Security Academy, TryHackMe, and Hack The Box.
              </p>
            </div>

            {/* Target Roles */}
            <div>
              <h2 className="text-xl font-display font-bold text-[#ede9e3] mb-3 flex items-center gap-2">
                <span className="text-gold" aria-hidden="true">▸</span>
                Target Roles
              </h2>
              <div className="flex flex-wrap gap-2">
                {targetRoles.map((role) => (
                  <span
                    key={role}
                    className="px-3 py-1.5 bg-gold-dim border border-gold/25 rounded text-xs text-[#ede9e3]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h2 className="text-xl font-display font-bold text-[#ede9e3] mb-4 flex items-center gap-2">
                <span className="text-gold" aria-hidden="true">▸</span>
                Technical Skills
              </h2>
              <div className="space-y-3">
                {skillGroups.map((group) => (
                  <div key={group.label} className="text-sm leading-relaxed">
                    <span className="font-semibold text-[#ede9e3]">{group.label}: </span>
                    <span className="text-[#b5b5b5]">{group.items}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects & Practical Labs */}
            <div>
              <h2 className="text-xl font-display font-bold text-[#ede9e3] mb-4 flex items-center gap-2">
                <span className="text-gold" aria-hidden="true">▸</span>
                Projects &amp; Practical Labs
              </h2>
              <div className="space-y-5">
                {labs.map((lab) => (
                  <div key={lab.title} className="border-l-2 border-gold/40 pl-4">
                    <h3 className="font-display text-base font-bold text-[#ede9e3]">{lab.title}</h3>
                    <p className="text-xs text-gold uppercase tracking-wider mt-0.5 mb-1.5">{lab.stack}</p>
                    <p className="text-sm text-[#b5b5b5] leading-relaxed">{lab.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience & Education */}
            <div className="grid sm:grid-cols-2 gap-8 pt-4 border-t border-white/[.08]">
              <div>
                <h2 className="text-xl font-display font-bold text-[#ede9e3] mb-3 flex items-center gap-2">
                  <span className="text-gold" aria-hidden="true">▸</span>
                  Experience
                </h2>
                <h3 className="font-semibold text-[#ede9e3] text-sm">
                  Web Development Intern — Connectfor
                </h3>
                <p className="text-xs text-gold mt-0.5 mb-2">1 October 2025 – 1 November 2025</p>
                <p className="text-sm text-[#b5b5b5] leading-relaxed">
                  Gained exposure to production web development workflows, debugging, and technical communication.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-display font-bold text-[#ede9e3] mb-3 flex items-center gap-2">
                  <span className="text-gold" aria-hidden="true">▸</span>
                  Education
                </h2>
                <h3 className="font-semibold text-[#ede9e3] text-sm">
                  Bachelor of Computer Applications (BCA), Data Science
                </h3>
                <p className="text-xs text-gold mt-0.5 mb-2">
                  Acharya Institute of Graduate Studies, Bengaluru (BCU) · Graduated 2026
                </p>
                <p className="text-sm text-[#b5b5b5] leading-relaxed">
                  Computer networks, DBMS, Java, data structures, software engineering, web technologies, and data analysis.
                </p>
              </div>
            </div>

            {/* Certifications */}
            <div className="pt-4 border-t border-white/[.08]">
              <h2 className="text-xl font-display font-bold text-[#ede9e3] mb-3 flex items-center gap-2">
                <span className="text-gold" aria-hidden="true">▸</span>
                Certifications &amp; Training
              </h2>
              <ul className="space-y-2 text-sm text-[#b5b5b5]">
                <li>• Diploma in Cybersecurity — Offenso Cybersecurity Professional (OCSP), Offenso, Calicut</li>
                <li>• ISC2 Certified in Cybersecurity (CC) — Exam scheduled for 2 December 2026 (in progress)</li>
                <li>• Datacom Cybersecurity Job Simulation — Completed</li>
                <li>• IBM Certifications: Big Data, Watson AI, and RDBMS</li>
                <li>• EC-Council Cloud Computing Certification</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 px-4 sm:px-6 md:px-12 no-print">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-4 text-[#ede9e3]">
              Interested in working together?
            </h2>
            <p className="text-[#b5b5b5] mb-8">
              Let&apos;s connect and discuss how I can contribute to your team&apos;s security operations.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center px-6 py-3 min-h-[48px] bg-gold text-black font-display font-bold text-sm rounded-[4px] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(200,164,74,.28)]"
            >
              Get in Touch
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
