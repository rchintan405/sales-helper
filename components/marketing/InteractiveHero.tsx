"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function InteractiveHero({ isLoggedIn = false }: { isLoggedIn?: boolean }) {
  const router = useRouter();
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [estimate, setEstimate] = useState<any>(null);
  
  const [clientTier, setClientTier] = useState('Medium Ticket');
  const [devApproach, setDevApproach] = useState('Custom Code');
  const [pricingModel, setPricingModel] = useState('Fixed Per Project');
  const [selectedModules, setSelectedModules] = useState<string[]>(['aiResponse', 'estimate']);

  const toggleModule = (mod: string) => {
    setSelectedModules(prev => 
      prev.includes(mod) ? prev.filter(m => m !== mod) : [...prev, mod]
    );
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setEstimate(null);

    try {
      const res = await fetch('/api/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, clientTier, devApproach, pricingModel, selectedModules }),
      });
      const data = await res.json();
      if (res.ok && data.data) {
        setEstimate(data.data);
      } else {
        alert(data.error || 'Something went wrong');
      }
    } catch (err) {
      alert('Error generating estimate');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="hero-visual" style={{ position: 'relative' }}>
      <div className="dashboard-header">
        <div className="dashboard-title">
          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="feather feather-sidebar" style={{color: 'var(--indigo-500)', marginRight: 4}}>
            <rect x={3} y={3} width={18} height={18} rx={2} ry={2} />
            <line x1={9} y1={3} x2={9} y2={21} />
          </svg>
          Dashboard
        </div>
        <span style={{color: 'var(--gray-400)', fontSize: 14}}>→</span>
      </div>
      <div className="dashboard-body">
        <div className="dash-label">What are you working on today?</div>
        <div className="dash-input-container">
          <textarea
            className="dash-input-textarea"
            style={{ width: '100%', minHeight: '120px', border: 'none', resize: 'none', outline: 'none', background: 'transparent', fontSize: '14px', lineHeight: '1.5', fontFamily: 'inherit' }}
            placeholder="e.g. I want to build a marketplace app for pet sitters..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={loading}
          />
          <div style={{ display: 'flex', gap: '10px', marginTop: '12px', borderTop: '1px solid #f3f4f6', paddingTop: '12px', flexWrap: 'wrap' }}>
            <select value={clientTier} onChange={(e) => setClientTier(e.target.value)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #e5e7eb', fontSize: '13px', color: '#4b5563', background: '#fff', cursor: 'pointer', outline: 'none' }}>
              <option value="Low Ticket">Low Ticket Client</option>
              <option value="Medium Ticket">Medium Ticket Client</option>
              <option value="High Ticket">High Ticket Client</option>
            </select>
            <select value={devApproach} onChange={(e) => setDevApproach(e.target.value)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #e5e7eb', fontSize: '13px', color: '#4b5563', background: '#fff', cursor: 'pointer', outline: 'none' }}>
              <option value="Custom Code">Custom Code</option>
              <option value="Low-Code / No-Code">Low-Code / No-Code</option>
            </select>
            <select value={pricingModel} onChange={(e) => setPricingModel(e.target.value)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid #e5e7eb', fontSize: '13px', color: '#4b5563', background: '#fff', cursor: 'pointer', outline: 'none' }}>
              <option value="Fixed Per Project">Fixed Per Project</option>
              <option value="Hourly Rate">Hourly Rate</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
            {[
              { id: 'aiResponse', label: 'AI Response', icon: '💬' },
              { id: 'estimate', label: 'Estimate', icon: '💰' },
              { id: 'proposal', label: 'Proposal', icon: '📄' },
              { id: 'questions', label: 'Questions', icon: '❓' }
            ].map(mod => (
              <label key={mod.id} style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', padding: '6px 10px', borderRadius: '6px', border: `1px solid ${selectedModules.includes(mod.id) ? 'var(--indigo-500)' : '#e5e7eb'}`, background: selectedModules.includes(mod.id) ? 'var(--indigo-50)' : '#fff', fontSize: '12px', fontWeight: 500, color: selectedModules.includes(mod.id) ? 'var(--indigo-700)' : '#4b5563', transition: 'all 0.2s' }}>
                <input type="checkbox" checked={selectedModules.includes(mod.id)} onChange={() => toggleModule(mod.id)} style={{ display: 'none' }} />
                <span>{mod.icon}</span>
                {mod.label}
              </label>
            ))}
          </div>
          <div className="dash-input-actions" style={{ marginTop: '12px' }}>
            <button className="dash-upload-btn" disabled>
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{color: 'var(--gray-500)'}}>
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
              </svg>
              Upload File
            </button>
            <button className="dash-gen-btn" onClick={handleGenerate} disabled={loading || !prompt.trim()}>
              {loading ? (
                <span>Generating...</span>
              ) : (
                <>
                  <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                  Generate
                </>
              )}
            </button>
          </div>
        </div>
        
        {estimate && (
          <div style={{ marginTop: '20px', position: 'relative' }}>
             <div className="dash-tabs">
              <div className="dash-tab active">
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                AI Output
              </div>
            </div>
            
            <div className="dash-reply-box" style={{ position: 'relative', overflow: 'hidden' }}>
              <div className="dash-reply-subject" style={{ marginBottom: '12px' }}>
                <strong>Project Overview:</strong> {estimate.shortInfo}
              </div>
              
              <div style={{ filter: 'blur(4px)', userSelect: 'none', opacity: 0.7 }}>
                <div style={{ marginBottom: '8px' }}><strong>Expected Budget:</strong> {estimate.expectedBudget}</div>
                <div><strong>Timeline:</strong> {estimate.timeline}</div>
                <div style={{ marginTop: '16px' }}>
                   <div className="dash-reply-line" />
                   <div className="dash-reply-line short" />
                   <div className="dash-reply-line" />
                </div>
              </div>

              {/* Locked Overlay */}
              <div style={{
                position: 'absolute',
                top: '50px',
                left: 0,
                right: 0,
                bottom: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(to bottom, transparent, white 40%)',
                zIndex: 10
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--indigo-500)', marginBottom: '8px' }}>
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                <p style={{ fontWeight: 600, color: 'var(--gray-900)', marginBottom: '12px', fontSize: '14px' }}>
                  {isLoggedIn ? 'Save this project to your dashboard' : 'Unlock full project estimate'}
                </p>
                {isLoggedIn ? (
                  <button
                    onClick={async () => {
                      const payload = {
                        prompt,
                        shortInfo: estimate.shortInfo,
                        expectedBudget: estimate.expectedBudget,
                        timeline: estimate.timeline,
                        clientTier,
                        devApproach,
                        pricingModel,
                        modules: estimate
                      };
                      try {
                        const token = localStorage.getItem('token');
                        await fetch('/api/proposals', {
                          method: 'POST',
                          headers: { 
                            'Content-Type': 'application/json',
                            'Authorization': token ? `Bearer ${token}` : ''
                          },
                          body: JSON.stringify(payload)
                        });
                        router.push('/dashboard');
                      } catch(e) {
                        console.error(e);
                      }
                    }}
                    style={{ border: 'none', cursor: 'pointer', padding: '8px 16px', background: 'var(--indigo-500)', color: '#fff', borderRadius: '6px', fontSize: '13px', fontWeight: 500, textDecoration: 'none' }}
                  >
                    Save & Go to Dashboard
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      localStorage.setItem('pending_proposal', JSON.stringify({
                        prompt,
                        shortInfo: estimate.shortInfo,
                        expectedBudget: estimate.expectedBudget,
                        timeline: estimate.timeline,
                        clientTier,
                        devApproach,
                        pricingModel,
                        modules: estimate
                      }));
                      window.location.href = '/signup';
                    }}
                    style={{ border: 'none', cursor: 'pointer', padding: '8px 16px', background: 'var(--indigo-500)', color: '#fff', borderRadius: '6px', fontSize: '13px', fontWeight: 500, textDecoration: 'none' }}
                  >
                    Login or Sign Up
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
