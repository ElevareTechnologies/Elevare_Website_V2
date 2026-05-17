'use client'
import Link from 'next/link'
import { Zap, Mail, Phone, MapPin, Github, Linkedin, Twitter, Instagram, ArrowRight } from 'lucide-react'
import { services } from '@/lib/data'

export default function Footer() {
  return (
    <footer className="relative bg-[#080f1e] border-t border-white/5 pt-20 pb-8 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[180px] bg-[#0d9488]/4 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">

          {/* Brand col */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-lg bg-[#0d9488] flex items-center justify-center">
                <Zap size={17} className="text-white" fill="white" />
              </div>
              <span className="font-display text-2xl text-white">Elevare<span className="text-[#2dd4bf]">.</span></span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-7 max-w-xs">
              We engineer scalable software, intelligent AI systems, and cloud infrastructure for businesses ready to grow.
            </p>
            <div className="space-y-3 text-sm">
              {[
                { icon: Mail, text: 'hello@elevare.technology', href: 'mailto:hello@elevare.technology' },
                { icon: Phone, text: '+91 99999 99999', href: 'tel:+919999999999' },
                { icon: MapPin, text: 'Chennai, Tamil Nadu, India', href: '#' },
              ].map(({ icon: Icon, text, href }) => (
                <a key={text} href={href} className="flex items-center gap-3 text-slate-400 hover:text-slate-200 transition-colors">
                  <Icon size={14} className="text-[#0d9488] flex-shrink-0" />
                  {text}
                </a>
              ))}
            </div>
            <div className="flex gap-3 mt-7">
              {[Github, Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 rounded-lg border border-white/8 flex items-center justify-center text-slate-500 hover:text-white hover:border-[#0d9488]/40 hover:bg-[#0d9488]/10 transition-all">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-5">Services</h4>
            <ul className="space-y-3">
              {services.map(s => (
                <li key={s.slug}>
                  <Link href={`/service/${s.slug}`} className="text-slate-400 hover:text-slate-200 text-sm transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-5">Company</h4>
            <ul className="space-y-3">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/portfolio', label: 'Portfolio' },
                { href: '/blog', label: 'Blog' },
                { href: '/contact', label: 'Contact' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-slate-400 hover:text-slate-200 text-sm transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-5">Stay Updated</h4>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">Get insights on engineering and technology every two weeks.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="your@email.com"
                className="field flex-1 min-w-0 text-sm py-2.5 px-3" />
              <button className="p-2.5 bg-[#0d9488] rounded-lg hover:bg-[#0f766e] transition-colors flex-shrink-0">
                <ArrowRight size={16} className="text-white" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">© 2025 Elevare Technology. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service'].map(l => (
              <a key={l} href="#" className="text-slate-500 hover:text-slate-400 text-xs transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
