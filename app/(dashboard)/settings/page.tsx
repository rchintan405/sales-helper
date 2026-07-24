"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { BaseDropdown } from '@/components/ui/BaseDropdown';

const CURRENCY_OPTIONS = [
  { value: 'USD', label: 'USD — US Dollar ($)' },
  { value: 'EUR', label: 'EUR — Euro (€)' },
  { value: 'GBP', label: 'GBP — British Pound (£)' },
  { value: 'INR', label: 'INR — Indian Rupee (₹)' },
  { value: 'AED', label: 'AED — UAE Dirham' },
  { value: 'CAD', label: 'CAD — Canadian Dollar' },
  { value: 'AUD', label: 'AUD — Australian Dollar' },
];

const EXPERIENCE_OPTIONS = [
  { value: '', label: 'Select experience level' },
  { value: '1-2', label: '1-2 years (Junior)' },
  { value: '3-5', label: '3-5 years (Mid-level)' },
  { value: '5-8', label: '5-8 years (Senior)' },
  { value: '8-12', label: '8-12 years (Expert)' },
  { value: '12+', label: '12+ years (Principal / Lead)' },
];

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [saveMsg, setSaveMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Company Profile
  const [companyName, setCompanyName] = useState('');
  const [website, setWebsite] = useState('');
  const [companyEmail, setCompanyEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [logoDisplayUrl, setLogoDisplayUrl] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#5B3DF5');
  const [userName, setUserName] = useState('');

  // Pricing & Technology
  const [currency, setCurrency] = useState('USD');


  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const token = localStorage.getItem('token');
      const userId = (() => { try { return JSON.parse(atob(token!.split('.')[1])).userId; } catch { return ''; } })();
      const res = await fetch('/api/settings', {
        headers: { 'Authorization': token ? `Bearer ${token}` : '' }
      });
      const json = await res.json();
      if (json.data) {
        setCompanyName(json.data.companyName || '');
        setWebsite(json.data.website || '');
        setCompanyEmail(json.data.companyEmail || '');
        setPhone(json.data.phone || '');
        const savedKey = json.data.logoUrl || '';
        setLogoUrl(savedKey);
        if (savedKey && userId && !savedKey.startsWith('http')) {
          setLogoDisplayUrl(`/api/logo?userId=${userId}&key=${encodeURIComponent(savedKey)}`);
        } else {
          setLogoDisplayUrl(savedKey);
        }
        setPrimaryColor(json.data.primaryColor || '#5B3DF5');
        setUserName(json.data.userName || '');
        setCurrency(json.data.currency || 'USD');

      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const showMsg = (type: 'success' | 'error', text: string) => {
    setSaveMsg({ type, text });
    setTimeout(() => setSaveMsg(null), 3500);
  };

  const handleSave = async (e: React.MouseEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 
          'Authorization': token ? `Bearer ${token}` : '',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          companyName, website, companyEmail, phone, logoUrl,
          primaryColor, userName,
          currency,
        })
      });
      if (res.ok) showMsg('success', 'Settings saved successfully!');
      else showMsg('error', 'Failed to save settings.');
    } catch {
      showMsg('error', 'Error saving settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingLogo(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const token = localStorage.getItem('token');
      const res = await fetch('/api/settings/upload', {
        method: 'POST',
        headers: { 'Authorization': token ? `Bearer ${token}` : '' },
        body: formData,
      });
      const json = await res.json();
      if (res.ok && json.data?.key) {
        setLogoUrl(json.data.key);
        setLogoDisplayUrl(json.data.url);
        showMsg('success', 'Logo uploaded! Remember to Save Changes.');
      } else {
        showMsg('error', 'Upload failed: ' + (json.error || 'Unknown error'));
      }
    } catch {
      showMsg('error', 'Upload error.');
    } finally {
      setUploadingLogo(false);
    }
  };

  const currencySymbols: Record<string, string> = { USD: '$', EUR: '€', GBP: '£', INR: '₹', AED: 'AED ', CAD: 'CA$', AUD: 'A$' };
  const sym = currencySymbols[currency] || '$';

  if (loading) return (
    <div className="main page-settings" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <div style={{ textAlign: 'center', color: '#6b7280' }}>
        <div style={{ width: 36, height: 36, border: '3px solid #e5e7eb', borderTopColor: '#5B3DF5', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 12px' }} />
        Loading settings...
      </div>
    </div>
  );

  const fieldStyle: React.CSSProperties = {
    width: '100%', padding: '10px 14px', borderRadius: 10,
    border: '1.5px solid #e5e7eb', fontSize: 14, fontWeight: 500,
    background: '#fff', outline: 'none', color: '#111827',
    fontFamily: 'inherit', transition: 'border-color 0.15s, box-shadow 0.15s',
    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: 12, fontWeight: 700, color: '#6b7280',
    marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em',
  };

  const cardStyle: React.CSSProperties = {
    background: '#fff', border: '1px solid #f0f0f5', borderRadius: 16,
    marginBottom: 20, overflow: 'visible',
    boxShadow: '0 2px 12px rgba(91,61,245,0.05)',
  };

  const cardHeadStyle: React.CSSProperties = {
    display: 'flex', alignItems: 'flex-start', gap: 14,
    padding: '20px 24px 16px', borderBottom: '1px solid #f5f5f8',
  };

  const cardIconStyle: React.CSSProperties = {
    width: 38, height: 38, borderRadius: 10,
    background: 'linear-gradient(135deg, #eeebff, #e8e0ff)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  };

  const saveBtnStyle: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', gap: 7,
    background: 'linear-gradient(135deg, #5b3df5, #7c5cfc)',
    color: '#fff', border: 'none', borderRadius: 10,
    padding: '10px 22px', fontSize: 14, fontWeight: 700,
    cursor: saving ? 'not-allowed' : 'pointer', fontFamily: 'inherit',
    boxShadow: '0 4px 14px rgba(91,61,245,0.25)', transition: 'all 0.15s',
    opacity: saving ? 0.75 : 1,
  };

  return (
    <div className="main page-settings">
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        .pp-fi:focus { border-color: #5b3df5 !important; box-shadow: 0 0 0 3px rgba(91,61,245,0.12) !important; }
        .pp-save:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(91,61,245,0.35) !important; }
        .pp-tech-row:hover .pp-del { opacity: 1 !important; }
        .pp-toast { position: fixed; bottom: 24px; right: 24px; padding: 14px 20px; border-radius: 12px; font-size: 14px; font-weight: 600; z-index: 9999; box-shadow: 0 8px 24px rgba(0,0,0,0.14); animation: slideUp 0.25s ease; display: flex; align-items: center; gap: 10px; }
        @keyframes slideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
      `}</style>

      {saveMsg && (
        <div className="pp-toast" style={{
          background: saveMsg.type === 'success' ? '#ecfdf5' : '#fef2f2',
          color: saveMsg.type === 'success' ? '#065f46' : '#b91c1c',
          border: `1px solid ${saveMsg.type === 'success' ? '#a7f3d0' : '#fecaca'}`,
        }}>
          {saveMsg.type === 'success' ? '✓' : '✕'} {saveMsg.text}
        </div>
      )}

      <div className="topbar">
        <div>
          <div className="page-title">Settings</div>
          <div className="page-sub">Manage your workspace, branding, and pricing configuration.</div>
        </div>
      </div>

      <div className="content">
        <div className="sections-wrap" style={{ maxWidth: 820 }}>

          {/* ── Company Profile ── */}
          <div style={cardStyle}>
            <div style={cardHeadStyle}>
              <div style={cardIconStyle}>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#5B3DF5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>Company Profile</div>
                <div style={{ fontSize: 13, color: '#6b7280', marginTop: 2 }}>This information will appear in your proposals.</div>
              </div>
            </div>
            <div style={{ padding: '20px 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
              {[
                { label: 'Company Name', value: companyName, onChange: setCompanyName, type: 'text', placeholder: 'Your company name' },
                { label: 'Website', value: website, onChange: setWebsite, type: 'url', placeholder: 'https://yourcompany.com' },
                { label: 'Email', value: companyEmail, onChange: setCompanyEmail, type: 'email', placeholder: 'hello@company.com' },
                { label: 'Phone', value: phone, onChange: setPhone, type: 'tel', placeholder: '+1 (555) 000-0000' },
                { label: 'Your Name', value: userName, onChange: setUserName, type: 'text', placeholder: 'Your full name' },
              ].map(f => (
                <div key={f.label}>
                  <label style={labelStyle}>{f.label}</label>
                  <input className="pp-fi" style={fieldStyle} type={f.type} value={f.value} onChange={e => f.onChange(e.target.value)} placeholder={f.placeholder} />
                </div>
              ))}
            </div>
            <div style={{ padding: '14px 24px', borderTop: '1px solid #f5f5f8' }}>
              <button className="pp-save" style={saveBtnStyle} onClick={handleSave} disabled={saving}>
                {saving ? 'Saving...' : '✓ Save Changes'}
              </button>
            </div>
          </div>

          {/* ── Branding ── */}
          <div style={cardStyle}>
            <div style={cardHeadStyle}>
              <div style={cardIconStyle}>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#5B3DF5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx={12} cy={12} r={10}/><circle cx={12} cy={12} r={6}/><circle cx={12} cy={12} r={2}/>
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>Branding</div>
                <div style={{ fontSize: 13, color: '#6b7280', marginTop: 2 }}>Customize your brand identity in proposals.</div>
              </div>
            </div>
            <div style={{ padding: '20px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div>
                <label style={labelStyle}>Company Logo</label>
                <label htmlFor="logoFile" style={{ cursor: 'pointer', height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px dashed #e5e7eb', borderRadius: 12, background: '#fafafa', transition: 'border-color 0.15s' }}>
                  {logoDisplayUrl ? (
                    <img src={logoDisplayUrl} alt="Logo" style={{ maxWidth: '100%', maxHeight: 100, objectFit: 'contain' }} />
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                      <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#5B3DF5" strokeWidth={2}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>{uploadingLogo ? 'Uploading...' : 'Upload Logo'}</div>
                      <div style={{ fontSize: 11, color: '#9ca3af' }}>PNG, JPG or SVG (max. 2MB)</div>
                    </div>
                  )}
                </label>
                <input type="file" id="logoFile" accept="image/*" style={{ display: 'none' }} onChange={handleLogoUpload} disabled={uploadingLogo} />
              </div>
              <div>
                <label style={labelStyle}>Primary Brand Color</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <input type="color" value={primaryColor} onChange={e => setPrimaryColor(e.target.value)} style={{ width: 52, height: 52, border: '2px solid #e5e7eb', borderRadius: 10, cursor: 'pointer', padding: 3, background: '#fff' }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: '#111827', marginBottom: 2 }}>{primaryColor}</div>
                    <div style={{ fontSize: 12, color: '#6b7280' }}>Used in your proposals</div>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ padding: '14px 24px', borderTop: '1px solid #f5f5f8' }}>
              <button className="pp-save" style={saveBtnStyle} onClick={handleSave} disabled={saving}>
                {saving ? 'Saving...' : '✓ Save Changes'}
              </button>
            </div>
          </div>

          {/* ── Pricing & Technology ── */}
          <div style={cardStyle}>
            <div style={cardHeadStyle}>
              <div style={cardIconStyle}>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#5B3DF5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <line x1={12} y1={1} x2={12} y2={23}/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>Pricing Configuration</div>
                <div style={{ fontSize: 13, color: '#6b7280', marginTop: 2 }}>
                  Set your base currency. The AI will dynamically calculate competitive estimates based on current market rates.
                </div>
              </div>
            </div>
            <div style={{ padding: '20px 24px' }}>

              {/* Global settings row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, marginBottom: 28 }}>
                <div>
                  <label style={{...labelStyle, display: 'flex', alignItems: 'center', gap: 6}}>
                    Currency
                    <div title="Applied to all AI estimates. The symbol will automatically be used in proposals." style={{ cursor: 'help', display: 'flex' }}>
                      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth={2}><circle cx={12} cy={12} r={10}/><line x1={12} y1={16} x2={12} y2={12}/><line x1={12} y1={8} x2={12.01} y2={8}/></svg>
                    </div>
                  </label>
                  <BaseDropdown
                    options={CURRENCY_OPTIONS}
                    value={currency}
                    onChange={setCurrency}
                  />
                </div>
              </div>

              {/* End of Global settings row */}
            </div>
            <div style={{ padding: '14px 24px', borderTop: '1px solid #f5f5f8', display: 'flex', alignItems: 'center', gap: 12 }}>
              <button className="pp-save" style={saveBtnStyle} onClick={handleSave} disabled={saving}>
                {saving ? (
                  <><span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} /> Saving...</>
                ) : '✓ Save Pricing Settings'}
              </button>
              <div style={{ fontSize: 12, color: '#9ca3af' }}>AI will use these settings on your next proposal generation.</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
