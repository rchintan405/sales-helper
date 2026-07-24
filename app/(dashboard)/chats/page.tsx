import Link from 'next/link';

export default function ChatsPage() {
  return (
    <>
{/* ════════ SIDEBAR ════════ */}
{/* ════════ MAIN ════════ */}
<div className="main page-chats">
  {/* Topbar */}
  <div className="topbar">
    <div className="topbar-left">
      <div className="page-title">AI Response</div>
      <div className="page-sub">All your AI conversations in one place</div>
    </div>
    <div className="topbar-right">
      {/* Search */}
      <div className="search-wrap">
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <circle cx={11} cy={11} r={8} />
          <line x1={21} y1={21} x2="16.65" y2="16.65" />
        </svg>
        <input type="text" placeholder="Search chats..." id="searchInput"  />
        <span className="search-shortcut">⌘K</span>
      </div>
      {/* Filter */}
      <div className="filter-select-wrap">
        <select className="filter-select" >
          <option value="all">All Chats</option>
          <option value="reply">Response Only</option>
          <option value="estimate">Estimates</option>
          <option value="questions">Questions</option>
          <option value="proposal">Proposals</option>
        </select>
      </div>
      {/* Sort */}
      <button className="sort-btn" title="Sort">
        <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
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
  {/* Content */}
  <div className="content">
    <div className="chats-card">
      {/* Table Header */}
      <div className="table-header">
        <div className="th">Chat / Project</div>
        <div className="th">Type</div>
        <div className="th">Last Updated</div>
        <div className="th">Amount</div>
        <div className="th">Proposal View</div>
        <div className="th">Messages</div>
        <div className="th">Actions</div>
      </div>
      {/* Chat Rows */}
      <div id="chatList">
        {/* Row 1 */}
        <div className="chat-row" data-tags="reply estimate questions proposal">
          <div className="proj-cell">
            <div className="proj-icon" style={{background: '#eef2ff'}}>🐾</div>
            <div>
              <div className="proj-name">
                Pet Marketplace App
                <span className="proj-new-badge">NEW</span>
                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#5B3DF5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <div className="proj-preview">
                We need a marketplace app for pet sitters and pet owners.
                Budget around $15k. Need iOS and Android...
              </div>
            </div>
          </div>
          <div className="tags-cell">
            <span className="tag reply">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1={22} y1={2} x2={11} y2={13} />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Response
            </span>
            <span className="tag estimate">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={12} r={10} />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              Estimate
            </span>
            <span className="tag questions">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={12} r={10} />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1={12} y1={17} x2="12.01" y2={17} />
              </svg>
              Questions
            </span>
            <span className="tag proposal">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              Proposal
            </span>
          </div>
          <div className="date-cell">
            <div className="date-main">Just now</div>
            <div className="date-time">2 min ago</div>
          </div>
          <div className="amount-cell">
            <div className="amount-val">$15,000</div>
            <div className="amount-cur">6-8 Weeks</div>
          </div>
          <div className="views-cell" style={{textAlign: 'left', color: 'var(--muted)', fontSize: 13, fontWeight: 600}}>
            10 Views
          </div>
          <div className="msg-cell">
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
            6
          </div>
          <div className="actions-cell" style={{position: 'relative'}}>
            <button className="more-btn" >
              •••
            </button>
            <div className="dropdown" id="dd1">
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1={10} y1={14} x2={21} y2={3} />
                </svg>
                Open Chat
              </div>
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Share Proposal
              </div>
              <div className="dd-divider" />
              <div className="dd-item danger">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                </svg>
                Delete
              </div>
            </div>
          </div>
        </div>
        {/* Row 2 */}
        <div className="chat-row" data-tags="reply estimate">
          <div className="proj-cell">
            <div className="proj-icon" style={{background: '#f0fdf4'}}>🛍</div>
            <div>
              <div className="proj-name">Shopify Store Redesign</div>
              <div className="proj-preview">
                I have a fashion store on Shopify. I want to redesign it
                and improve the conversion rate...
              </div>
            </div>
          </div>
          <div className="tags-cell">
            <span className="tag reply">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1={22} y1={2} x2={11} y2={13} />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Response
            </span>
            <span className="tag estimate">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={12} r={10} />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              Estimate
            </span>
          </div>
          <div className="date-cell">
            <div className="date-main">Today</div>
            <div className="date-time">11:30 AM</div>
          </div>
          <div className="amount-cell">
            <div className="amount-val">$5,800</div>
            <div className="amount-cur">4-5 Hours</div>
          </div>
          <div className="views-cell" style={{textAlign: 'left', color: 'var(--muted)', fontSize: 13, fontWeight: 600}}>
            -
          </div>
          <div className="msg-cell">
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
            4
          </div>
          <div className="actions-cell" style={{position: 'relative'}}>
            <button className="more-btn" >
              •••
            </button>
            <div className="dropdown" id="dd2">
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1={10} y1={14} x2={21} y2={3} />
                </svg>
                Open Chat
              </div>
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Generate Proposal
              </div>
              <div className="dd-divider" />
              <div className="dd-item danger">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                </svg>
                Delete
              </div>
            </div>
          </div>
        </div>
        {/* Row 3 */}
        <div className="chat-row" data-tags="reply estimate questions proposal">
          <div className="proj-cell">
            <div className="proj-icon" style={{background: '#eff6ff'}}>🏥</div>
            <div>
              <div className="proj-name">Healthcare SaaS MVP</div>
              <div className="proj-preview">
                We are building a SaaS platform for clinics to manage
                appointments and patients...
              </div>
            </div>
          </div>
          <div className="tags-cell">
            <span className="tag reply">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1={22} y1={2} x2={11} y2={13} />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Response
            </span>
            <span className="tag estimate">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={12} r={10} />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              Estimate
            </span>
            <span className="tag questions">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={12} r={10} />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1={12} y1={17} x2="12.01" y2={17} />
              </svg>
              Questions
            </span>
            <span className="tag proposal">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              Proposal
            </span>
          </div>
          <div className="date-cell">
            <div className="date-main">Yesterday</div>
            <div className="date-time">4:20 PM</div>
          </div>
          <div className="amount-cell">
            <div className="amount-val">$25,000</div>
            <div className="amount-cur">2-3 Months</div>
          </div>
          <div className="views-cell" style={{textAlign: 'left', color: 'var(--muted)', fontSize: 13, fontWeight: 600}}>
            11 Views
          </div>
          <div className="msg-cell">
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
            8
          </div>
          <div className="actions-cell" style={{position: 'relative'}}>
            <button className="more-btn" >
              •••
            </button>
            <div className="dropdown" id="dd3">
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1={10} y1={14} x2={21} y2={3} />
                </svg>
                Open Chat
              </div>
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Share Proposal
              </div>
              <div className="dd-divider" />
              <div className="dd-item danger">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                </svg>
                Delete
              </div>
            </div>
          </div>
        </div>
        {/* Row 4 */}
        <div className="chat-row" data-tags="reply questions">
          <div className="proj-cell">
            <div className="proj-icon" style={{background: '#f0fdf4'}}>💻</div>
            <div>
              <div className="proj-name">Upwork – React Developer</div>
              <div className="proj-preview">
                React developer needed to build a dashboard with charts,
                tables and APIs integration...
              </div>
            </div>
          </div>
          <div className="tags-cell">
            <span className="tag reply">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1={22} y1={2} x2={11} y2={13} />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Response
            </span>
            <span className="tag questions">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={12} r={10} />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1={12} y1={17} x2="12.01" y2={17} />
              </svg>
              Questions
            </span>
          </div>
          <div className="date-cell">
            <div className="date-main">2 days ago</div>
            <div className="date-time">9:15 AM</div>
          </div>
          <div className="amount-cell">
            <div className="amount-val">$3,200</div>
            <div className="amount-cur">1-2 Days</div>
          </div>
          <div className="views-cell" style={{textAlign: 'left', color: 'var(--muted)', fontSize: 13, fontWeight: 600}}>
            -
          </div>
          <div className="msg-cell">
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
            3
          </div>
          <div className="actions-cell" style={{position: 'relative'}}>
            <button className="more-btn" >
              •••
            </button>
            <div className="dropdown" id="dd4">
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1={10} y1={14} x2={21} y2={3} />
                </svg>
                Open Chat
              </div>
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Generate Proposal
              </div>
              <div className="dd-divider" />
              <div className="dd-item danger">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                </svg>
                Delete
              </div>
            </div>
          </div>
        </div>
        {/* Row 5 */}
        <div className="chat-row" data-tags="estimate questions">
          <div className="proj-cell">
            <div className="proj-icon" style={{background: '#fff7ed'}}>🍽</div>
            <div>
              <div className="proj-name">Restaurant App Estimate</div>
              <div className="proj-preview">
                Need a food delivery app for our restaurant chain.
                Features: menu, order tracking, payment...
              </div>
            </div>
          </div>
          <div className="tags-cell">
            <span className="tag estimate">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={12} r={10} />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              Estimate
            </span>
            <span className="tag questions">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={12} r={10} />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1={12} y1={17} x2="12.01" y2={17} />
              </svg>
              Questions
            </span>
          </div>
          <div className="date-cell">
            <div className="date-main">3 days ago</div>
            <div className="date-time">6:45 PM</div>
          </div>
          <div className="amount-cell">
            <div className="amount-val">$8,750</div>
            <div className="amount-cur">3-4 Weeks</div>
          </div>
          <div className="views-cell" style={{textAlign: 'left', color: 'var(--muted)', fontSize: 13, fontWeight: 600}}>
            -
          </div>
          <div className="msg-cell">
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
            5
          </div>
          <div className="actions-cell" style={{position: 'relative'}}>
            <button className="more-btn" >
              •••
            </button>
            <div className="dropdown" id="dd5">
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1={10} y1={14} x2={21} y2={3} />
                </svg>
                Open Chat
              </div>
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Generate Proposal
              </div>
              <div className="dd-divider" />
              <div className="dd-item danger">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                </svg>
                Delete
              </div>
            </div>
          </div>
        </div>
        {/* Row 6 */}
        <div className="chat-row" data-tags="reply estimate questions proposal">
          <div className="proj-cell">
            <div className="proj-icon" style={{background: '#eef2ff'}}>🏢</div>
            <div>
              <div className="proj-name">CRM Development</div>
              <div className="proj-preview">
                We need a custom CRM to manage leads, clients, projects
                and invoices...
              </div>
            </div>
          </div>
          <div className="tags-cell">
            <span className="tag reply">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1={22} y1={2} x2={11} y2={13} />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Response
            </span>
            <span className="tag estimate">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={12} r={10} />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              Estimate
            </span>
            <span className="tag questions">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={12} r={10} />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1={12} y1={17} x2="12.01" y2={17} />
              </svg>
              Questions
            </span>
            <span className="tag proposal">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              Proposal
            </span>
          </div>
          <div className="date-cell">
            <div className="date-main">4 days ago</div>
            <div className="date-time">10:10 AM</div>
          </div>
          <div className="amount-cell">
            <div className="amount-val">$15,000</div>
            <div className="amount-cur">2-3 Weeks</div>
          </div>
          <div className="views-cell" style={{textAlign: 'left', color: 'var(--muted)', fontSize: 13, fontWeight: 600}}>
            5 Views
          </div>
          <div className="msg-cell">
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
            6
          </div>
          <div className="actions-cell" style={{position: 'relative'}}>
            <button className="more-btn" >
              •••
            </button>
            <div className="dropdown" id="dd6">
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1={10} y1={14} x2={21} y2={3} />
                </svg>
                Open Chat
              </div>
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Share Proposal
              </div>
              <div className="dd-divider" />
              <div className="dd-item danger">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                </svg>
                Delete
              </div>
            </div>
          </div>
        </div>
        {/* Row 7 */}
        <div className="chat-row" data-tags="reply estimate">
          <div className="proj-cell">
            <div className="proj-icon" style={{background: '#fff1f2'}}>🏠</div>
            <div>
              <div className="proj-name">Real Estate Website</div>
              <div className="proj-preview">
                Need a real estate website with property listing, search
                filters, and agent dashboard...
              </div>
            </div>
          </div>
          <div className="tags-cell">
            <span className="tag reply">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1={22} y1={2} x2={11} y2={13} />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Response
            </span>
            <span className="tag estimate">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx={12} cy={12} r={10} />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              Estimate
            </span>
          </div>
          <div className="date-cell">
            <div className="date-main">5 days ago</div>
            <div className="date-time">2:30 PM</div>
          </div>
          <div className="amount-cell">
            <div className="amount-val">$1,200</div>
            <div className="amount-cur">1-2 Weeks</div>
          </div>
          <div className="views-cell" style={{textAlign: 'left', color: 'var(--muted)', fontSize: 13, fontWeight: 600}}>
            -
          </div>
          <div className="msg-cell">
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
            4
          </div>
          <div className="actions-cell" style={{position: 'relative'}}>
            <button className="more-btn" >
              •••
            </button>
            <div className="dropdown" id="dd7">
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1={10} y1={14} x2={21} y2={3} />
                </svg>
                Open Chat
              </div>
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Generate Proposal
              </div>
              <div className="dd-divider" />
              <div className="dd-item danger">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                </svg>
                Delete
              </div>
            </div>
          </div>
        </div>
        {/* Row 8 */}
        <div className="chat-row" data-tags="reply">
          <div className="proj-cell">
            <div className="proj-icon" style={{background: '#f5f3ff'}}>📐</div>
            <div>
              <div className="proj-name">Landing Page Design</div>
              <div className="proj-preview">
                I need a landing page for our SaaS product launch. Focus
                on modern design and high conversion...
              </div>
            </div>
          </div>
          <div className="tags-cell">
            <span className="tag reply">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1={22} y1={2} x2={11} y2={13} />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              Response
            </span>
          </div>
          <div className="date-cell">
            <div className="date-main">1 week ago</div>
            <div className="date-time">11:05 AM</div>
          </div>
          <div className="amount-cell">
            <div className="amount-val">$900</div>
            <div className="amount-cur">2-3 Days</div>
          </div>
          <div className="views-cell" style={{textAlign: 'left', color: 'var(--muted)', fontSize: 13, fontWeight: 600}}>
            -
          </div>
          <div className="msg-cell">
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
            2
          </div>
          <div className="actions-cell" style={{position: 'relative'}}>
            <button className="more-btn" >
              •••
            </button>
            <div className="dropdown" id="dd8">
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1={10} y1={14} x2={21} y2={3} />
                </svg>
                Open Chat
              </div>
              <div className="dd-item">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Generate Proposal
              </div>
              <div className="dd-divider" />
              <div className="dd-item danger">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                </svg>
                Delete
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /chatList */}
      {/* Empty state (hidden by default) */}
      <div id="emptyState" style={{display: 'none', padding: '64px 32px', textAlign: 'center'}}>
        <div style={{fontSize: 48, marginBottom: 16}}>💬</div>
        <div style={{fontSize: 17, fontWeight: 700, color: 'var(--text)', marginBottom: 8}}>
          No chats found
        </div>
        <div style={{fontSize: 14, color: 'var(--muted)', marginBottom: 24, maxWidth: 380, marginLeft: 'auto', marginRight: 'auto', lineHeight: '1.6'}}>
          Try a different search term or filter, or start a new AI
          conversation.
        </div>
        <button  style={{background: 'var(--purple)', color: 'white', border: 'none', borderRadius: 9, padding: '10px 22px', fontSize: '13.5px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 7}}>
          <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round">
            <line x1={12} y1={5} x2={12} y2={19} />
            <line x1={5} y1={12} x2={19} y2={12} />
          </svg>
          New Response
        </button>
      </div>
      {/* Footer */}
      <div className="table-footer">
        <div className="footer-count">Showing 1 to 8 of 24 chats</div>
        <div className="pagination">
          <button className="pg-btn nav-arrow" disabled>←</button>
          <button className="pg-btn active">1</button>
          <button className="pg-btn">2</button>
          <button className="pg-btn">3</button>
          <button className="pg-btn nav-arrow">→</button>
        </div>
      </div>
    </div>
    {/* /chats-card */}
  </div>
  {/* /content */}
</div>
{/* /main */}
{/* /app */}

    </>
  );
}
