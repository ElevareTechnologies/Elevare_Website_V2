import type { Metadata } from 'next'
import Link from 'next/link'
import { Clock, ArrowUpRight } from 'lucide-react'
import { blogPosts } from '@/lib/data'

export const metadata: Metadata = { title: 'Blog' }

export default function BlogPage() {
  const [featured, ...rest] = blogPosts

  return (
    <>
      {/* Header */}
      <section className="relative pt-40 pb-20 bg-grid overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#0d9488]/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative text-center">
          <span className="section-label justify-center flex">Insights</span>
          <h1 className="font-display text-5xl md:text-6xl text-white mb-6">
            The <span className="h-accent italic">Blog</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
            Engineering deep-dives, product lessons, and technology perspectives from our team.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#080f1e]">
        <div className="max-w-7xl mx-auto px-6">

          {/* Featured post */}
          <Link href={`/blog/${featured.slug}`}
            className="card card-lift group flex flex-col md:flex-row gap-0 overflow-hidden mb-8 block">
            <div className="md:w-2/5 h-56 md:h-auto bg-gradient-to-br from-teal-700 to-teal-600 relative flex-shrink-0 overflow-hidden">
              <div className="absolute inset-0 bg-grid opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-white/10 text-9xl font-bold select-none">01</span>
              </div>
              <div className="absolute top-5 left-5">
                <span className="chip bg-white/10 border-white/20 text-white">Featured</span>
              </div>
            </div>
            <div className="p-8 md:p-10 flex flex-col justify-center flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="chip">{featured.tag}</span>
                <span className="text-xs text-slate-500 font-mono">{featured.date}</span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl text-white font-semibold mb-4 leading-snug group-hover:text-[#5eead4] transition-colors">
                {featured.title}
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6">{featured.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                  <Clock size={12} /> {featured.readTime}
                </span>
                <span className="text-sm text-slate-500 group-hover:text-[#2dd4bf] transition-colors flex items-center gap-1 font-medium">
                  Read article <ArrowUpRight size={14} />
                </span>
              </div>
            </div>
          </Link>

          {/* Rest of posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((post, i) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}
                className="card card-lift p-7 group block">
                <div className="flex items-center justify-between mb-5">
                  <span className="chip">{post.tag}</span>
                  <span className="text-xs text-slate-500 font-mono">{post.date}</span>
                </div>
                <h2 className="font-display text-white font-semibold text-xl leading-snug mb-3 group-hover:text-[#5eead4] transition-colors">
                  {post.title}
                </h2>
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

      {/* Newsletter CTA */}
      <section className="py-24 bg-[#0d1628]/50 border-t border-white/5">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl text-white mb-4">Get insights in your inbox</h2>
          <p className="text-slate-400 mb-8">Engineering deep-dives and technology perspectives every two weeks. No spam.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input type="email" placeholder="your@email.com" className="field flex-1" />
            <button className="btn-primary flex-shrink-0">Subscribe</button>
          </div>
        </div>
      </section>
    </>
  )
}
