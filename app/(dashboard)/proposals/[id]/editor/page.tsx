"use client";
import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { getProposalTemplateById } from '@/lib/proposalTemplates';

async function downloadProposalPdf(proposalId: string, title: string) {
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
  a.download = `proposal-${title.substring(0, 40).toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

interface DocSection {
  title: string;
  body: string;
}

// Split the proposal markdown into `{ title, body }` blocks on every `## Heading`.
function splitMarkdownSections(md: string): DocSection[] {
  if (!md) return [];
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const sections: DocSection[] = [];
  let currentTitle = '';
  let buf: string[] = [];
  const flush = () => {
    if (currentTitle) sections.push({ title: currentTitle, body: buf.join('\n').trim() });
    buf = [];
  };
  for (const line of lines) {
    const h = line.match(/^##\s+(.+?)\s*$/);
    if (h) {
      flush();
      currentTitle = h[1].replace(/[*_`]/g, '').trim();
    } else if (currentTitle) {
      buf.push(line);
    }
  }
  flush();
  return sections;
}

// Pull "**Label:** value" pairs, a lone lead-bold line, and leftover prose out
// of the Cover Page section so it can be rendered as a hero + meta grid.
function parseCoverMeta(body: string): { pairs: { label: string; value: string }[]; leadBold: string; prose: string } {
  const lines = body.split('\n').map((l) => l.trim()).filter(Boolean);
  const pairs: { label: string; value: string }[] = [];
  let leadBold = '';
  const proseLines: string[] = [];
  for (const line of lines) {
    if (/^-{3,}$/.test(line)) continue;
    const kv = line.match(/^\*\*([^*:]+):\*\*\s*(.+)$/);
    if (kv) { pairs.push({ label: kv[1].trim(), value: kv[2].replace(/\*\*/g, '').trim() }); continue; }
    const boldOnly = line.match(/^\*\*([^*]+)\*\*$/);
    if (boldOnly && !leadBold) { leadBold = boldOnly[1].trim(); continue; }
    proseLines.push(line.replace(/\*\*/g, ''));
  }
  return { pairs, leadBold, prose: proseLines.join(' ') };
}

// Choose an icon + tint for a section based on its title, matching the
// design-system palette used across the app. Falls back to a rotating set.
const SECTION_ICON_RULES: { match: RegExp; icon: string; bg: string }[] = [
  { match: /executive summary|overview|objective/i, icon: '📊', bg: '#eff6ff' },
  { match: /scope|approach|solution/i, icon: '🎯', bg: '#f0fdf4' },
  { match: /feature|deliverable|module|capabilit/i, icon: '📦', bg: '#fff7ed' },
  { match: /timeline|milestone|schedule/i, icon: '📅', bg: '#ecfdf5' },
  { match: /invest|pricing|budget|cost/i, icon: '💲', bg: '#fffbeb' },
  { match: /terms|condition/i, icon: '📋', bg: '#f3f4f6' },
  { match: /design|ui\/ux|wireframe|prototype/i, icon: '🎨', bg: '#fdf2f8' },
  { match: /data|model|architecture|technical/i, icon: '🧠', bg: '#eeeeff' },
  { match: /role|flow|user/i, icon: '👥', bg: '#f5f3ff' },
  { match: /marketplace|vendor|booking/i, icon: '🏪', bg: '#f0fdf4' },
  { match: /ai|automation|machine learning/i, icon: '✨', bg: '#faf5ff' },
];
const FALLBACK_ICON_PALETTE = [
  { icon: '✦', bg: '#eff6ff' }, { icon: '✦', bg: '#f0fdf4' },
  { icon: '✦', bg: '#fff7ed' }, { icon: '✦', bg: '#fdf2f8' }, { icon: '✦', bg: '#eeeeff' },
];
function getSectionStyle(title: string, fallbackIndex: number) {
  const found = SECTION_ICON_RULES.find((r) => r.match.test(title));
  if (found) return { icon: found.icon, bg: found.bg };
  return FALLBACK_ICON_PALETTE[fallbackIndex % FALLBACK_ICON_PALETTE.length];
}

// Recursively pull plain text out of rendered React children (for detecting
// "Total" rows in pricing tables so they can be highlighted).
function reactNodeText(node: any): string {
  if (node == null) return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(reactNodeText).join('');
  if (node.props && node.props.children !== undefined) return reactNodeText(node.props.children);
  return '';
}

const proseComponents: any = {
  tr: ({ children, ...props }: any) => {
    const cells = React.Children.toArray(children);
    const firstText = cells[0] ? reactNodeText((cells[0] as any).props?.children) : '';
    const isTotal = /total/i.test(firstText);
    return <tr className={isTotal ? 'pe-total-row' : undefined} {...props}>{children}</tr>;
  },
};

const styles = `
  .page-proposal-editor { --pe-purple: #5b3df5; --pe-purple-dark: #4a2fd4; --pe-purple-50: #f5f3ff; --pe-purple-100: #ede9fe; --pe-border-p: #ddd6fe; --pe-ink: #111827; --pe-body: #374151; --pe-muted: #6b7280; --pe-faint: #9ca3af; --pe-border: #e5e7eb; --pe-bg: #f9fafb; }
  .page-proposal-editor ::-webkit-scrollbar { width: 6px; height: 6px; }
  .page-proposal-editor ::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 10px; }
  .page-proposal-editor ::-webkit-scrollbar-track { background: transparent; }

  .pe-header { flex-shrink: 0; background: #fff; border-bottom: 1px solid var(--pe-border); padding: 14px 24px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
  .pe-back { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 600; color: var(--pe-muted); text-decoration: none; margin-bottom: 6px; }
  .pe-back:hover { color: var(--pe-purple); }
  .pe-title-row { display: flex; align-items: center; gap: 10px; }
  .pe-title { font-size: 18px; font-weight: 800; color: var(--pe-ink); letter-spacing: -0.3px; }
  .pe-badge { font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 999px; background: #ecfdf5; color: #047857; }
  .pe-sub { font-size: 13px; color: var(--pe-muted); margin-top: 3px; }
  .pe-actions { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
  .pe-btn { display: inline-flex; align-items: center; gap: 7px; font-size: 13.5px; font-weight: 600; font-family: inherit; border-radius: 9px; padding: 9px 16px; cursor: pointer; transition: all .15s; border: 1px solid var(--pe-border); background: #fff; color: var(--pe-ink); }
  .pe-btn:hover:not(:disabled) { border-color: var(--pe-purple); color: var(--pe-purple); }
  .pe-btn.primary { background: var(--pe-purple); border-color: var(--pe-purple); color: #fff; box-shadow: 0 2px 8px rgba(91,61,245,0.3); }
  .pe-btn.primary:hover:not(:disabled) { background: var(--pe-purple-dark); color: #fff; }
  .pe-btn:disabled { opacity: 0.55; cursor: not-allowed; }
  .pe-saved { font-size: 12.5px; color: #059669; font-weight: 600; }

  .pe-body { flex: 1; display: grid; grid-template-columns: 280px 1fr; overflow: hidden; }
  .pe-side { border-right: 1px solid var(--pe-border); background: #fcfcfd; overflow-y: auto; padding: 20px 14px; }
  .pe-side-title { font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--pe-faint); padding: 0 8px 10px; }
  .pe-sec { display: flex; align-items: center; gap: 10px; width: 100%; text-align: left; border: 1px solid transparent; background: transparent; border-radius: 10px; padding: 9px 10px; font-size: 13.5px; font-weight: 600; color: var(--pe-body); cursor: pointer; font-family: inherit; transition: all .15s; }
  .pe-sec:hover { background: #fff; border-color: var(--pe-border); }
  .pe-sec.active { background: var(--pe-purple-50); border-color: var(--pe-border-p); color: var(--pe-purple); }
  .pe-sec-icon { width: 26px; height: 26px; border-radius: 7px; display: flex; align-items: center; justify-content: center; font-size: 13px; flex-shrink: 0; }

  .pe-main { display: flex; flex-direction: column; overflow: hidden; background: var(--pe-bg); }
  .pe-tabs { flex-shrink: 0; display: flex; gap: 4px; padding: 12px 24px 0; background: #fff; border-bottom: 1px solid var(--pe-border); }
  .pe-tab { position: relative; border: none; background: transparent; font-family: inherit; font-size: 14px; font-weight: 650; color: var(--pe-muted); padding: 10px 6px 14px; cursor: pointer; }
  .pe-tab.active { color: var(--pe-purple); }
  .pe-tab.active::after { content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: var(--pe-purple); border-radius: 2px; }
  .pe-scroll { flex: 1; overflow-y: auto; padding: 28px; }

  /* ── Document card ── */
  .pe-doc { max-width: 780px; margin: 0 auto; background: #fff; border-radius: 14px; box-shadow: 0 4px 32px rgba(0,0,0,0.08), 0 1px 8px rgba(0,0,0,0.04); overflow: hidden; }

  .pe-doc-top { display: flex; align-items: center; justify-content: space-between; padding: 20px 32px 16px; border-bottom: 1px solid var(--pe-border); }
  .pe-doc-logo { display: flex; align-items: center; gap: 10px; }
  .pe-doc-logo-icon { width: 32px; height: 32px; background: var(--pe-purple); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 900; font-size: 13px; flex-shrink: 0; }
  .pe-doc-logo-text { font-size: 12px; font-weight: 800; color: var(--pe-ink); letter-spacing: 0.06em; text-transform: uppercase; }
  .pe-doc-logo-text span { display: block; font-size: 10px; font-weight: 600; color: var(--pe-faint); letter-spacing: 0.08em; text-transform: uppercase; margin-top: 1px; }
  .pe-doc-num { text-align: right; font-size: 12px; color: var(--pe-muted); line-height: 1.6; }
  .pe-doc-num strong { color: var(--pe-ink); font-weight: 700; }

  /* ── Hero cover ── */
  .pe-doc-cover { background: linear-gradient(135deg, #3730d4 0%, #5b3df5 45%, #7c3aed 100%); padding: 40px 36px; display: grid; grid-template-columns: 1fr auto; gap: 24px; align-items: center; position: relative; overflow: hidden; }
  .pe-doc-cover::before { content: ''; position: absolute; top: -60px; right: -60px; width: 260px; height: 260px; background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%); pointer-events: none; }
  .pe-cover-text { z-index: 1; }
  .pe-cover-badge { display: inline-flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.25); border-radius: 20px; padding: 4px 12px; font-size: 11px; font-weight: 700; color: rgba(255,255,255,0.92); margin-bottom: 16px; letter-spacing: 0.03em; }
  .pe-cover-title { font-size: 28px; font-weight: 900; color: #fff; line-height: 1.15; letter-spacing: -0.6px; margin-bottom: 12px; }
  .pe-cover-divider { width: 36px; height: 3px; background: rgba(255,255,255,0.4); border-radius: 2px; margin-bottom: 12px; }
  .pe-cover-sub { font-size: 14px; color: rgba(255,255,255,0.78); line-height: 1.6; max-width: 380px; }
  .pe-cover-device { width: 140px; flex-shrink: 0; z-index: 1; }

  .pe-phone-mock { width: 114px; height: 210px; background: #1a1a2e; border-radius: 22px; border: 3px solid rgba(255,255,255,0.15); position: relative; box-shadow: 0 16px 44px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1); margin: 0 auto; overflow: hidden; }
  .pe-phone-notch { width: 42px; height: 7px; background: #0d0d1a; border-radius: 0 0 8px 8px; position: absolute; top: 0; left: 50%; transform: translateX(-50%); }
  .pe-phone-screen { position: absolute; inset: 10px 7px 7px; background: linear-gradient(160deg, #2d1b69 0%, #1a1040 100%); border-radius: 14px; overflow: hidden; display: flex; flex-direction: column; }
  .pe-phone-screen-header { padding: 7px 9px 5px; }
  .pe-phone-screen-logo { font-size: 7px; font-weight: 800; color: rgba(255,255,255,0.9); }
  .pe-phone-screen-sub { font-size: 5.5px; color: rgba(255,255,255,0.5); }
  .pe-phone-chart { flex: 1; padding: 5px 7px; display: flex; flex-direction: column; gap: 3px; }
  .pe-phone-bar { height: 5px; background: rgba(255,255,255,0.15); border-radius: 3px; }
  .pe-phone-bar.accent { background: var(--pe-purple-50); width: 70%; }
  .pe-phone-bar.short { width: 50%; }
  .pe-phone-bar.med { width: 82%; }
  .pe-phone-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 3px; padding: 5px 7px; }
  .pe-phone-stat { background: rgba(255,255,255,0.08); border-radius: 5px; padding: 4px 5px; }
  .pe-phone-stat-val { font-size: 7.5px; font-weight: 800; color: #fff; }
  .pe-phone-stat-lab { font-size: 5px; color: rgba(255,255,255,0.5); }

  /* ── Meta grid (Cover Page label/value pairs) ── */
  .pe-doc-meta-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px 24px; padding: 22px 32px; border-bottom: 1px solid var(--pe-border); }
  .pe-doc-meta-label { font-size: 10.5px; font-weight: 700; color: var(--pe-muted); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 5px; }
  .pe-doc-meta-value { font-size: 13.5px; font-weight: 600; color: var(--pe-ink); line-height: 1.5; }

  /* ── Section blocks ── */
  .pe-doc-section { padding: 24px 32px; border-bottom: 1px solid var(--pe-border); }
  .pe-doc-section:last-child { border-bottom: none; }
  .pe-doc-section-header { display: flex; align-items: center; gap: 11px; margin-bottom: 14px; }
  .pe-doc-section-icon { width: 34px; height: 34px; border-radius: 9px; display: flex; align-items: center; justify-content: center; font-size: 15px; flex-shrink: 0; }
  .pe-doc-section-title { font-size: 15.5px; font-weight: 800; color: var(--pe-purple); letter-spacing: -0.2px; }
  .pe-doc-section-text { font-size: 13.5px; color: var(--pe-muted); line-height: 1.75; }
  .pe-doc-section-text p { margin: 0 0 10px; }
  .pe-doc-section-text p:last-child { margin-bottom: 0; }
  .pe-doc-section-text strong { color: var(--pe-ink); font-weight: 650; }
  .pe-doc-section-text ul { margin: 10px 0 0; padding-left: 1.3em; }
  .pe-doc-section-text ul li { margin-bottom: 7px; }
  .pe-doc-section-text blockquote { background: var(--pe-purple-50); border-left: 3px solid var(--pe-purple); border-radius: 0 8px 8px 0; padding: 12px 16px; margin: 12px 0 0; font-size: 13px; color: var(--pe-body); }
  .pe-doc-section-text blockquote p { margin: 0; }
  .pe-doc-section-text table { width: 100%; border-collapse: collapse; margin-top: 14px; font-size: 13px; }
  .pe-doc-section-text th { padding: 8px 12px; font-weight: 700; color: var(--pe-ink); border-bottom: 2px solid var(--pe-border); text-align: left; }
  .pe-doc-section-text th:last-child, .pe-doc-section-text td:last-child { text-align: right; }
  .pe-doc-section-text td { padding: 10px 12px; border-bottom: 1px solid var(--pe-border); color: var(--pe-muted); font-weight: 600; }
  .pe-doc-section-text tr.pe-total-row td, .pe-doc-section-text tr.pe-total-row th { background: var(--pe-purple-50); color: var(--pe-purple); font-weight: 800; font-size: 14px; border-bottom: none; }
  .pe-doc-section-text ol { list-style: none; margin: 10px 0 0; padding: 0; counter-reset: peol; }
  .pe-doc-section-text ol li { counter-increment: peol; position: relative; padding-left: 30px; margin-bottom: 10px; }
  .pe-doc-section-text ol li::before { content: counter(peol); position: absolute; left: 0; top: 0; width: 20px; height: 20px; border-radius: 50%; background: var(--pe-purple-50); border: 1px solid var(--pe-border-p); color: var(--pe-purple); font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; }

  .pe-textarea { width: 100%; max-width: 900px; margin: 0 auto; display: block; min-height: calc(100vh - 240px); border: 1px solid var(--pe-border); border-radius: 14px; background: #fff; padding: 24px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13.5px; line-height: 1.7; color: var(--pe-ink); resize: vertical; outline: none; box-shadow: 0 1px 3px rgba(17,24,39,0.04); }
  .pe-textarea:focus { border-color: var(--pe-purple); box-shadow: 0 0 0 3px rgba(91,61,245,0.1); }

  .pe-center { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; }
  .pe-spinner { width: 40px; height: 40px; border: 3px solid var(--pe-purple-100); border-top-color: var(--pe-purple); border-radius: 50%; animation: peSpin .8s linear infinite; }
  @keyframes peSpin { to { transform: rotate(360deg); } }
  .pe-center-title { font-size: 16px; font-weight: 700; color: var(--pe-ink); }
  .pe-center-sub { font-size: 13.5px; color: var(--pe-muted); }
  .pe-err { font-size: 13px; color: #dc2626; }

  @media (max-width: 900px) {
    .pe-body { grid-template-columns: 1fr; }
    .pe-side { display: none; }
    .pe-doc { border-radius: 0; }
    .pe-header { flex-wrap: wrap; }
    .pe-doc-cover { grid-template-columns: 1fr; padding: 30px 20px; }
    .pe-cover-device { display: none; }
    .pe-doc-meta-grid { grid-template-columns: 1fr; padding: 18px 20px; }
    .pe-doc-section { padding: 20px; }
    .pe-doc-top { padding: 16px 20px; }
  }
`;

export default function ProposalEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [proposalId, setProposalId] = useState('');
  const [proposal, setProposal] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');

  const [markdown, setMarkdown] = useState('');
  const [templateId, setTemplateId] = useState<string | undefined>(undefined);
  const [tab, setTab] = useState<'preview' | 'raw'>('preview');
  const [activeSection, setActiveSection] = useState(0);
  const [saving, setSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const startedGenRef = useRef(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const templateParam = searchParams.get('template') || undefined;
  const template = getProposalTemplateById(templateId || templateParam || '');
  const sections = useMemo(() => splitMarkdownSections(markdown), [markdown]);

  // Load the proposal, then generate if a ?template= param was passed.
  useEffect(() => {
    let cancelled = false;
    params.then(async ({ id }) => {
      setProposalId(id);
      const token = localStorage.getItem('token');
      const authHeaders = { Authorization: token ? `Bearer ${token}` : '' };

      let data: any = null;
      try {
        const res = await fetch(`/api/proposals/${id}`, { headers: authHeaders });
        const json = await res.json();
        data = json.data;
      } catch {
        if (!cancelled) { setError('Failed to load proposal'); setLoading(false); }
        return;
      }
      if (cancelled) return;
      if (!data) { setError('Proposal not found'); setLoading(false); return; }

      setProposal(data);
      const mods = data.modules || {};
      setLoading(false);

      // Generate on arrival when a template was chosen and either no proposal
      // exists yet or the user explicitly requested this template.
      const wantGenerate = templateParam && !startedGenRef.current;
      if (wantGenerate) {
        startedGenRef.current = true;
        const tpl = getProposalTemplateById(templateParam!);
        if (!tpl) { setError('Unknown template'); return; }
        setTemplateId(tpl.id);
        setGenerating(true);
        try {
          const res = await fetch(`/api/proposals/${id}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...authHeaders },
            body: JSON.stringify({
              message: `Generate the complete "${tpl.name}" for this project.`,
              selectedModules: ['proposal'],
              proposalTemplate: { name: tpl.name, sections: tpl.sections },
              proposalTemplateId: tpl.id,
            }),
          });
          const json = await res.json();
          if (!res.ok || !json.data) throw new Error(json.error || 'Generation failed');
          if (cancelled) return;
          setProposal(json.data);
          setMarkdown((json.data.modules?.proposal) || '');
          setTemplateId(json.data.modules?.proposalTemplateId || tpl.id);
          // Strip the query param so a refresh won't regenerate.
          router.replace(`/proposals/${id}/editor`);
        } catch (e: any) {
          if (!cancelled) setError(e?.message || 'Failed to generate proposal');
        } finally {
          if (!cancelled) setGenerating(false);
        }
      } else {
        setMarkdown(mods.proposal || '');
        setTemplateId(mods.proposalTemplateId);
      }
    });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const handleSave = async () => {
    if (!proposalId) return;
    setSaving(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const mergedModules = { ...(proposal?.modules || {}), proposal: markdown };
      const res = await fetch(`/api/proposals/${proposalId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: token ? `Bearer ${token}` : '' },
        body: JSON.stringify({ modules: mergedModules }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Save failed');
      setProposal((p: any) => ({ ...p, modules: mergedModules }));
      setJustSaved(true);
      setTimeout(() => setJustSaved(false), 2500);
    } catch (e: any) {
      setError(e?.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const [pdfLoading, setPdfLoading] = useState(false);
  const handleDownloadPdf = async () => {
    if (!proposal) return;
    setPdfLoading(true);
    setError('');
    try {
      await downloadProposalPdf(proposalId, proposal.shortInfo || 'proposal');
    } catch (e: any) {
      setError(e?.message || 'Failed to generate PDF');
    } finally {
      setPdfLoading(false);
    }
  };

  const scrollToSection = (idx: number) => {
    setActiveSection(idx);
    setTab('preview');
    // The preview may still be mounting (when switching from Raw Content), so
    // retry a few frames until the matching section block exists, then scroll.
    let tries = 0;
    const tryScroll = () => {
      const target = previewRef.current?.querySelector(`[data-section-index="${idx}"]`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (tries++ < 20) {
        requestAnimationFrame(tryScroll);
      }
    };
    requestAnimationFrame(tryScroll);
  };

  if (loading) {
    return (
      <div className="main page-proposal-editor" style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <style>{styles}</style>
        <div className="pe-center"><div className="pe-spinner" /><div className="pe-center-sub">Loading…</div></div>
      </div>
    );
  }

  return (
    <div className="main page-proposal-editor" style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <style>{styles}</style>

      {/* Header */}
      <div className="pe-header">
        <div>
          <Link href={`/chat-history/${proposalId}`} className="pe-back">
            <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
            Back to conversation
          </Link>
          <div className="pe-title-row">
            <span className="pe-title">{template ? template.name : (proposal?.shortInfo || 'Proposal')}</span>
            {markdown && <span className="pe-badge">Draft</span>}
          </div>
          <div className="pe-sub">{proposal?.shortInfo || 'Project Proposal'}</div>
        </div>
        <div className="pe-actions">
          {justSaved && <span className="pe-saved">✓ Saved</span>}
          {error && <span className="pe-err">{error}</span>}
          <button className="pe-btn" onClick={handleDownloadPdf} disabled={pdfLoading || generating || !markdown}>
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
            {pdfLoading ? 'Generating…' : 'Download PDF'}
          </button>
          <button className="pe-btn primary" onClick={handleSave} disabled={saving || generating || !markdown}>
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" /><polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" /></svg>
            {saving ? 'Saving…' : 'Save'}
          </button>
        </div>
      </div>

      {generating ? (
        <div className="pe-center">
          <div className="pe-spinner" />
          <div className="pe-center-title">Generating your proposal…</div>
          <div className="pe-center-sub">{template ? `Building the ${template.name} with ${template.sections.length} sections` : 'This can take up to a minute'}</div>
        </div>
      ) : !markdown ? (
        <div className="pe-center">
          <div className="pe-center-title">No proposal yet</div>
          <div className="pe-center-sub">Go back and choose a template to generate one.</div>
          <Link href={`/chat-history/${proposalId}`} className="pe-btn primary" style={{ textDecoration: 'none' }}>Back to conversation</Link>
        </div>
      ) : (
        <div className="pe-body">
          {/* Section nav */}
          <div className="pe-side">
            <div className="pe-side-title">{sections.length} Sections</div>
            {sections.map((s, i) => {
              const style = i === 0
                ? { icon: template?.emoji || '📄', bg: template?.iconBg || '#eeeeff' }
                : getSectionStyle(s.title, i - 1);
              return (
                <button key={i} className={`pe-sec${activeSection === i ? ' active' : ''}`} onClick={() => scrollToSection(i)}>
                  <span className="pe-sec-icon" style={{ background: style.bg }}>{style.icon}</span>
                  {s.title}
                </button>
              );
            })}
          </div>

          {/* Preview / Raw editor */}
          <div className="pe-main">
            <div className="pe-tabs">
              <button className={`pe-tab${tab === 'preview' ? ' active' : ''}`} onClick={() => setTab('preview')}>Preview</button>
              <button className={`pe-tab${tab === 'raw' ? ' active' : ''}`} onClick={() => setTab('raw')}>Raw Content</button>
            </div>
            <div className="pe-scroll">
              {tab === 'preview' ? (
                <div className="pe-doc" ref={previewRef}>
                  <div className="pe-doc-top">
                    <div className="pe-doc-logo">
                      <div className="pe-doc-logo-icon">{(proposal?.shortInfo || 'P').trim().charAt(0).toUpperCase()}</div>
                      <div className="pe-doc-logo-text">
                        PROPOSAL
                        <span>{template ? template.name.toUpperCase() : 'DOCUMENT'}</span>
                      </div>
                    </div>
                    <div className="pe-doc-num">
                      <strong>{proposal?.shortInfo || 'Untitled Proposal'}</strong><br />
                      {proposal?.createdAt ? new Date(proposal.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : ''}
                    </div>
                  </div>

                  {sections.map((sec, i) => {
                    if (i === 0) {
                      const meta = parseCoverMeta(sec.body);
                      const badgeIcon = template?.emoji || '📄';
                      const badgeLabel = template?.name || sec.title;
                      const subtitle = meta.leadBold || meta.prose || '';
                      return (
                        <React.Fragment key={i}>
                          <div className="pe-doc-cover" data-section-index={i}>
                            <div className="pe-cover-text">
                              <div className="pe-cover-badge">{badgeIcon} {badgeLabel}</div>
                              <div className="pe-cover-title">{proposal?.shortInfo || 'Project Proposal'}</div>
                              <div className="pe-cover-divider" />
                              {subtitle && <div className="pe-cover-sub">{subtitle}</div>}
                            </div>
                            <div className="pe-cover-device">
                              <div className="pe-phone-mock">
                                <div className="pe-phone-notch" />
                                <div className="pe-phone-screen">
                                  <div className="pe-phone-screen-header">
                                    <div className="pe-phone-screen-logo">ProposalPilot</div>
                                    <div className="pe-phone-screen-sub">Overview</div>
                                  </div>
                                  <div className="pe-phone-chart">
                                    <div className="pe-phone-bar med" />
                                    <div className="pe-phone-bar accent" />
                                    <div className="pe-phone-bar short" />
                                    <div className="pe-phone-bar med" />
                                  </div>
                                  <div className="pe-phone-stats">
                                    <div className="pe-phone-stat">
                                      <div className="pe-phone-stat-val">{(proposal?.clientTier || 'Client').split(' ')[0]}</div>
                                      <div className="pe-phone-stat-lab">Tier</div>
                                    </div>
                                    <div className="pe-phone-stat">
                                      <div className="pe-phone-stat-val">{proposal?.devApproach?.includes('AI') ? 'AI' : 'Custom'}</div>
                                      <div className="pe-phone-stat-lab">Build</div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          {meta.pairs.length > 0 && (
                            <div className="pe-doc-meta-grid">
                              {meta.pairs.map((p, pi) => (
                                <div key={pi}>
                                  <div className="pe-doc-meta-label">{p.label}</div>
                                  <div className="pe-doc-meta-value">{p.value}</div>
                                </div>
                              ))}
                            </div>
                          )}
                        </React.Fragment>
                      );
                    }
                    const style = getSectionStyle(sec.title, i - 1);
                    return (
                      <div className="pe-doc-section" data-section-index={i} key={i}>
                        <div className="pe-doc-section-header">
                          <div className="pe-doc-section-icon" style={{ background: style.bg }}>{style.icon}</div>
                          <div className="pe-doc-section-title">{sec.title}</div>
                        </div>
                        <div className="pe-doc-section-text">
                          <ReactMarkdown components={proseComponents}>{sec.body}</ReactMarkdown>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <textarea
                  className="pe-textarea"
                  value={markdown}
                  onChange={(e) => setMarkdown(e.target.value)}
                  spellCheck={false}
                  placeholder="Proposal markdown…"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
