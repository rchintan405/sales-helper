"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

async function downloadProposalPdf(proposalId: string, proposalTitle: string) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';
  const res = await fetch(`/api/proposals/${proposalId}/pdf`, {
    headers: { Authorization: token ? `Bearer ${token}` : '' },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to generate PDF');
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `proposal-${proposalTitle.substring(0, 40).toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function SavedProposalsList() {
  const router = useRouter();
  const [proposals, setProposals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [pdfLoadingId, setPdfLoadingId] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('/api/proposals', {
      headers: {
        'Authorization': token ? `Bearer ${token}` : ''
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data.data) {
          setProposals(data.data);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this proposal?')) return;

    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`/api/proposals/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': token ? `Bearer ${token}` : ''
        }
      });
      if (res.ok) {
        setProposals(prev => prev.filter(p => p.id !== id));
      } else {
        alert('Failed to delete proposal');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to delete proposal');
    }
  };

  const handleDownloadPdf = async (e: React.MouseEvent, p: any) => {
    e.stopPropagation();
    if (pdfLoadingId) return;
    setPdfLoadingId(p.id);
    try {
      await downloadProposalPdf(p.id, p.shortInfo || 'proposal');
    } catch (err: any) {
      alert(err.message || 'Failed to generate PDF');
    } finally {
      setPdfLoadingId(null);
    }
  };

  if (loading) return <div>Loading saved proposals...</div>;


  return (
    <div className="proposals-card">
      <div className="table-head">
        <div className="th">Proposal / Project</div>
        <div className="th">Client</div>
        <div className="th">Status</div>
        <div className="th">Proposal View</div>
        <div className="th">Created</div>
        <div className="th" />
      </div>
      <div id="propList">
        {proposals.length === 0 ? (
          <div style={{ padding: '20px', textAlign: 'center', color: '#6b7280' }}>
            No proposals found. Start generating estimates!
          </div>
        ) : (
          proposals.map((p) => (
              <div key={p.id} onClick={() => router.push(`/chat-history/${p.id}`)} className="prop-row" data-status="draft" style={{ cursor: 'pointer' }}>
                <div className="proj-cell">
                  <div className="proj-icon" style={{background: '#eef2ff'}}>✨</div>
                  <div>
                    <div className="proj-name">{p.shortInfo.substring(0, 40) + (p.shortInfo.length > 40 ? '...' : '')}</div>
                    <div className="proj-cat">AI Generated Estimate</div>
                  </div>
                </div>
                <div>
                  <div className="client-name">{p.modules?.clientName || 'Unknown'}</div>
                  <div className="client-person">-</div>
                </div>
                <div className="status-dropdown-wrap" style={{position: 'relative'}}>
                  <span className="status-badge draft" style={{cursor: 'pointer'}}>
                    <svg width={11} height={11} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                    Draft
                  </span>
                </div>
                <div style={{textAlign: 'left', color: 'var(--muted)', fontSize: 13, fontWeight: 600}}>
                  -
                </div>
                <div>
                  <div className="date-main">{new Date(p.createdAt).toLocaleDateString()}</div>
                </div>
                <div className="actions-cell" style={{position: 'relative', display: 'flex', alignItems: 'center', gap: '4px'}}>
                  {/* PDF download — only if proposal module was selected */}
                  {p.modules?.proposal && (
                    <button
                      onClick={(e) => handleDownloadPdf(e, p)}
                      disabled={pdfLoadingId === p.id}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: pdfLoadingId === p.id ? 'not-allowed' : 'pointer',
                        color: '#6366f1',
                        padding: '4px',
                        opacity: pdfLoadingId === p.id ? 0.5 : 1,
                        display: 'flex',
                        alignItems: 'center',
                      }}
                      title="Download PDF Proposal"
                    >
                      {pdfLoadingId === p.id ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ animation: 'spin 1s linear infinite' }}>
                          <circle cx="12" cy="12" r="10" strokeOpacity={0.3} />
                          <path d="M12 2a10 10 0 0 1 10 10" />
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="16" y1="13" x2="8" y2="13" />
                          <line x1="16" y1="17" x2="8" y2="17" />
                          <polyline points="10 9 9 9 8 9" />
                        </svg>
                      )}
                    </button>
                  )}
                  <button 
                    onClick={(e) => handleDelete(e, p.id)} 
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', padding: '4px' }}
                    title="Delete Proposal"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18"></path>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              </div>
          ))
        )}
      </div>
    </div>
  );
}
