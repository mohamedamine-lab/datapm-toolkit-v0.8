'use client';

import { useState } from 'react';
import Link from 'next/link';

const Logo = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="2" width="20" height="28" rx="3" stroke="#6366F1" strokeWidth="2" fill="none" />
    <path d="M10 10h8M10 14h8M10 18h5" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M22 14l6-6v8l-6 6V14z" fill="#6366F1" opacity="0.8" />
    <path d="M22 14l6-6" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const FEATURES = [
  { title: '7 Artifact Types', desc: 'Charters, KPIs, data specs, decks, dictionaries, migration plans, requirements docs.', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
  )},
  { title: 'Domain-Specific AI', desc: 'Prompts built by data PMs, not generic AI. Structured, actionable, stakeholder-ready.', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
  )},
  { title: 'Pro DOCX Export', desc: 'Formatted Word docs with headings, bullets, tables. No cleanup needed — just send.', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
  )},
  { title: 'Markdown Preview', desc: 'Beautiful rendered preview with tables and headings. Copy or export instantly.', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
  )},
  { title: 'Zero Friction', desc: 'No account, no setup, no credit card. Open → Describe → Generate in 30 seconds.', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
  )},
  { title: 'Refine & Iterate', desc: 'Not perfect? One click to refine. Each iteration adds depth and specificity.', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
  )},
];

const PRICING = [
  {
    name: 'Free',
    price: '€0',
    period: 'forever',
    desc: 'Get started with essential features',
    features: ['3 generations/day', '4 artifact types', 'Markdown export', 'Basic prompts', 'Community support'],
    cta: 'Start Free',
    ctaLink: '/app',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '€29',
    period: '/month',
    desc: 'For individual Data PMs who ship fast',
    features: ['Unlimited generations', 'All 7 artifact types', 'DOCX + Markdown export', 'Advanced PMO prompts', 'Refine & iterate', 'Generation history', 'Priority support', 'Early access to new features'],
    cta: 'Get Started',
    ctaLink: '/app',
    highlighted: true,
  },
  {
    name: 'Team',
    price: '€79',
    period: '/month',
    desc: 'For PMO teams and consultancies',
    features: ['Everything in Pro', 'Up to 10 users', 'Custom templates', 'Brand customization', 'Shared artifact library', 'Slack integration', 'SSO & admin controls', 'Dedicated support'],
    cta: 'Contact Us',
    ctaLink: '#waitlist',
    highlighted: false,
  },
];

