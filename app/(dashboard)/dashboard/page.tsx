import Link from 'next/link';

export default function DashboardPage() {
  return (
    <>
  <div className="main page-dashboard">
    {/* Topbar */}
    <div className="topbar">
      <div>
        <div className="topbar-greeting">Good morning, Rahul! 👋</div>
        <div className="topbar-sub">
          Let's turn your client messages into closed deals.
        </div>
      </div>
      <div className="topbar-actions">
        <button className="demo-btn">
          <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <rect x={3} y={4} width={18} height={18} rx={2} />
            <line x1={16} y1={2} x2={16} y2={6} />
            <line x1={8} y1={2} x2={8} y2={6} />
            <line x1={3} y1={10} x2={21} y2={10} />
          </svg>
          Book a Demo
        </button>
        <div className="notif-wrap">
          <div className="notif-btn">
            <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 01-3.46 0" />
            </svg>
          </div>
          <span className="notif-dot">2</span>
        </div>
      </div>
    </div>
    {/* Content Body */}
    <div className="content-body" id="contentBody">
      {/* ── LEFT: Input ── */}
      <div className="left-panel">
        {/* Workspace Card */}
        <div className="ws-card">
          <div className="ws-title">What are you working on today?</div>
          <div className="ws-desc">
            Paste client email, Upwork job, WhatsApp message, or project
            requirements...
          </div>
          <textarea className="ws-textarea" id="clientMsg" placeholder="Start typing or paste your client message / requirements here..." defaultValue={"Hi,\n\nThanks for reaching out! We'd love to help you build your pet marketplace app for iOS and Android.\n\nBased on your requirements, here's a quick overview of our approach, timeline and estimate.\n\nWe can schedule a quick call to discuss in detail and get started.\n\nLooking forward to hearing from you!\n\nBest regards,\nRahul Sharma\nKretoss Technology\n            "} />
          <div className="ws-footer">
            <button className="upload-btn">
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
              </svg>
              Upload File
            </button>
            {/*  */}
            <button className="gen-btn" id="genBtn" >
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              Generate with AI
              {/* <span class="x-icon" id="xIcon" style="display:none;" >✕</span> */}
            </button>
          </div>
        </div>
        {/* Action Selection */}
        <div className="section-heading-wrap" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12}}>
          <div className="section-heading" style={{marginBottom: 0}}>
            What would you like AI to do?
          </div>
          <button id="selectAllBtn"  style={{background: 'none', border: 'none', color: 'var(--purple)', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit'}}>
            Select All
          </button>
        </div>
        <div className="action-grid">
          <div className="action-card sel" id="aiReplyCard" >
            <div className="ac-check">✓</div>
            <div className="ac-icon">
              <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#5B3DF5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <line x1={22} y1={2} x2={11} y2={13} />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </div>
            <div className="ac-name">AI Response</div>
            <div className="ac-desc">Generate professional reply to client</div>
          </div>
          <div className="action-card" >
            <div className="ac-check">✓</div>
            <div className="ac-icon">
              <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#5B3DF5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={12} r={10} />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div className="ac-name">Estimate</div>
            <div className="ac-desc">Timeline and cost estimate</div>
          </div>
          <div className="action-card" >
            <div className="ac-check">✓</div>
            <div className="ac-icon">
              <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#5B3DF5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={12} r={10} />
                <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
                <line x1={12} y1={17} x2="12.01" y2={17} />
              </svg>
            </div>
            <div className="ac-name">Questions</div>
            <div className="ac-desc">Discovery questions to ask</div>
          </div>
          <div className="action-card" id="proposalCard" >
            <div className="ac-check">✓</div>
            <div className="ac-icon">
              <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#5B3DF5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </div>
            <div className="ac-name">Proposal</div>
            <div className="ac-desc">Full proposal document</div>
          </div>
        </div>
        {/* <div class="all-card" >
      <div class="all-left">
        <div class="all-name">All of the above</div>
        <div class="all-desc">Reply, estimate, questions &amp; proposal</div>
      </div>
      <div class="all-check">✓</div>
    </div> */}
        {/* Advanced */}
        {/* <button class="adv-toggle" >
      Advanced Options
      <span class="adv-chevron" id="advChev">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
          stroke-linecap="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </span>
    </button> 
    <div class="adv-fields" id="advF">
      <div class="adv-field"><label>Project Type</label><select>
          <option>Web Application</option>
          <option>Mobile App</option>
          <option>E-commerce</option>
        </select></div>
      <div class="adv-field"><label>Technology Stack</label><select>
          <option>React + Node.js</option>
          <option>Flutter</option>
          <option>Next.js</option>
        </select></div>
      <div class="adv-field"><label>Region</label><select>
          <option>USA</option>
          <option>UK</option>
          <option>EU</option>
          <option>India</option>
        </select></div>
      <div class="adv-field"><label>Currency</label><select>
          <option>USD ($)</option>
          <option>GBP (£)</option>
          <option>EUR (€)</option>
        </select></div>
      <div class="adv-field"><label>Proposal Template</label><select>
          <option>Default Template</option>
          <option>Agency Proposal</option>
        </select></div>
      <div class="adv-field"><label>Tone of Voice</label><select>
          <option>Professional</option>
          <option>Friendly</option>
          <option>Formal</option>
        </select></div>
    </div> */}
      </div>
      {/* ── RIGHT: Results ── */}
      <div className="right-panel" id="rightPanel">
        {/* Results header */}
        <div className="results-header">
          <div className="results-title">
            <span className="results-icon">✦</span>
            Here's your AI generated results
          </div>
          <div className="results-actions">
            <button className="res-btn" >
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <rect x={9} y={9} width={13} height={13} rx={2} />
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
              </svg>
              Copy All
            </button>
            <button className="res-btn">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 4 23 10 17 10" />
                <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10" />
              </svg>
              Regenerate
            </button>
          </div>
        </div>
        {/* Tabs */}
        <div className="result-tabs">
          <button className="rtab active" >
            <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <line x1={22} y1={2} x2={11} y2={13} />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
            AI Response
          </button>
          <button className="rtab" >
            <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <circle cx={12} cy={12} r={10} />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            Estimate
          </button>
          <button className="rtab" >
            <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <circle cx={12} cy={12} r={10} />
              <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
            </svg>
            Questions
          </button>
          <button className="gen-proposal-btn" id="topGenPropBtn"  style={{padding: '8px 14px'}}>
            <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            Generate Proposal
          </button>
        </div>
        {/* ── AI REPLY TAB ── */}
        <div className="tab-panel active" id="tab-reply">
          <div className="reply-card">
            <div className="reply-header">
              <div className="reply-title-row">
                <span className="reply-title">Professional Reply</span>
                <span className="ready-badge">Ready to send</span>
              </div>
              <div className="reply-btns">
                <button className="sm-btn" >
                  <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <rect x={9} y={9} width={13} height={13} rx={2} />
                    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                  </svg>
                  Copy
                </button>
                {/* <button class="sm-btn">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Edit
            </button> */}
              </div>
            </div>
            <div className="reply-body">
              <p>Hi,</p>
              <p>
                Thanks for reaching out! We'd love to help you build your
                pet marketplace app for iOS and Android.
              </p>
              <p>
                Based on your requirements, here's a quick overview of our
                approach, timeline and estimate.
              </p>
              <p>
                We can schedule a quick call to discuss in detail and get
                started.
              </p>
              <p>Looking forward to hearing from you!</p>
              <div className="reply-sig">
                Best regards,<br />
                Rahul Sharma<br />
                Kretoss Technology
              </div>
            </div>
          </div>
          {/* Next Step CTA */}
          {/* <div class="next-cta">
        <div class="next-cta-text">Next Step: Generate full proposal with detailed scope, timeline &amp; cost
          breakdown.</div>
        <button class="gen-proposal-btn" >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          Generate Proposal
        </button>
      </div> */}
        </div>
        {/* ── ESTIMATE TAB ── */}
        <div className="tab-panel" id="tab-estimate">
          <div style={{display: 'flex', justifyContent: 'flex-end', gap: 8, marginBottom: 16}}>
            <button className="sm-btn" >
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <rect x={9} y={9} width={13} height={13} rx={2} />
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
              </svg>
              Copy
            </button>
            {/* <button class="sm-btn">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg> Edit
        </button> */}
          </div>
          <div className="estimate-grid">
            <div className="est-card">
              <div className="est-card-title">
                <span style={{fontSize: 16}}>💲</span> Estimate Summary
              </div>
              <div className="est-row">
                <span className="est-label">Timeline</span>
                <span className="est-val green">8 - 10 weeks</span>
              </div>
              <div className="est-row">
                <span className="est-label">Estimated Cost</span>
                <span className="est-val green">$15,000 - $19,000</span>
              </div>
              <div className="est-row">
                <span className="est-label">Effort</span>
                <span className="est-val orange">Medium - High</span>
              </div>
              <div className="est-row">
                <span className="est-label">Team Size</span>
                <span className="est-val">3 - 4 people</span>
              </div>
              <div className="est-row">
                <span className="est-label">Platforms</span>
                <span className="est-val">iOS + Android</span>
              </div>
              {/* <button class="est-detail-btn" style="margin-top:14px;">
            View Detailed Estimate →
          </button> */}
            </div>
            <div className="est-card">
              <div className="est-card-title">
                <span style={{fontSize: 16}}>✨</span> Key Features (High
                Level)
              </div>
              <div className="features-list">
                <div className="feat-item">
                  <span className="feat-check">✓</span> User Registration &amp;
                  Profiles
                </div>
                <div className="feat-item">
                  <span className="feat-check">✓</span> Pet Sitter Search &amp;
                  Listings
                </div>
                <div className="feat-item">
                  <span className="feat-check">✓</span> Booking &amp; Scheduling
                </div>
                <div className="feat-item">
                  <span className="feat-check">✓</span> In-App Chat
                </div>
                <div className="feat-item">
                  <span className="feat-check">✓</span> Secure Payments
                </div>
                <div className="feat-item">
                  <span className="feat-check">✓</span> Reviews &amp; Ratings
                </div>
                <div className="feat-item">
                  <span className="feat-check">✓</span> Push Notifications
                </div>
              </div>
              {/* <button class="view-more-link">View More Features →</button> */}
            </div>
          </div>
          {/* <div class="next-cta">
        <div class="next-cta-text">Next Step: Generate full proposal with detailed scope, timeline &amp; cost
          breakdown.</div>
        <button class="gen-proposal-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          Generate Proposal
        </button>
      </div> */}
        </div>
        {/* ── QUESTIONS TAB ── */}
        <div className="tab-panel" id="tab-questions">
          <div style={{display: 'flex', justifyContent: 'flex-end', gap: 8, marginBottom: 16}}>
            <button className="sm-btn" >
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <rect x={9} y={9} width={13} height={13} rx={2} />
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
              </svg>
              Copy
            </button>
            {/* <button class="sm-btn">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg> Edit
        </button> */}
          </div>
          <div className="questions-list">
            <div className="q-item">
              <div className="q-num">1</div>
              <div className="q-text">
                Do you need payment integration (Stripe, PayPal)? If yes,
                should it support split payments between pet owners and
                sitters?
              </div>
            </div>
            <div className="q-item">
              <div className="q-num">2</div>
              <div className="q-text">
                Should pet sitters have their own dashboard to manage
                bookings, availability, and earnings?
              </div>
            </div>
            <div className="q-item">
              <div className="q-num">3</div>
              <div className="q-text">
                Do you need real-time chat between pet owners and sitters,
                or is a simple messaging system sufficient?
              </div>
            </div>
            <div className="q-item">
              <div className="q-num">4</div>
              <div className="q-text">
                Are you planning to integrate GPS tracking so pet owners can
                track their pet's location during a booking?
              </div>
            </div>
            <div className="q-item">
              <div className="q-num">5</div>
              <div className="q-text">
                Will you need an admin panel to manage users, listings,
                disputes, and payments?
              </div>
            </div>
            <div className="q-item">
              <div className="q-num">6</div>
              <div className="q-text">
                Do you have an existing brand, design guidelines, or UI
                references we should follow?
              </div>
            </div>
            <div className="q-item">
              <div className="q-num">7</div>
              <div className="q-text">
                What is your preferred technology stack, or are you open to
                our recommendations?
              </div>
            </div>
          </div>
          {/* <button class="copy-q-btn">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
        </svg>
        Copy All Questions
      </button> */}
        </div>
        {/* ── PROPOSAL TAB ── */}
        <div className="tab-panel" id="tab-proposal">
          <div className="proposal-summary">
            <div className="prop-section-title">Project Overview</div>
            <div className="prop-row">
              <span className="prop-label">Client</span><span className="prop-val">Pet Marketplace Client</span>
            </div>
            <div className="prop-row">
              <span className="prop-label">Project</span><span className="prop-val">Pet Sitter Marketplace App</span>
            </div>
            <div className="prop-row">
              <span className="prop-label">Platforms</span><span className="prop-val">iOS + Android</span>
            </div>
            <div className="prop-row">
              <span className="prop-label">Timeline</span><span className="prop-val" style={{color: 'var(--green)'}}>8 – 10 Weeks</span>
            </div>
            <div className="prop-row">
              <span className="prop-label">Budget</span><span className="prop-val" style={{color: 'var(--green)'}}>$15,000 – $19,000</span>
            </div>
            <div className="prop-row">
              <span className="prop-label">Status</span><span className="prop-val"><span style={{background: 'var(--green-light)', color: 'var(--green-text)', borderRadius: 6, padding: '2px 9px', fontSize: 12, fontWeight: 600}}>Draft Ready</span></span>
            </div>
          </div>
          <div className="proposal-summary" style={{marginTop: 14}}>
            <div className="prop-section-title">Deliverables</div>
            <div className="features-list">
              <div className="feat-item">
                <span className="feat-check">✓</span> iOS &amp; Android Mobile
                Apps
              </div>
              <div className="feat-item">
                <span className="feat-check">✓</span> Backend API + Database
              </div>
              <div className="feat-item">
                <span className="feat-check">✓</span> Admin Panel
              </div>
              <div className="feat-item">
                <span className="feat-check">✓</span> Payment Integration
              </div>
              <div className="feat-item">
                <span className="feat-check">✓</span> Real-time Chat
              </div>
              <div className="feat-item">
                <span className="feat-check">✓</span> QA &amp; Testing
              </div>
            </div>
          </div>
          {/* <div class="next-cta" style="margin-top:14px;">
        <div class="next-cta-text">Next Step: Generate full proposal with detailed scope, timeline &amp; cost
          breakdown.</div>
        <button class="gen-proposal-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          Generate Proposal →
        </button>
      </div> */}
        </div>
      </div>
      {/* /right-panel */}
    </div>
    {/* /content-body */}
    <div className="ai-note">
      AI can make mistakes. Please review the information before sharing.
    </div>
  </div>
  {/* /main */}
  {/* /app */}
  {/* Templates Modal */}
  <div className="templates-modal-overlay" id="templatesModal">
    <div className="templates-modal">
      <div className="tm-header">
        <h2 className="tm-title">Select Proposal Template</h2>
        <button className="tm-close" >
          ✕
        </button>
      </div>
      <div className="tm-grid">
        <div className="tm-card" >
          <div className="tm-icon">📱</div>
          <div className="tm-name">Mobile App Proposal</div>
          <div className="tm-desc">
            Perfect for iOS, Android or cross-platform mobile app development
            projects.
          </div>
          <div className="tm-footer">
            <span className="tm-sections">7 Sections</span>
            <span className="tm-badge">Active</span>
          </div>
        </div>
        <div className="tm-card" >
          <div className="tm-icon">🛍️</div>
          <div className="tm-name">Shopify Store Proposal</div>
          <div className="tm-desc">
            For Shopify store design, development and customization projects.
          </div>
          <div className="tm-footer">
            <span className="tm-sections">6 Sections</span>
            <span className="tm-badge">Active</span>
          </div>
        </div>
        <div className="tm-card" >
          <div className="tm-icon">📄</div>
          <div className="tm-name">Website Proposal</div>
          <div className="tm-desc">
            Ideal for business websites, landing pages and corporate web
            projects.
          </div>
          <div className="tm-footer">
            <span className="tm-sections">6 Sections</span>
            <span className="tm-badge">Active</span>
          </div>
        </div>
        <div className="tm-card" >
          <div className="tm-icon">📦</div>
          <div className="tm-name">SaaS Proposal</div>
          <div className="tm-desc">
            For SaaS platforms, web applications and software products.
          </div>
          <div className="tm-footer">
            <span className="tm-sections">8 Sections</span>
            <span className="tm-badge">Active</span>
          </div>
        </div>
        <div className="tm-card" >
          <div className="tm-icon">🏪</div>
          <div className="tm-name">Marketplace Proposal</div>
          <div className="tm-desc">
            For multi-vendor marketplace platforms and booking solutions.
          </div>
          <div className="tm-footer">
            <span className="tm-sections">8 Sections</span>
            <span className="tm-badge">Active</span>
          </div>
        </div>
        <div className="tm-card" >
          <div className="tm-icon">✨</div>
          <div className="tm-name">AI Product Proposal</div>
          <div className="tm-desc">
            For AI tools, automation platforms and machine learning solutions.
          </div>
          <div className="tm-footer">
            <span className="tm-sections">8 Sections</span>
            <span className="tm-badge">Active</span>
          </div>
        </div>
        <div className="tm-card" >
          <div className="tm-icon">🖱️</div>
          <div className="tm-name">Web App Proposal</div>
          <div className="tm-desc">
            For custom web applications and admin dashboards.
          </div>
          <div className="tm-footer">
            <span className="tm-sections">7 Sections</span>
            <span className="tm-badge">Active</span>
          </div>
        </div>
        <div className="tm-card" >
          <div className="tm-icon">🎨</div>
          <div className="tm-name">UI/UX Design Proposal</div>
          <div className="tm-desc">
            For UI/UX design projects, wireframes, prototypes and design
            systems.
          </div>
          <div className="tm-footer">
            <span className="tm-sections">5 Sections</span>
            <span className="tm-badge">Active</span>
          </div>
        </div>
        <div className="tm-card" >
          <div className="tm-icon">📋</div>
          <div className="tm-name">General Proposal</div>
          <div className="tm-desc">
            General purpose proposal template that works for most projects.
          </div>
          <div className="tm-footer">
            <span className="tm-sections">6 Sections</span>
            <span className="tm-badge">Active</span>
          </div>
        </div>
      </div>
      <div className="tm-action">
        <button className="gen-btn" style={{width: '100%', justifyContent: 'center'}} >
          <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          Generate with AI
        </button>
      </div>
    </div>
  </div>
  {/* Loading overlay */}
  <div className="loading-overlay" id="loadingOverlay">
    <div className="loading-spinner" />
    <div className="loading-text">Generating your AI results...</div>
    <div className="loading-sub">
      Analyzing requirements and crafting responses
    </div>
  </div>
  {/* Branding Modal */}
  <div id="brandingModalOverlay" style={{display: 'none', position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(17, 24, 39, 0.4)', backdropFilter: 'blur(4px)', zIndex: 9999, alignItems: 'center', justifyContent: 'center', padding: 20}}>
    <div style={{background: 'white', borderRadius: 20, width: 420, maxWidth: '100%', padding: '40px 32px', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', textAlign: 'center', border: '1px solid rgba(0, 0, 0, 0.05)'}}>
      <button  style={{position: 'absolute', top: 20, right: 20, background: '#f3f4f6', border: 'none', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#6b7280', transition: 'all 0.2s'}}  >
        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1={18} y1={6} x2={6} y2={18} />
          <line x1={6} y1={6} x2={18} y2={18} />
        </svg>
      </button>
      <div style={{width: 64, height: 64, borderRadius: 16, background: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4a2fd4', boxShadow: 'inset 0 2px 4px rgba(255, 255, 255, 0.5), 0 4px 10px rgba(74, 47, 212, 0.1)'}}>
        <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      </div>
      <div style={{fontSize: 22, fontWeight: 800, color: '#111827', marginBottom: 12, letterSpacing: '-0.02em'}}>
        Complete Your Profile
      </div>
      <div style={{fontSize: '14.5px', color: '#4b5563', lineHeight: '1.6', marginBottom: 32}}>
        To get the best out of SalesHelper, please complete your Company
        Profile and Branding. This helps our AI tailor documents exactly to
        your brand.
      </div>
      <button  style={{width: '100%', background: 'linear-gradient(to right, #4a2fd4, #6366f1)', color: 'white', border: 'none', borderRadius: 12, padding: '14px 20px', fontSize: 15, fontWeight: 600, cursor: 'pointer', boxShadow: '0 8px 16px rgba(74, 47, 212, 0.25)', transition: 'transform 0.2s, box-shadow 0.2s'}}  >
        Go to Settings →
      </button>
      <button  style={{marginTop: 16, background: 'none', border: 'none', color: '#6b7280', fontSize: '13.5px', fontWeight: 500, cursor: 'pointer', transition: 'color 0.2s'}}  >
        I'll do this later
      </button>
    </div>
  </div></>
  );
}
