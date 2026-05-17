import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Clock, ArrowUpRight } from 'lucide-react'
import { blogPosts } from '@/lib/data'

export function generateStaticParams() {
  return blogPosts.map(p => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = blogPosts.find(p => p.slug === params.slug)
  if (!post) return { title: 'Post Not Found' }
  return { title: post.title, description: post.excerpt }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find(p => p.slug === params.slug)
  if (!post) notFound()

  const related = blogPosts.filter(p => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      {/* Header */}
      <section className="relative pt-40 pb-16 bg-grid overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#0d9488]/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-3xl mx-auto px-6 relative">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-10">
            <ArrowLeft size={15} /> Back to Blog
          </Link>
          <div className="flex items-center gap-3 mb-6">
            <span className="chip">{post.tag}</span>
            <span className="font-mono text-xs text-slate-500">{post.date}</span>
            <span className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
              <Clock size={11} /> {post.readTime}
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl text-white leading-tight mb-6">
            {post.title}
          </h1>
          <p className="text-slate-300 text-xl leading-relaxed">{post.excerpt}</p>
        </div>
      </section>

      {/* Article body placeholder */}
      <section className="py-16 bg-[#080f1e]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="card p-10 text-center">
            <p className="font-mono text-xs text-[#2dd4bf] uppercase tracking-widest mb-4">Article Content</p>
            <h2 className="font-display text-2xl text-white mb-4">Full article content goes here</h2>
            <p className="text-slate-400 leading-relaxed">
              Replace this section with your actual blog post content. You can use a CMS like Contentful, Sanity, or Payload CMS, or write MDX files directly in your project.
            </p>
          </div>

          {/* Sample article sections */}
          <div className="mt-12 space-y-8 prose-custom">
            {[
              { heading: 'Introduction', body: 'This is where your opening paragraphs go. Explain the problem, set the context, and tell the reader what they will learn by the end of this article.' },
              { heading: 'The Core Concepts', body: 'Break down the main ideas here. Use clear, direct language. Avoid jargon where possible — and define it when you must use it.' },
              { heading: 'Implementation', body: 'Walk through the technical steps or strategic decisions. Code snippets, diagrams, and concrete examples all belong here.' },
              { heading: 'Key Takeaways', body: 'Summarise the most important points. What should the reader walk away knowing or being able to do differently?' },
            ].map(section => (
              <div key={section.heading}>
                <h2 className="font-display text-2xl text-white mb-4">{section.heading}</h2>
                <p className="text-slate-400 leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related posts */}
      <section className="py-20 bg-[#0d1628]/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-3xl text-white mb-10">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map(p => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="card card-lift p-7 group block">
                <div className="flex items-center justify-between mb-4">
                  <span className="chip">{p.tag}</span>
                  <span className="text-xs text-slate-500 font-mono">{p.date}</span>
                </div>
                <h3 className="text-white font-semibold text-lg leading-snug mb-3 group-hover:text-[#5eead4] transition-colors">
                  {p.title}
                </h3>
                <div className="flex items-center justify-between mt-4">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                    <Clock size={11} /> {p.readTime}
                  </span>
                  <span className="text-sm text-slate-500 group-hover:text-[#2dd4bf] transition-colors flex items-center gap-1">
                    Read <ArrowUpRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#080f1e] border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl text-white mb-5">Enjoyed this article?</h2>
          <p className="text-slate-400 mb-8 text-lg">See how we put these ideas into practice for our clients.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/portfolio" className="btn-primary text-base px-7 py-3.5">View Our Work</Link>
            <Link href="/contact" className="btn-ghost text-base px-7 py-3.5">Book a Free Call</Link>
          </div>
        </div>
      </section>
    </>
  )
}
