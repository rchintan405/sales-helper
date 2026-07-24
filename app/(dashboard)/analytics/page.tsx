import Link from 'next/link';

export default function AnalyticsPage() {
  return (
    <>
{/* ══ SIDEBAR ══ */}
{/* ══ MAIN ══ */}
<div className="main page-analytics">
  {/* Topbar */}
  <div className="topbar">
    <div className="topbar-left">
      <div className="page-title">Analytics</div>
      <div className="page-sub">
        Track your key performance and get AI insights to grow your
        business.
      </div>
    </div>
    <button className="date-picker">
      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <rect x={3} y={4} width={18} height={18} rx={2} />
        <line x1={16} y1={2} x2={16} y2={6} />
        <line x1={8} y1={2} x2={8} y2={6} />
        <line x1={3} y1={10} x2={21} y2={10} />
      </svg>
      May 12 – May 18, 2024
      <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>
  </div>
  {/* Content */}
  <div className="content">
    {/* ── KPI CARDS ── */}
    <div className="kpi-grid">
      <div className="kpi-card">
        <div className="kpi-top">
          <div className="kpi-icon" style={{background: 'var(--purple-light)'}}>
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#5B3DF5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
          </div>
          <div className="kpi-label">Total Messages</div>
        </div>
        <div className="kpi-value">156</div>
        <div className="kpi-bottom">
          <span className="kpi-growth">↑ 18%</span>
          <span className="kpi-vs">vs May 5 – May 11</span>
        </div>
      </div>
      <div className="kpi-card">
        <div className="kpi-top">
          <div className="kpi-icon" style={{background: 'var(--green-light)'}}>
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1={16} y1={13} x2={8} y2={13} />
              <line x1={16} y1={17} x2={8} y2={17} />
            </svg>
          </div>
          <div className="kpi-label">Created Proposals</div>
        </div>
        <div className="kpi-value">24</div>
        <div className="kpi-bottom">
          <span className="kpi-growth">↑ 20%</span>
          <span className="kpi-vs">vs May 5 – May 11</span>
        </div>
      </div>
      <div className="kpi-card">
        <div className="kpi-top">
          <div className="kpi-icon" style={{background: 'var(--blue-light)'}}>
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx={12} cy={12} r={3} />
            </svg>
          </div>
          <div className="kpi-label">Viewed Proposals</div>
        </div>
        <div className="kpi-value">16</div>
        <div className="kpi-bottom">
          <span className="kpi-growth">↑ 33%</span>
          <span className="kpi-vs">vs May 5 – May 11</span>
        </div>
      </div>
      <div className="kpi-card">
        <div className="kpi-top">
          <div className="kpi-icon" style={{background: 'var(--orange-light)'}}>
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <div className="kpi-label">Accepted Proposals</div>
        </div>
        <div className="kpi-value">6</div>
        <div className="kpi-bottom">
          <span className="kpi-growth">↑ 50%</span>
          <span className="kpi-vs">vs May 5 – May 11</span>
        </div>
      </div>
      <div className="kpi-card">
        <div className="kpi-top">
          <div className="kpi-icon" style={{background: 'var(--pink-light)'}}>
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#EC4899" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <line x1={12} y1={1} x2={12} y2={23} />
              <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
            </svg>
          </div>
          <div className="kpi-label">Estimated Value</div>
        </div>
        <div className="kpi-value big">$68,450</div>
        <div className="kpi-bottom">
          <span className="kpi-growth">↑ 28%</span>
          <span className="kpi-vs">vs May 5 – May 11</span>
        </div>
      </div>
    </div>
    {/* ── MID ROW: Funnel + Conversion ── */}
    <div className="mid-row">
      {/* FUNNEL */}
      <div className="funnel-card">
        <div className="card-header">
          <div className="card-title">
            Proposal Performance Funnel
            <div className="card-title-info">?</div>
          </div>
          <div className="sel-wrap">
            <select className="week-select">
              <option>This Week</option>
              <option>Last Week</option>
              <option>This Month</option>
            </select>
          </div>
        </div>
        <div className="funnel-flow">
          <div className="funnel-stage">
            <div className="funnel-icon-wrap" style={{background: 'var(--green-light)'}}>
              <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </div>
            <div className="funnel-num">24</div>
            <div className="funnel-stage-label">Created</div>
            <div className="funnel-pct">56.23%</div>
          </div>
          <div className="funnel-arrow">→</div>
          <div className="funnel-stage">
            <div className="funnel-icon-wrap" style={{background: 'var(--blue-light)'}}>
              <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx={12} cy={12} r={3} />
              </svg>
            </div>
            <div className="funnel-num">16</div>
            <div className="funnel-stage-label">Viewed</div>
            <div className="funnel-pct">66.7%</div>
          </div>
          <div className="funnel-arrow">→</div>
          <div className="funnel-stage">
            <div className="funnel-icon-wrap" style={{background: 'var(--purple-light)'}}>
              <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#5B3DF5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <line x1={22} y1={2} x2={11} y2={13} />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </div>
            <div className="funnel-num">8</div>
            <div className="funnel-stage-label">Sent</div>
            <div className="funnel-pct">33.3%</div>
          </div>
          <div className="funnel-arrow">→</div>
          <div className="funnel-stage">
            <div className="funnel-icon-wrap" style={{background: 'var(--orange-light)'}}>
              <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div className="funnel-num">6</div>
            <div className="funnel-stage-label">Accepted</div>
            <div className="funnel-pct">25%</div>
          </div>
        </div>
      </div>
      {/* CONVERSION */}
      <div className="conversion-card">
        <div className="card-header">
          <div className="card-title">Conversion Rate</div>
        </div>
        <div className="conversion-body">
          <div className="donut-wrap">
            <svg className="donut-svg" width={120} height={120} viewBox="0 0 80 80">
              <circle className="donut-track" cx={40} cy={40} r={32} />
              <circle className="donut-fill" cx={40} cy={40} r={32} />
            </svg>
            <div className="donut-center">
              <div className="donut-pct">25%</div>
              <div className="donut-label">Overall<br />Conversion</div>
            </div>
          </div>
          <div className="conv-right">
            <div className="conv-desc">
              You accepted <strong>6 out of 24</strong> created proposals.
            </div>
            <div className="conv-growth">
              <span className="conv-up">↑ 8%</span>
              <span className="conv-vs">vs May 5 – May 11</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* ── BOTTOM ROW: Project Types + AI Insights ── */}
    <div className="bottom-row">
      {/* PROJECT TYPES */}
      <div className="project-types-card">
        <div className="card-header">
          <div className="card-title">Top Project Types</div>
        </div>
        <div className="proj-list">
          <div className="proj-row">
            <div className="proj-row-top">
              <span className="proj-name">Mobile App Development</span>
              <span className="proj-count">10 (41%)</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{width: '41%'}} />
            </div>
          </div>
          <div className="proj-row">
            <div className="proj-row-top">
              <span className="proj-name">Web Development</span>
              <span className="proj-count">6 (25%)</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{width: '25%'}} />
            </div>
          </div>
          <div className="proj-row">
            <div className="proj-row-top">
              <span className="proj-name">SaaS Development</span>
              <span className="proj-count">4 (17%)</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{width: '17%'}} />
            </div>
          </div>
          <div className="proj-row">
            <div className="proj-row-top">
              <span className="proj-name">E-commerce</span>
              <span className="proj-count">2 (8%)</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{width: '8%'}} />
            </div>
          </div>
          <div className="proj-row">
            <div className="proj-row-top">
              <span className="proj-name">Other</span>
              <span className="proj-count">2 (8%)</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{width: '8%'}} />
            </div>
          </div>
        </div>
      </div>
      {/* AI INSIGHTS */}
      <div className="insights-card">
        <div className="card-header">
          <div className="card-title">AI Insights</div>
        </div>
        <div className="insight-list">
          <div className="insight-item">
            <div className="insight-icon" style={{background: 'var(--green-light)'}}>
              📈
            </div>
            <div>
              <div className="insight-title">Great Progress!</div>
              <div className="insight-desc">
                Your acceptance rate improved 50% this week.
              </div>
            </div>
          </div>
          <div className="insight-item">
            <div className="insight-icon" style={{background: 'var(--orange-light)'}}>
              💡
            </div>
            <div>
              <div className="insight-title">Best Performing Day</div>
              <div className="insight-desc">
                Thursday brought the most engagement with 32 messages and
                6 proposal views.
              </div>
            </div>
          </div>
          <div className="insight-item">
            <div className="insight-icon" style={{background: 'var(--blue-light)'}}>
              🎯
            </div>
            <div>
              <div className="insight-title">Opportunity</div>
              <div className="insight-desc">
                You have 8 viewed proposals. Consider following up to
                increase your chances.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* ── ACTIVITY SUMMARY ── */}
    {/* <div class="summary-card">
    <div class="card-header" style="margin-bottom:0;">
      <div class="card-title">Recent Activity Summary</div>
    </div>
    <div class="summary-grid">
      <div class="summary-item">
        <div class="summary-icon" style="background:var(--purple-light);">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B3DF5" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
        </div>
        <div>
          <div class="summary-val">156</div>
          <div class="summary-label">Messages</div>
          <div class="summary-sub">Total messages sent to AI this week</div>
        </div>
      </div>
      <div class="summary-item">
        <div class="summary-icon" style="background:var(--green-light);">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
        </div>
        <div>
          <div class="summary-val">24</div>
          <div class="summary-label">Proposals Created</div>
          <div class="summary-sub">Proposals generated this week</div>
        </div>
      </div>
      <div class="summary-item">
        <div class="summary-icon" style="background:var(--blue-light);">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </div>
        <div>
          <div class="summary-val">16</div>
          <div class="summary-label">Proposals Viewed</div>
          <div class="summary-sub">Your proposals were viewed</div>
        </div>
      </div>
      <div class="summary-item">
        <div class="summary-icon" style="background:var(--purple-light);">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B3DF5" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </div>
        <div>
          <div class="summary-val">8</div>
          <div class="summary-label">Proposals Sent</div>
          <div class="summary-sub">Proposals sent to clients</div>
        </div>
      </div>
      <div class="summary-item">
        <div class="summary-icon" style="background:var(--orange-light);">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <div>
          <div class="summary-val">6</div>
          <div class="summary-label">Proposals Accepted</div>
          <div class="summary-sub">Proposals accepted by clients</div>
        </div>
      </div>
    </div>
  </div> */}
    <div className="footer-note">Analytics are updated in real-time.</div>
  </div>
  {/* /content */}
</div>
{/* /main */}
{/* /app */}

    </>
  );
}
