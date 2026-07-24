import Link from 'next/link';

export default function BillingPage() {
  return (
    <>
{/* ══ SIDEBAR ══ */}
{/* ══ MAIN ══ */}
<div className="main page-billing">
  <div className="topbar">
    <div>
      <div className="page-title">Billing &amp; Subscription</div>
      <div className="page-sub">
        Manage your subscription, usage, and invoices.
      </div>
    </div>
  </div>
  <div className="content">
    {/* ── 1. CURRENT PLAN ── */}
    <div className="current-plan-card">
      <div className="plan-left">
        <div className="plan-star-icon">⭐</div>
        <div>
          <div className="plan-label">Current Plan</div>
          <div className="plan-name">Professional Plan</div>
          <div className="plan-price">$49<span> /month</span></div>
          <div className="plan-status-row">
            <span className="active-badge">↑ Active</span>
            <span className="renewal-text">Renews on July 25, 2026</span>
          </div>
        </div>
      </div>
      <div className="plan-right">
        <button className="outline-btn">
          <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
          Manage Subscription
        </button>
        <div className="usage-block" style={{width: '100%'}}>
          <div className="usage-title">Usage Summary</div>
          <div className="usage-row">
            <div className="usage-row-top">
              <span className="usage-label">AI Messages</span>
              <span className="usage-val">342 / Unlimited</span>
            </div>
            <div className="usage-bar-track">
              <div className="usage-bar-fill" style={{width: '60%'}} />
            </div>
          </div>
          <div className="usage-row">
            <div className="usage-row-top">
              <span className="usage-label">Proposals Created</span>
              <span className="usage-val">18 / Unlimited</span>
            </div>
            <div className="usage-bar-track">
              <div className="usage-bar-fill" style={{width: '30%'}} />
            </div>
          </div>
          <div className="usage-simple" style={{marginTop: 10}}>
            <span className="usage-label">Custom Templates</span>
            <span style={{fontSize: '12.5px', fontWeight: 700, color: 'var(--text)'}}>5</span>
          </div>
        </div>
      </div>
    </div>
    {/* ── 2. AVAILABLE PLANS ── */}
    <div className="plans-section">
      <div className="section-title">Available Plans</div>
      <div className="section-sub">Choose the plan that's right for you.</div>
      <div className="plans-grid">
        {/* Freelancer */}
        <div className="plan-card">
          <div className="plan-card-name">Freelancer</div>
          <div className="plan-card-price">$19<span> /month</span></div>
          <div className="plan-feats">
            <div className="plan-feat">
              <span className="feat-check">✓</span> 100 AI conversations
            </div>
            <div className="plan-feat">
              <span className="feat-check">✓</span> 10 proposals / month
            </div>
            <div className="plan-feat">
              <span className="feat-check">✓</span> Basic analytics
            </div>
          </div>
          <button className="plan-cta">Downgrade</button>
        </div>
        {/* Professional (current) */}
        <div className="plan-card current">
          <div className="current-plan-badge">CURRENT PLAN</div>
          <div className="plan-card-name" style={{marginTop: 14}}>
            Professional
          </div>
          <div className="plan-card-price">$49<span> /month</span></div>
          <div className="plan-feats">
            <div className="plan-feat">
              <span className="feat-check">✓</span> Unlimited AI conversations
            </div>
            <div className="plan-feat">
              <span className="feat-check">✓</span> Unlimited proposals
            </div>
            <div className="plan-feat">
              <span className="feat-check">✓</span> Analytics
            </div>
            <div className="plan-feat">
              <span className="feat-check">✓</span> Branding
            </div>
            <div className="plan-feat">
              <span className="feat-check">✓</span> Priority support
            </div>
          </div>
          <button className="plan-cta" style={{borderColor: 'var(--purple)', color: 'var(--purple)', cursor: 'default'}}>
            Current Plan
          </button>
        </div>
        {/* Agency */}
        <div className="plan-card">
          <div className="plan-card-name">Agency</div>
          <div className="plan-card-price">$99<span> /month</span></div>
          <div className="plan-feats">
            <div className="plan-feat">
              <span className="feat-check">✓</span> Everything in Professional
            </div>
            <div className="plan-feat">
              <span className="feat-check">✓</span> Team members
            </div>
            <div className="plan-feat">
              <span className="feat-check">✓</span> Shared templates
            </div>
            <div className="plan-feat">
              <span className="feat-check">✓</span> Advanced analytics
            </div>
          </div>
          <button className="plan-cta primary">Upgrade</button>
        </div>
      </div>
    </div>
    {/* ── 3. USAGE OVERVIEW ── */}
    <div className="usage-section">
      <div className="section-title">Usage Overview</div>
      <div className="section-sub">Your key usage stats at a glance.</div>
      <div className="usage-kpi-grid">
        <div className="ukpi">
          <div className="ukpi-icon" style={{background: 'var(--purple-light)'}}>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#5B3DF5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
          </div>
          <div className="ukpi-label">AI Messages</div>
          <div className="ukpi-val">342</div>
        </div>
        <div className="ukpi">
          <div className="ukpi-icon" style={{background: 'var(--green-light)'}}>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </div>
          <div className="ukpi-label">Proposals Created</div>
          <div className="ukpi-val">18</div>
        </div>
        <div className="ukpi">
          <div className="ukpi-icon" style={{background: 'var(--blue-light)'}}>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx={12} cy={12} r={3} />
            </svg>
          </div>
          <div className="ukpi-label">Viewed Proposals</div>
          <div className="ukpi-val">11</div>
        </div>
        <div className="ukpi">
          <div className="ukpi-icon" style={{background: 'var(--orange-light)'}}>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <div className="ukpi-label">Accepted Proposals</div>
          <div className="ukpi-val">4</div>
        </div>
        <div className="ukpi">
          <div className="ukpi-icon" style={{background: 'var(--pink-light)'}}>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#EC4899" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <line x1={12} y1={1} x2={12} y2={23} />
              <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
            </svg>
          </div>
          <div className="ukpi-label">Estimated Pipeline</div>
          <div className="ukpi-val" style={{fontSize: 20}}>$42,000</div>
        </div>
      </div>
    </div>
    {/* ── 4. PAYMENT METHOD ── */}
    <div className="payment-section">
      <div className="section-title">Payment Method</div>
      <div style={{marginBottom: 14}} />
      <div className="payment-card">
        <div className="visa-badge">VISA</div>
        <div className="payment-info">
          <div className="payment-name">Visa ending in 4242</div>
          <div className="payment-expiry">Expires 12/28</div>
        </div>
        <div className="payment-actions">
          <button className="outline-btn">Update Card</button>
          <button className="outline-btn">Add New Card</button>
        </div>
      </div>
    </div>
    {/* ── 5. INVOICE HISTORY ── */}
    <div className="invoice-section">
      <div className="section-title">Invoice History</div>
      <div className="section-sub">View and download your past invoices.</div>
      <div className="card" style={{padding: 0, overflow: 'hidden'}}>
        <table className="invoice-table" style={{padding: '0 24px'}}>
          <thead>
            <tr style={{background: 'var(--bg)'}}>
              <th style={{padding: '11px 24px'}}>Invoice Number</th>
              <th style={{padding: '11px 16px'}}>Date</th>
              <th style={{padding: '11px 16px'}}>Amount</th>
              <th style={{padding: '11px 16px'}}>Status</th>
              <th style={{padding: '11px 24px 11px 16px'}}>Download</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{padding: '13px 24px', fontWeight: 600}}>
                INV-2026-001
              </td>
              <td style={{padding: '13px 16px', color: 'var(--muted)'}}>
                Jun 25, 2026
              </td>
              <td style={{padding: '13px 16px', fontWeight: 700}}>$49.00</td>
              <td style={{padding: '13px 16px'}}>
                <span className="paid-badge">↑ Paid</span>
              </td>
              <td style={{padding: '13px 24px 13px 16px'}}>
                <a className="dl-link"><svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1={12} y1={15} x2={12} y2={3} /></svg>Download PDF</a>
              </td>
            </tr>
            <tr>
              <td style={{padding: '13px 24px', fontWeight: 600}}>
                INV-2026-002
              </td>
              <td style={{padding: '13px 16px', color: 'var(--muted)'}}>
                May 25, 2026
              </td>
              <td style={{padding: '13px 16px', fontWeight: 700}}>$49.00</td>
              <td style={{padding: '13px 16px'}}>
                <span className="paid-badge">↑ Paid</span>
              </td>
              <td style={{padding: '13px 24px 13px 16px'}}>
                <a className="dl-link"><svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1={12} y1={15} x2={12} y2={3} /></svg>Download PDF</a>
              </td>
            </tr>
            <tr>
              <td style={{padding: '13px 24px', fontWeight: 600}}>
                INV-2026-003
              </td>
              <td style={{padding: '13px 16px', color: 'var(--muted)'}}>
                Apr 25, 2026
              </td>
              <td style={{padding: '13px 16px', fontWeight: 700}}>$49.00</td>
              <td style={{padding: '13px 16px'}}>
                <span className="paid-badge">↑ Paid</span>
              </td>
              <td style={{padding: '13px 24px 13px 16px'}}>
                <a className="dl-link"><svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1={12} y1={15} x2={12} y2={3} /></svg>Download PDF</a>
              </td>
            </tr>
            <tr>
              <td style={{padding: '13px 24px', fontWeight: 600}}>
                INV-2026-004
              </td>
              <td style={{padding: '13px 16px', color: 'var(--muted)'}}>
                Mar 25, 2026
              </td>
              <td style={{padding: '13px 16px', fontWeight: 700}}>$49.00</td>
              <td style={{padding: '13px 16px'}}>
                <span className="paid-badge">↑ Paid</span>
              </td>
              <td style={{padding: '13px 24px 13px 16px'}}>
                <a className="dl-link"><svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1={12} y1={15} x2={12} y2={3} /></svg>Download PDF</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <a className="view-all-link">View all invoices →</a>
    </div>
    {/* ── 6. UPGRADE CTA ── */}
    <div className="upgrade-cta-card">
      <div className="upgrade-cta-left">
        <div className="upgrade-cta-title">Growing your agency?</div>
        <div className="upgrade-cta-sub">
          Upgrade to Agency plan for team collaboration, advanced
          analytics and more powerful features.
        </div>
      </div>
      <div className="upgrade-cta-right">
        <div className="upgrade-cta-graphic">📈</div>
        <button className="upgrade-cta-btn">Upgrade to Agency</button>
      </div>
    </div>
  </div>
  {/* /content */}
</div>
{/* /main */}
{/* /app */}

    </>
  );
}
