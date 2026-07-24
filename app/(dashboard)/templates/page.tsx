import Link from 'next/link';

export default function TemplatesPage() {
  return (
    <>
  <div className="main page-templates">
    {/* Topbar */}
    <div className="topbar">
      <div>
        <div className="page-title">Templates</div>
        <div className="page-sub">
          Create and manage templates to speed up your proposal generation.
        </div>
      </div>
      <div className="topbar-right">
        <div className="search-wrap">
          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth={2} strokeLinecap="round">
            <circle cx={11} cy={11} r={8} />
            <line x1={21} y1={21} x2="16.65" y2="16.65" />
          </svg>
          <input type="text" placeholder="Search templates..."  />
        </div>
        <button className="new-tpl-btn">
          <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round">
            <line x1={12} y1={5} x2={12} y2={19} />
            <line x1={5} y1={12} x2={19} y2={12} />
          </svg>
          New Template
        </button>
        <button className="more-top-btn">•••</button>
      </div>
    </div>
    <div className="body-wrap">
      {/* ── CENTER ── */}
      <div className="center-panel">
        {/* Tabs + filter */}
        <div className="tabs-row">
          <div className="tabs">
            <button className="tab active" >
              All Templates
            </button>
            <button className="tab" >My Templates</button>
            <button className="tab" >
              Shared with me
            </button>
          </div>
          <div className="filter-right">
            <div className="cat-select-wrap">
              <select className="cat-select" style={{paddingLeft: 28}}>
                <option>All Categories</option>
                <option>Mobile Apps</option>
                <option>Web Development</option>
                <option>Shopify</option>
                <option>SaaS</option>
                <option>Marketplace</option>
                <option>AI Products</option>
                <option>UI/UX</option>
                <option>General</option>
              </select>
              <span style={{position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', fontSize: 13}}>⊞</span>
            </div>
            <div className="view-toggle">
              <button className="view-btn active" title="Grid">
                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <rect x={3} y={3} width={7} height={7} />
                  <rect x={14} y={3} width={7} height={7} />
                  <rect x={14} y={14} width={7} height={7} />
                  <rect x={3} y={14} width={7} height={7} />
                </svg>
              </button>
              <button className="view-btn" title="List">
                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <line x1={8} y1={6} x2={21} y2={6} />
                  <line x1={8} y1={12} x2={21} y2={12} />
                  <line x1={8} y1={18} x2={21} y2={18} />
                  <line x1={3} y1={6} x2="3.01" y2={6} />
                  <line x1={3} y1={12} x2="3.01" y2={12} />
                  <line x1={3} y1={18} x2="3.01" y2={18} />
                </svg>
              </button>
            </div>
          </div>
        </div>
        {/* Template Grid */}
        <div className="tpl-grid" id="tplGrid">
          {/* 1: Mobile App */}
          <div className="tpl-card" data-tab="my">
            <div className="tpl-icon" style={{background: '#eef2ff'}}>📱</div>
            <div className="tpl-name">Mobile App Proposal</div>
            <div className="tpl-desc">
              Perfect for iOS, Android or cross-platform mobile app
              development projects.
            </div>
            <div className="tpl-footer">
              <span className="tpl-sections">7 Sections</span>
              <span className="tpl-active-badge">Active</span>
              <button className="tpl-more tpl-use" >
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Use This Template
              </button>
            </div>
          </div>
          {/* 2: Shopify */}
          <div className="tpl-card" data-tab="my">
            <div className="tpl-icon" style={{background: '#f0fdf4'}}>🛍</div>
            <div className="tpl-name">Shopify Store Proposal</div>
            <div className="tpl-desc">
              For Shopify store design, development and customization
              projects.
            </div>
            <div className="tpl-footer">
              <span className="tpl-sections">6 Sections</span>
              <span className="tpl-active-badge">Active</span>
              <button className="tpl-more tpl-use" >
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Use This Template
              </button>
            </div>
          </div>
          {/* 3: Website */}
          <div className="tpl-card" data-tab="my">
            <div className="tpl-icon" style={{background: '#eff6ff'}}>🖥</div>
            <div className="tpl-name">Website Proposal</div>
            <div className="tpl-desc">
              Ideal for business websites, landing pages and corporate web
              projects.
            </div>
            <div className="tpl-footer">
              <span className="tpl-sections">6 Sections</span>
              <span className="tpl-active-badge">Active</span>
              <button className="tpl-more tpl-use" >
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Use This Template
              </button>
            </div>
          </div>
          {/* 4: SaaS */}
          <div className="tpl-card" data-tab="my">
            <div className="tpl-icon" style={{background: '#fff7ed'}}>📦</div>
            <div className="tpl-name">SaaS Proposal</div>
            <div className="tpl-desc">
              For SaaS platforms, web applications and software products.
            </div>
            <div className="tpl-footer">
              <span className="tpl-sections">8 Sections</span>
              <span className="tpl-active-badge">Active</span>
              <button className="tpl-more tpl-use" >
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Use This Template
              </button>
            </div>
          </div>
          {/* 5: Marketplace */}
          <div className="tpl-card" data-tab="shared">
            <div className="tpl-icon" style={{background: '#fff1f2'}}>🏪</div>
            <div className="tpl-name">Marketplace Proposal</div>
            <div className="tpl-desc">
              For multi-vendor marketplace platforms and booking solutions.
            </div>
            <div className="tpl-footer">
              <span className="tpl-sections">8 Sections</span>
              <span className="tpl-active-badge">Active</span>
              <button className="tpl-more tpl-use" >
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Use This Template
              </button>
            </div>
          </div>
          {/* 6: AI Product */}
          <div className="tpl-card" data-tab="my">
            <div className="tpl-icon" style={{background: '#f5f3ff'}}>✨</div>
            <div className="tpl-name">AI Product Proposal</div>
            <div className="tpl-desc">
              For AI tools, automation platforms and machine learning
              solutions.
            </div>
            <div className="tpl-footer">
              <span className="tpl-sections">8 Sections</span>
              <span className="tpl-active-badge">Active</span>
              <button className="tpl-more tpl-use" >
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Use This Template
              </button>
            </div>
          </div>
          {/* 7: Web App */}
          <div className="tpl-card" data-tab="shared">
            <div className="tpl-icon" style={{background: '#ecfdf5'}}>🖱</div>
            <div className="tpl-name">Web App Proposal</div>
            <div className="tpl-desc">
              For custom web applications and admin dashboards.
            </div>
            <div className="tpl-footer">
              <span className="tpl-sections">7 Sections</span>
              <span className="tpl-active-badge">Active</span>
              <button className="tpl-more tpl-use" >
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Use This Template
              </button>
            </div>
          </div>
          {/* 8: UI/UX */}
          <div className="tpl-card" data-tab="shared">
            <div className="tpl-icon" style={{background: '#fffbeb'}}>🎨</div>
            <div className="tpl-name">UI/UX Design Proposal</div>
            <div className="tpl-desc">
              For UI/UX design projects, wireframes, prototypes and design
              systems.
            </div>
            <div className="tpl-footer">
              <span className="tpl-sections">5 Sections</span>
              <span className="tpl-active-badge">Active</span>
              <button className="tpl-more tpl-use" >
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Use This Template
              </button>
            </div>
          </div>
          {/* 9: General */}
          <div className="tpl-card" data-tab="my">
            <div className="tpl-icon" style={{background: '#f3f4f6'}}>📋</div>
            <div className="tpl-name">General Proposal</div>
            <div className="tpl-desc">
              General purpose proposal template that works for most
              projects.
            </div>
            <div className="tpl-footer">
              <span className="tpl-sections">6 Sections</span>
              <span className="tpl-active-badge">Active</span>
              <button className="tpl-more tpl-use" >
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Use This Template
              </button>
            </div>
          </div>
        </div>
        {/* /tplGrid */}
        {/* Footer */}
        <div className="grid-footer">
          <div className="foot-count">Showing 1 to 9 of 12 templates</div>
          <div className="pagination">
            <button className="pg arr" disabled>←</button>
            <button className="pg active">1</button>
            <button className="pg">2</button>
            <button className="pg arr">→</button>
          </div>
        </div>
      </div>
      {/* /center-panel */}
      {/* ══ RIGHT PANEL ══ */}
      <div className="right-panel" id="rightPanel" style={{display: 'none'}}>
        <div className="panel-head">
          <div className="panel-head-top">
            <div className="panel-icon-name">
              <div className="panel-icon" style={{background: '#eef2ff'}} id="panelIcon">
                📱
              </div>
              <div>
                <div className="panel-name" id="panelName">
                  Mobile App Proposal
                </div>
                <div className="panel-desc" id="panelDesc">
                  Perfect for iOS, Android or cross-platform mobile app
                  development projects.
                </div>
              </div>
            </div>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8}}>
              <button className="panel-close" >
                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1={18} y1={6} x2={6} y2={18} />
                  <line x1={6} y1={6} x2={18} y2={18} />
                </svg>
              </button>
              <span className="panel-badge" id="panelBadge">Active</span>
            </div>
          </div>
          <div className="panel-tabs">
            <button className="ptab active" >
              Sections
            </button>
            <button className="ptab" >
              Preferences
            </button>
            <button className="ptab" >
              Preview
            </button>
          </div>
        </div>
        {/* SECTIONS TAB */}
        <div className="panel-body" id="ptab-sections">
          <div className="sections-header">
            <div className="sections-count">7 Sections</div>
            <button className="add-section-btn">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round">
                <line x1={12} y1={5} x2={12} y2={19} />
                <line x1={5} y1={12} x2={19} y2={12} />
              </svg>
              Add Section
            </button>
          </div>
          <div className="section-list">
            <div className="section-row">
              <span className="drag-handle"><svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx={9} cy={6} r={1} fill="currentColor" />
                  <circle cx={15} cy={6} r={1} fill="currentColor" />
                  <circle cx={9} cy={12} r={1} fill="currentColor" />
                  <circle cx={15} cy={12} r={1} fill="currentColor" />
                  <circle cx={9} cy={18} r={1} fill="currentColor" />
                  <circle cx={15} cy={18} r={1} fill="currentColor" /></svg></span>
              <div className="sec-icon" style={{background: '#eef2ff'}}>📄</div>
              <span className="sec-name">1. Cover Page</span>
              <button className="sec-edit">Edit</button>
              <button className="sec-del">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                </svg>
              </button>
            </div>
            <div className="section-row">
              <span className="drag-handle"><svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx={9} cy={6} r={1} fill="currentColor" />
                  <circle cx={15} cy={6} r={1} fill="currentColor" />
                  <circle cx={9} cy={12} r={1} fill="currentColor" />
                  <circle cx={15} cy={12} r={1} fill="currentColor" />
                  <circle cx={9} cy={18} r={1} fill="currentColor" />
                  <circle cx={15} cy={18} r={1} fill="currentColor" /></svg></span>
              <div className="sec-icon" style={{background: '#eff6ff'}}>📊</div>
              <span className="sec-name">2. Executive Summary</span>
              <button className="sec-edit">Edit</button>
              <button className="sec-del">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                </svg>
              </button>
            </div>
            <div className="section-row">
              <span className="drag-handle"><svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx={9} cy={6} r={1} fill="currentColor" />
                  <circle cx={15} cy={6} r={1} fill="currentColor" />
                  <circle cx={9} cy={12} r={1} fill="currentColor" />
                  <circle cx={15} cy={12} r={1} fill="currentColor" />
                  <circle cx={9} cy={18} r={1} fill="currentColor" />
                  <circle cx={15} cy={18} r={1} fill="currentColor" /></svg></span>
              <div className="sec-icon" style={{background: '#f0fdf4'}}>🎯</div>
              <span className="sec-name">3. Project Scope</span>
              <button className="sec-edit">Edit</button>
              <button className="sec-del">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                </svg>
              </button>
            </div>
            <div className="section-row">
              <span className="drag-handle"><svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx={9} cy={6} r={1} fill="currentColor" />
                  <circle cx={15} cy={6} r={1} fill="currentColor" />
                  <circle cx={9} cy={12} r={1} fill="currentColor" />
                  <circle cx={15} cy={12} r={1} fill="currentColor" />
                  <circle cx={9} cy={18} r={1} fill="currentColor" />
                  <circle cx={15} cy={18} r={1} fill="currentColor" /></svg></span>
              <div className="sec-icon" style={{background: '#fff7ed'}}>📦</div>
              <span className="sec-name">4. Features &amp; Deliverables</span>
              <button className="sec-edit">Edit</button>
              <button className="sec-del">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                </svg>
              </button>
            </div>
            <div className="section-row">
              <span className="drag-handle"><svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx={9} cy={6} r={1} fill="currentColor" />
                  <circle cx={15} cy={6} r={1} fill="currentColor" />
                  <circle cx={9} cy={12} r={1} fill="currentColor" />
                  <circle cx={15} cy={12} r={1} fill="currentColor" />
                  <circle cx={9} cy={18} r={1} fill="currentColor" />
                  <circle cx={15} cy={18} r={1} fill="currentColor" /></svg></span>
              <div className="sec-icon" style={{background: '#ecfdf5'}}>📅</div>
              <span className="sec-name">5. Timeline &amp; Milestones</span>
              <button className="sec-edit">Edit</button>
              <button className="sec-del">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                </svg>
              </button>
            </div>
            <div className="section-row">
              <span className="drag-handle"><svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx={9} cy={6} r={1} fill="currentColor" />
                  <circle cx={15} cy={6} r={1} fill="currentColor" />
                  <circle cx={9} cy={12} r={1} fill="currentColor" />
                  <circle cx={15} cy={12} r={1} fill="currentColor" />
                  <circle cx={9} cy={18} r={1} fill="currentColor" />
                  <circle cx={15} cy={18} r={1} fill="currentColor" /></svg></span>
              <div className="sec-icon" style={{background: '#fffbeb'}}>💲</div>
              <span className="sec-name">6. Investment &amp; Pricing</span>
              <button className="sec-edit">Edit</button>
              <button className="sec-del">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                </svg>
              </button>
            </div>
            <div className="section-row">
              <span className="drag-handle"><svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx={9} cy={6} r={1} fill="currentColor" />
                  <circle cx={15} cy={6} r={1} fill="currentColor" />
                  <circle cx={9} cy={12} r={1} fill="currentColor" />
                  <circle cx={15} cy={12} r={1} fill="currentColor" />
                  <circle cx={9} cy={18} r={1} fill="currentColor" />
                  <circle cx={15} cy={18} r={1} fill="currentColor" /></svg></span>
              <div className="sec-icon" style={{background: '#f3f4f6'}}>📋</div>
              <span className="sec-name">7. Terms &amp; Conditions</span>
              <button className="sec-edit">Edit</button>
              <button className="sec-del">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                </svg>
              </button>
            </div>
          </div>
          {/* Template Settings */}
          <div className="settings-section">
            <div className="settings-title">Template Settings</div>
            <div className="setting-row">
              <span className="setting-label">Default Currency</span>
              <div className="setting-val-wrap">
                <select className="setting-select">
                  <option>USD ($)</option>
                  <option>GBP (£)</option>
                  <option>EUR (€)</option>
                  <option>INR (₹)</option>
                </select>
              </div>
            </div>
            <div className="setting-row">
              <span className="setting-label">Default Timeline Format</span>
              <div className="setting-val-wrap">
                <select className="setting-select">
                  <option>Weeks</option>
                  <option>Months</option>
                  <option>Days</option>
                </select>
              </div>
            </div>
            <div className="setting-row">
              <span className="setting-label">Payment Terms</span>
              <div className="setting-val-wrap">
                <select className="setting-select">
                  <option>50% Advance, 50% on Delivery</option>
                  <option>100% Advance</option>
                  <option>Monthly</option>
                  <option>Custom</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        {/* PREFERENCES TAB (hidden) */}
        <div className="panel-body" id="ptab-preferences" style={{display: 'none'}}>
          <div className="pref-section">
            <div className="pref-label">Branding</div>
            <div className="pref-row">
              <span className="pref-row-label">Brand Color</span>
              <div className="color-swatch" />
            </div>
            <div className="pref-row">
              <span className="pref-row-label">Proposal Font</span>
              <div className="setting-val-wrap">
                <select className="setting-select">
                  <option>Inter</option>
                  <option>Roboto</option>
                  <option>Poppins</option>
                  <option>Georgia</option>
                </select>
              </div>
            </div>
            <div className="pref-row">
              <span className="pref-row-label">Logo Placement</span>
              <div className="setting-val-wrap">
                <select className="setting-select">
                  <option>Cover Page</option>
                  <option>Header</option>
                  <option>Both</option>
                </select>
              </div>
            </div>
          </div>
          <div className="pref-section">
            <div className="pref-label">Proposal Defaults</div>
            <div className="pref-row">
              <span className="pref-row-label">Auto-save drafts</span>
              <div className="toggle" />
            </div>
            <div className="pref-row">
              <span className="pref-row-label">Show page numbers</span>
              <div className="toggle" />
            </div>
            <div className="pref-row">
              <span className="pref-row-label">Include table of contents</span>
              <div className="toggle" style={{background: 'var(--border)'}} />
            </div>
            <div className="pref-row">
              <span className="pref-row-label">Show agency branding</span>
              <div className="toggle" />
            </div>
          </div>
          <div className="pref-section">
            <div className="pref-label">Delivery</div>
            <div className="pref-row">
              <span className="pref-row-label">Proposal Style</span>
              <div className="setting-val-wrap">
                <select className="setting-select">
                  <option>Modern</option>
                  <option>Classic</option>
                  <option>Minimal</option>
                  <option>Bold</option>
                </select>
              </div>
            </div>
            <div className="pref-row">
              <span className="pref-row-label">Brand Theme</span>
              <div className="setting-val-wrap">
                <select className="setting-select">
                  <option>Purple (Default)</option>
                  <option>Dark</option>
                  <option>Light</option>
                  <option>Custom</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        {/* PREVIEW TAB (hidden) */}
        <div className="panel-body" id="ptab-preview" style={{display: 'none'}}>
          <div style={{marginBottom: 12, fontSize: '12.5px', color: 'var(--muted)'}}>
            Mini preview of the Mobile App Proposal template.
          </div>
          <div className="preview-mini">
            <div className="prev-cover">
              <div className="prev-cover-brand">Kretoss Technology</div>
              <div className="prev-cover-title">
                Mobile App Development<br />Proposal
              </div>
              <div className="prev-cover-sub">
                Prepared for: Your Client · 2024
              </div>
            </div>
            <div className="prev-section">
              <div className="prev-section-label">Executive Summary</div>
              <div className="prev-lines">
                <div className="prev-line med" />
                <div className="prev-line" />
                <div className="prev-line short" />
              </div>
            </div>
            <div className="prev-section">
              <div className="prev-section-label">Project Scope</div>
              <div className="prev-lines">
                <div className="prev-line" />
                <div className="prev-line med" />
                <div className="prev-line short" />
              </div>
            </div>
            <div className="prev-section">
              <div className="prev-section-label">Timeline &amp; Milestones</div>
              <div className="prev-lines">
                <div className="prev-line med" />
                <div className="prev-line short" />
              </div>
            </div>
            <div className="prev-section">
              <div className="prev-section-label">Investment &amp; Pricing</div>
              <div className="prev-lines">
                <div className="prev-line" />
                <div className="prev-line med" />
                <div className="prev-line short" />
              </div>
            </div>
          </div>
        </div>
        {/* Panel footer */}
        <div className="panel-footer">
          <button className="dup-btn">Duplicate</button>
          <button className="deact-btn">Deactivate</button>
          <button className="save-btn" >
            Save Changes
          </button>
        </div>
      </div>
      {/* /right-panel */}
    </div>
    {/* /body-wrap */}
  </div>
  {/* /main */}
  {/* /app */}
  {/* Loader Overlay */}
  <div id="fullLoader" style={{display: 'none', position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(255, 255, 255, 0.8)', zIndex: 9999, flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: 40, height: 40, border: '4px solid var(--border)', borderTop: '4px solid var(--purple)', borderRadius: '50%', animation: 'spin 1s linear infinite'}} />
    <div style={{marginTop: 16, fontWeight: 600, color: 'var(--text)', fontSize: 15}}>
      Setting up template...
    </div>
  </div></>
  );
}
