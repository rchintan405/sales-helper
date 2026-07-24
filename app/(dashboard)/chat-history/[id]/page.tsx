"use client";
import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { PROPOSAL_TEMPLATES } from '@/lib/proposalTemplates';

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

const styles = `
  .page-chat-history { --pp-purple: #5b3df5; --pp-purple-dark: #4a2fd4; --pp-purple-50: #f5f3ff; --pp-purple-100: #ede9fe; --pp-purple-border: #ddd6fe; --pp-ink: #111827; --pp-body: #374151; --pp-muted: #6b7280; --pp-faint: #9ca3af; --pp-border: #e5e7eb; --pp-bg: #f9fafb; }

  /* Globals give .page-chat-history width:100vw, but .main also carries the
     256px sidebar margin — subtract it so the page doesn't overflow right. */
  .page-chat-history.main { width: calc(100vw - var(--sidebar-w, 256px)) !important; }

  .page-chat-history ::-webkit-scrollbar { width: 6px; height: 6px; }
  .page-chat-history ::-webkit-scrollbar-track { background: transparent; }
  .page-chat-history ::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 10px; }
  .page-chat-history ::-webkit-scrollbar-thumb:hover { background: #9ca3af; }

  /* ── Topbar ── */
  .pp-topbar { flex-shrink: 0; height: 64px; background: rgba(255,255,255,0.92); backdrop-filter: blur(10px); border-bottom: 1px solid var(--pp-border); display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 0 24px; z-index: 30; }
  .pp-topbar-left { display: flex; align-items: center; gap: 14px; min-width: 0; }
  .pp-back { width: 34px; height: 34px; flex-shrink: 0; border: 1px solid var(--pp-border); border-radius: 9px; background: #fff; color: var(--pp-muted); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all .15s; text-decoration: none; }
  .pp-back:hover { border-color: var(--pp-purple); color: var(--pp-purple); background: var(--pp-purple-50); }
  .pp-title-block { min-width: 0; }
  .pp-title { font-size: 15.5px; font-weight: 700; color: var(--pp-ink); letter-spacing: -0.2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 420px; }
  .pp-title-sub { font-size: 12.5px; color: var(--pp-muted); margin-top: 2px; display: flex; align-items: center; gap: 6px; }
  .pp-dot { width: 3px; height: 3px; border-radius: 50%; background: #d1d5db; }
  .pp-topbar-right { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
  .pp-chip { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; padding: 5px 11px; border-radius: 999px; background: var(--pp-bg); border: 1px solid var(--pp-border); color: #4b5563; white-space: nowrap; }
  .pp-chip svg { color: var(--pp-purple); }

  /* ── Mobile view switch ── */
  .pp-view-switch { display: none; flex-shrink: 0; gap: 4px; padding: 8px 16px; background: #fff; border-bottom: 1px solid var(--pp-border); }
  .pp-view-btn { flex: 1; padding: 8px 12px; border-radius: 9px; border: 1px solid transparent; background: transparent; font-size: 13px; font-weight: 650; font-family: inherit; color: var(--pp-muted); cursor: pointer; transition: all .15s; display: flex; align-items: center; justify-content: center; gap: 7px; }
  .pp-view-btn.active { background: var(--pp-purple-50); border-color: var(--pp-purple-border); color: var(--pp-purple); }

  /* ── Split layout ── */
  .pp-split { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); overflow: hidden; }
  .pp-left { display: flex; flex-direction: column; min-width: 0; background: #fff; border-right: 1px solid var(--pp-border); overflow: hidden; }
  .pp-chat-scroll { flex: 1; overflow-y: auto; padding: 26px 24px 10px; }
  .pp-chat-inner { max-width: 640px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px; }
  .pp-composer-area { flex-shrink: 0; padding: 10px 24px 12px; background: #fff; border-top: 1px solid #f3f4f6; }
  .pp-composer-inner { max-width: 640px; margin: 0 auto; }

  @keyframes ppRise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  .pp-msg { animation: ppRise .35s ease both; }

  /* User bubble */
  .pp-msg-user { align-self: flex-end; max-width: 86%; }
  .pp-bubble-user { padding: 12px 16px; background: linear-gradient(135deg, #6d4df7, var(--pp-purple-dark)); color: #fff; border-radius: 16px 16px 4px 16px; font-size: 14px; line-height: 1.65; white-space: pre-wrap; box-shadow: 0 2px 8px rgba(91,61,245,0.18); word-break: break-word; }

  /* Assistant entry (compact card that selects results on the right) */
  .pp-msg-ai { align-self: flex-start; width: 100%; display: flex; gap: 12px; }
  .pp-avatar { width: 32px; height: 32px; border-radius: 9px; background: linear-gradient(135deg, #6d4df7, var(--pp-purple-dark)); color: #fff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px; box-shadow: 0 2px 6px rgba(91,61,245,0.25); }
  .pp-ai-content { flex: 1; min-width: 0; }
  .pp-sender { display: flex; align-items: center; gap: 8px; margin-bottom: 7px; padding-top: 4px; }
  .pp-sender-name { font-size: 13px; font-weight: 700; color: var(--pp-ink); letter-spacing: -0.1px; }
  .pp-sender-badge { font-size: 9.5px; font-weight: 800; letter-spacing: 0.05em; color: var(--pp-purple); background: var(--pp-purple-100); border-radius: 4px; padding: 2px 5px; }
  .pp-ai-entry { border: 1px solid var(--pp-border); background: #fff; border-radius: 13px; padding: 13px 15px; cursor: pointer; transition: all .15s; }
  .pp-ai-entry:hover { border-color: var(--pp-purple-border); background: #fdfcff; }
  .pp-ai-entry.active { border-color: var(--pp-purple); box-shadow: 0 0 0 3px rgba(91,61,245,0.08); }
  .pp-ai-entry-text { font-size: 13.5px; color: var(--pp-body); line-height: 1.6; }
  .pp-mod-chips { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 10px; }
  .pp-mod-chip { font-size: 11px; font-weight: 650; padding: 4px 9px; border-radius: 999px; background: var(--pp-purple-50); color: var(--pp-purple); border: 1px solid var(--pp-purple-border); display: inline-flex; align-items: center; gap: 5px; }
  .pp-ai-entry-hint { display: flex; align-items: center; gap: 5px; margin-top: 10px; font-size: 11.5px; font-weight: 650; color: var(--pp-faint); }
  .pp-ai-entry.active .pp-ai-entry-hint { color: var(--pp-purple); }

  /* Typing indicator */
  .pp-typing { display: inline-flex; align-items: center; gap: 5px; padding: 12px 16px; background: #fff; border: 1px solid var(--pp-border); border-radius: 13px; }
  .pp-typing span { width: 7px; height: 7px; border-radius: 50%; background: var(--pp-purple); opacity: 0.4; animation: ppPulse 1.2s ease-in-out infinite; }
  .pp-typing span:nth-child(2) { animation-delay: 0.15s; }
  .pp-typing span:nth-child(3) { animation-delay: 0.3s; }
  @keyframes ppPulse { 0%, 60%, 100% { opacity: 0.35; transform: translateY(0); } 30% { opacity: 1; transform: translateY(-4px); } }

  /* ── Composer ── */
  .pp-composer { background: #fff; border: 1px solid var(--pp-border); border-radius: 16px; padding: 12px 14px 10px; box-shadow: 0 2px 12px rgba(17,24,39,0.05); transition: border-color .15s, box-shadow .15s; }
  .pp-composer:focus-within { border-color: var(--pp-purple); box-shadow: 0 0 0 3px rgba(91,61,245,0.1); }
  .pp-textarea { width: 100%; min-height: 40px; max-height: 160px; border: none; background: transparent; resize: none; outline: none; font-size: 14px; font-family: inherit; color: var(--pp-ink); line-height: 1.6; padding: 2px 4px; }
  .pp-textarea::placeholder { color: var(--pp-faint); }
  .pp-composer-bar { display: flex; justify-content: space-between; align-items: flex-end; gap: 10px; margin-top: 8px; }
  .pp-toggles { display: flex; gap: 5px; flex-wrap: wrap; }
  .pp-toggle { display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px; border-radius: 999px; font-size: 12px; font-weight: 600; font-family: inherit; cursor: pointer; transition: all .15s; background: var(--pp-bg); color: var(--pp-muted); border: 1px solid transparent; user-select: none; }
  .pp-toggle:hover { color: var(--pp-ink); background: #f3f4f6; }
  .pp-toggle.on { background: var(--pp-purple-50); color: var(--pp-purple); border-color: var(--pp-purple-border); }
  .pp-toggle-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; opacity: 0.35; transition: opacity .15s; }
  .pp-toggle.on .pp-toggle-dot { opacity: 1; }
  .pp-send { width: 34px; height: 34px; flex-shrink: 0; border-radius: 50%; border: none; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all .15s; background: var(--pp-purple); color: #fff; box-shadow: 0 2px 8px rgba(91,61,245,0.35); }
  .pp-send:hover:not(:disabled) { background: var(--pp-purple-dark); transform: translateY(-1px); }
  .pp-send:disabled { background: var(--pp-border); color: var(--pp-faint); cursor: default; box-shadow: none; }
  .pp-disclaimer { text-align: center; margin-top: 8px; font-size: 11px; color: var(--pp-faint); }

  /* Attachments */
  .pp-attach-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
  .pp-attach { display: inline-flex; align-items: center; gap: 7px; max-width: 220px; padding: 5px 8px 5px 6px; background: var(--pp-bg); border: 1px solid var(--pp-border); border-radius: 9px; font-size: 12.5px; color: var(--pp-body); }
  .pp-attach.err { background: #fef2f2; border-color: #fecaca; color: #b91c1c; }
  .pp-attach-thumb { width: 24px; height: 24px; border-radius: 5px; object-fit: cover; flex-shrink: 0; }
  .pp-attach-ic { width: 24px; height: 24px; border-radius: 5px; background: var(--pp-purple-50); color: var(--pp-purple); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .pp-attach-name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 500; }
  .pp-attach-spin { width: 12px; height: 12px; flex-shrink: 0; border: 2px solid var(--pp-purple-100); border-top-color: var(--pp-purple); border-radius: 50%; animation: ppSpin .7s linear infinite; }
  .pp-attach-badge { flex-shrink: 0; width: 15px; height: 15px; border-radius: 50%; background: #dc2626; color: #fff; font-size: 10px; font-weight: 800; display: flex; align-items: center; justify-content: center; }
  .pp-attach-x { flex-shrink: 0; width: 18px; height: 18px; border: none; background: transparent; color: currentColor; opacity: 0.5; cursor: pointer; display: flex; align-items: center; justify-content: center; border-radius: 4px; }
  .pp-attach-x:hover { opacity: 1; background: rgba(0,0,0,0.06); }
  .pp-attach-btn { width: 32px; height: 32px; flex-shrink: 0; border-radius: 8px; border: 1px solid transparent; background: var(--pp-bg); color: var(--pp-muted); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all .15s; }
  .pp-attach-btn:hover:not(:disabled) { color: var(--pp-purple); background: var(--pp-purple-50); border-color: var(--pp-purple-border); }
  .pp-attach-btn:disabled { opacity: 0.5; cursor: default; }

  /* ── Right panel (results) ── */
  .pp-right { min-width: 0; overflow-y: auto; background: #f8f9fc; padding: 24px 28px 48px; }
  .pp-right-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 16px; }
  .pp-right-title { display: flex; align-items: center; gap: 9px; font-size: 16.5px; font-weight: 800; color: var(--pp-ink); letter-spacing: -0.3px; }
  .pp-right-title svg { color: var(--pp-purple); flex-shrink: 0; }
  .pp-right-actions { display: flex; gap: 8px; }
  .pp-ghost-btn { display: inline-flex; align-items: center; gap: 6px; padding: 7px 13px; background: #fff; border: 1px solid var(--pp-border); border-radius: 9px; font-size: 12.5px; font-weight: 600; font-family: inherit; color: var(--pp-ink); cursor: pointer; transition: all .15s; white-space: nowrap; }
  .pp-ghost-btn:hover:not(:disabled) { border-color: var(--pp-purple); color: var(--pp-purple); }
  .pp-ghost-btn:disabled { opacity: 0.5; cursor: default; }

  .pp-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 18px; }
  .pp-tab { display: inline-flex; align-items: center; gap: 7px; padding: 10px 16px; border-radius: 11px; border: 1px solid var(--pp-border); background: #fff; font-size: 13px; font-weight: 650; font-family: inherit; color: var(--pp-muted); cursor: pointer; transition: all .15s; }
  .pp-tab:hover { border-color: var(--pp-purple-border); color: var(--pp-purple); }
  .pp-tab.active { background: var(--pp-purple); border-color: var(--pp-purple); color: #fff; box-shadow: 0 2px 10px rgba(91,61,245,0.3); }
  .pp-tab.generate { background: var(--pp-purple); border-color: var(--pp-purple); color: #fff; box-shadow: 0 2px 10px rgba(91,61,245,0.3); }
  .pp-tab.generate:hover { background: var(--pp-purple-dark); }
  .pp-tab:disabled { opacity: 0.6; cursor: default; }

  .pp-result-card { background: #fff; border: 1px solid var(--pp-border); border-radius: 16px; box-shadow: 0 1px 3px rgba(17,24,39,0.04); overflow: hidden; animation: ppRise .3s ease both; }
  .pp-result-head { display: flex; align-items: center; gap: 10px; padding: 15px 22px; border-bottom: 1px solid #f3f4f6; }
  .pp-result-title { font-size: 15px; font-weight: 750; color: var(--pp-ink); letter-spacing: -0.2px; }
  .pp-badge { font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 999px; }
  .pp-badge.green { background: #ecfdf5; color: #047857; }
  .pp-badge.blue { background: #eff6ff; color: #1d4ed8; }
  .pp-badge.amber { background: #fffbeb; color: #b45309; }
  .pp-result-head-actions { margin-left: auto; display: flex; gap: 8px; }
  .pp-result-body { padding: 20px 24px; }
  .pp-result-foot { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; padding: 14px 24px; border-top: 1px solid #f3f4f6; background: #fcfcfd; }
  .pp-btn-primary { display: inline-flex; align-items: center; gap: 8px; padding: 9px 18px; background: var(--pp-purple); color: #fff; border: none; border-radius: 9px; font-size: 13.5px; font-weight: 600; font-family: inherit; cursor: pointer; transition: all .15s; box-shadow: 0 1px 3px rgba(91,61,245,0.3); }
  .pp-btn-primary:hover:not(:disabled) { background: var(--pp-purple-dark); box-shadow: 0 3px 10px rgba(91,61,245,0.35); transform: translateY(-1px); }
  .pp-btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
  .pp-error { font-size: 12.5px; color: #dc2626; }

  /* Empty / loading right panel */
  .pp-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 80px 20px; text-align: center; }
  .pp-empty-icon { width: 52px; height: 52px; border-radius: 14px; background: var(--pp-purple-50); border: 1px solid var(--pp-purple-border); color: var(--pp-purple); display: flex; align-items: center; justify-content: center; }
  .pp-empty-title { font-size: 15px; font-weight: 700; color: var(--pp-ink); }
  .pp-empty-sub { font-size: 13px; color: var(--pp-muted); max-width: 300px; line-height: 1.6; }

  @keyframes ppShimmer { 0% { background-position: -400px 0; } 100% { background-position: 400px 0; } }
  .pp-skel { height: 14px; border-radius: 6px; background: linear-gradient(90deg, #eef0f4 25%, #f7f8fa 37%, #eef0f4 63%); background-size: 800px 100%; animation: ppShimmer 1.3s linear infinite; margin-bottom: 12px; }

  /* Markdown prose */
  .pp-prose { font-size: 14.5px; color: var(--pp-body); line-height: 1.7; }
  .pp-prose p { margin: 0 0 1em; }
  .pp-prose p:last-child { margin-bottom: 0; }
  .pp-prose ul, .pp-prose ol { margin: 0 0 1em; padding-left: 1.4em; }
  .pp-prose ul { list-style-type: disc; }
  .pp-prose ol { list-style-type: decimal; }
  .pp-prose li { margin-bottom: 0.45em; }
  .pp-prose strong { font-weight: 650; color: var(--pp-ink); }
  .pp-prose a { color: var(--pp-purple); text-decoration: underline; text-underline-offset: 2px; }
  .pp-prose h1, .pp-prose h2, .pp-prose h3, .pp-prose h4 { color: var(--pp-ink); font-weight: 700; letter-spacing: -0.2px; margin: 1.4em 0 0.6em; line-height: 1.35; }
  .pp-prose h1 { font-size: 20px; } .pp-prose h2 { font-size: 17.5px; } .pp-prose h3 { font-size: 15.5px; } .pp-prose h4 { font-size: 14.5px; }
  .pp-prose h1:first-child, .pp-prose h2:first-child, .pp-prose h3:first-child { margin-top: 0; }
  .pp-prose code { background: var(--pp-bg); border: 1px solid var(--pp-border); border-radius: 5px; padding: 1px 6px; font-size: 13px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: var(--pp-purple-dark); }
  .pp-prose pre { background: #111827; border-radius: 10px; padding: 16px; overflow-x: auto; margin: 0 0 1em; }
  .pp-prose pre code { background: transparent; border: none; color: #e5e7eb; padding: 0; }
  .pp-prose blockquote { border-left: 3px solid var(--pp-purple-border); margin: 0 0 1em; padding: 4px 0 4px 16px; color: var(--pp-muted); }
  .pp-prose hr { border: none; border-top: 1px solid var(--pp-border); margin: 1.5em 0; }
  .pp-prose table { width: 100%; border-collapse: collapse; margin: 0 0 1em; font-size: 13.5px; }
  .pp-prose th, .pp-prose td { border: 1px solid var(--pp-border); padding: 8px 12px; text-align: left; }
  .pp-prose th { background: var(--pp-bg); font-weight: 650; color: var(--pp-ink); }

  /* Estimate grid */
  .pp-est-grid { display: grid; grid-template-columns: 1fr 1fr; }
  .pp-est-cell { padding: 18px 22px; }
  .pp-est-cell + .pp-est-cell { border-left: 1px solid #f3f4f6; }
  .pp-est-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--pp-faint); margin-bottom: 6px; }
  .pp-est-value { font-size: 19px; font-weight: 700; letter-spacing: -0.3px; font-variant-numeric: tabular-nums; }
  .pp-est-value.budget { color: var(--pp-purple); }
  .pp-est-value.time { color: var(--pp-ink); }
  .pp-est-md { font-size: 13.5px; line-height: 1.65; }
  .pp-est-md p, .pp-est-md ul, .pp-est-md ol { margin-bottom: 0.6em; }
  .pp-est-md p:last-child, .pp-est-md ul:last-child, .pp-est-md ol:last-child { margin-bottom: 0; }

  /* Questions */
  .pp-q-list { list-style: none; margin: 0; padding: 8px 0; counter-reset: ppq; }
  .pp-q-item { counter-increment: ppq; display: flex; gap: 12px; padding: 10px 22px; font-size: 14px; line-height: 1.6; color: var(--pp-body); }
  .pp-q-item + .pp-q-item { border-top: 1px solid #f8f9fa; }
  .pp-q-item::before { content: counter(ppq); width: 22px; height: 22px; flex-shrink: 0; border-radius: 50%; background: var(--pp-purple-50); border: 1px solid var(--pp-purple-border); color: var(--pp-purple); font-size: 11.5px; font-weight: 700; display: flex; align-items: center; justify-content: center; margin-top: 1px; }

  /* ── Loading / error states ── */
  .pp-center { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; height: 100%; }
  .pp-spinner { width: 36px; height: 36px; border: 3px solid var(--pp-purple-100); border-top-color: var(--pp-purple); border-radius: 50%; animation: ppSpin 0.8s linear infinite; }
  @keyframes ppSpin { to { transform: rotate(360deg); } }
  .pp-center-text { font-size: 14px; color: var(--pp-muted); font-weight: 500; }
  .pp-error-card { background: #fff; border: 1px solid var(--pp-border); border-radius: 16px; padding: 40px 48px; text-align: center; box-shadow: 0 4px 20px rgba(17,24,39,0.06); max-width: 420px; }
  .pp-error-icon { width: 48px; height: 48px; border-radius: 12px; background: #fef2f2; color: #dc2626; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; }
  .pp-error-title { font-size: 16px; font-weight: 700; color: var(--pp-ink); margin-bottom: 6px; }
  .pp-error-sub { font-size: 13.5px; color: var(--pp-muted); margin-bottom: 20px; line-height: 1.6; }

  @media (max-width: 1024px) {
    /* Account for the 56px sticky mobile topbar rendered by the dashboard layout;
       sidebar is off-canvas here, so the page spans the full width again */
    .page-chat-history.main { height: calc(100vh - 56px) !important; width: 100vw !important; }
    .pp-view-switch { display: flex; }
    .pp-split { grid-template-columns: 1fr; }
    .pp-split.view-chat .pp-right { display: none; }
    .pp-split.view-results .pp-left { display: none; }
    .pp-left { border-right: none; }
  }

  @media (max-width: 768px) {
    .pp-topbar { padding: 0 14px; }
    .pp-title { max-width: 200px; }
    .pp-topbar-right { display: none; }
    .pp-chat-scroll { padding: 20px 14px 8px; }
    .pp-composer-area { padding: 8px 14px 10px; }
    .pp-right { padding: 18px 14px 40px; }
    .pp-msg-user { max-width: 92%; }
    .pp-est-grid { grid-template-columns: 1fr; }
    .pp-est-cell + .pp-est-cell { border-left: none; border-top: 1px solid #f3f4f6; }
  }
`;

