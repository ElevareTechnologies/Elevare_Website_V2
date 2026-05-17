'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, Zap } from 'lucide-react'
import { services } from '@/lib/data'

export default function Navbar() {
  const [scrolled, setScrolled]         = useState(false)
  const [mobileOpen, setMobileOpen]     = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu and dropdown on route change
  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [pathname])

  // Slight delay before closing so user can move mouse to dropdown
  const handleMouseEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }
  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 120)
  }

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      className={`text-sm font-medium transition-colors duration-200 ${
        pathname === href ? 'text-white' : 'text-slate-400 hover:text-white'
      }`}
    >
      {label}
    </Link>
  )

  return (
    <>
      {/* ── Fixed navbar ── height is always controlled by py-* on the inner row, 
          the dropdown floats absolutely and never affects navbar height */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#060d18]/92 backdrop-blur-xl border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        {/* Inner row — fixed height, never grows */}
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-[#0d9488] flex items-center justify-center transition-all group-hover:shadow-[0_0_20px_rgba(13,148,136,0.5)]">
              <Zap size={15} className="text-white" fill="white" />
            </div>
            <span className="font-display text-xl text-white tracking-tight">
              Elevare<span className="text-[#2dd4bf]">.</span>
            </span>
          </Link>

          {/* Desktop nav — items are inline-flex, never wrap */}
          <div className="hidden md:flex items-center gap-7">

            {/* Services — dropdown is position:absolute, floats below */}
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className={`flex items-center gap-1 text-sm font-medium transition-colors duration-200 ${
                  pathname.startsWith('/service') ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Services
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Floating dropdown — position:absolute so it NEVER pushes navbar */}
              <div
                className={`absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-64
                  bg-[#0a1628]/95 backdrop-blur-xl border border-white/8 rounded-2xl shadow-2xl p-1.5
                  transition-all duration-200 origin-top
                  ${servicesOpen
                    ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
                  }`}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                {services.map(s => (
                  <Link
                    key={s.slug}
                    href={`/service/${s.slug}`}
                    className="block px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors duration-150"
                  >
                    {s.title}
                  </Link>
                ))}
                <div className="mt-1 pt-1 border-t border-white/6">
                  <Link
                    href="/services"
                    className="block px-4 py-2.5 text-sm text-[#2dd4bf] hover:text-[#5eead4] hover:bg-white/5 rounded-xl transition-colors duration-150 font-medium"
                  >
                    Browse all services →
                  </Link>
                </div>
              </div>
            </div>

            {navLink('/portfolio', 'Portfolio')}
            {navLink('/about', 'About')}
            {navLink('/blog', 'Blog')}
            {navLink('/contact', 'Contact')}
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            <Link href="/contact" className="btn-ghost text-sm">Get Estimate</Link>
            <Link href="/contact" className="btn-primary text-sm">Book a Free Call</Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-slate-300 hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu — slides in from top */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-[#060d18]/98 backdrop-blur-xl" />
        <div
          className={`relative pt-20 px-6 pb-10 overflow-y-auto h-full transition-transform duration-300 ${
            mobileOpen ? 'translate-y-0' : '-translate-y-4'
          }`}
        >
          <div className="flex flex-col gap-1">
            <p className="chip mb-4 self-start">Navigation</p>
            {[
              { href: '/', label: 'Home' },
              { href: '/services', label: 'All Services' },
              { href: '/portfolio', label: 'Portfolio' },
              { href: '/about', label: 'About' },
              { href: '/blog', label: 'Blog' },
              { href: '/contact', label: 'Contact' },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`py-3.5 text-lg font-medium border-b border-white/5 transition-colors duration-200 ${
                  pathname === href ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 mt-8">
              <Link href="/contact" className="btn-ghost text-center justify-center">Get Estimate</Link>
              <Link href="/contact" className="btn-primary text-center justify-center">Book a Free Call</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
