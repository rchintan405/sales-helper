"use client";
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState, useRef } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [recentProposals, setRecentProposals] = useState<any[]>([]);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');

    fetch('/api/auth/me', {
      headers: { 'Authorization': token ? `Bearer ${token}` : '' }
    })
      .then(res => res.json())
      .then(data => { if (data.user) setUser(data.user); })
      .catch(console.error);

    fetch('/api/proposals', {
      headers: { 'Authorization': token ? `Bearer ${token}` : '' }
    })
      .then(res => res.json())
      .then(data => { if (data.data) setRecentProposals(data.data.slice(0, 5)); })
      .catch(console.error);
  }, []);

  // Close popup on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    };
    if (showMenu) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showMenu]);

  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault();
    localStorage.removeItem('token');
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/login';
  };

  const isActive = (path: string) => {
    const currentPath = pathname.replace(/\/$/, '');
    const targetPath = path.replace(/\/$/, '');
    if (targetPath === '' && currentPath === '/dashboard') return true;
    if (targetPath === currentPath || currentPath.startsWith(targetPath + '/')) return true;
    return false;
  };

  const initials = user ? user.email.substring(0, 2).toUpperCase() : 'U';
  const username = user ? user.email.split('@')[0] : 'Loading...';
  const emailFull = user ? user.email : '';

  const navItems = [
    {
      href: '/proposals/new',
      label: 'New Response',
      icon: (
        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <line x1={12} y1={5} x2={12} y2={19} /><line x1={5} y1={12} x2={19} y2={12} />
        </svg>
      ),
      isNew: true,
    },
    {
      href: '/proposals',
      label: 'Proposals',
      icon: (
        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <rect x={3} y={3} width={7} height={7} /><rect x={14} y={3} width={7} height={7} />
          <rect x={14} y={14} width={7} height={7} /><rect x={3} y={14} width={7} height={7} />
        </svg>
      ),
    },
    {
      href: '/templates',
      label: 'Templates',
      icon: (
        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <polyline points="14 2 14 8 20 8" />
        </svg>
      ),
    },
    {
      href: '/analytics',
      label: 'Analytics',
      icon: (
        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <line x1={18} y1={20} x2={18} y2={10} />
          <line x1={12} y1={20} x2={12} y2={4} />
          <line x1={6} y1={20} x2={6} y2={14} />
        </svg>
      ),
    },
  ];

  return (
    <>
      <style>{`
        .pp-sidebar {
          width: 256px;
          flex-shrink: 0;
          background: #ffffff;
          border-right: 1px solid #f0f0f5;
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0; left: 0; bottom: 0;
          z-index: 30;
          overflow-y: auto;
          overflow-x: hidden;
          box-shadow: 2px 0 16px rgba(91,61,245,0.04);
        }
        .pp-sidebar::-webkit-scrollbar { width: 0; }

        @media (max-width: 1024px) {
          .pp-sidebar { left: -280px; transition: left 0.3s ease; box-shadow: none; }
          .sidebar-open .pp-sidebar { left: 0; box-shadow: 2px 0 24px rgba(17,24,39,0.15); }
        }

        /* ─── Logo ─── */
        .pp-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 20px 18px 16px;
          text-decoration: none;
          color: inherit;
          border-bottom: 1px solid #f0f0f5;
          margin-bottom: 8px;
        }
        .pp-logo-icon {
          width: 34px; height: 34px;
          background: linear-gradient(135deg, #5b3df5, #818cf8);
          border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          color: white; font-weight: 900; font-size: 15px;
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(91,61,245,0.3);
        }
        .pp-logo-name {
          font-size: 15px; font-weight: 800;
          color: #111827; letter-spacing: -0.4px;
        }
        .pp-logo-badge {
          background: linear-gradient(135deg, #5b3df5, #818cf8);
          color: white; font-size: 9px; font-weight: 800;
          border-radius: 5px; padding: 2px 6px;
          letter-spacing: 0.05em;
          margin-left: 2px;
        }

        /* ─── New Button ─── */
        .pp-new-btn {
          margin: 0 12px 16px;
          display: flex; align-items: center; justify-content: space-between;
          background: linear-gradient(135deg, #5b3df5, #7c5cfc);
          color: white; border: none; border-radius: 10px;
          padding: 11px 14px; font-size: 13.5px; font-weight: 700;
          cursor: pointer; font-family: inherit; transition: all 0.2s;
          text-decoration: none; width: calc(100% - 24px);
          box-shadow: 0 4px 14px rgba(91,61,245,0.25);
        }
        .pp-new-btn:hover {
          background: linear-gradient(135deg, #4a2fd4, #6b4af0);
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(91,61,245,0.35);
        }
        .pp-new-btn-left { display: flex; align-items: center; gap: 7px; }
        .pp-shortcut {
          font-size: 10px; font-weight: 600;
          background: rgba(255,255,255,0.18);
          border-radius: 5px; padding: 2px 6px; letter-spacing: 0.02em;
        }

        /* ─── Nav section label ─── */
        .pp-nav-label {
          font-size: 10px; font-weight: 700; letter-spacing: 0.08em;
          color: #9ca3af; text-transform: uppercase;
          padding: 4px 18px 6px;
        }

        /* ─── Nav items ─── */
        .pp-nav { padding: 0 8px; }
        .pp-nav-item {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 12px; border-radius: 9px;
          font-size: 13.5px; font-weight: 500;
          color: #6b7280; cursor: pointer; transition: all 0.15s;
          text-decoration: none; margin-bottom: 2px;
          position: relative;
        }
        .pp-nav-item:hover {
          background: #f5f3ff; color: #5b3df5;
        }
        .pp-nav-item:hover svg { stroke: #5b3df5; }
        .pp-nav-item.pp-active {
          background: #eeebff; color: #5b3df5; font-weight: 600;
        }
        .pp-nav-item.pp-active svg { stroke: #5b3df5; }
        .pp-nav-item.pp-active::before {
          content: '';
          position: absolute; left: 0; top: 20%; bottom: 20%;
          width: 3px; background: #5b3df5; border-radius: 0 3px 3px 0;
        }

        /* ─── Recent proposals ─── */
        .pp-recent-section { padding: 16px 8px 0; }
        .pp-recent-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 10px 8px;
        }
        .pp-recent-title {
          font-size: 10.5px; font-weight: 700; letter-spacing: 0.07em;
          color: #9ca3af; text-transform: uppercase;
        }
        .pp-view-all {
          font-size: 11px; font-weight: 600; color: #5b3df5;
          text-decoration: none; transition: opacity 0.15s;
        }
        .pp-view-all:hover { opacity: 0.7; }
        .pp-recent-item {
          display: flex; align-items: center; gap: 10px;
          padding: 8px 10px; border-radius: 8px;
          text-decoration: none; color: inherit; transition: background 0.15s;
          margin-bottom: 1px;
        }
        .pp-recent-item:hover { background: #f9fafb; }
        .pp-recent-item.pp-active { background: #f0eeff; }
        .pp-recent-icon {
          width: 28px; height: 28px; border-radius: 7px;
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; flex-shrink: 0;
        }
        .pp-recent-name {
          font-size: 12.5px; font-weight: 500; color: #374151;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
          max-width: 155px;
        }
        .pp-recent-desc {
          font-size: 11px; color: #9ca3af;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
          max-width: 155px;
        }
        .pp-empty-recent {
          font-size: 12px; color: #9ca3af;
          padding: 6px 10px 12px; font-style: italic;
        }

        /* ─── Bottom section ─── */
        .pp-bottom { margin-top: auto; }

        /* ─── Upgrade card ─── */
        .pp-upgrade {
          margin: 0 12px 12px;
          background: linear-gradient(135deg, #fefce8, #fffbeb);
          border: 1px solid #fde68a; border-radius: 12px; padding: 14px;
        }
        .pp-upgrade-top {
          display: flex; align-items: center; gap: 7px; margin-bottom: 4px;
        }
        .pp-upgrade-title {
          font-size: 13px; font-weight: 700; color: #92400e;
        }
        .pp-upgrade-desc {
          font-size: 11.5px; color: #b45309; line-height: 1.5; margin-bottom: 10px;
        }
        .pp-upgrade-link {
          color: #5b3df5; font-size: 12px; font-weight: 700;
          text-decoration: none; display: flex; align-items: center; gap: 3px;
          transition: opacity 0.15s;
        }
        .pp-upgrade-link:hover { opacity: 0.7; }

        /* ─── User row ─── */
        .pp-user-row {
          display: flex; align-items: center; gap: 10px;
          padding: 12px 14px; border-top: 1px solid #f0f0f5;
          cursor: pointer; transition: background 0.15s; position: relative;
        }
        .pp-user-row:hover { background: #fafafa; }
        .pp-avatar {
          width: 36px; height: 36px; border-radius: 10px;
          background: linear-gradient(135deg, #5b3df5, #818cf8);
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; font-weight: 800; color: white; flex-shrink: 0;
          box-shadow: 0 2px 8px rgba(91,61,245,0.2);
        }
        .pp-user-name {
          font-size: 13px; font-weight: 600; color: #111827;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
          max-width: 140px;
        }
        .pp-user-email {
          font-size: 11px; color: #9ca3af;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
          max-width: 140px;
        }
        .pp-chevron {
          margin-left: auto; color: #9ca3af; flex-shrink: 0;
          transition: transform 0.2s;
        }
        .pp-chevron.open { transform: rotate(180deg); }

        /* ─── Dropdown popup ─── */
        .pp-dropdown {
          position: absolute;
          bottom: calc(100% + 8px);
          left: 10px; right: 10px;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 14px;
          box-shadow: 0 -4px 6px -1px rgba(0,0,0,0.04),
                      0 20px 40px -5px rgba(0,0,0,0.12),
                      0 8px 20px -4px rgba(91,61,245,0.08);
          padding: 6px;
          z-index: 100;
          animation: ppDropUp 0.18s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes ppDropUp {
          from { opacity: 0; transform: translateY(8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .pp-dropdown-user-header {
          padding: 10px 12px 10px;
          border-bottom: 1px solid #f3f4f6;
          margin-bottom: 4px;
        }
        .pp-dropdown-user-name {
          font-size: 13px; font-weight: 700; color: #111827;
        }
        .pp-dropdown-user-email {
          font-size: 11.5px; color: #6b7280; margin-top: 1px;
        }
        .pp-dropdown-item {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 12px; border-radius: 9px;
          text-decoration: none; font-size: 13px; font-weight: 500;
          color: #374151; transition: background 0.15s; cursor: pointer;
          border: none; background: none; width: 100%; font-family: inherit;
        }
        .pp-dropdown-item:hover { background: #f9fafb; color: #111827; }
        .pp-dropdown-item svg { flex-shrink: 0; }
        .pp-dropdown-divider {
          height: 1px; background: #f3f4f6; margin: 4px 0;
        }
        .pp-dropdown-item.danger { color: #dc2626; }
        .pp-dropdown-item.danger:hover { background: #fef2f2; color: #b91c1c; }
      `}</style>

      <aside className="pp-sidebar">
        {/* Logo */}
        <Link href="/proposals/new" className="pp-logo">
          <div className="pp-logo-icon">P</div>
          <span className="pp-logo-name">ProposalPilot</span>
          <span className="pp-logo-badge">AI</span>
        </Link>

        {/* New Response CTA */}
        <Link href="/proposals/new" className="pp-new-btn">
          <span className="pp-new-btn-left">
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
              <line x1={12} y1={5} x2={12} y2={19} /><line x1={5} y1={12} x2={19} y2={12} />
            </svg>
            New Response
          </span>
          <span className="pp-shortcut">⌘ K</span>
        </Link>

        {/* Main Nav */}
        <div className="pp-nav-label">Menu</div>
        <nav className="pp-nav">
          {navItems.slice(1).map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`pp-nav-item${isActive(item.href) ? ' pp-active' : ''}`}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Recent Proposals */}
        <div className="pp-recent-section">
          <div className="pp-recent-header">
            <span className="pp-recent-title">Recent</span>
            <Link href="/proposals" className="pp-view-all">View All</Link>
          </div>
          {recentProposals.length > 0 ? (
            recentProposals.map((proposal, index) => {
              const colors = ['#eef2ff', '#f0fdf4', '#eff6ff', '#fdf2f8', '#fff7ed'];
              const icons = ['📄', '💬', '🚀', '💡', '🔥'];
              return (
                <Link
                  key={proposal.id}
                  href={`/chat-history/${proposal.id}`}
                  className={`pp-recent-item${isActive(`/chat-history/${proposal.id}`) ? ' pp-active' : ''}`}
                >
                  <div className="pp-recent-icon" style={{ background: colors[index % colors.length] }}>
                    {icons[index % icons.length]}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="pp-recent-name">{proposal.shortInfo || 'New Proposal'}</div>
                    <div className="pp-recent-desc">
                      {proposal.prompt?.substring(0, 35)}{proposal.prompt?.length > 35 ? '…' : ''}
                    </div>
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="pp-empty-recent">No recent proposals yet.</div>
          )}
        </div>

        {/* Bottom */}
        <div className="pp-bottom">
          {/* Upgrade card */}
          <div className="pp-upgrade">
            <div className="pp-upgrade-top">
              <span>👑</span>
              <span className="pp-upgrade-title">Upgrade to Pro</span>
            </div>
            <div className="pp-upgrade-desc">Unlock unlimited proposals, advanced analytics and more.</div>
            <Link href="/billing" className="pp-upgrade-link">Upgrade Now →</Link>
          </div>

          {/* User row with popup */}
          <div className="pp-user-row" ref={menuRef} onClick={() => setShowMenu(v => !v)}>
            <div className="pp-avatar">{initials}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="pp-user-name">{username}</div>
              <div className="pp-user-email">{emailFull}</div>
            </div>
            <div className={`pp-chevron${showMenu ? ' open' : ''}`}>
              <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>

            {/* Dropdown */}
            {showMenu && (
              <div className="pp-dropdown" onClick={e => e.stopPropagation()}>
                {/* User header in dropdown */}
                <div className="pp-dropdown-user-header">
                  <div className="pp-dropdown-user-name">{username}</div>
                  <div className="pp-dropdown-user-email">{emailFull}</div>
                </div>

                <Link href="/settings" className="pp-dropdown-item">
                  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <circle cx={12} cy={12} r={3} />
                    <path d="M19.07 4.93A10 10 0 005.64 4.64M4.93 19.07A10 10 0 0018.36 18.36" />
                    <path d="M1 12h2M21 12h2M12 1v2M12 21v2" />
                  </svg>
                  Settings
                </Link>

                <Link href="/billing" className="pp-dropdown-item">
                  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <rect x={1} y={4} width={22} height={16} rx={2} ry={2} />
                    <line x1={1} y1={10} x2={23} y2={10} />
                  </svg>
                  Billing & Plans
                </Link>

                <div className="pp-dropdown-divider" />

                <button onClick={handleLogout} className="pp-dropdown-item danger">
                  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1={21} y1={12} x2={9} y2={12} />
                  </svg>
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}