// Estimate values are sometimes short figures ("$5,000") and sometimes long
// markdown breakdowns — the big stat style only suits the former.
const EstimateValue = ({ value, accent }: { value: string, accent?: boolean }) => {
  const text = String(value);
  const isShort = text.length <= 60 && !text.includes('\n') && !text.includes('**');
  if (isShort) {
    return <div className={`pp-est-value ${accent ? 'budget' : 'time'}`}>{text}</div>;
  }
  return (
    <div className="pp-prose pp-est-md">
      <ReactMarkdown>{text}</ReactMarkdown>
    </div>
  );
};

const PlaneIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 2L11 13" /><path d="M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
);

const CopyIcon = () => (
  <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const CheckIcon = () => (
  <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

type ModKey = 'aiResponse' | 'estimate' | 'questions' | 'proposal';

interface Attachment {
  id: string;
  name: string;
  type: 'text' | 'image';
  content: string; // extracted text, or image data URL
  status: 'loading' | 'ready' | 'error';
  error?: string;
}

const TAB_META: Record<ModKey, { label: string; icon: React.ReactNode }> = {
  aiResponse: { label: 'AI Response', icon: <PlaneIcon size={14} /> },
  estimate: { label: 'Estimate', icon: <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg> },
  questions: { label: 'Questions', icon: <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" /></svg> },
  proposal: { label: 'Proposal', icon: <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg> },
};

function parseMods(content: string): any {
  try {
    let mods = JSON.parse(content);
    if (mods.data) mods = mods.data;
    return mods && typeof mods === 'object' ? mods : {};
  } catch (e) {
    return {};
  }
}

function availableModsOf(mods: any): ModKey[] {
  const out: ModKey[] = [];
  if (mods.aiResponse) out.push('aiResponse');
  if (mods.expectedBudget || mods.timeline) out.push('estimate');
  if (Array.isArray(mods.questions) && mods.questions.length > 0) out.push('questions');
  if (mods.proposal) out.push('proposal');
  return out;
}

export default function ChatHistoryPage({ params }: { params: Promise<{ id: string }> }) {
  const [proposal, setProposal] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState('');

  // Chat state
  const [chatInput, setChatInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [proposalId, setProposalId] = useState<string>('');

  const [selectedModules, setSelectedModules] = useState<{
    aiResponse: boolean;
    estimate: boolean;
    questions: boolean;
    proposal: boolean;
  }>({
    aiResponse: true,
    estimate: false,
    questions: false,
    proposal: false,
  });
  const [selectedAiMessageIdx, setSelectedAiMessageIdx] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<ModKey>('aiResponse');
  const [copied, setCopied] = useState('');
  const [mobileView, setMobileView] = useState<'chat' | 'results'>('chat');
  const [templateModalOpen, setTemplateModalOpen] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('mobile-app');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleDownloadPdf = async () => {
    if (!proposal) return;
    setPdfLoading(true);
    setPdfError('');
    try {
      await downloadProposalPdf(proposal.id, proposal.shortInfo || 'proposal');
    } catch (err: any) {
      setPdfError(err.message || 'Failed to generate PDF');
    } finally {
      setPdfLoading(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    params.then((resolvedParams) => {
      setProposalId(resolvedParams.id);
      const token = localStorage.getItem('token');
      fetch(`/api/proposals/${resolvedParams.id}`, {
        headers: {
          'Authorization': token ? `Bearer ${token}` : ''
        }
      })
        .then(res => res.json())
        .then(data => {
          if (data.data) {
            setProposal(data.data);
          } else {
            setError(true);
          }
        })
        .catch(() => setError(true))
        .finally(() => setLoading(false));
    });
  }, [params]);

  useEffect(() => {
    scrollToBottom();
  }, [proposal, isSending]);

  const sendMessage = async (text: string, modulesOverride?: string[], attachmentsOverride?: Attachment[]) => {
    const sendAttachments = (attachmentsOverride ?? attachments).filter(a => a.status === 'ready');
    if ((!text.trim() && sendAttachments.length === 0) || !proposal || isSending) return;
    setIsSending(true);
    setSelectedAiMessageIdx(null); // Reset selection so it automatically picks the latest

    const activeModules = modulesOverride
      ?? Object.keys(selectedModules).filter(k => selectedModules[k as keyof typeof selectedModules]);
    const requested = activeModules.length > 0 ? activeModules : ['aiResponse'];

    // Only send the payload the model needs — type/name/content — not UI status.
    const payloadAttachments = sendAttachments.map(a => ({ type: a.type, name: a.name, content: a.content }));

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/proposals/${proposalId}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify({ message: text, selectedModules: requested, attachments: payloadAttachments })
      });
      const data = await res.json();
      if (res.ok && data.data) {
        setProposal(data.data);
        setAttachments([]); // clear attachments after a successful send
        // Focus the results on the most relevant freshly generated module
        const priority: ModKey[] = ['proposal', 'estimate', 'questions', 'aiResponse'];
        const focus = priority.find(k => requested.includes(k));
        if (focus) setActiveTab(focus);
        setMobileView('results');
      } else {
        alert(data.error || 'Failed to send message');
      }
    } catch (err) {
      alert('Error sending message');
    } finally {
      setIsSending(false);
    }
  };

  const handleSendMessage = () => {
    const ready = attachments.filter(a => a.status === 'ready');
    if (!chatInput.trim() && ready.length === 0) return;
    if (attachments.some(a => a.status === 'loading')) return; // wait for uploads
    const msg = chatInput;
    setChatInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
    sendMessage(msg);
  };

  const handleFilesSelected = async (files: FileList | File[] | null) => {
    if (!files) return;
    const picked = Array.from(files as any) as File[];
    if (picked.length === 0) return;
    const token = localStorage.getItem('token');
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

  const removeAttachment = (id: string) => setAttachments(prev => prev.filter(a => a.id !== id));

  const toggleModule = (module: keyof typeof selectedModules) => {
    setSelectedModules(prev => ({ ...prev, [module]: !prev[module] }));
  };

  const autoGrow = (el: HTMLTextAreaElement) => {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 160) + 'px';
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(''), 1600);
    } catch (e) {}
  };

  // ── Derived chat data ──
  let chatHistory: { role: string, content: string }[] = Array.isArray(proposal?.chatHistory) ? proposal.chatHistory : [];
  if (proposal && chatHistory.length === 0) {
    chatHistory = [
      { role: 'user', content: proposal.prompt },
      { role: 'assistant', content: JSON.stringify(proposal.modules) }
    ];
  }

  let latestAiIdx: number | null = null;
  for (let i = chatHistory.length - 1; i >= 0; i--) {
    if (chatHistory[i].role === 'assistant') { latestAiIdx = i; break; }
  }
  const activeAiIdx = selectedAiMessageIdx !== null && chatHistory[selectedAiMessageIdx]?.role === 'assistant'
    ? selectedAiMessageIdx
    : latestAiIdx;
  const activeMods = activeAiIdx !== null ? parseMods(chatHistory[activeAiIdx].content) : {};
  const available = availableModsOf(activeMods);

  // Keep the active tab valid when the selected result set changes
  useEffect(() => {
    if (available.length > 0 && !available.includes(activeTab)) {
      setActiveTab(available[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [proposal, selectedAiMessageIdx]);

  const handleRegenerate = () => {
    if (activeAiIdx === null) return;
    for (let i = activeAiIdx - 1; i >= 0; i--) {
      if (chatHistory[i].role === 'user') {
        sendMessage(chatHistory[i].content, available.length > 0 ? available : undefined);
        return;
      }
    }
  };

  const questionsText = (qs: string[]) => qs.map((q, i) => `${i + 1}. ${q}`).join('\n');
  const estimateText = (mods: any) =>
    [mods.expectedBudget && `Expected Budget:\n${mods.expectedBudget}`, mods.timeline && `Timeline:\n${mods.timeline}`]
      .filter(Boolean).join('\n\n');

  const copyAllText = () => {
    const parts: string[] = [];
    if (activeMods.aiResponse) parts.push(`── AI Response ──\n${activeMods.aiResponse}`);
    if (activeMods.expectedBudget || activeMods.timeline) parts.push(`── Estimate ──\n${estimateText(activeMods)}`);
    if (Array.isArray(activeMods.questions) && activeMods.questions.length) parts.push(`── Follow-up Questions ──\n${questionsText(activeMods.questions)}`);
    if (activeMods.proposal) parts.push(`── Proposal ──\n${activeMods.proposal}`);
    return parts.join('\n\n');
  };

  if (loading) {
    return (
      <div className="main page-chat-history" style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <style>{styles}</style>
        <div className="pp-center">
          <div className="pp-spinner" />
          <div className="pp-center-text">Loading conversation…</div>
        </div>
      </div>
    );
  }

  if (error || !proposal) {
    return (
      <div className="main page-chat-history" style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <style>{styles}</style>
        <div className="pp-center">
          <div className="pp-error-card">
            <div className="pp-error-icon">
              <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div className="pp-error-title">Proposal not found</div>
            <div className="pp-error-sub">This conversation doesn&apos;t exist or you don&apos;t have permission to view it.</div>
            <Link href="/proposals" className="pp-btn-primary" style={{ textDecoration: 'none' }}>
              Back to Proposals
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main page-chat-history" style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <style>{styles}</style>

      {/* Topbar */}
      <div className="pp-topbar">
        <div className="pp-topbar-left">
          <Link href="/proposals" className="pp-back" title="Back to proposals">
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
            </svg>
          </Link>
          <div className="pp-title-block">
            <div className="pp-title">{proposal.shortInfo || 'Project Proposal'}</div>
            <div className="pp-title-sub">
              {proposal.clientTier}
              <span className="pp-dot" />
              {new Date(proposal.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
            </div>
          </div>
        </div>
        <div className="pp-topbar-right">
          {proposal.devApproach && (
            <span className="pp-chip">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
              {proposal.devApproach}
            </span>
          )}
          {proposal.pricingModel && (
            <span className="pp-chip">
              <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
              {proposal.pricingModel}
            </span>
          )}
        </div>
      </div>

      {/* Mobile chat/results switch */}
      <div className="pp-view-switch">
        <button className={`pp-view-btn${mobileView === 'chat' ? ' active' : ''}`} onClick={() => setMobileView('chat')}>
          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
          Chat
        </button>
        <button className={`pp-view-btn${mobileView === 'results' ? ' active' : ''}`} onClick={() => setMobileView('results')}>
          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
          Results
        </button>
      </div>

      {/* Split layout */}
      <div className={`pp-split view-${mobileView}`}>

        {/* ── Left: conversation ── */}
        <div className="pp-left">
          <div className="pp-chat-scroll">
            <div className="pp-chat-inner">
              {chatHistory.map((msg, idx) => {
                if (msg.role === 'user') {
                  return (
                    <div key={idx} className="pp-msg pp-msg-user">
                      <div className="pp-bubble-user">{msg.content}</div>
                    </div>
                  );
                }

                const mods = parseMods(msg.content);
                const modKeys = availableModsOf(mods);
                const isActive = idx === activeAiIdx;

                return (
                  <div key={idx} className="pp-msg pp-msg-ai">
                    <div className="pp-avatar"><PlaneIcon /></div>
                    <div className="pp-ai-content">
                      <div className="pp-sender">
                        <span className="pp-sender-name">ProposalPilot</span>
                        <span className="pp-sender-badge">AI</span>
                      </div>
                      <div
                        className={`pp-ai-entry${isActive ? ' active' : ''}`}
                        onClick={() => { setSelectedAiMessageIdx(idx); setMobileView('results'); }}
                      >
                        <div className="pp-ai-entry-text">
                          I&apos;ve analyzed your requirements and generated the results — review them in the panel.
                        </div>
                        {modKeys.length > 0 && (
                          <div className="pp-mod-chips">
                            {modKeys.map(k => (
                              <span key={k} className="pp-mod-chip"><CheckIcon />{TAB_META[k].label}</span>
                            ))}
                          </div>
                        )}
                        <div className="pp-ai-entry-hint">
                          {isActive ? 'Showing in results panel' : 'View results'}
                          <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {isSending && (
                <div className="pp-msg pp-msg-ai">
                  <div className="pp-avatar"><PlaneIcon /></div>
                  <div className="pp-ai-content">
                    <div className="pp-sender">
                      <span className="pp-sender-name">ProposalPilot</span>
                      <span className="pp-sender-badge">AI</span>
                    </div>
                    <div className="pp-typing"><span /><span /><span /></div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Composer */}
          <div className="pp-composer-area">
            <div className="pp-composer-inner">
              <div className="pp-composer">
                {attachments.length > 0 && (
                  <div className="pp-attach-row">
                    {attachments.map((a) => (
                      <div key={a.id} className={`pp-attach${a.status === 'error' ? ' err' : ''}`} title={a.error || a.name}>
                        {a.type === 'image' && a.status === 'ready'
                          ? <img className="pp-attach-thumb" src={a.content} alt={a.name} />
                          : (
                            <span className="pp-attach-ic">
                              {a.type === 'image'
                                ? <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
                                : <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>}
                            </span>
                          )}
                        <span className="pp-attach-name">{a.name}</span>
                        {a.status === 'loading' && <span className="pp-attach-spin" />}
                        {a.status === 'error' && <span className="pp-attach-badge">!</span>}
                        <button className="pp-attach-x" onClick={() => removeAttachment(a.id)} title="Remove" type="button">
                          <svg width={11} height={11} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <textarea
                  ref={textareaRef}
                  className="pp-textarea"
                  rows={1}
                  value={chatInput}
                  onChange={(e) => { setChatInput(e.target.value); autoGrow(e.target); }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  onPaste={(e) => {
                    const items = e.clipboardData?.items;
                    if (!items) return;
                    const files: File[] = [];
                    for (const it of Array.from(items)) {
                      if (it.kind === 'file' && it.type.startsWith('image/')) {
                        const f = it.getAsFile();
                        if (f) {
                          // Clipboard images are usually named "image.png"; give them a unique name
                          const ext = (f.type.split('/')[1] || 'png').split('+')[0];
                          files.push(new File([f], `pasted-${Date.now()}.${ext}`, { type: f.type }));
                        }
                      }
                    }
                    if (files.length > 0) {
                      e.preventDefault(); // don't paste the image as text/noise
                      handleFilesSelected(files);
                    }
                  }}
                  placeholder="Type a message, attach or paste files…"
                  disabled={isSending}
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,.pdf,.docx,.txt,.md,.csv"
                  style={{ display: 'none' }}
                  onChange={(e) => { handleFilesSelected(e.target.files); if (fileInputRef.current) fileInputRef.current.value = ''; }}
                />
                <div className="pp-composer-bar">
                  <div className="pp-toggles">
                    <button
                      type="button"
                      className="pp-attach-btn"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isSending}
                      title="Attach files (images, PDF, Word, text)"
                    >
                      <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" /></svg>
                    </button>
                    <ToggleOption label="Response" selected={selectedModules.aiResponse} onClick={() => toggleModule('aiResponse')} />
                    <ToggleOption label="Estimate" selected={selectedModules.estimate} onClick={() => toggleModule('estimate')} />
                    <ToggleOption label="Questions" selected={selectedModules.questions} onClick={() => toggleModule('questions')} />
                    <ToggleOption label="Proposal" selected={selectedModules.proposal} onClick={() => toggleModule('proposal')} />
                  </div>
                  <button
                    className="pp-send"
                    onClick={handleSendMessage}
                    disabled={(!chatInput.trim() && attachments.filter(a => a.status === 'ready').length === 0) || isSending || attachments.some(a => a.status === 'loading')}
                    title="Send message"
                  >
                    <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" /></svg>
                  </button>
                </div>
              </div>
              <div className="pp-disclaimer">
                ProposalPilot can make mistakes. Please double-check generated proposals.
              </div>
            </div>
          </div>
        </div>

        {/* ── Right: AI results ── */}
        <div className="pp-right">
          <div className="pp-right-head">
            <div className="pp-right-title">
              <svg width={17} height={17} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.09 5.26L20 9.27l-4 3.87.94 5.86L12 16.25 7.06 19l.94-5.86-4-3.87 5.91-2.01L12 2z" /></svg>
              Here&apos;s your AI generated results
            </div>
            <div className="pp-right-actions">
              <button className="pp-ghost-btn" onClick={() => handleCopy('all', copyAllText())} disabled={available.length === 0}>
                {copied === 'all' ? <CheckIcon /> : <CopyIcon />}
                {copied === 'all' ? 'Copied' : 'Copy All'}
              </button>
              <button className="pp-ghost-btn" onClick={handleRegenerate} disabled={isSending || activeAiIdx === null}>
                <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" /></svg>
                Regenerate
              </button>
            </div>
          </div>

          {/* Module tabs */}
          {available.length > 0 && (
            <div className="pp-tabs">
              {available.map(k => (
                <button key={k} className={`pp-tab${activeTab === k ? ' active' : ''}`} onClick={() => setActiveTab(k)}>
                  {TAB_META[k].icon}
                  {TAB_META[k].label}
                </button>
              ))}
              <button
                className="pp-tab generate"
                disabled={isSending}
                onClick={() => setTemplateModalOpen(true)}
              >
                {TAB_META.proposal.icon}
                Generate Proposal
              </button>
            </div>
          )}

          {/* Result content */}
          {isSending ? (
            <div className="pp-result-card">
              <div className="pp-result-body">
                <div className="pp-skel" style={{ width: '40%' }} />
                <div className="pp-skel" style={{ width: '95%' }} />
                <div className="pp-skel" style={{ width: '88%' }} />
                <div className="pp-skel" style={{ width: '92%' }} />
                <div className="pp-skel" style={{ width: '60%', marginBottom: 0 }} />
              </div>
            </div>
          ) : available.length === 0 ? (
            <div className="pp-empty">
              <div className="pp-empty-icon">
                <svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.09 5.26L20 9.27l-4 3.87.94 5.86L12 16.25 7.06 19l.94-5.86-4-3.87 5.91-2.01L12 2z" /></svg>
              </div>
              <div className="pp-empty-title">No results yet</div>
              <div className="pp-empty-sub">Send a message with the modules you need and the generated results will appear here.</div>
            </div>
          ) : (
            <>
              {activeTab === 'aiResponse' && activeMods.aiResponse && (
                <div className="pp-result-card">
                  <div className="pp-result-head">
                    <span className="pp-result-title">Professional Reply</span>
                    <span className="pp-badge green">Ready to send</span>
                    <div className="pp-result-head-actions">
                      <button className="pp-ghost-btn" onClick={() => handleCopy('aiResponse', activeMods.aiResponse)}>
                        {copied === 'aiResponse' ? <CheckIcon /> : <CopyIcon />}
                        {copied === 'aiResponse' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                  <div className="pp-result-body pp-prose">
                    <ReactMarkdown>{activeMods.aiResponse}</ReactMarkdown>
                  </div>
                </div>
              )}

              {activeTab === 'estimate' && (activeMods.expectedBudget || activeMods.timeline) && (
                <div className="pp-result-card">
                  <div className="pp-result-head">
                    <span className="pp-result-title">Project Estimate</span>
                    <span className="pp-badge blue">Cost &amp; timeline</span>
                    <div className="pp-result-head-actions">
                      <button className="pp-ghost-btn" onClick={() => handleCopy('estimate', estimateText(activeMods))}>
                        {copied === 'estimate' ? <CheckIcon /> : <CopyIcon />}
                        {copied === 'estimate' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                  <div className="pp-est-grid">
                    {activeMods.expectedBudget && (
                      <div className="pp-est-cell">
                        <div className="pp-est-label">Expected Budget</div>
                        <EstimateValue value={activeMods.expectedBudget} accent />
                      </div>
                    )}
                    {activeMods.timeline && (
                      <div className="pp-est-cell">
                        <div className="pp-est-label">Timeline</div>
                        <EstimateValue value={activeMods.timeline} />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'questions' && Array.isArray(activeMods.questions) && activeMods.questions.length > 0 && (
                <div className="pp-result-card">
                  <div className="pp-result-head">
                    <span className="pp-result-title">Follow-up Questions</span>
                    <span className="pp-badge amber">For the client</span>
                    <div className="pp-result-head-actions">
                      <button className="pp-ghost-btn" onClick={() => handleCopy('questions', questionsText(activeMods.questions))}>
                        {copied === 'questions' ? <CheckIcon /> : <CopyIcon />}
                        {copied === 'questions' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                  <ol className="pp-q-list">
                    {activeMods.questions.map((q: string, i: number) => (
                      <li key={i} className="pp-q-item">{q}</li>
                    ))}
                  </ol>
                </div>
              )}

              {activeTab === 'proposal' && activeMods.proposal && (
                <div className="pp-result-card">
                  <div className="pp-result-head">
                    <span className="pp-result-title">Generated Proposal</span>
                    <span className="pp-badge green">Ready to send</span>
                    <div className="pp-result-head-actions">
                      <button className="pp-ghost-btn" onClick={() => handleCopy('proposal', activeMods.proposal)}>
                        {copied === 'proposal' ? <CheckIcon /> : <CopyIcon />}
                        {copied === 'proposal' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                  <div className="pp-result-body pp-prose">
                    <ReactMarkdown>{activeMods.proposal}</ReactMarkdown>
                  </div>
                  <div className="pp-result-foot">
                    <button className="pp-btn-primary" onClick={() => router.push(`/proposals/${proposalId}/editor`)}>
                      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                      Open in Editor
                    </button>
                    <button className="pp-ghost-btn" onClick={handleDownloadPdf} disabled={pdfLoading}>
                      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                      {pdfLoading ? 'Generating PDF…' : 'Download PDF'}
                    </button>
                    {pdfError && <span className="pp-error">{pdfError}</span>}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {templateModalOpen && (
        <TemplatePickerModal
          selectedId={selectedTemplateId}
          onSelect={setSelectedTemplateId}
          onClose={() => setTemplateModalOpen(false)}
          onGenerate={() => {
            setTemplateModalOpen(false);
            router.push(`/proposals/${proposalId}/editor?template=${selectedTemplateId}`);
          }}
        />
      )}
    </div>
  );
}

const ToggleOption = ({ label, selected, onClick }: { label: string, selected: boolean, onClick: () => void }) => (
  <button type="button" className={`pp-toggle${selected ? ' on' : ''}`} onClick={onClick}>
    <span className="pp-toggle-dot" />
    {label}
  </button>
);

const TemplatePickerModal = ({
  selectedId, onSelect, onClose, onGenerate,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
  onGenerate: () => void;
}) => (
  <div className="ppm-overlay" onClick={onClose}>
    <style>{`
      .ppm-overlay { position: fixed; inset: 0; background: rgba(17,24,39,0.5); backdrop-filter: blur(2px); z-index: 100; display: flex; align-items: center; justify-content: center; padding: 24px; animation: ppmFade .15s ease; }
      @keyframes ppmFade { from { opacity: 0; } to { opacity: 1; } }
      .ppm-modal { width: 100%; max-width: 1000px; max-height: 88vh; background: #fff; border-radius: 20px; box-shadow: 0 24px 60px rgba(17,24,39,0.25); display: flex; flex-direction: column; overflow: hidden; animation: ppmRise .2s ease; }
      @keyframes ppmRise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
      .ppm-head { flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; padding: 22px 28px; border-bottom: 1px solid #f1f5f9; }
      .ppm-title { font-size: 19px; font-weight: 800; color: #111827; letter-spacing: -0.3px; }
      .ppm-close { width: 34px; height: 34px; border-radius: 9px; border: 1px solid #e5e7eb; background: #fff; color: #6b7280; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all .15s; }
      .ppm-close:hover { border-color: #cbd5e1; color: #111827; background: #f9fafb; }
      .ppm-grid { flex: 1; overflow-y: auto; padding: 24px 28px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
      .ppm-card { text-align: left; border: 1.5px solid #e5e7eb; border-radius: 14px; background: #fff; padding: 18px; cursor: pointer; transition: all .15s; display: flex; flex-direction: column; gap: 10px; font-family: inherit; }
      .ppm-card:hover { border-color: #c7c4ff; box-shadow: 0 4px 14px rgba(91,61,245,0.08); }
      .ppm-card.sel { border-color: #5b3df5; background: #f9f8ff; box-shadow: 0 0 0 3px rgba(91,61,245,0.1); }
      .ppm-card-icon { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 20px; }
      .ppm-card-name { font-size: 15px; font-weight: 700; color: #111827; letter-spacing: -0.2px; }
      .ppm-card-desc { font-size: 12.5px; color: #6b7280; line-height: 1.5; flex: 1; }
      .ppm-card-meta { display: flex; align-items: center; gap: 8px; margin-top: 2px; }
      .ppm-sections { font-size: 12px; color: #6b7280; font-weight: 600; }
      .ppm-active { font-size: 11px; font-weight: 700; color: #047857; background: #ecfdf5; border-radius: 999px; padding: 2px 8px; }
      .ppm-foot { flex-shrink: 0; padding: 16px 28px 22px; border-top: 1px solid #f1f5f9; }
      .ppm-generate { width: 100%; display: flex; align-items: center; justify-content: center; gap: 9px; background: #5b3df5; color: #fff; border: none; border-radius: 12px; padding: 14px; font-size: 15px; font-weight: 700; font-family: inherit; cursor: pointer; transition: all .15s; box-shadow: 0 4px 14px rgba(91,61,245,0.3); }
      .ppm-generate:hover { background: #4a2fd4; }
      @media (max-width: 820px) { .ppm-grid { grid-template-columns: repeat(2, 1fr); } }
      @media (max-width: 560px) { .ppm-grid { grid-template-columns: 1fr; } }
    `}</style>
    <div className="ppm-modal" onClick={(e) => e.stopPropagation()}>
      <div className="ppm-head">
        <span className="ppm-title">Select Proposal Template</span>
        <button className="ppm-close" onClick={onClose} aria-label="Close">
          <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </button>
      </div>
      <div className="ppm-grid">
        {PROPOSAL_TEMPLATES.map((t) => (
          <button key={t.id} className={`ppm-card${selectedId === t.id ? ' sel' : ''}`} onClick={() => onSelect(t.id)}>
            <div className="ppm-card-icon" style={{ background: t.iconBg }}>{t.emoji}</div>
            <div className="ppm-card-name">{t.name}</div>
            <div className="ppm-card-desc">{t.description}</div>
            <div className="ppm-card-meta">
              <span className="ppm-sections">{t.sections.length} Sections</span>
              <span className="ppm-active">Active</span>
            </div>
          </button>
        ))}
      </div>
      <div className="ppm-foot">
        <button className="ppm-generate" onClick={onGenerate}>
          <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
          Generate with AI
        </button>
      </div>
    </div>
  </div>
);
