'use client'
import Link from 'next/link'
import { ArrowUpRight, Clock } from 'lucide-react'
import { blogPosts } from '@/lib/data'
import { useReveal } from '@/components/ui/useReveal'

export default function BlogPreview() {
  const ref = useReveal()
  const posts = blogPosts.slice(0, 3)

  return (
    <section className="py-28 bg-[#0d1628]/40 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative" ref={ref}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="reveal">
            <span className="section-label">Insights</span>
            <h2 className="font-display text-4xl md:text-5xl text-white">
              From the <span className="h-accent italic">blog</span>
            </h2>
          </div>
          <div className="reveal">
            <Link href="/blog" className="btn-ghost">All articles <ArrowUpRight size={15} /></Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {posts.map((post, i) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}
              className="reveal card card-lift p-7 group block"
              style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="flex items-center justify-between mb-5">
                <span className="chip">{post.tag}</span>
                <span className="text-xs text-slate-500 font-mono">{post.date}</span>
              </div>
              <h3 className="text-white font-semibold text-lg leading-snug mb-3 group-hover:text-[#5eead4] transition-colors">
                {post.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{post.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                  <Clock size={12} /> {post.readTime}
                </span>
                <span className="text-sm text-slate-500 group-hover:text-[#2dd4bf] transition-colors flex items-center gap-1">
                  Read <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
