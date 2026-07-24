"use client";
import React, { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  React.useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
      return;
    }

    // Validate token against the server
    fetch('/api/auth/me', {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(res => {
      if (res.status === 401) {
        // Token is invalid or expired — clear it and redirect to login
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    }).catch(() => {
      // Network error — let it pass, don't force logout
    });
  }, []);

  let pageName = 'dashboard';
  if (pathname.includes('/proposals') && pathname.includes('/preview')) {
    pageName = 'proposal-preview';
  } else if (pathname.includes('/proposals')) {
    pageName = 'proposals';
  } else if (pathname.includes('/templates') && pathname.includes('/preview')) {
    pageName = 'template-preview';
  } else if (pathname.includes('/templates')) {
    pageName = 'templates';
  } else if (pathname.includes('/chats')) {
    pageName = 'chats';
  } else if (pathname.includes('/chat-history')) {
    pageName = 'chat-history';
  } else if (pathname.includes('/analytics')) {
    pageName = 'analytics';
  } else if (pathname.includes('/billing')) {
    pageName = 'billing';
  } else if (pathname.includes('/settings')) {
    pageName = 'settings';
  }

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className={`app page-${pageName} ${sidebarOpen ? 'sidebar-open' : ''}`}>
      {/* Mobile Topbar */}
      <div className="mobile-topbar">
        <button className="mobile-toggle-btn" onClick={toggleSidebar}>
          <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <line x1={3} y1={12} x2={21} y2={12} />
            <line x1={3} y1={6} x2={21} y2={6} />
            <line x1={3} y1={18} x2={21} y2={18} />
          </svg>
        </button>
        <span className="mobile-logo-text">SalesHelper AI</span>
      </div>

      <Sidebar />
      
      {/* Sidebar backdrop overlay */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={toggleSidebar} />}
      
      {children}
    </div>
  );
}
