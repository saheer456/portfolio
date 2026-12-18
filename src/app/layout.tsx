import type { Metadata, Viewport } from "next"
import { Syne, DM_Sans } from "next/font/google"
import "./globals.css"

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#070707",
}

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
})

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
})

const SITE_URL = "https://saheerkhan.app"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Saheer Khan MK — SOC Analyst L1 & Cybersecurity Analyst",
    template: "%s | Saheer Khan MK",
  },
  description:
    "Saheer Khan MK — BCA Data Science graduate & Offenso OCSP Diploma holder targeting SOC Analyst L1, Threat Monitoring / MDR, Incident Response, and Junior VAPT / AppSec roles in Bengaluru & Kochi. Hands-on with Wazuh SIEM, Splunk, MITRE ATT&CK, Burp Suite, OWASP Top 10, and Python.",
  keywords: [
    "Saheer Khan MK",
    "Saheer Khan",
    "SOC Analyst L1",
    "Security Operations Analyst",
    "Junior Cybersecurity Analyst",
    "Threat Monitoring Analyst",
    "MDR Analyst",
    "Junior Incident Response Analyst",
    "Junior VAPT Analyst",
    "Vulnerability Management Analyst",
    "Application Security Trainee",
    "Email Phishing Analyst",
    "Threat Intelligence Analyst",
    "Wazuh SIEM",
    "Microsoft Sentinel",
    "Azure Log Analytics",
    "KQL",
    "Splunk SPL",
    "MITRE ATT&CK",
    "Burp Suite",
    "OWASP Top 10",
    "Offenso OCSP",
    "Bengaluru cybersecurity",
    "Kochi Infopark cybersecurity",
    "Kozhikode",
  ],
  authors: [{ name: "Saheer Khan MK", url: SITE_URL }],
  creator: "Saheer Khan MK",
  publisher: "Saheer Khan MK",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Saheer Khan MK — SOC Analyst L1 & Cybersecurity Analyst",
    description:
      "Defensive security operations (Wazuh SIEM, Splunk, alert triage, MITRE ATT&CK), VAPT & Web AppSec (Burp Suite, OWASP Top 10, Nmap), and Python security automation.",
    url: SITE_URL,
    siteName: "Saheer Khan MK",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saheer Khan MK — SOC Analyst L1 & Cybersecurity Analyst",
    description:
      "Wazuh SIEM, Splunk SPL, Incident Response, MITRE ATT&CK, Burp Suite, OWASP Top 10 & Python security tooling. Open to Bengaluru & Kochi.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Cybersecurity",
}

const globalJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Saheer Khan MK",
      alternateName: ["Saheer Khan", "Saheer Khan M K"],
      url: SITE_URL,
      email: "mailto:khansaheer424@gmail.com",
      jobTitle: "SOC Analyst L1 & Cybersecurity Analyst",
      description:
        "Entry-level Cybersecurity & SOC Operations Analyst with a BCA in Data Science and Diploma in Cybersecurity (Offenso OCSP). Experienced in Wazuh SIEM, Splunk SPL, alert triage, MITRE ATT&CK mapping, incident response drills, and OWASP Top 10 web vulnerability testing.",
      sameAs: [
        "https://github.com/saheer456",
        "https://www.linkedin.com/in/saheer-khan-900b9a26a",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kozhikode",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      workLocation: [
        { "@type": "City", name: "Bengaluru" },
        { "@type": "City", name: "Kochi" },
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Acharya Institute of Graduate Studies, Bengaluru",
      },
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Diploma in Cybersecurity (Offenso OCSP)",
          credentialCategory: "Diploma",
          recognizedBy: { "@type": "Organization", name: "Offenso, Calicut" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Bachelor of Computer Applications (BCA) in Data Science",
          credentialCategory: "Bachelor Degree",
        },
      ],
      knowsAbout: [
        "Security Operations Center (SOC)",
        "Microsoft Sentinel",
        "Azure Log Analytics",
        "Kusto Query Language (KQL)",
        "Wazuh SIEM",
        "Splunk SPL",
        "Alert Triage",
        "Incident Response",
        "Threat Hunting",
        "MITRE ATT&CK",
        "Phishing Email Analysis",
        "Vulnerability Assessment and Penetration Testing (VAPT)",
        "OWASP Top 10",
        "Burp Suite",
        "PortSwigger Web Security Academy",
        "Nmap",
        "Nuclei",
        "Nessus",
        "Active Directory Security",
        "BloodHound",
        "Wireshark",
        "Python",
        "Flask",
        "Docker",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Saheer Khan MK — Cybersecurity Portfolio",
      description:
        "Portfolio, security labs, technical articles, and resume of Saheer Khan MK (SOC Analyst L1, Threat Monitoring, Incident Response, VAPT).",
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en-IN",
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en-IN"
      className={`${syne.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
