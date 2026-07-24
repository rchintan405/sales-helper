"use client";
import Link from 'next/link';
import React, { useState } from 'react';

export default function Navbar({ isLoggedIn = false }: { isLoggedIn?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav>
        <Link href="https://saleshelper.co" className="nav-logo">
          <div className="nav-logo-icon">S</div>
          SalesHelper
        </Link>
        <div className="nav-links">
          <Link href="#features">Features</Link>
          <Link href="#how-it-works">How It Works</Link>
          <Link href="#templates">Templates</Link>
          <Link href="#pricing">Pricing</Link>
          <Link href="#security" className="has-arrow">Resources</Link>
        </div>
        <div className="nav-right">
          {isLoggedIn ? (
            <Link href="/dashboard/" style={{textDecoration: 'none'}} className="desktop-only"><button className="btn-primary">Dashboard</button></Link>
          ) : (
            <>
              <Link href="/login/" style={{textDecoration: 'none'}} className="desktop-only"><button className="btn-ghost">Log in</button></Link>
              <Link href="/signup/" style={{textDecoration: 'none'}} className="desktop-only"><button className="btn-primary">Start Free Trial</button></Link>
            </>
          )}
          <button className="mobile-menu-btn" onClick={toggleMenu}>
            <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <line x1={3} y1={12} x2={21} y2={12} />
              <line x1={3} y1={6} x2={21} y2={6} />
              <line x1={3} y1={18} x2={21} y2={18} />
            </svg>
          </button>
        </div>
      </nav>

      {/* MOBILE MENU SLIDER */}
      <div className={`mobile-menu-overlay${isOpen ? ' active' : ''}`} onClick={toggleMenu} />
      <div className={`mobile-menu${isOpen ? ' active' : ''}`}>
        <div className="mobile-menu-header">
          <Link href="https://saleshelper.co" className="nav-logo" onClick={toggleMenu}>
            <div className="nav-logo-icon">S</div>
            SalesHelper
          </Link>
          <button className="mobile-close-btn" onClick={toggleMenu}>
            <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <line x1={18} y1={6} x2={6} y2={18} />
              <line x1={6} y1={6} x2={18} y2={18} />
            </svg>
          </button>
        </div>
        <div className="mobile-nav-links">
          <Link href="#features" onClick={toggleMenu}>Features</Link>
          <Link href="#how-it-works" onClick={toggleMenu}>How It Works</Link>
          <Link href="#templates" onClick={toggleMenu}>Templates</Link>
          <Link href="#pricing" onClick={toggleMenu}>Pricing</Link>
          <Link href="#security" onClick={toggleMenu}>Resources</Link>
        </div>
        <div className="mobile-nav-actions">
          {isLoggedIn ? (
            <Link href="/dashboard/" style={{textDecoration: 'none'}} onClick={toggleMenu}>
              <button className="btn-hero-primary" style={{width: '100%'}}>
                Dashboard →
              </button>
            </Link>
          ) : (
            <>
              <Link href="/login/" style={{textDecoration: 'none'}} onClick={toggleMenu}>
                <button className="btn-hero-secondary" style={{width: '100%', marginBottom: 12}}>
                  Log in
                </button>
              </Link>
              <Link href="/signup/" style={{textDecoration: 'none'}} onClick={toggleMenu}>
                <button className="btn-hero-primary" style={{width: '100%'}}>
                  Start Free Trial →
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
}