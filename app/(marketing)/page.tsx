import Link from 'next/link';
import Navbar from '@/components/marketing/Navbar';
import Footer from '@/components/marketing/Footer';
import InteractiveHero from '@/components/marketing/InteractiveHero';
import { cookies } from 'next/headers';

export default async function LandingPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  const isLoggedIn = !!token;

  return (
    <div className="page-landing">
{/* NAV */}
  <Navbar isLoggedIn={isLoggedIn} />
  {/* HERO */}
  <div style={{maxWidth: 1200, margin: '0 auto', padding: '72px 40px 60px'}}>
    <div className="hero-grid">
      <div>
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Your AI Sales Assistant for Agencies &amp; Freelancers
        </div>
        <h1 style={{fontSize: 52, fontWeight: 900, lineHeight: '1.1', letterSpacing: '-1.5px', color: 'var(--gray-900)', marginBottom: 20}}>
          Respond. Estimate.<br />Propose. Close.<br /><span style={{color: 'var(--indigo-500)'}}>All with AI.</span>
        </h1>
        <p style={{fontSize: 17, color: 'var(--gray-600)', lineHeight: '1.65', marginBottom: 32}}>
          Turn any client message into a professional reply, timeline
          estimate, budget estimate, discovery questions, and proposal in
          under 60 seconds.
        </p>
        <div className="hero-btns" style={{display: 'flex', gap: 12, marginBottom: 28}}>
          <button className="btn-hero-primary" >
            Start Free Trial →
          </button>
          <button className="btn-hero-secondary" >
            Book a Demo
          </button>
        </div>
        <div style={{display: 'flex', gap: 20, flexWrap: 'wrap'}}>
          <div className="trust-item">
            <span style={{color: 'var(--emerald)'}}>✓</span> No Credit Card
          </div>
          <div className="trust-item">
            <span style={{color: 'var(--emerald)'}}>✓</span> 7-Day Free Trial
          </div>
          <div className="trust-item">
            <span style={{color: 'var(--emerald)'}}>✓</span> Your Data is Private
          </div>
          <div className="trust-item">
            <span style={{color: 'var(--emerald)'}}>✓</span> Loved by 1,000+
            Agencies
          </div>
        </div>
      </div>
      {/* Interactive AI Dashboard Hero */}
      <InteractiveHero isLoggedIn={isLoggedIn} />
    </div>
  </div>
  {/* LOGOS */}
  <div className="logos-section">
    <div className="logos-label">
      Trusted by Agencies &amp; Freelancers Worldwide
    </div>
    <div className="logos-row">
      <div className="logo-item">🏢 KRETOSS</div>
      <div className="logo-item">⚡ DevCraft</div>
      <div className="logo-item">✦ Pixel Studio</div>
      <div className="logo-item">🔷 CodeNest</div>
      <div className="logo-item">🌐 Digitalize</div>
    </div>
  </div>
  {/* PROBLEM & SOLUTION */}
  <section className="problem-section" id="problem" style={{background: 'var(--gray-50)', padding: '40px 20px'}}>
    <div className="section-inner">
      <div className="text-center" style={{marginBottom: 32}}>
        <div className="section-label" style={{marginBottom: 8}}>
          The Problem vs The Solution
        </div>
        <div className="section-title" style={{fontSize: 36}}>
          A better way to <span>close deals.</span>
        </div>
      </div>
      <div className="problem-compare-grid">
        {/* LEFT COLUMN: THE OLD WAY */}
        <div style={{background: 'white', padding: '32px 24px', borderRadius: 20, border: '1px solid #e5e7eb', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)', display: 'flex', flexDirection: 'column', opacity: '0.9'}}>
          <div style={{textAlign: 'center', fontSize: 16, fontWeight: 700, color: 'var(--gray-500)', marginBottom: 24, letterSpacing: 1, textTransform: 'uppercase'}}>
            The Old Way
          </div>
          <div className="problem-inner-grid">
            {/* "Hours lost" text block (Left side of card) */}
            <div className="problem-text-block" style={{margin: 0}}>
              <div style={{fontSize: 24, fontWeight: 700, color: 'var(--gray-900)', marginBottom: 12, lineHeight: '1.2', letterSpacing: '-0.5px'}}>
                Hours lost.<br />Every single lead.
              </div>
              <p style={{fontSize: 13, color: 'var(--gray-500)', lineHeight: '1.6', marginBottom: 20}}>
                You're bouncing between ChatGPT, Google Sheets, Notion, and
                proposal tools — manually writing every response, guessing
                timelines, and losing deals to faster competitors.
              </p>
              <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <span style={{color: '#dc2626', fontSize: 14}}>✗</span><span style={{fontSize: 12, color: 'var(--gray-600)'}}>Hours wasted on manual proposal writing</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <span style={{color: '#dc2626', fontSize: 14}}>✗</span><span style={{fontSize: 12, color: 'var(--gray-600)'}}>Inconsistent estimates that lose client trust</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <span style={{color: '#dc2626', fontSize: 14}}>✗</span><span style={{fontSize: 12, color: 'var(--gray-600)'}}>Slow replies that let faster agencies win</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <span style={{color: '#dc2626', fontSize: 14}}>✗</span><span style={{fontSize: 12, color: 'var(--gray-600)'}}>No visibility on who viewed your proposals</span>
                </div>
              </div>
            </div>
            {/* Old Flow (Right side of card) */}
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4}}>
              <div className="problem-step-box" style={{width: '100%', maxWidth: 240, justifyContent: 'flex-start', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', fontSize: 13, minHeight: 'auto', borderRadius: 10}}>
                <span>📧</span> Client Inquiry
              </div>
              <div style={{color: 'var(--gray-300)', fontSize: 12, lineHeight: 1}}>
                ↓
              </div>
              <div className="problem-step-box pain" style={{width: '100%', maxWidth: 240, justifyContent: 'flex-start', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', fontSize: 13, minHeight: 'auto', borderRadius: 10}}>
                <span>🤖</span> Open ChatGPT
              </div>
              <div style={{color: 'var(--gray-300)', fontSize: 12, lineHeight: 1}}>
                ↓
              </div>
              <div className="problem-step-box pain" style={{width: '100%', maxWidth: 240, justifyContent: 'flex-start', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', fontSize: 13, minHeight: 'auto', borderRadius: 10}}>
                <span>⏱</span> Estimate Timeline
              </div>
              <div style={{color: 'var(--gray-300)', fontSize: 12, lineHeight: 1}}>
                ↓
              </div>
              <div className="problem-step-box pain" style={{width: '100%', maxWidth: 240, justifyContent: 'flex-start', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', fontSize: 13, minHeight: 'auto', borderRadius: 10}}>
                <span>💰</span> Estimate Cost
              </div>
              <div style={{color: 'var(--gray-300)', fontSize: 12, lineHeight: 1}}>
                ↓
              </div>
              <div className="problem-step-box pain" style={{width: '100%', maxWidth: 240, justifyContent: 'flex-start', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', fontSize: 13, minHeight: 'auto', borderRadius: 10}}>
                <span>✍️</span> Write Response
              </div>
              <div style={{color: 'var(--gray-300)', fontSize: 12, lineHeight: 1}}>
                ↓
              </div>
              <div className="problem-step-box pain" style={{width: '100%', maxWidth: 240, justifyContent: 'flex-start', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', fontSize: 13, minHeight: 'auto', borderRadius: 10}}>
                <span>📄</span> Create Proposal
              </div>
              <div style={{color: 'var(--gray-300)', fontSize: 12, lineHeight: 1}}>
                ↓
              </div>
              <div className="problem-step-box" style={{width: '100%', maxWidth: 240, justifyContent: 'flex-start', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', fontSize: 13, minHeight: 'auto', borderRadius: 10}}>
                <span>📤</span> Send Proposal
              </div>
            </div>
          </div>
        </div>
        {/* RIGHT COLUMN: THE SalesHelper WAY */}
        <div style={{background: 'white', padding: '32px 24px', borderRadius: 20, border: '1px solid #c7d2fe', boxShadow: '0 12px 40px rgba(99, 102, 241, 0.08)', position: 'relative', display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%'}}>
          <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 5, background: 'linear-gradient(90deg, #6366f1, #a855f7, #ec4899)'}} />
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 24}}>
            <div style={{fontSize: 16, fontWeight: 800, color: 'var(--indigo-600)', letterSpacing: 1, textTransform: 'uppercase'}}>
              The SalesHelper Way
            </div>
            <span style={{background: 'var(--indigo-100)', color: 'var(--indigo-700)', padding: '2px 8px', borderRadius: 100, fontSize: 10, fontWeight: 800, letterSpacing: '0.5px'}}>FAST</span>
          </div>
          <div className="problem-inner-grid">
            {/* New AI Flow (Left side of card) */}
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4}}>
              <div className="problem-step-box" style={{width: '100%', maxWidth: 240, justifyContent: 'flex-start', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', fontSize: 13, minHeight: 'auto', borderRadius: 10, borderColor: 'var(--indigo-200)', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)'}}>
                <span>📧</span> Client Inquiry
              </div>
              <div style={{color: 'var(--indigo-300)', fontSize: 12, lineHeight: 1}}>
                ↓
              </div>
              <div className="problem-step-box" style={{width: '100%', maxWidth: 240, justifyContent: 'flex-start', display: 'flex', alignItems: 'center', gap: 10, padding: '12px 12px', fontSize: 14, fontWeight: 'bold', minHeight: 'auto', borderRadius: 12, background: 'var(--indigo-500)', color: 'white', border: 'none', boxShadow: '0 6px 16px rgba(79, 70, 229, 0.3)', transform: 'scale(1.03)'}}>
                <span>🪄</span> Enter one prompt
              </div>
              <div style={{color: 'var(--indigo-300)', fontSize: 12, lineHeight: 1}}>
                ↓
              </div>
              <div className="problem-step-box" style={{width: '100%', maxWidth: 240, justifyContent: 'flex-start', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', fontSize: 13, minHeight: 'auto', borderRadius: 10, borderColor: 'var(--indigo-200)', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)'}}>
                <span>📄</span> Proposal Ready
              </div>
              <div style={{color: 'var(--indigo-300)', fontSize: 12, lineHeight: 1}}>
                ↓
              </div>
              <div className="problem-step-box" style={{width: '100%', maxWidth: 240, justifyContent: 'flex-start', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', fontSize: 13, minHeight: 'auto', borderRadius: 10, borderColor: 'var(--indigo-200)', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)'}}>
                <span>📤</span> Send Proposal
              </div>
            </div>
            {/* New Text Block (Right side of card) */}
            <div style={{margin: 0}}>
              <div style={{fontSize: 24, fontWeight: 700, color: 'var(--gray-900)', marginBottom: 12, lineHeight: '1.2', letterSpacing: '-0.5px'}}>
                Win deals instantly.<br /><span style={{color: 'var(--indigo-500)'}}>With zero effort.</span>
              </div>
              <p style={{fontSize: 13, color: 'var(--gray-500)', lineHeight: '1.6', marginBottom: 20}}>
                Our AI acts as your dedicated sales assistant. Just paste the
                client's inquiry and get a complete, accurate proposal
                generated in seconds.
              </p>
              <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <span style={{color: 'var(--emerald)', fontSize: 14, fontWeight: 'bold'}}>✓</span><span style={{fontSize: 12, color: 'var(--gray-800)', fontWeight: 500}}>Lightning-fast replies that win clients</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <span style={{color: 'var(--emerald)', fontSize: 14, fontWeight: 'bold'}}>✓</span><span style={{fontSize: 12, color: 'var(--gray-800)', fontWeight: 500}}>Accurate AI estimates based on past data</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <span style={{color: 'var(--emerald)', fontSize: 14, fontWeight: 'bold'}}>✓</span><span style={{fontSize: 12, color: 'var(--gray-800)', fontWeight: 500}}>Track exactly when they view your proposal</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* HOW IT WORKS */}
  <section id="how-it-works">
    <div className="section-inner text-center">
      <div className="section-label">How It Works</div>
      <div className="section-title">How SalesHelper <span>Works</span></div>
      <div className="section-sub">
        From client message to closed deal in 4 simple steps.
      </div>
      <div className="steps-grid">
        <div className="step-card">
          <div className="step-number">1</div>
          <div className="step-title">Paste Anything</div>
          <div className="step-desc">
            Paste client emails, job posts, messages, or requirements in plain
            text.
          </div>
        </div>
        <div className="step-card">
          <div className="step-number">2</div>
          <div className="step-title">AI Analyzes &amp; Generates</div>
          <div className="step-desc">
            AI understands the context and generates reply, estimate, timeline
            &amp; questions.
          </div>
        </div>
        <div className="step-card">
          <div className="step-number">3</div>
          <div className="step-title">Review &amp; Customize</div>
          <div className="step-desc">
            Make quick edits, adjust numbers, and tailor it to your style.
          </div>
        </div>
        <div className="step-card">
          <div className="step-number">4</div>
          <div className="step-title">Send &amp; Win More Work</div>
          <div className="step-desc">
            Send the reply or proposal and move closer to closing the deal.
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* TEMPLATES */}
  <section id="templates">
    <div className="section-inner text-center">
      <div className="section-label">Templates</div>
      <div className="section-title">
        Professional <span>Proposal Templates</span>
      </div>
      <div className="section-sub">
        Choose from beautiful, high-converting templates to get started
        quickly.
      </div>
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon" style={{background: '#eef2ff', fontSize: 20}}>
            📱
          </div>
          <div>
            <div className="feature-title">Mobile App Development</div>
            <div className="feature-desc">
              Perfect for iOS, Android or cross-platform mobile app projects.
              Includes timeline, scope, and App Store guidelines.
            </div>
          </div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{background: '#ecfdf5', fontSize: 20}}>
            💻
          </div>
          <div>
            <div className="feature-title">Website Redesign</div>
            <div className="feature-desc">
              Comprehensive templates for web design, UX research, and
              full-stack development proposals.
            </div>
          </div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{background: '#fff7ed', fontSize: 20}}>
            📈
          </div>
          <div>
            <div className="feature-title">SEO &amp; Marketing</div>
            <div className="feature-desc">
              Winning retainer proposals for monthly SEO, content strategies,
              and social media marketing.
            </div>
          </div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{background: '#fdf2f8', fontSize: 20}}>
            🎨
          </div>
          <div>
            <div className="feature-title">Branding &amp; Identity</div>
            <div className="feature-desc">
              Proposals for custom logo design, complete brand guidelines, and
              corporate identity packages.
            </div>
          </div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{background: '#f3f4f6', fontSize: 20}}>
            🛍️
          </div>
          <div>
            <div className="feature-title">E-commerce Store</div>
            <div className="feature-desc">
              Detailed proposals for Shopify or WooCommerce setups, including
              inventory and payment gateways.
            </div>
          </div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{background: '#fef2f2', fontSize: 20}}>
            📹
          </div>
          <div>
            <div className="feature-title">Video Production</div>
            <div className="feature-desc">
              Outline your storyboard, filming schedule, post-production, and
              final delivery milestones.
            </div>
          </div>
        </div>
      </div>
      <div style={{marginTop: 40}}>
        <button className="btn-primary"  style={{padding: '14px 28px', fontSize: 15, fontWeight: 600}}>
          Explore All 50+ Templates →
        </button>
      </div>
    </div>
  </section>
  {/* FEATURES */}
  <section style={{background: 'var(--gray-50)'}} id="features">
    <div className="section-inner text-center">
      <div className="section-label">Features</div>
      <div className="section-title">
        Everything You Need to <span>Win More Clients</span>
      </div>
      <div className="section-sub">
        SalesHelper is more than a proposal tool. It's your AI sales
        assistant.
      </div>
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon" style={{background: '#eef2ff', color: 'var(--indigo-600)'}}>
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div>
            <div className="feature-title">Reply to Clients in Seconds</div>
            <div className="feature-desc">
              Generate professional, human-like replies that build trust and
              get more responses.
            </div>
          </div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{background: '#ecfdf5', color: 'var(--emerald)'}}>
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
          <div>
            <div className="feature-title">
              Accurate Estimates &amp; Timelines
            </div>
            <div className="feature-desc">
              AI suggests project timelines and costs based on industry data
              and your past projects.
            </div>
          </div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{background: '#eff6ff', color: 'var(--blue)'}}>
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx={12} cy={12} r={10} />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1={12} y1={17} x2="12.01" y2={17} />
            </svg>
          </div>
          <div>
            <div className="feature-title">Smart Discovery Questions</div>
            <div className="feature-desc">
              Get the right information upfront with AI-generated discovery
              questions.
            </div>
          </div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{background: '#fff7ed', color: '#f97316'}}>
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1={16} y1={13} x2={8} y2={13} />
              <line x1={16} y1={17} x2={8} y2={17} />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>
          <div>
            <div className="feature-title">Generate Beautiful Proposals</div>
            <div className="feature-desc">
              Create stunning, branded proposals in seconds using smart
              templates.
            </div>
          </div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{background: '#fdf2f8', color: '#ec4899'}}>
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx={12} cy={12} r={3} />
            </svg>
          </div>
          <div>
            <div className="feature-title">Track Proposal Engagement</div>
            <div className="feature-desc">
              See when your proposals are viewed so you can follow up at the
              right time.
            </div>
          </div>
        </div>
        <div className="feature-card">
          <div className="feature-icon" style={{background: '#f5f3ff', color: 'var(--indigo-500)'}}>
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1={18} y1={20} x2={18} y2={10} />
              <line x1={12} y1={20} x2={12} y2={4} />
              <line x1={6} y1={20} x2={6} y2={14} />
            </svg>
          </div>
          <div>
            <div className="feature-title">Analytics &amp; Insights</div>
            <div className="feature-desc">
              Track your performance, win rate, and discover insights to grow
              your business.
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* LOVE */}
  <section className="love-section" id="resources">
    <div className="section-inner text-center">
      <div className="section-label">Why Choose Us</div>
      <div className="section-title">
        Why Agencies &amp; Freelancers <span>Love SalesHelper</span>
      </div>
      <div className="love-grid">
        <div className="love-card">
          <div className="love-icon">⏰</div>
          <div className="love-title">Save 10+ Hours Every Week</div>
          <div className="love-desc">
            Automate repetitive tasks and focus on closing deals.
          </div>
        </div>
        <div className="love-card">
          <div className="love-icon">🎯</div>
          <div className="love-title">Win More Projects</div>
          <div className="love-desc">
            Respond faster, look professional, and increase your close rate.
          </div>
        </div>
        <div className="love-card">
          <div className="love-icon">🔒</div>
          <div className="love-title">Your Data is 100% Private</div>
          <div className="love-desc">
            We never use your data to train AI models. Ever.
          </div>
        </div>
        <div className="love-card">
          <div className="love-icon">🧠</div>
          <div className="love-title">Built For Your Industry</div>
          <div className="love-desc">
            Trained on real agency workflows and proposal best practices.
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* ANALYTICS */}
  <section style={{background: 'var(--gray-50)'}} id="analytics">
    <div className="section-inner text-center">
      <div className="section-label">Analytics</div>
      <div className="section-title">Track Every <span>Proposal &amp; Win</span></div>
      <div className="section-sub">
        A clean analytics dashboard to monitor your sales pipeline at a
        glance.
      </div>
      <div className="analytics-grid">
        <div className="metric-card">
          <div className="metric-label">Total Messages</div>
          <div className="metric-value">2,847</div>
          <div className="metric-change">↑ 24% this month</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Proposals Created</div>
          <div className="metric-value indigo">384</div>
          <div className="metric-change">↑ 18% this month</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Viewed Proposals</div>
          <div className="metric-value" style={{color: 'var(--blue)'}}>247</div>
          <div className="metric-change">↑ 31% this month</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Accepted Proposals</div>
          <div className="metric-value emerald">89</div>
          <div className="metric-change">↑ 42% this month</div>
        </div>
      </div>
      <div className="analytics-insights">
        <div className="insights-label">✦ AI Insights</div>
        <div className="insights-text">
          Your proposals sent on Tuesday have a 38% higher acceptance rate.
          Consider scheduling follow-ups within 48 hours for best results.
        </div>
        <div className="insights-bars">
          <div className="insights-bar-item">
            <div className="insights-bar-label">Proposal Win Rate</div>
            <div className="bar-track">
              <div className="bar-fill" style={{width: '68%'}} />
            </div>
            <div style={{fontSize: 12, color: 'var(--indigo-500)', marginTop: 3, fontWeight: 600}}>
              68%
            </div>
          </div>
          <div className="insights-bar-item">
            <div className="insights-bar-label">Reply Rate</div>
            <div className="bar-track">
              <div className="bar-fill emerald" style={{width: '84%'}} />
            </div>
            <div style={{fontSize: 12, color: 'var(--emerald)', marginTop: 3, fontWeight: 600}}>
              84%
            </div>
          </div>
          <div className="insights-bar-item">
            <div className="insights-bar-label">Avg Response Time</div>
            <div className="bar-track">
              <div className="bar-fill blue" style={{width: '45%'}} />
            </div>
            <div style={{fontSize: 12, color: 'var(--blue)', marginTop: 3, fontWeight: 600}}>
              45 sec
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* SECURITY */}
  <section className="security-section" id="security">
    <div className="section-inner">
      <div style={{textAlign: 'center', marginBottom: 48}}>
        <div className="section-label">Security &amp; Trust</div>
        <div className="section-title">
          Your Client Data <span>Stays Private</span>
        </div>
        <div className="section-sub" style={{margin: '0 auto'}}>
          We built SalesHelper with privacy at its core — because your client
          relationships are confidential.
        </div>
      </div>
      <div className="security-grid">
        <div className="security-list">
          <div className="security-item">
            <div className="security-icon">🚫</div>
            <div>
              <div className="security-item-title">
                Never Trained on Your Data
              </div>
              <div className="security-item-desc">
                Your client messages, proposals, and data are never used to
                train any AI model — ours or anyone else's.
              </div>
            </div>
          </div>
          <div className="security-item">
            <div className="security-icon">☁️</div>
            <div>
              <div className="security-item-title">
                Secure Cloud Infrastructure
              </div>
              <div className="security-item-desc">
                Hosted on enterprise-grade cloud infrastructure with 99.9%
                uptime and automatic backups.
              </div>
            </div>
          </div>
          <div className="security-item">
            <div className="security-icon">🔐</div>
            <div>
              <div className="security-item-title">End-to-End Encryption</div>
              <div className="security-item-desc">
                All data is encrypted in transit and at rest using AES-256
                encryption standards.
              </div>
            </div>
          </div>
          <div className="security-item">
            <div className="security-icon">🇪🇺</div>
            <div>
              <div className="security-item-title">GDPR-Friendly</div>
              <div className="security-item-desc">
                Fully compliant with GDPR and global privacy regulations. You
                own your data — always.
              </div>
            </div>
          </div>
        </div>
        <div className="security-badge-block">
          <div className="big-lock">🔒</div>
          <div className="security-badge-title">Enterprise-Grade Security</div>
          <div className="security-badge-sub">
            Your client data is confidential. We keep it that way.
          </div>
          <div className="security-badges">
            <span className="badge-pill">✓ Data Never Sold</span>
            <span className="badge-pill">✓ AES-256 Encryption</span>
            <span className="badge-pill">✓ GDPR Compliant</span>
            <span className="badge-pill">✓ 99.9% Uptime</span>
            <span className="badge-pill">✓ SOC 2 Ready</span>
            <span className="badge-pill">✓ Private by Design</span>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* TESTIMONIALS */}
  <section style={{background: 'white'}}>
    <div className="section-inner text-center">
      <div className="section-label">Testimonials</div>
      <div className="section-title">
        Loved by <span>1,000+</span> Agencies &amp; Freelancers
      </div>
      <div className="section-sub">
        Real results from real agencies and freelancers who use SalesHelper
        every day.
      </div>
      <div className="testimonials-grid">
        <div className="testimonial-card">
          <div className="stars">★★★★★</div>
          <div className="testimonial-text">
            "SalesHelper has completely changed the way we handle leads. What
            used to take hours now takes minutes. Our win rate has improved
            dramatically."
          </div>
          <div className="testimonial-author">
            <div className="author-avatar">RS</div>
            <div>
              <div className="author-name">Rahul Sharma</div>
              <div className="author-role">CEO, Kretoss Technology</div>
            </div>
          </div>
        </div>
        <div className="testimonial-card">
          <div className="stars">★★★★★</div>
          <div className="testimonial-text">
            "The AI replies are impressive and the estimates are spot on. Our
            win rate has gone up by 40%. I can't imagine going back to writing
            proposals manually."
          </div>
          <div className="testimonial-author">
            <div className="author-avatar">AV</div>
            <div>
              <div className="author-name">Anita Verma</div>
              <div className="author-role">Founder, DevCraft Solutions</div>
            </div>
          </div>
        </div>
        <div className="testimonial-card">
          <div className="stars">★★★★★</div>
          <div className="testimonial-text">
            "Beautiful proposals, real-time tracking, and amazing support. The
            discovery questions feature alone saved me from 3 bad client
            projects. Highly recommended!"
          </div>
          <div className="testimonial-author">
            <div className="author-avatar">JW</div>
            <div>
              <div className="author-name">James Wilson</div>
              <div className="author-role">Lead Developer, Pixel Studio</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* PRICING */}
  <section className="pricing-section" id="pricing">
    <div className="section-inner text-center">
      <div className="section-label">Pricing</div>
      <div className="section-title">
        Simple, Transparent <span>Pricing</span>
      </div>
      <div className="section-sub">
        Start free. Upgrade as you grow. No hidden fees, no surprises.
      </div>
      <div className="pricing-grid">
        {/* Free */}
        <div className="pricing-card">
          <div className="pricing-plan">Free</div>
          <div className="pricing-price"><sup>$</sup>0</div>
          <div className="pricing-period">Forever free</div>
          <div className="pricing-desc">
            Perfect for freelancers just getting started with AI proposals.
          </div>
          <div className="pricing-divider" />
          <ul className="pricing-features">
            <li><span className="check">✓</span> 5 AI replies per month</li>
            <li><span className="check">✓</span> 2 proposals per month</li>
            <li><span className="check">✓</span> Basic timeline estimates</li>
            <li><span className="check">✓</span> 1 template</li>
            <li><span className="cross">✗</span> Proposal tracking</li>
            <li><span className="cross">✗</span> Analytics dashboard</li>
            <li><span className="cross">✗</span> Custom branding</li>
          </ul>
          <button className="btn-pricing outline" >
            Get Started Free
          </button>
        </div>
        {/* Freelancer */}
        <div className="pricing-card">
          <div className="pricing-plan">Freelancer</div>
          <div className="pricing-price"><sup>$</sup>19</div>
          <div className="pricing-period">per month</div>
          <div className="pricing-desc">
            For solo freelancers winning more clients with AI-powered sales.
          </div>
          <div className="pricing-divider" />
          <ul className="pricing-features">
            <li><span className="check">✓</span> 50 AI replies per month</li>
            <li><span className="check">✓</span> 20 proposals per month</li>
            <li><span className="check">✓</span> Timeline &amp; budget estimates</li>
            <li><span className="check">✓</span> Discovery questions</li>
            <li><span className="check">✓</span> Proposal tracking</li>
            <li><span className="check">✓</span> 10 templates</li>
            <li><span className="cross">✗</span> Custom branding</li>
          </ul>
          <button className="btn-pricing outline">Get Started</button>
        </div>
        {/* Professional — FEATURED */}
        <div className="pricing-card featured">
          <div className="pricing-badge">⭐ Most Popular</div>
          <div className="pricing-plan" style={{color: 'var(--indigo-500)'}}>
            Agency
          </div>
          <div className="pricing-price" style={{color: 'var(--indigo-600)'}}>
            <sup>$</sup>49
          </div>
          <div className="pricing-period">per month</div>
          <div className="pricing-desc">
            For growing agencies scaling their sales and closing more deals.
          </div>
          <div className="pricing-divider" />
          <ul className="pricing-features">
            <li><span className="check">✓</span> Unlimited AI replies</li>
            <li><span className="check">✓</span> Unlimited proposals</li>
            <li>
              <span className="check">✓</span> Advanced estimates &amp; timelines
            </li>
            <li><span className="check">✓</span> Smart discovery questions</li>
            <li>
              <span className="check">✓</span> Proposal tracking &amp; analytics
            </li>
            <li><span className="check">✓</span> Custom branding &amp; logo</li>
            <li><span className="check">✓</span> 50+ templates</li>
          </ul>
          {/* <button class="btn-pricing filled" >Start Free Trial →</button> */}
          <button className="btn-pricing filled">Get Started</button>
        </div>
        {/* Agency */}
        <div className="pricing-card">
          <div className="pricing-plan">Enterprise</div>
          <div className="pricing-price"><sup>$</sup>99</div>
          <div className="pricing-period">per month</div>
          <div className="pricing-desc">
            For teams and agencies managing multiple clients and projects.
          </div>
          <div className="pricing-divider" />
          <ul className="pricing-features">
            <li><span className="check">✓</span> Everything in Professional</li>
            <li><span className="check">✓</span> Up to 10 team members</li>
            <li><span className="check">✓</span> Team collaboration tools</li>
            <li><span className="check">✓</span> White-label proposals</li>
            <li><span className="check">✓</span> Priority support</li>
            <li><span className="check">✓</span> API access</li>
            <li><span className="check">✓</span> Dedicated account manager</li>
          </ul>
          {/* <button class="btn-pricing outline" >Start Free Trial</button> */}
          <button className="btn-pricing outline">Coming Soon..</button>
        </div>
      </div>
      <div style={{marginTop: 24, fontSize: 13, color: 'var(--gray-500)'}}>
        All plans include a 7-day free trial. No credit card required. Cancel
        anytime.
      </div>
    </div>
  </section>
  {/* FINAL CTA */}
  <div className="final-cta">
    <div className="final-cta-inner">
      <div>
        <h2>Ready to Close More Deals with AI?</h2>
        <p>
          Join thousands of agencies and freelancers who are already winning
          more work with SalesHelper.
        </p>
      </div>
      <div className="final-cta-right">
        <div className="final-trust-list">
          <div className="final-trust-item">
            <span className="final-trust-icon">✓</span> 7-Day Free Trial
          </div>
          <div className="final-trust-item">
            <span className="final-trust-icon">✓</span> No Credit Card Required
          </div>
          <div className="final-trust-item">
            <span className="final-trust-icon">✓</span> Cancel Anytime
          </div>
        </div>
        <button className="btn-final" >
          Start Your Free Trial →
        </button>
      </div>
    </div>
  </div>

  {/* FOOTER */}
  <Footer />
    </div>
  );
}
