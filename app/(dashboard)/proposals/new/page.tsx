"use client";

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';

interface Attachment {
  id: string;
  name: string;
  type: 'text' | 'image';
  content: string; // extracted text, or image data URL
  status: 'loading' | 'ready' | 'error';
  error?: string;
}

export default function NewProposalPage() {
  const router = useRouter();
  const [prompt, setPrompt] = useState('');
  const [clientTier, setClientTier] = useState('Medium Ticket');
  const [devApproach, setDevApproach] = useState('Custom Code');
  const [pricingModel, setPricingModel] = useState('Fixed Per Project');
  const [templateType, setTemplateType] = useState('General Proposal');
  const [selectedModules, setSelectedModules] = useState<string[]>(['aiResponse', 'estimate']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isUploading = attachments.some(a => a.status === 'loading');

  const toggleModule = (mod: string) => {
    setSelectedModules(prev =>
      prev.includes(mod) ? prev.filter(m => m !== mod) : [...prev, mod]
    );
  };

  const handleFilesSelected = async (files: FileList | File[] | null) => {
    if (!files) return;
    const picked = Array.from(files as any) as File[];
    if (picked.length === 0) return;
    const token = localStorage.getItem('token');
    setError('');
    for (const file of picked) {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const isImg = file.type.startsWith('image/');
      setAttachments(prev => [...prev, { id, name: file.name, type: isImg ? 'image' : 'text', content: '', status: 'loading' }]);
      try {
        const fd = new FormData();
        fd.append('file', file);
        const res = await fetch('/api/parse-file', {
          method: 'POST',
          headers: { Authorization: token ? `Bearer ${token}` : '' },
          body: fd,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Upload failed');
        const content = data.isImage ? data.dataUrl : data.text;
        const type: 'text' | 'image' = data.isImage ? 'image' : 'text';
        if (!content) throw new Error('Empty file content');
        setAttachments(prev => prev.map(a => a.id === id ? { ...a, content, type, status: 'ready' } : a));
      } catch (e: any) {
        setAttachments(prev => prev.map(a => a.id === id ? { ...a, status: 'error', error: e?.message || 'Failed' } : a));
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    const files: File[] = [];
    for (const it of Array.from(items)) {
      if (it.kind === 'file' && it.type.startsWith('image/')) {
        const f = it.getAsFile();
        if (f) {
          const ext = (f.type.split('/')[1] || 'png').split('+')[0];
          files.push(new File([f], `pasted-${Date.now()}.${ext}`, { type: f.type }));
        }
      }
    }
    if (files.length > 0) {
      e.preventDefault();
      handleFilesSelected(files);
    }
  };

  const removeAttachment = (id: string) => setAttachments(prev => prev.filter(a => a.id !== id));

  const handleGenerate = async () => {
    const ready = attachments.filter(a => a.status === 'ready');
    if (!prompt.trim() && ready.length === 0) {
      setError('Please enter a project description or upload a file.');
      return;
    }
    if (attachments.some(a => a.status === 'loading')) {
      setError('Please wait for uploads to finish.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      // 1. Generate Estimate from AI
      const token = localStorage.getItem('token');
      const payloadAttachments = ready.map(a => ({ type: a.type, name: a.name, content: a.content }));
      const res = await fetch('/api/estimate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify({ prompt, clientTier, devApproach, pricingModel, selectedModules, attachments: payloadAttachments, templateType }),
      });
      const data = await res.json();

      if (!res.ok || !data.data) {
        throw new Error(data.error || 'Failed to generate estimate');
      }

      const estimate = data.data;

      const attachNote = ready.length > 0 ? `[Attached: ${ready.map(a => a.name).join(', ')}]` : '';
      const finalPrompt = prompt.trim()
        ? (attachNote ? `${prompt.trim()}\n\n${attachNote}` : prompt.trim())
        : (attachNote || '(Generated from uploaded file)');

      // 2. Save directly to DB
      const saveRes = await fetch('/api/proposals', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify({
          prompt: finalPrompt,
          shortInfo: estimate.shortInfo,
          expectedBudget: estimate.expectedBudget,
          timeline: estimate.timeline,
          clientTier,
          devApproach,
          pricingModel,
          templateType,
          modules: estimate
        })
      });

      const saveData = await saveRes.json();
      if (!saveRes.ok || !saveData.data) {
        throw new Error('Failed to save proposal');
      }

      // 3. Redirect to the chat history for this new proposal
      router.push(`/chat-history/${saveData.data.id}`);

    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
      setLoading(false);
    }
  };

  return (
    <div className="main page-dashboard" style={{ padding: '40px', maxWidth: '900px', margin: '0 auto', fontFamily: 'Inter, sans-serif' }}>
      
      {error && (
        <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '12px', borderRadius: '6px', marginBottom: '20px', fontSize: '14px' }}>
          {error}
        </div>
      )}

      <div style={{ marginBottom: '16px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#111827', margin: 0 }}>What are you working on today?</h1>
        <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '4px' }}>Paste client email, Upwork job, WhatsApp message, or project requirements...</p>
      </div>

      <div style={{ 
        border: '1.5px solid #6366f1', 
        borderRadius: '8px', 
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        marginBottom: '24px'
      }}>
        <textarea
          style={{ 
            width: '100%', 
            minHeight: '300px', 
            padding: '20px', 
            border: 'none', 
            borderRadius: '8px 8px 0 0', 
            fontSize: '14px', 
            lineHeight: '1.6', 
            fontFamily: 'inherit', 
            resize: 'vertical', 
            outline: 'none',
            color: '#374151'
          }}
          placeholder="Hi,&#10;&#10;Thanks for reaching out! We'd love to help you build your pet marketplace app for iOS and Android...&#10;&#10;(You can also attach or paste images, PDFs and docs.)"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onPaste={handlePaste}
          disabled={loading}
        />
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: '12px 20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <input
              type="file"
              ref={fileInputRef}
              multiple
              onChange={(e) => { handleFilesSelected(e.target.files); if (fileInputRef.current) fileInputRef.current.value = ''; }}
              style={{ display: 'none' }}
              accept="image/*,.pdf,.docx,.txt,.md,.csv"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={loading}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                background: '#fff',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '13px',
                fontWeight: 500,
                color: '#6b7280',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1
              }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
              </svg>
              {isUploading ? 'Uploading...' : 'Upload File'}
            </button>
            {attachments.map((a) => (
              <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '5px 8px 5px 6px', background: a.status === 'error' ? '#fef2f2' : '#f3f4f6', border: `1px solid ${a.status === 'error' ? '#fecaca' : '#e5e7eb'}`, borderRadius: '10px', fontSize: '13px', color: a.status === 'error' ? '#b91c1c' : '#374151' }} title={a.error || a.name}>
                {a.type === 'image' && a.status === 'ready'
                  ? <img src={a.content} alt={a.name} style={{ width: 22, height: 22, borderRadius: 4, objectFit: 'cover' }} />
                  : <span style={{ fontSize: 14 }}>{a.type === 'image' ? '🖼️' : '📎'}</span>}
                <span style={{ maxWidth: '160px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.name}</span>
                {a.status === 'loading' && <span style={{ fontSize: 11, color: '#6366f1' }}>…</span>}
                {a.status === 'error' && <span style={{ fontSize: 11 }}>!</span>}
                <button onClick={() => removeAttachment(a.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#9ca3af', display: 'flex' }} title="Remove">✕</button>
              </div>
            ))}
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '6px',
              padding: '8px 16px', 
              background: loading ? '#a5b4fc' : '#6366f1', 
              color: '#fff', 
              border: 'none', 
              borderRadius: '6px', 
              fontSize: '14px', 
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background 0.2s'
            }}
          >
            {loading ? (
              <span>Generating...</span>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </svg>
                Generate with AI
              </>
            )}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#111827', margin: 0 }}>What would you like AI to do?</h2>
        <button 
          onClick={() => {
            if (selectedModules.length === 4) {
              setSelectedModules([]);
            } else {
              setSelectedModules(['aiResponse', 'estimate', 'questions', 'proposal']);
            }
          }}
          style={{ background: 'none', border: 'none', color: '#6366f1', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
        >
          Select All
        </button>
      </div>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px' }}>
        {[
          { id: 'aiResponse', label: 'AI Response', icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13"></path><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          )},
          { id: 'estimate', label: 'Estimate', icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          )},
          { id: 'questions', label: 'Questions', icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
          )},
          { id: 'proposal', label: 'Proposal', icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
          )}
        ].map(mod => {
          const isActive = selectedModules.includes(mod.id);
          return (
            <label 
              key={mod.id} 
              style={{ 
                flex: 1,
                minWidth: '150px',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                cursor: 'pointer', 
                padding: '12px 16px', 
                borderRadius: '8px', 
                border: `1.5px solid ${isActive ? '#6366f1' : '#e5e7eb'}`, 
                background: isActive ? '#e0e7ff' : '#fff', 
                transition: 'all 0.2s' 
              }}
            >
              <input type="checkbox" checked={isActive} onChange={() => toggleModule(mod.id)} style={{ display: 'none' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: isActive ? '#4f46e5' : '#111827', fontWeight: 600, fontSize: '14px' }}>
                <div style={{ color: isActive ? '#6366f1' : '#6b7280', display: 'flex', alignItems: 'center' }}>
                  {mod.icon}
                </div>
                {mod.label}
              </div>
              <div>
                {isActive ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#6366f1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="9 12 11 14 15 10"></polyline>
                  </svg>
                ) : (
                  <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: '1.5px solid #d1d5db' }}></div>
                )}
              </div>
            </label>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', flexWrap: 'wrap' }}>
        {/* Client Budget Tier */}
        <div style={{ flex: 1, minWidth: '200px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#6b7280', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Client Budget Tier</label>
          <div style={{ position: 'relative' }}>
            <select
              value={clientTier}
              onChange={(e) => setClientTier(e.target.value)}
              disabled={loading}
              style={{
                width: '100%', padding: '11px 40px 11px 14px',
                borderRadius: '10px', border: '1.5px solid #e5e7eb',
                fontSize: '14px', fontWeight: 500, background: '#fff',
                outline: 'none', cursor: 'pointer', color: '#111827',
                fontFamily: 'inherit', appearance: 'none',
                WebkitAppearance: 'none', transition: 'border-color 0.15s, box-shadow 0.15s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              }}
              onFocus={e => { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)'; }}
              onBlur={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)'; }}
            >
              <option value="Low Ticket">Low Ticket Client</option>
              <option value="Medium Ticket">Medium Ticket Client</option>
              <option value="High Ticket">High Ticket Client</option>
            </select>
            <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#6b7280' }}>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
        </div>

        {/* Development Approach */}
        <div style={{ flex: 1, minWidth: '200px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#6b7280', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Development Approach</label>
          <div style={{ position: 'relative' }}>
            <select
              value={devApproach}
              onChange={(e) => setDevApproach(e.target.value)}
              disabled={loading}
              style={{
                width: '100%', padding: '11px 40px 11px 14px',
                borderRadius: '10px', border: '1.5px solid #e5e7eb',
                fontSize: '14px', fontWeight: 500, background: '#fff',
                outline: 'none', cursor: 'pointer', color: '#111827',
                fontFamily: 'inherit', appearance: 'none',
                WebkitAppearance: 'none', transition: 'border-color 0.15s, box-shadow 0.15s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              }}
              onFocus={e => { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)'; }}
              onBlur={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)'; }}
            >
              <option value="Custom Code">Custom Code</option>
              <option value="AI Coding (Vibe Coding)">AI Coding (Vibe Coding)</option>
            </select>
            <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#6b7280' }}>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
        </div>

        {/* Template Type */}
        <div style={{ flex: 1, minWidth: '200px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#6b7280', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Template Type</label>
          <div style={{ position: 'relative' }}>
            <select
              value={templateType}
              onChange={(e) => setTemplateType(e.target.value)}
              disabled={loading}
              style={{
                width: '100%', padding: '11px 40px 11px 14px',
                borderRadius: '10px', border: '1.5px solid #e5e7eb',
                fontSize: '14px', fontWeight: 500, background: '#fff',
                outline: 'none', cursor: 'pointer', color: '#111827',
                fontFamily: 'inherit', appearance: 'none',
                WebkitAppearance: 'none', transition: 'border-color 0.15s, box-shadow 0.15s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              }}
              onFocus={e => { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)'; }}
              onBlur={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)'; }}
            >
              <option value="General Proposal">General Proposal</option>
              <option value="Mobile App Proposal">Mobile App Proposal</option>
              <option value="Shopify Store Proposal">Shopify Store Proposal</option>
              <option value="Website Proposal">Website Proposal</option>
              <option value="SaaS Proposal">SaaS Proposal</option>
              <option value="Marketplace Proposal">Marketplace Proposal</option>
              <option value="AI Product Proposal">AI Product Proposal</option>
              <option value="Web App Proposal">Web App Proposal</option>
              <option value="UI/UX Design Proposal">UI/UX Design Proposal</option>
            </select>
            <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#6b7280' }}>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
        </div>

        {/* Pricing Model */}
        <div style={{ flex: 1, minWidth: '200px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#6b7280', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pricing Model</label>
          <div style={{ position: 'relative' }}>
            <select
              value={pricingModel}
              onChange={(e) => setPricingModel(e.target.value)}
              disabled={loading}
              style={{
                width: '100%', padding: '11px 40px 11px 14px',
                borderRadius: '10px', border: '1.5px solid #e5e7eb',
                fontSize: '14px', fontWeight: 500, background: '#fff',
                outline: 'none', cursor: 'pointer', color: '#111827',
                fontFamily: 'inherit', appearance: 'none',
                WebkitAppearance: 'none', transition: 'border-color 0.15s, box-shadow 0.15s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              }}
              onFocus={e => { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)'; }}
              onBlur={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)'; }}
            >
              <option value="Fixed Per Project">Fixed Per Project</option>
              <option value="Hourly Rate">Hourly Rate</option>
            </select>
            <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#6b7280' }}>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', color: '#9ca3af', fontSize: '12px', borderTop: '1px solid #f3f4f6', paddingTop: '16px' }}>
        AI can make mistakes. Please review the information before sharing.
      </div>
    </div>
  );
}
