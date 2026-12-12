import type { Metadata } from "next"
import Navbar from "@/app/components/Navbar"
import Hero from "@/app/components/Hero"
import FlagshipProject from "@/app/components/FlagshipProject"
import EngineeringProjects from "@/app/components/EngineeringProjects"
import TechnicalStack from "@/app/components/TechnicalStack"
import GitHubActivity from "@/app/components/GitHubActivity"
import Blogs from "@/app/components/Blogs"
import CybersecurityLabs from "@/app/components/CybersecurityLabs"
import EngineeringTimeline from "@/app/components/EngineeringTimeline"
import Contact from "@/app/components/Contact"
import Footer from "@/app/components/Footer"
import { flagshipProject, otherProjects } from "@/app/data/projects"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
}

const SITE_URL = "https://saheerkhan.app"

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: "Saheer Khan MK — SOC Analyst L1 & Cybersecurity Portfolio",
      mainEntity: { "@id": `${SITE_URL}/#person` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "ItemList",
      name: "Security Labs & Engineering Projects",
      itemListElement: [flagshipProject, ...otherProjects].map((project, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: project.title,
        description: project.description,
        url: project.url.startsWith("http") ? project.url : `${SITE_URL}${project.url}`,
      })),
    },
  ],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <FlagshipProject />
        <EngineeringProjects />
        <TechnicalStack />
        <CybersecurityLabs />
        <GitHubActivity />
        <Blogs />
        <EngineeringTimeline />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
