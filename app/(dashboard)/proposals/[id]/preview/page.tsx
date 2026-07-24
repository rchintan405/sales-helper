import Link from 'next/link';

export const runtime = 'edge';

export default function ProposalPreviewPage() {
  return (
    <>
      {/* ══ SIDEBAR ══ */}
      {/* ══ WORKSPACE ══ */}

      <div className="workspace page-proposal-preview">
        {/* PAGE HEADER */}
        <div className="page-header">
          <button className="back-link" >
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1={19} y1={12} x2={5} y2={12} />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to Proposals
          </button>
          <div className="header-row">
            <div className="header-left">
              <div className="header-title-row">
                <span className="header-title">Pet Marketplace App</span>
                <span className="active-badge">Active</span>
              </div>
              <div className="header-sub">
                Perfect for iOS, <span>Android</span> or cross-platform mobile
                app development projects.
              </div>
            </div>
            <div className="header-actions">
              {/* <button class="edit-btn">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
        Edit Proposal
      </button> */}
              {/* <button class="more-btn">••• More</button> */}
              <button className="use-btn">
                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Share Proposal
              </button>
            </div>
          </div>
        </div>
        {/* MAIN ROW */}
        <div className="main-row">
          {/* CONFIG PANEL */}
          <div className="config-panel">
            <div className="config-tabs">
              <button className="ctab active" >
                Sections
              </button>
              <button className="ctab" >
                Settings
              </button>
            </div>
            {/* SECTIONS */}
            <div className="config-body" id="ctab-sections">
              <div className="sec-count-row">7 Sections</div>
              <div className="sec-cards">
                <div className="sec-card active" >
                  <span className="drag-dots"><svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                    <circle cx={9} cy={5} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={5} r="1.2" fill="#D1D5DB" />
                    <circle cx={9} cy={12} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={12} r="1.2" fill="#D1D5DB" />
                    <circle cx={9} cy={19} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={19} r="1.2" fill="#D1D5DB" /></svg></span>
                  <div className="sec-card-icon" style={{ background: '#eef2ff' }}>
                    📄
                  </div>
                  <span className="sec-card-name">1. Cover Page</span>
                </div>
                <div className="sec-card" >
                  <span className="drag-dots"><svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                    <circle cx={9} cy={5} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={5} r="1.2" fill="#D1D5DB" />
                    <circle cx={9} cy={12} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={12} r="1.2" fill="#D1D5DB" />
                    <circle cx={9} cy={19} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={19} r="1.2" fill="#D1D5DB" /></svg></span>
                  <div className="sec-card-icon" style={{ background: '#eff6ff' }}>
                    📊
                  </div>
                  <span className="sec-card-name">2. Executive Summary</span>
                </div>
                <div className="sec-card" >
                  <span className="drag-dots"><svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                    <circle cx={9} cy={5} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={5} r="1.2" fill="#D1D5DB" />
                    <circle cx={9} cy={12} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={12} r="1.2" fill="#D1D5DB" />
                    <circle cx={9} cy={19} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={19} r="1.2" fill="#D1D5DB" /></svg></span>
                  <div className="sec-card-icon" style={{ background: '#f0fdf4' }}>
                    🎯
                  </div>
                  <span className="sec-card-name">3. Project Scope</span>
                </div>
                <div className="sec-card" >
                  <span className="drag-dots"><svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                    <circle cx={9} cy={5} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={5} r="1.2" fill="#D1D5DB" />
                    <circle cx={9} cy={12} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={12} r="1.2" fill="#D1D5DB" />
                    <circle cx={9} cy={19} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={19} r="1.2" fill="#D1D5DB" /></svg></span>
                  <div className="sec-card-icon" style={{ background: '#fff7ed' }}>
                    📦
                  </div>
                  <span className="sec-card-name">4. Features &amp; Deliverables</span>
                </div>
                <div className="sec-card" >
                  <span className="drag-dots"><svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                    <circle cx={9} cy={5} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={5} r="1.2" fill="#D1D5DB" />
                    <circle cx={9} cy={12} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={12} r="1.2" fill="#D1D5DB" />
                    <circle cx={9} cy={19} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={19} r="1.2" fill="#D1D5DB" /></svg></span>
                  <div className="sec-card-icon" style={{ background: '#ecfdf5' }}>
                    📅
                  </div>
                  <span className="sec-card-name">5. Timeline &amp; Milestones</span>
                </div>
                <div className="sec-card" >
                  <span className="drag-dots"><svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                    <circle cx={9} cy={5} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={5} r="1.2" fill="#D1D5DB" />
                    <circle cx={9} cy={12} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={12} r="1.2" fill="#D1D5DB" />
                    <circle cx={9} cy={19} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={19} r="1.2" fill="#D1D5DB" /></svg></span>
                  <div className="sec-card-icon" style={{ background: '#fffbeb' }}>
                    💲
                  </div>
                  <span className="sec-card-name">6. Investment &amp; Pricing</span>
                </div>
                <div className="sec-card" >
                  <span className="drag-dots"><svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                    <circle cx={9} cy={5} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={5} r="1.2" fill="#D1D5DB" />
                    <circle cx={9} cy={12} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={12} r="1.2" fill="#D1D5DB" />
                    <circle cx={9} cy={19} r="1.2" fill="#D1D5DB" />
                    <circle cx={15} cy={19} r="1.2" fill="#D1D5DB" /></svg></span>
                  <div className="sec-card-icon" style={{ background: '#f3f4f6' }}>
                    📋
                  </div>
                  <span className="sec-card-name">7. Terms &amp; Conditions</span>
                </div>
              </div>
              {/* <button class="add-sec-btn">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"
          stroke-linecap="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Add Section
      </button> */}
            </div>
            {/* SETTINGS */}
            <div className="config-body" id="ctab-settings" style={{ display: 'none' }}>
              <div className="setting-row">
                <span className="setting-label">Default Currency</span>
                <div className="setting-val-wrap">
                  <select className="s-select">
                    <option>USD ($)</option>
                    <option>GBP (£)</option>
                    <option>EUR (€)</option>
                  </select>
                </div>
              </div>
              <div className="setting-row">
                <span className="setting-label">Timeline Format</span>
                <div className="setting-val-wrap">
                  <select className="s-select">
                    <option>Weeks</option>
                    <option>Months</option>
                    <option>Days</option>
                  </select>
                </div>
              </div>
              <div className="setting-row">
                <span className="setting-label">Proposal Theme</span>
                <div className="setting-val-wrap">
                  <select className="s-select">
                    <option>Modern</option>
                    <option>Classic</option>
                    <option>Minimal</option>
                  </select>
                </div>
              </div>
              <div className="setting-row">
                <span className="setting-label">Brand Color</span>
                <div className="color-dot" />
              </div>
              <div className="setting-row">
                <span className="setting-label">Payment Terms</span>
                <div className="setting-val-wrap">
                  <select className="s-select" style={{ fontSize: 11 }}>
                    <option>50% Advance, 50% Delivery</option>
                    <option>100% Advance</option>
                  </select>
                </div>
              </div>
              <div className="setting-row">
                <span className="setting-label">Font Selection</span>
                <div className="setting-val-wrap">
                  <select className="s-select">
                    <option>Inter</option>
                    <option>Roboto</option>
                    <option>Poppins</option>
                  </select>
                </div>
              </div>
              <div className="setting-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
                <span className="setting-label">Company Logo</span>
                <div style={{ width: '100%', border: '1.5px dashed var(--border)', borderRadius: 8, padding: 14, textAlign: 'center', cursor: 'pointer', fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>
                  📎 Upload Logo
                </div>
              </div>
            </div>
          </div>
          {/* PREVIEW AREA */}
          <div className="preview-area">
            <div className="preview-toolbar">
              <div className="prev-tabs">
                <button className="ptab active" >
                  Preview
                </button>
                <button className="ptab" >
                  Raw Content
                </button>
              </div>
              <div className="toolbar-right">
                <div className="view-btns">
                  <button className="view-btn active" title="Desktop">
                    <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <rect x={2} y={3} width={20} height={14} rx={2} />
                      <line x1={8} y1={21} x2={16} y2={21} />
                      <line x1={12} y1={17} x2={12} y2={21} />
                    </svg>
                  </button>
                  <button className="view-btn" title="Mobile">
                    <svg width={13} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <rect x={5} y={2} width={14} height={20} rx={2} ry={2} />
                      <line x1={12} y1={18} x2="12.01" y2={18} />
                    </svg>
                  </button>
                </div>
                {/* <div class="zoom-wrap">
          <select class="zoom-select">
            <option>100%</option>
            <option>75%</option>
            <option>125%</option>
            <option>150%</option>
          </select>
        </div> */}
                <button className="use-btn">Save</button>
                <button className="dl-btn">
                  <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1={12} y1={15} x2={12} y2={3} />
                  </svg>
                  Download PDF
                </button>
              </div>
            </div>
            {/* PREVIEW CANVAS */}
            <div className="canvas-scroll" id="previewCanvas">
              <div className="proposal-doc">
                {/* Doc top */}
                <div className="doc-top" id="sec-cover">
                  <div className="doc-logo">
                    <div className="doc-logo-icon">K</div>
                    <div>
                      <div className="doc-logo-name">
                        KRETOSS<span>TECHNOLOGY</span>
                      </div>
                    </div>
                  </div>
                  <div className="doc-prop-num">
                    <strong>Proposal #PROP-00024</strong><br />
                    May 20, 2024
                  </div>
                </div>
                {/* HERO COVER */}
                <div className="doc-cover">
                  <div className="cover-text-col">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
                      <div className="cover-badge" style={{ marginBottom: 0 }}>
                        📱 Mobile App Development
                      </div>
                      <button className="section-edit-btn cover-edit-btn" title="Edit section">
                        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                    </div>
                    <div className="cover-title">
                      Mobile App<br />Development<br />Proposal
                    </div>
                    <div className="cover-divider" />
                    <div className="cover-sub">
                      Building innovative mobile experiences that users love.
                    </div>
                  </div>
                  <div className="cover-device">
                    <div className="phone-mock">
                      <div className="phone-notch" />
                      <div className="phone-screen">
                        <div className="phone-screen-header">
                          <div className="phone-screen-logo">SalesHelper</div>
                          <div className="phone-screen-sub">Dashboard</div>
                        </div>
                        <div className="phone-chart">
                          <div className="phone-bar med" />
                          <div className="phone-bar accent" />
                          <div className="phone-bar short" />
                          <div className="phone-bar med" />
                          <div className="phone-bar accent" />
                        </div>
                        <div className="phone-stats">
                          <div className="phone-stat">
                            <div className="phone-stat-val">$12.5k</div>
                            <div className="phone-stat-lab">Revenue</div>
                          </div>
                          <div className="phone-stat">
                            <div className="phone-stat-val">84%</div>
                            <div className="phone-stat-lab">Win Rate</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* CLIENT INFO */}
                <div className="doc-clients">
                  <div className="client-col">
                    <div className="client-col-label">
                      Prepared for
                      <button className="section-edit-btn" title="Edit section">
                        <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                    </div>
                    <div className="client-info-row">
                      <div className="client-avatar">🐾</div>
                      <div>
                        <div className="client-name">
                          Paws &amp; Play <span className="client-ai-icon">✦</span>
                        </div>
                        <div className="client-detail">John Smith</div>
                        <div className="client-detail">john@pawsnplay.com</div>
                      </div>
                    </div>
                  </div>
                  <div className="client-col">
                    <div className="client-col-label">
                      Prepared by
                      <button className="section-edit-btn" title="Edit section">
                        <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                    </div>
                    <div className="agency-name">Rahul Sharma</div>
                    <div className="agency-detail">Kretoss Technology</div>
                    <div className="agency-detail">hello@kretoss.com</div>
                    <div className="agency-detail">+1 (555) 123-4567</div>
                  </div>
                </div>
                {/* EXECUTIVE SUMMARY */}
                <div className="doc-section" id="sec-exec">
                  <div className="doc-section-header">
                    <div className="doc-section-icon" style={{ background: '#eff6ff' }}>
                      📊
                    </div>
                    <div className="doc-section-title">Executive Summary</div>
                    <button className="section-edit-btn" title="Edit section">
                      <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                  </div>
                  <div className="doc-section-text">
                    We propose to build a robust and scalable mobile application
                    for <strong>Paws &amp; Play</strong> that connects pet owners
                    with trusted pet sitters. The app will be available on both
                    iOS and Android platforms with a beautiful, user-friendly
                    experience.
                  </div>
                  <div className="section-highlight">
                    ✦ Our team has delivered 40+ mobile applications across 12
                    countries with an average App Store rating of 4.8★
                  </div>
                </div>
                {/* PROJECT SCOPE */}
                <div className="doc-section" id="sec-scope">
                  <div className="doc-section-header">
                    <div className="doc-section-icon" style={{ background: '#f0fdf4' }}>
                      🎯
                    </div>
                    <div className="doc-section-title">Project Scope</div>
                    <button className="section-edit-btn" title="Edit section">
                      <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                  </div>
                  <div className="doc-section-text">
                    The project encompasses the design, development, testing,
                    and deployment of a cross-platform mobile application for
                    iOS and Android.
                  </div>
                  <div className="scope-grid">
                    <div className="scope-card">
                      <div className="scope-card-icon">📱</div>
                      <div className="scope-card-title">iOS &amp; Android</div>
                      <div className="scope-card-desc">
                        Native-quality cross-platform app using React Native
                      </div>
                    </div>
                    <div className="scope-card">
                      <div className="scope-card-icon">💬</div>
                      <div className="scope-card-title">Real-time Chat</div>
                      <div className="scope-card-desc">
                        In-app messaging between pet owners and sitters
                      </div>
                    </div>
                    <div className="scope-card">
                      <div className="scope-card-icon">💳</div>
                      <div className="scope-card-title">Payments</div>
                      <div className="scope-card-desc">
                        Secure Stripe integration with split payment support
                      </div>
                    </div>
                  </div>
                </div>
                {/* FEATURES & DELIVERABLES */}
                <div className="doc-section" id="sec-feat">
                  <div className="doc-section-header">
                    <div className="doc-section-icon" style={{ background: '#fff7ed' }}>
                      📦
                    </div>
                    <div className="doc-section-title">Features &amp; Deliverables</div>
                    <button className="section-edit-btn" title="Edit section">
                      <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                  </div>
                  <div className="doc-section-text">
                    The mobile application will be delivered in two primary
                    releases, dividing the core functionalities and advanced
                    features into separate milestones.
                  </div>
                  <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ background: '#fafafa', border: '1px solid var(--border)', borderRadius: 8, padding: '12px 14px' }}>
                      <strong style={{ color: 'var(--text)', fontSize: 13, display: 'block', marginBottom: 4 }}>Phase 1 — Core App</strong>
                      <span style={{ fontSize: 12, color: 'var(--muted)', lineHeight: '1.5' }}>User registration, pet sitter listings, booking engine,
                        in-app messaging, and payment processing.</span>
                    </div>
                    <div style={{ background: '#fafafa', border: '1px solid var(--border)', borderRadius: 8, padding: '12px 14px' }}>
                      <strong style={{ color: 'var(--text)', fontSize: 13, display: 'block', marginBottom: 4 }}>Phase 2 — Advanced Experience</strong>
                      <span style={{ fontSize: 12, color: 'var(--muted)', lineHeight: '1.5' }}>Live GPS tracking for dog walking, push notification
                        alerts, review/rating systems, and dashboard
                        analytics.</span>
                    </div>
                  </div>
                </div>
                {/* TIMELINE & MILESTONES */}
                <div className="doc-section" id="sec-time">
                  <div className="doc-section-header">
                    <div className="doc-section-icon" style={{ background: '#ecfdf5' }}>
                      📅
                    </div>
                    <div className="doc-section-title">Timeline &amp; Milestones</div>
                    <button className="section-edit-btn" title="Edit section">
                      <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                  </div>
                  <div className="doc-section-text">
                    We estimate the total project duration to be 10 weeks from
                    project kickoff to launch.
                  </div>
                  <div style={{ marginTop: 14, borderLeft: '2px solid var(--purple-light)', paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 14, position: 'relative', marginLeft: 8 }}>
                    <div style={{ position: 'relative' }}>
                      <div style={{ position: 'absolute', left: '-22px', top: 4, width: 10, height: 10, borderRadius: '50%', background: 'var(--purple)' }} />
                      <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--purple)', textTransform: 'uppercase' }}>
                        Weeks 1 - 2
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', margin: '2px 0' }}>
                        UI/UX Design Phase
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                        Creating design systems, wireframes, and interactive
                        high-fidelity mockups.
                      </div>
                    </div>
                    <div style={{ position: 'relative' }}>
                      <div style={{ position: 'absolute', left: '-22px', top: 4, width: 10, height: 10, borderRadius: '50%', background: 'var(--purple)' }} />
                      <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--purple)', textTransform: 'uppercase' }}>
                        Weeks 3 - 6
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', margin: '2px 0' }}>
                        Phase 1 Development
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                        Core backend API setup, database schema implementation,
                        and React Native frontend building.
                      </div>
                    </div>
                    <div style={{ position: 'relative' }}>
                      <div style={{ position: 'absolute', left: '-22px', top: 4, width: 10, height: 10, borderRadius: '50%', background: 'var(--purple)' }} />
                      <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--purple)', textTransform: 'uppercase' }}>
                        Weeks 7 - 9
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', margin: '2px 0' }}>
                        Phase 2 Integration &amp; QA
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                        Integrating GPS tracking, testing push notifications,
                        client review, and bug resolutions.
                      </div>
                    </div>
                    <div style={{ position: 'relative' }}>
                      <div style={{ position: 'absolute', left: '-22px', top: 4, width: 10, height: 10, borderRadius: '50%', background: 'var(--purple)' }} />
                      <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--purple)', textTransform: 'uppercase' }}>
                        Week 10
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', margin: '2px 0' }}>
                        Deployment &amp; Release
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                        App Store and Google Play submissions, database
                        migration, and live hand-off.
                      </div>
                    </div>
                  </div>
                </div>
                {/* INVESTMENT & PRICING */}
                <div className="doc-section" id="sec-invest">
                  <div className="doc-section-header">
                    <div className="doc-section-icon" style={{ background: '#fffbeb' }}>
                      💲
                    </div>
                    <div className="doc-section-title">Investment &amp; Pricing</div>
                    <button className="section-edit-btn" title="Edit section">
                      <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                  </div>
                  <div className="doc-section-text">
                    The total cost for the design, development, and launch of
                    the Paws &amp; Play mobile application is structured as follows.
                  </div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 14, fontSize: 13 }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid var(--border)', textAlign: 'left' }}>
                        <th style={{ padding: '8px 12px', fontWeight: 700, color: 'var(--text)' }}>
                          Phase/Item
                        </th>
                        <th style={{ padding: '8px 12px', fontWeight: 700, color: 'var(--text)', textAlign: 'right' }}>
                          Cost
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '10px 12px', color: 'var(--muted)' }}>
                          UI/UX Design Mockups
                        </td>
                        <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, color: 'var(--text)' }}>
                          $2,500.00
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '10px 12px', color: 'var(--muted)' }}>
                          Mobile App Development &amp; API Setup
                        </td>
                        <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, color: 'var(--text)' }}>
                          $10,000.00
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '10px 12px', color: 'var(--muted)' }}>
                          Quality Assurance &amp; Device Testing
                        </td>
                        <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, color: 'var(--text)' }}>
                          $1,500.00
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '10px 12px', color: 'var(--muted)' }}>
                          Deployment &amp; Store Launch
                        </td>
                        <td style={{ padding: '10px 12px', textAlign: 'right', fontWeight: 600, color: 'var(--text)' }}>
                          $500.00
                        </td>
                      </tr>
                      <tr style={{ background: 'var(--purple-light)', fontSize: 14, fontWeight: 800 }}>
                        <td style={{ padding: 12, color: 'var(--purple)' }}>
                          Total Investment
                        </td>
                        <td style={{ padding: 12, textAlign: 'right', color: 'var(--purple)' }}>
                          $14,500.00
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div style={{ fontSize: '11.5px', color: 'var(--muted)', marginTop: 10, fontStyle: 'italic' }}>
                    * Payment terms: 50% advance payment ($7,250.00) required to
                    kick off design, 50% ($7,250.00) on final delivery.
                  </div>
                </div>
                {/* TERMS & CONDITIONS */}
                <div className="doc-section" id="sec-terms">
                  <div className="doc-section-header">
                    <div className="doc-section-icon" style={{ background: '#f3f4f6' }}>
                      📋
                    </div>
                    <div className="doc-section-title">Terms &amp; Conditions</div>
                    <button className="section-edit-btn" title="Edit section">
                      <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                  </div>
                  <div className="doc-section-text" style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: '12.5px', lineHeight: '1.5' }}>
                      <span style={{ fontWeight: 700, color: 'var(--purple)' }}>1.</span>
                      <span style={{ color: 'var(--muted)' }}>Project execution begins immediately upon receipt of
                        the 50% advance payment.</span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: '12.5px', lineHeight: '1.5' }}>
                      <span style={{ fontWeight: 700, color: 'var(--purple)' }}>2.</span>
                      <span style={{ color: 'var(--muted)' }}>Client is responsible for providing copy, graphics, and
                        asset files within 5 business days of kickoff.</span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: '12.5px', lineHeight: '1.5' }}>
                      <span style={{ fontWeight: 700, color: 'var(--purple)' }}>3.</span>
                      <span style={{ color: 'var(--muted)' }}>Includes up to 3 rounds of design reviews; additional
                        edits will be billed at an hourly rate of $75/hr.</span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: '12.5px', lineHeight: '1.5' }}>
                      <span style={{ fontWeight: 700, color: 'var(--purple)' }}>4.</span>
                      <span style={{ color: 'var(--muted)' }}>Includes a 30-day post-launch warranty covering any
                        bugs or device crashes.</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* /proposal-doc */}
            </div>
            {/* RAW CONTENT */}
            <div className="raw-content" id="rawContent">
              <div className="raw-content-area">
                <textarea className="raw-editor" defaultValue={"# Mobile App Development Proposal\n\n## Cover Page\n**Title:** Mobile App Development Proposal\n**Subtitle:** Building innovative mobile experiences that users love.\n**Client Name:** Paws & Play\n**Client Contact:** John Smith\n**Client Email:** john@pawsnplay.com\n\n**Agency Name:** Rahul Sharma\n**Agency Company:** Kretoss Technology\n**Agency Email:** hello@kretoss.com\n**Agency Phone:** +1 (555) 123-4567\n\n--------------------------------------------------------------------------------------------------------------\n\n## Executive Summary\n\nWe propose to build a robust and scalable mobile application for **Paws & Play** that connects pet owners with trusted pet sitters. The app will be available on both iOS and Android platforms with a beautiful, user-friendly experience.\n\n> Our team has delivered 40+ mobile applications across 12 countries with an average App Store rating of 4.8★\n\n--------------------------------------------------------------------------------------------------------------\n\n## Project Scope\n\nThe project encompasses the design, development, testing, and deployment of a cross-platform mobile application for iOS and Android.\n\n- 📱 **iOS & Android**: Native-quality cross-platform app using React Native\n- 💬 **Real-time Chat**: In-app messaging between pet owners and sitters\n- 💳 **Payments**: Secure Stripe integration with split payment support\n\n--------------------------------------------------------------------------------------------------------------\n\n## Features & Deliverables\n\nThe mobile application will be delivered in two primary releases, dividing the core functionalities and advanced features into separate milestones.\n\n- **Phase 1 — Core App**: User registration, pet sitter listings, booking engine, in-app messaging, and payment processing.\n- **Phase 2 — Advanced Experience**: Live GPS tracking for dog walking, push notification alerts, review/rating systems, and dashboard analytics.\n\n--------------------------------------------------------------------------------------------------------------\n\n## Timeline & Milestones\n\nWe estimate the total project duration to be 10 weeks from project kickoff to launch.\n\n- **WEEKS 1 - 2 | UI/UX Design Phase**: Creating design systems, wireframes, and interactive high-fidelity mockups.\n- **WEEKS 3 - 6 | Phase 1 Development**: Core backend API setup, database schema implementation, and React Native frontend building.\n- **WEEKS 7 - 9 | Phase 2 Integration & QA**: Integrating GPS tracking, testing push notifications, client review, and bug resolutions.\n- **WEEK 10 | Deployment & Release**: App Store and Google Play submissions, database migration, and live hand-off.\n\n--------------------------------------------------------------------------------------------------------------\n\n## Investment & Pricing\n\nThe total cost for the design, development, and launch of the Paws & Play mobile application is structured as follows.\n\n| Phase/Item | Cost |\n|------------|------|\n| UI/UX Design Mockups | $2,500.00 |\n| Mobile App Development & API Setup | $10,000.00 |\n| Quality Assurance & Device Testing | $1,500.00 |\n| Deployment & Store Launch | $500.00 |\n| **Total Investment** | **$14,500.00** |\n\n* Payment terms: 50% advance payment ($7,250.00) required to kick off design, 50% ($7,250.00) on final delivery. *\n\n--------------------------------------------------------------------------------------------------------------\n\n## Terms & Conditions\n\n1. Project execution begins immediately upon receipt of the 50% advance payment.\n2. Client is responsible for providing copy, graphics, and asset files within 5 business days of kickoff.\n3. Includes up to 3 rounds of design reviews; additional edits will be billed at an hourly rate of $75/hr.\n4. Includes a 30-day post-launch warranty covering any bugs or device crashes.\n"} />
              </div>
            </div>
          </div>
          {/* /preview-area */}
        </div>
        {/* /main-row */}
      </div>
      {/* /workspace */}
      {/* PAGE NAVIGATION */}
      {/* <div class="page-nav" id="pageNav">
<button class="pg-nav-btn" id="prevPage"  disabled>
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
    stroke-linecap="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
</button>
<div class="pg-indicator" id="pageIndicator">1 / 12</div>
<button class="pg-nav-btn" id="nextPage" >
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
    stroke-linecap="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
</button>
    </div> */}
      {/* /app */}

    </>
  );
}
