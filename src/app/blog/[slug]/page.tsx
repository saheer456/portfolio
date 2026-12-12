import { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import { blogPosts } from "@/app/data/blogs"

const SITE_URL = "https://saheerkhan.app"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return {
      title: "Article Not Found",
      description: "The requested technical article could not be found.",
    }
  }

  const url = `${SITE_URL}/blog/${slug}`

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: `${post.title} | Saheer Khan MK`,
      description: post.excerpt,
      url,
      type: "article",
      publishedTime: post.date,
      authors: ["Saheer Khan MK"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Saheer Khan MK`,
      description: post.excerpt,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    notFound()
  }

  const articleUrl = `${SITE_URL}/blog/${post.slug}`
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        dateModified: post.date,
        url: articleUrl,
        mainEntityOfPage: articleUrl,
        keywords: post.keywords.join(", "),
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: "Saheer Khan MK",
          url: SITE_URL,
        },
        publisher: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: "Saheer Khan MK",
        },
        image: `${SITE_URL}/opengraph-image.png`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Writing", item: `${SITE_URL}/#blogs` },
          { "@type": "ListItem", position: 3, name: post.title, item: articleUrl },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Navbar />
      <div className="min-h-screen bg-[#070707] text-[#ede9e3] flex flex-col pt-[70px] font-body selection:bg-gold-dim selection:text-gold">
        <main className="flex-1 py-12 sm:py-16 px-5 sm:px-8 md:px-12 max-w-3xl mx-auto w-full">
          <Link
            href="/#blogs"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#a3a3a3] hover:text-gold transition-colors mb-8"
          >
            <span aria-hidden="true">←</span> Back to All Articles
          </Link>

          <article className="w-full">
            <div className="flex items-center gap-3 text-xs tracking-[.1em] uppercase text-gold mb-4">
              <time dateTime={post.date}>{post.date}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readTime} read</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] mb-6">
              {post.title}
            </h1>

            <p className="text-[#b5b5b5] text-base md:text-lg leading-relaxed mb-8 italic border-l-2 border-gold pl-4 py-1 bg-white/[.02]">
              {post.excerpt}
            </p>

            <div className="w-full h-[1px] bg-white/[.08] mb-10" />

            <div
              className="text-[#ede9e3] space-y-6 leading-relaxed text-sm sm:text-base
                [&>h3]:font-display [&>h3]:text-xl [&>h3]:sm:text-2xl [&>h3]:font-bold [&>h3]:mt-10 [&>h3]:mb-4 [&>h3]:text-gold
                [&>h4]:font-display [&>h4]:text-lg [&>h4]:font-bold [&>h4]:mt-8 [&>h4]:mb-3 [&>h4]:text-[#ede9e3]
                [&>p]:text-[#b5b5b5] [&>p]:mb-6
                [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2 [&>ul]:text-[#b5b5b5] [&>ul]:mb-6
                [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:space-y-2 [&>ol]:text-[#b5b5b5] [&>ol]:mb-6
                [&>pre]:bg-black/60 [&>pre]:border [&>pre]:border-white/[.1] [&>pre]:p-5 [&>pre]:rounded-lg [&>pre]:overflow-x-auto [&>pre]:my-6 [&>pre]:font-mono [&>pre]:text-xs [&>pre]:leading-relaxed
                [&>pre>code]:bg-transparent [&>pre>code]:p-0 [&>pre>code]:text-emerald-300
                [&>table]:w-full [&>table]:border-collapse [&>table]:my-8 [&>table]:text-left
                [&>table_th]:border-b [&>table_th]:border-white/[.16] [&>table_th]:pb-3 [&>table_th]:font-display [&>table_th]:text-xs [&>table_th]:tracking-wider [&>table_th]:uppercase [&>table_th]:text-[#9a9a9a]
                [&>table_td]:border-b [&>table_td]:border-white/[.08] [&>table_td]:py-3 [&>table_td]:text-sm [&>table_td]:text-[#b5b5b5]
                [&>table_strong]:text-gold"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </article>

          <div className="w-full h-[1px] bg-white/[.08] my-12" />
          <div className="flex flex-wrap justify-between items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-gold hover:text-gold-l transition-all"
            >
              <span aria-hidden="true">←</span> Back to Home
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#b5b5b5] hover:text-gold transition-all"
            >
              View Resume <span aria-hidden="true">→</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    </>
  )
}
