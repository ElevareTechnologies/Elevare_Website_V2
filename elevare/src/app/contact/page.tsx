'use client'
import type { Metadata } from 'next'
import { useState } from 'react'
import { Mail, Phone, MapPin, CheckCircle2, ArrowRight, Calendar } from 'lucide-react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', budget: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  return (
    <>
      {/* Header */}
      <section className="relative pt-40 pb-20 bg-grid overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#0d9488]/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative text-center">
          <span className="section-label justify-center flex">Get In Touch</span>
          <h1 className="font-display text-5xl md:text-6xl text-white mb-6">
            Let's build something <span className="h-accent italic">together</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
            Book a free 30-minute discovery call or send us a message. We reply within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#080f1e]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            {/* Left — Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact details */}
              <div className="card p-8">
                <h2 className="font-display text-white text-xl font-semibold mb-7">Contact Details</h2>
                <div className="space-y-6">
                  {[
                    { icon: Mail, label: 'Email', value: 'hello@elevare.technology', href: 'mailto:hello@elevare.technology' },
                    { icon: Phone, label: 'Phone / WhatsApp', value: '+91 99999 99999', href: 'tel:+919999999999' },
                    { icon: MapPin, label: 'Location', value: 'Chennai, Tamil Nadu, India', href: '#' },
                  ].map(({ icon: Icon, label, value, href }) => (
                    <a key={label} href={href} className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-[#0d9488]/10 border border-[#0d9488]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#0d9488]/20 transition-all">
                        <Icon size={16} className="text-[#2dd4bf]" />
                      </div>
                      <div>
                        <p className="font-mono text-xs text-slate-500 mb-0.5">{label}</p>
                        <p className="text-slate-200 text-sm group-hover:text-[#5eead4] transition-colors">{value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Why us */}
              <div className="card p-8">
                <h2 className="font-display text-white text-xl font-semibold mb-6">Why Elevare?</h2>
                <ul className="space-y-4">
                  {[
                    'Senior engineers on every project — no juniors',
                    'Fixed-price MVPs available from $999',
                    '24/7 support after launch, no extra cost',
                    'Weekly progress demos, always in the loop',
                    'Direct access to the engineers building your product',
                  ].map(item => (
                    <li key={item} className="flex items-start gap-3 text-slate-300 text-sm">
                      <CheckCircle2 size={15} className="text-[#0d9488] flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Book call card */}
              <div className="g-border rounded-2xl p-7 bg-[#0d1628]">
                <Calendar size={28} className="text-[#2dd4bf] mb-4" />
                <h3 className="text-white font-semibold text-lg mb-2">Prefer a call?</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  Book a free 30-minute discovery call. No pitch, no pressure — just a conversation.
                </p>
                <a href="mailto:hello@elevare.technology?subject=Book a Free Call" className="btn-primary w-full justify-center">
                  Book a Free Call <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* Right — Form */}
            <div className="lg:col-span-3 card p-8 md:p-10">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-[#0d9488]/15 border border-[#0d9488]/30 flex items-center justify-center mb-5">
                    <CheckCircle2 size={30} className="text-[#2dd4bf]" />
                  </div>
                  <h3 className="font-display text-white text-3xl font-bold mb-3">Message sent!</h3>
                  <p className="text-slate-400 text-lg">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-white text-2xl font-semibold mb-8">Send a Message</h2>
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block font-mono text-xs text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                        <input type="text" placeholder="Jane Smith" value={form.name} onChange={set('name')} className="field" />
                      </div>
                      <div>
                        <label className="block font-mono text-xs text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                        <input type="email" placeholder="jane@company.com" value={form.email} onChange={set('email')} className="field" />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-xs text-slate-500 uppercase tracking-wider mb-2">Company</label>
                      <input type="text" placeholder="Your company name" value={form.company} onChange={set('company')} className="field" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block font-mono text-xs text-slate-500 uppercase tracking-wider mb-2">Service Interested In</label>
                        <select value={form.service} onChange={set('service')} className="field appearance-none">
                          <option value="">Select a service...</option>
                          {['Full-Stack Development', 'AI & ML Solutions', 'Cloud & DevOps', 'ERP & Integrations',
                            'Data Analytics', 'UI/UX Design', 'MVP Development', 'LLM Automation'].map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block font-mono text-xs text-slate-500 uppercase tracking-wider mb-2">Budget Range</label>
                        <select value={form.budget} onChange={set('budget')} className="field appearance-none">
                          <option value="">Select budget...</option>
                          {['Under $1,000', '$1,000 – $5,000', '$5,000 – $15,000', '$15,000 – $50,000', '$50,000+'].map(b => (
                            <option key={b} value={b}>{b}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-xs text-slate-500 uppercase tracking-wider mb-2">Tell us about your project</label>
                      <textarea rows={5} placeholder="Describe what you're building, your goals, and any specific requirements..."
                        value={form.message} onChange={set('message')} className="field resize-none" />
                    </div>

                    <button
                      onClick={() => form.name && form.email && form.message && setSubmitted(true)}
                      className="btn-primary w-full justify-center text-base py-3.5">
                      Send Message <ArrowRight size={16} />
                    </button>

                    <p className="text-center text-slate-500 text-xs font-mono">
                      We reply within 24 hours · Your information is never shared
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
