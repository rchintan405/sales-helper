import Link from 'next/link';
import SavedProposalsList from './SavedProposalsList';

export default function ProposalsPage() {
  return (
    <>
{/* ══ MAIN ══ */}
<div className="main page-proposals">
  {/* Topbar */}
  <div className="topbar">
    <div className="topbar-left">
      <div className="page-title">Proposals</div>
      <div className="page-sub">
        Create, manage and track all your proposals in one place.
      </div>
    </div>
    <div className="topbar-right">
      <div className="search-wrap">
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth={2} strokeLinecap="round">
          <circle cx={11} cy={11} r={8} />
          <line x1={21} y1={21} x2="16.65" y2="16.65" />
        </svg>
        <input type="text" placeholder="Search proposals..." id="searchInput"  />
        <span className="search-shortcut">⌘K</span>
      </div>
      <div className="filter-wrap">
        <select className="filter-select" >
          <option value="all">All Status</option>
          <option value="sent">Sent</option>
          <option value="accepted">Accepted</option>
          <option value="declined">Declined</option>
        </select>
      </div>
      <div style={{position: 'relative'}}>
        <button className="export-btn" >
          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1={12} y1={15} x2={12} y2={3} />
          </svg>
          Export
        </button>
      </div>
    </div>
  </div>
  {/* Body wrap */}
  <div className="body-wrap">
    {/* List Panel */}
    <div className="list-panel">
      {/* Pills + Sort */}
      <div className="pills-bar">
        <button className="pill active" >All</button>
        <button className="pill" >Sent</button>
        <button className="pill" >Accepted</button>
        <button className="pill" >Declined</button>
        <div className="pills-right">
          <div className="sort-wrap">
            <select className="sort-select">
              <option>Sort by: Last Updated</option>
              <option>Sort by: Amount</option>
              <option>Sort by: Client</option>
              <option>Sort by: Status</option>
            </select>
          </div>
        </div>
      </div>
      <SavedProposalsList />
    </div>
  </div>
  {/* /body-wrap */}
</div>
{/* /main */}
    </>
  );
}