const TESTIMONIALS = [
  {
    quote: "I used to spend 2-3 hours writing project charters. DataPM gets me 80% there in 30 seconds. The output is structured exactly how my stakeholders expect it.",
    author: "Senior Data PM",
    company: "Series B SaaS Company",
  },
  {
    quote: "The KPI frameworks it generates are genuinely useful. Tables with formulas, owners, thresholds — things I'd normally build in a spreadsheet over two days.",
    author: "Analytics Lead",
    company: "E-Commerce Scale-up",
  },
  {
    quote: "Finally, an AI tool that understands data project documents aren't just 'any document'. The RACI matrices and risk registers are actually complete.",
    author: "Data Program Manager",
    company: "Fortune 500 Financial Services",
  },
];

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await fetch('/api/waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
      setSubmitted(true);
    } catch { alert('Something went wrong.'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0F172A]">
      {/* Nav */}
      <nav className="border-b border-white/5 px-6 py-4 sticky top-0 bg-[#0F172A]/90 backdrop-blur-md z-50">
        <div className="flex items-center justify-between max-w-6xl mx-auto w-full">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo />
            <span className="text-xl font-heading font-bold tracking-tight">
              <span className="text-brand-accent">Data</span><span className="text-brand-text">PM</span>
            </span>
          </Link>
          <div className="flex items-center gap-3 sm:gap-5">
            <a href="#pricing" className="hidden sm:inline text-sm text-brand-muted hover:text-brand-text transition">Pricing</a>
            <span className="hidden md:inline text-xs text-brand-muted bg-brand-surface px-2.5 py-1 rounded-full border border-white/5">Free during beta</span>
            <Link href="/app" className="bg-brand-accent hover:bg-indigo-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition shadow-lg shadow-indigo-500/20">
              Open Tool →
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-600/5 via-transparent to-transparent" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/8 rounded-full blur-3xl" />
          
          <div className="relative flex flex-col items-center justify-center px-6 text-center max-w-4xl mx-auto pt-20 sm:pt-24 pb-16 sm:pb-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-surface text-brand-accent text-xs font-medium mb-8 border border-white/5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-success animate-pulse" />
              7 artifact types • Instant DOCX export • No account needed
            </div>
            
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] mb-6">
              Ship <span className="gradient-text">data projects</span><br />faster
            </h1>
            
            <p className="text-lg sm:text-xl text-brand-muted mb-10 max-w-2xl leading-relaxed">
              Stop spending hours on project charters, KPI frameworks, and data specs.
              Generate stakeholder-ready PMO documents in 30 seconds.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <Link href="/app" className="bg-brand-accent hover:bg-indigo-600 text-white font-semibold px-8 py-4 rounded-xl transition text-lg shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5">
                Generate Your First Artifact →
              </Link>
            </div>
            <p className="text-xs text-brand-muted/60 mb-16 sm:mb-20">Free during beta • No account needed • 30 seconds</p>

            {/* How it works */}
            <div className="w-full max-w-3xl">
              <h2 className="font-heading text-sm font-semibold uppercase tracking-widest text-brand-muted mb-8">How it works</h2>
              <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
                {[
                  { step: '01', title: 'Describe Your Project', desc: 'Enter your project name, stakeholders, goals, data sources' },
                  { step: '02', title: 'Pick an Artifact', desc: 'Choose from 7 PMO document types: charters, KPIs, specs, decks…' },
                  { step: '03', title: 'Generate & Export', desc: 'Get a structured, professional document. Download as DOCX or Markdown' },
                ].map((s, i) => (
                  <div key={s.step} className="text-center relative">
                    {i < 2 && <div className="hidden sm:block absolute top-6 left-[60%] w-[80%] h-px bg-gradient-to-r from-brand-accent/20 to-transparent" />}
                    <div className="w-12 h-12 rounded-xl bg-brand-accent/10 border border-brand-accent/20 text-brand-accent font-heading font-bold text-sm flex items-center justify-center mx-auto mb-4">
                      {s.step}
                    </div>
                    <h3 className="font-heading font-semibold mb-2 text-brand-text">{s.title}</h3>
                    <p className="text-sm text-brand-muted leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sample Output */}
        <section className="max-w-4xl mx-auto px-6 pb-24">
          <div className="text-center mb-8">
            <h2 className="font-heading text-3xl font-bold mb-3 text-brand-text">See what you get</h2>
            <p className="text-brand-muted">Real output from DataPM — not placeholder text</p>
          </div>
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-accent/20 via-brand-accent/5 to-brand-accent/20 rounded-2xl blur-sm" />
            <div className="relative bg-brand-surface border border-white/10 rounded-2xl overflow-hidden">
              <div className="bg-[#0F172A] border-b border-white/5 px-4 sm:px-6 py-3 flex items-center justify-between">
                <div>
                  <p className="font-heading font-semibold text-sm text-brand-text">Generated for: Customer 360 Data Platform</p>
                  <p className="text-xs text-brand-muted">Project Charter • 1,247 words • Generated in 18s</p>
                </div>
                <div className="hidden sm:flex gap-2">
                  <span className="text-xs px-3 py-1.5 rounded-lg bg-brand-accent text-white">📄 DOCX</span>
                  <span className="text-xs px-3 py-1.5 rounded-lg bg-white/5 text-brand-muted">📋 Copy</span>
                </div>
              </div>
              <div className="p-4 sm:p-6 md:p-8 text-sm max-h-[380px] overflow-hidden relative">
                <div className="prose prose-invert prose-sm max-w-none
                  prose-headings:font-heading prose-headings:text-brand-text
                  prose-h2:text-lg prose-h2:mt-5 prose-h2:mb-3
                  prose-p:text-brand-muted prose-p:leading-relaxed
                  prose-strong:text-brand-text
                  prose-th:bg-brand-accent/10 prose-th:px-3 prose-th:py-2 prose-th:text-left prose-th:text-xs prose-th:border prose-th:border-white/10
                  prose-td:px-3 prose-td:py-2 prose-td:text-xs prose-td:border prose-td:border-white/10">
                  <div dangerouslySetInnerHTML={{ __html: `
                    <h2>Executive Summary</h2>
                    <p>The Customer 360 Data Platform project will establish a unified customer data infrastructure, consolidating information from <strong>Salesforce CRM</strong> (50K+ contacts), <strong>Shopify</strong> (120K orders/year), <strong>Zendesk</strong> (8K tickets/month), and <strong>Google Analytics</strong> (2M monthly events). This initiative directly supports the company's strategic goal of increasing customer retention by <strong>15%</strong> and reducing reporting time by <strong>60%</strong> within 12 months.</p>
                    
                    <h2>Stakeholder Map &amp; RACI</h2>
                    <table>
                      <thead><tr><th>Stakeholder</th><th>Role</th><th>R</th><th>A</th><th>C</th><th>I</th></tr></thead>
                      <tbody>
                        <tr><td>Sarah Chen</td><td>VP Marketing</td><td></td><td>✓</td><td>✓</td><td></td></tr>
                        <tr><td>Tom Rivera</td><td>Head of Sales</td><td>✓</td><td></td><td>✓</td><td></td></tr>
                        <tr><td>Alex Kim</td><td>CTO</td><td></td><td>✓</td><td>✓</td><td></td></tr>
                        <tr><td>Priya Patel</td><td>Data Eng Lead</td><td>✓</td><td></td><td></td><td></td></tr>
                        <tr><td>Jordan Lee</td><td>Analytics Mgr</td><td></td><td></td><td>✓</td><td>✓</td></tr>
                      </tbody>
                    </table>

                    <h2>Risk Register</h2>
                    <table>
                      <thead><tr><th>Risk</th><th>Prob.</th><th>Impact</th><th>Mitigation</th></tr></thead>
                      <tbody>
                        <tr><td>Customer ID mismatch across Salesforce/Shopify</td><td>High</td><td>High</td><td>Fuzzy matching + manual review for top 1K accounts</td></tr>
                        <tr><td>GDPR non-compliance for EU data</td><td>Med</td><td>Critical</td><td>Legal review at each phase; PII encryption at rest</td></tr>
                        <tr><td>Snowflake cost overrun during initial load</td><td>Med</td><td>Med</td><td>Cost alerts at $15K/month; optimize clustering keys</td></tr>
                      </tbody>
                    </table>
                  ` }} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-surface to-transparent" />
              </div>
              <div className="px-6 pb-6 pt-2 text-center">
                <Link href="/app" className="inline-flex items-center gap-2 bg-brand-accent hover:bg-indigo-600 text-white font-semibold px-6 py-3 rounded-xl transition shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5">
                  Generate yours →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="max-w-5xl mx-auto px-6 pb-24">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold mb-4 text-brand-text">Built for data teams, not everyone</h2>
            <p className="text-brand-muted max-w-2xl mx-auto">Every prompt is engineered for data project management. Structured, professional, stakeholder-ready.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-brand-surface border border-white/5 rounded-2xl p-6 hover:border-brand-accent/30 transition group">
                <div className="w-10 h-10 rounded-xl bg-brand-accent/10 text-brand-accent flex items-center justify-center mb-4 group-hover:bg-brand-accent/20 transition">
                  {f.icon}
                </div>
                <h3 className="font-heading font-semibold mb-2 text-brand-text">{f.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Social Proof / Testimonials */}
        <section className="max-w-5xl mx-auto px-6 pb-24">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold mb-4 text-brand-text">Trusted by data teams</h2>
            <p className="text-brand-muted">What early users are saying</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-brand-surface border border-white/5 rounded-2xl p-8 relative">
                <svg className="w-6 h-6 text-brand-accent/30 mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
                <p className="text-sm text-brand-text/80 italic leading-relaxed mb-6">{t.quote}</p>
                <div>
                  <p className="text-sm font-medium text-brand-text">{t.author}</p>
                  <p className="text-xs text-brand-muted">{t.company}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="max-w-5xl mx-auto px-6 pb-24">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold mb-4 text-brand-text">Simple, transparent pricing</h2>
            <p className="text-brand-muted">Start free. Upgrade when you ship more.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PRICING.map((plan) => (
              <div key={plan.name} className={`relative rounded-2xl p-8 border transition ${
                plan.highlighted ? 'bg-brand-accent/5 border-brand-accent/40 glow-indigo' : 'bg-brand-surface border-white/5'
              }`}>
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-accent text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg shadow-indigo-500/30">Most Popular</div>
                )}
                <h3 className="font-heading font-bold text-lg mb-1">{plan.name}</h3>
                <p className="text-sm text-brand-muted mb-6">{plan.desc}</p>
                <div className="mb-8">
                  <span className="font-heading text-4xl font-extrabold">{plan.price}</span>
                  <span className="text-brand-muted text-sm ml-1">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-brand-muted">
                      <svg className="w-4 h-4 text-brand-success flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={plan.ctaLink} className={`block w-full py-3 rounded-xl font-semibold text-sm text-center transition ${
                  plan.highlighted
                    ? 'bg-brand-accent hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5'
                    : 'bg-white/5 hover:bg-white/10 text-brand-text border border-white/10'
                }`}>{plan.cta}</Link>
              </div>
            ))}
          </div>
        </section>

        {/* Waitlist CTA */}
        <section id="waitlist" className="max-w-lg mx-auto px-6 pb-24 text-center">
          <h2 className="font-heading text-2xl font-bold mb-2">Get updates on new features</h2>
          <p className="text-brand-muted text-sm mb-8">New artifact types, team features, and integrations coming soon.</p>
          {submitted ? (
            <div className="bg-brand-success/10 border border-brand-success/20 rounded-2xl p-6">
              <p className="text-brand-success font-medium text-lg mb-1">✓ You&apos;re on the list!</p>
              <p className="text-brand-muted text-sm">We&apos;ll notify you when new features ship.</p>
            </div>
          ) : (
            <form onSubmit={handleWaitlist} className="flex gap-2">
              <input type="email" required placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-brand-surface border border-white/10 text-brand-text placeholder-brand-muted/50 focus:outline-none focus:border-brand-accent transition" />
              <button type="submit" disabled={loading}
                className="bg-brand-accent hover:bg-indigo-600 text-white font-semibold px-6 py-3 rounded-xl transition disabled:opacity-50 shadow-lg shadow-indigo-500/20">
                {loading ? '...' : 'Join Waitlist'}
              </button>
            </form>
          )}
        </section>
      </main>

      <footer className="border-t border-white/5 px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="text-sm font-heading font-semibold">
              <span className="text-brand-accent">Data</span>PM
            </span>
          </div>
          <div className="flex items-center gap-6 text-xs text-brand-muted">
            <a href="#pricing" className="hover:text-brand-text transition">Pricing</a>
            <Link href="/app" className="hover:text-brand-text transition">Open Tool</Link>
            <span>© 2026 DataPM Toolkit</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
