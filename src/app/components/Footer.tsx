import Link from "next/link"
import { IconLinkedIn, IconGitHub, IconMail } from "./Icons"

export default function Footer() {
  const year = new Date().getFullYear()

  const socials = [
    {
      href: "https://www.linkedin.com/in/saheer-khan-900b9a26a",
      label: "LinkedIn",
      icon: IconLinkedIn,
      external: true,
    },
    {
      href: "https://github.com/saheer456",
      label: "GitHub",
      icon: IconGitHub,
      external: true,
    },
    {
      href: "mailto:khansaheer424@gmail.com",
      label: "Email",
      icon: IconMail,
      external: false,
    },
  ]

  return (
    <footer className="py-8 px-5 sm:px-8 md:px-12 border-t border-white/[.08] flex flex-col md:flex-row items-center justify-between gap-4 text-center no-print">
      <Link href="/" className="font-display text-xl font-extrabold">
        SK<span className="text-gold">.</span>
      </Link>
      <p className="text-xs text-[#9a9a9a]">
        &copy; {year} Saheer Khan MK &nbsp;·&nbsp; Kozhikode, Kerala · Bengaluru &amp; Kochi, India
      </p>
      <div className="flex items-center gap-3">
        {socials.map((s) => {
          const Icon = s.icon
          return (
            <a
              key={s.label}
              href={s.href}
              target={s.external ? "_blank" : undefined}
              rel={s.external ? "noopener noreferrer" : undefined}
              aria-label={s.label}
              className="w-10 h-10 md:w-9 md:h-9 border border-white/[.1] rounded-lg flex items-center justify-center text-[#a3a3a3] transition-all duration-300 hover:border-gold hover:text-gold hover:-translate-y-0.5"
            >
              <Icon className="w-4 h-4" />
            </a>
          )
        })}
      </div>
    </footer>
  )
}
