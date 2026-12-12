import Link from "next/link"
import ScrollReveal from "./ScrollReveal"
import { blogPosts } from "@/app/data/blogs"

export default function Blogs() {
  return (
    <section className="py-20 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12" id="blogs" aria-label="Technical writing">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="eyebrow">Writing</div>
          <h2 className="section-title">Technical Writing &amp; Notes</h2>
          <p className="text-[#b5b5b5] mt-4 max-w-xl leading-relaxed">
            Notes on vulnerability scanning, CTF methodology, containerized sandboxes, and AI systems.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-5 mt-12">
          {blogPosts.map((post, i) => (
            <ScrollReveal key={post.slug} delay={0.05 * i}>
              <Link
                href={`/blog/${post.slug}`}
                className="block h-full bg-white/[.035] border border-white/[.09] rounded-xl p-6 transition-all duration-300 hover:border-gold/30 hover:-translate-y-1 group"
              >
                <div className="flex items-center gap-3 text-[0.68rem] text-[#9a9a9a] uppercase tracking-[.08em] mb-3">
                  <time dateTime={post.date}>{post.date}</time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime} read</span>
                </div>
                <h3 className="font-display text-base font-bold mb-2 text-[#ede9e3] group-hover:text-gold transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-[#b5b5b5] leading-relaxed">{post.excerpt}</p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
