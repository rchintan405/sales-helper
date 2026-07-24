import { NextResponse } from 'next/server';
import { ProposalsController } from '@/backend/proposals/proposals.controller';
import { db } from '@/backend/db';
import { settings } from '@/backend/db/schema';
import { eq } from 'drizzle-orm';
import { verifyJWT } from '@/backend/lib/jwt';
import { getProposalTemplateById } from '@/lib/proposalTemplates';

export const runtime = 'nodejs';

const CONTENT_WIDTH = 483; // A4 (595.28pt) minus 56pt margins on each side

// ─────────────────────────────────────────────────────────────────────────
// Markdown → pdfmake renderer. Mirrors the editor's `.pe-prose` styling
// (see app/(dashboard)/proposals/[id]/editor/page.tsx) so the downloaded
// PDF matches what the user sees in the Preview tab.
// ─────────────────────────────────────────────────────────────────────────

const INK = '#111827';
const BODY = '#374151';
const MUTED = '#6b7280';
const BORDER = '#e5e7eb';
const BG = '#f9fafb';

type InlineSeg = { text: string; bold?: boolean; italics?: boolean; color?: string; fontSize?: number; font?: string };

/** Parse **bold**, *italic*, ***bold italic***, and `code` spans into pdfmake text segments. */
function parseInline(raw: string): InlineSeg[] {
  if (!raw) return [{ text: '' }];
  const segments: InlineSeg[] = [];
  const pattern = /(\*\*\*([^*]+)\*\*\*)|(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|(`([^`]+)`)/g;
  let lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(raw))) {
    if (m.index > lastIndex) segments.push({ text: raw.slice(lastIndex, m.index) });
    if (m[2] !== undefined) segments.push({ text: m[2], bold: true, italics: true });
    else if (m[4] !== undefined) segments.push({ text: m[4], bold: true });
    else if (m[6] !== undefined) segments.push({ text: m[6], italics: true });
    else if (m[8] !== undefined) segments.push({ text: m[8], color: '#4a2fd4', fontSize: 9.5 });
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < raw.length) segments.push({ text: raw.slice(lastIndex) });
  return segments.length > 0 ? segments : [{ text: raw }];
}

/** Convert a full markdown document into a pdfmake `content` array. */
function markdownToPdfContent(md: string): any[] {
  const lines = (md || '').replace(/\r\n/g, '\n').split('\n');
  const content: any[] = [];
  let i = 0;
  let paraBuf: string[] = [];

  const flushParagraph = () => {
    if (paraBuf.length === 0) return;
    const text = paraBuf.join(' ').trim();
    paraBuf = [];
    if (!text) return;
    content.push({ text: parseInline(text), fontSize: 10.5, color: BODY, lineHeight: 1.65, marginBottom: 10 });
  };

  while (i < lines.length) {
    const line = lines[i];

    // Headings (## primary section headers; ### sub-headers)
    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      flushParagraph();
      const level = heading[1].length;
      const text = heading[2].trim();
      if (level <= 2) {
        content.push({
          stack: [
            {
              text: parseInline(text),
              fontSize: level === 1 ? 21 : 17,
              bold: true,
              color: INK,
              marginTop: content.length > 0 ? 22 : 0,
              marginBottom: 3,
            },
            {
              canvas: [{ type: 'line', x1: 0, y1: 0, x2: CONTENT_WIDTH, y2: 0, lineWidth: 1, lineColor: BORDER }],
              marginBottom: 14,
            },
          ],
          unbreakable: true,
        });
      } else {
        content.push({
          text: parseInline(text),
          fontSize: 12.5,
          bold: true,
          color: '#1e293b',
          marginTop: 14,
          marginBottom: 6,
          unbreakable: true,
        });
      }
      i++;
      continue;
    }

    // Horizontal rule
    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
      flushParagraph();
      content.push({
        canvas: [{ type: 'line', x1: 0, y1: 0, x2: CONTENT_WIDTH, y2: 0, lineWidth: 1, lineColor: BORDER }],
        marginTop: 4,
        marginBottom: 16,
      });
      i++;
      continue;
    }

    // Pipe table: | a | b |  followed by a |---|---| separator row
    if (/^\s*\|.+\|\s*$/.test(line) && lines[i + 1] && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1])) {
      flushParagraph();
      const rows: string[][] = [];
      let j = i;
      while (j < lines.length && /^\s*\|.+\|\s*$/.test(lines[j])) {
        if (j !== i + 1) {
          const cells = lines[j].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
          rows.push(cells);
        }
        j++;
      }
      if (rows.length > 0) {
        const [header, ...body] = rows;
        content.push({
          table: {
            headerRows: 1,
            widths: header.map(() => '*'),
            body: [
              header.map((h) => ({ text: parseInline(h), bold: true, fontSize: 9.5, color: INK, fillColor: BG, margin: [8, 6, 8, 6] })),
              ...body.map((r) => header.map((_, ci) => ({ text: parseInline(r[ci] ?? ''), fontSize: 9.5, color: BODY, margin: [8, 6, 8, 6] }))),
            ],
          },
          layout: { hLineColor: () => BORDER, vLineColor: () => BORDER, hLineWidth: () => 1, vLineWidth: () => 1 },
          marginBottom: 14,
        });
      }
      i = j;
      continue;
    }

    // Unordered list
    if (/^\s*[-*+]\s+/.test(line)) {
      flushParagraph();
      const items: any[] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        items.push({ text: parseInline(lines[i].replace(/^\s*[-*+]\s+/, '')), fontSize: 10.5, color: BODY, lineHeight: 1.55, marginBottom: 5 });
        i++;
      }
      content.push({ ul: items, marginBottom: 12 });
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      flushParagraph();
      const items: any[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push({ text: parseInline(lines[i].replace(/^\s*\d+\.\s+/, '')), fontSize: 10.5, color: BODY, lineHeight: 1.55, marginBottom: 5 });
        i++;
      }
      content.push({ ol: items, marginBottom: 12 });
      continue;
    }

    // Blockquote
    if (/^\s*>\s?/.test(line)) {
      flushParagraph();
      const qLines: string[] = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        qLines.push(lines[i].replace(/^\s*>\s?/, ''));
        i++;
      }
      content.push({
        table: {
          widths: [3, '*'],
          body: [[
            { text: '', fillColor: '#c7c4ff', border: [false, false, false, false] },
            { text: parseInline(qLines.join(' ')), italics: true, color: MUTED, fontSize: 10, margin: [12, 5, 4, 5], border: [false, false, false, false] },
          ]],
        },
        layout: { hLineWidth: () => 0, vLineWidth: () => 0 },
        marginBottom: 12,
      });
      continue;
    }

    // Blank line → paragraph break
    if (line.trim() === '') {
      flushParagraph();
      i++;
      continue;
    }

    // Default: part of the current paragraph
    paraBuf.push(line.trim());
    i++;
  }
  flushParagraph();
  return content;
}

// ── Generate PDF buffer via pdfmake ─────────────────────────────────────────
async function generatePDFBuffer(docDefinition: any): Promise<Buffer> {
  const pdfMakeLib = await import('pdfmake/build/pdfmake');
  const pdfFontsLib = await import('pdfmake/build/vfs_fonts');

  const pdfMake: any = (pdfMakeLib as any).default ?? pdfMakeLib;
  const fontsData: any = (pdfFontsLib as any).default ?? pdfFontsLib;

  pdfMake.vfs = fontsData.vfs ?? fontsData.pdfMake?.vfs ?? {};

  return new Promise<Buffer>((resolve, reject) => {
    try {
      const doc = pdfMake.createPdf(docDefinition);
      doc.getBuffer((buffer: Uint8Array) => {
        resolve(Buffer.from(buffer));
      });
    } catch (err) {
      reject(err);
    }
  });
}

// ── Auth helper ──────────────────────────────────────────────────────────────
async function getUserIdFromRequest(request: Request): Promise<string | null> {
  const userId = request.headers.get('x-user-id');
  if (userId) return userId;
  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) return null;
  try {
    const payload = await verifyJWT(authHeader.substring(7));
    return (payload?.userId as string) ?? null;
  } catch {
    return null;
  }
}

// ── Route handler ────────────────────────────────────────────────────────────
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const proposalResult = await ProposalsController.getProposalById(id, userId);
    if (proposalResult.error) {
      return NextResponse.json(
        { error: proposalResult.error },
        { status: (proposalResult as any).status }
      );
    }

    const proposal = (proposalResult as any).data;
    const userSettings = await db.query.settings.findFirst({
      where: eq(settings.userId, userId),
    });

    // ── Branding ──────────────────────────────────────────────────────────────
    const primary     = userSettings?.primaryColor  ?? '#5b3df5';
    const companyName = userSettings?.companyName   ?? 'ProposalPilot';

    // ── Proposal data ─────────────────────────────────────────────────────────
    const mods: any = proposal.modules ?? {};
    const aiResponseRaw = mods.aiResponse ?? '';
    const fullProposal  = mods.proposal   ?? '';
    const questions: string[] = Array.isArray(mods.questions) ? mods.questions : [];
    const budget   = proposal.expectedBudget ?? mods.expectedBudget ?? '';
    const timeline = proposal.timeline       ?? mods.timeline       ?? '';
    const shortInfo = proposal.shortInfo ?? '';
    const template = mods.proposalTemplateId ? getProposalTemplateById(mods.proposalTemplateId) : undefined;

    const createdDate = new Date(proposal.createdAt).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric',
    });

    const content: any[] = [];

    if (fullProposal.trim()) {
      // ── Template-generated proposal: render its markdown 1:1 with the
      // editor's Preview tab (each ## section becomes a styled heading).
      content.push(...markdownToPdfContent(fullProposal));
    } else {
      // ── Fallback for proposals created before a template proposal was
      // generated: assemble a clean document from the individual modules.
      content.push({ text: shortInfo || 'Project Proposal', fontSize: 22, bold: true, color: INK, marginBottom: 6 });
      content.push({
        columns: [
          { text: `Prepared by ${userSettings?.userName || companyName}`, fontSize: 9.5, color: MUTED },
          { text: createdDate, fontSize: 9.5, color: MUTED, alignment: 'right' },
        ],
        marginBottom: 20,
      });
      content.push({ canvas: [{ type: 'line', x1: 0, y1: 0, x2: CONTENT_WIDTH, y2: 0, lineWidth: 1, lineColor: BORDER }], marginBottom: 20 });

      if (aiResponseRaw.trim()) {
        content.push({ text: 'Response', fontSize: 15, bold: true, color: INK, marginBottom: 10 });
        content.push(...markdownToPdfContent(aiResponseRaw));
      }

      if (budget.trim() || timeline.trim()) {
        content.push({ text: 'Estimate', fontSize: 15, bold: true, color: INK, marginTop: 20, marginBottom: 10 });
        if (budget.trim()) {
          content.push({ text: 'Expected Budget', fontSize: 10, bold: true, color: MUTED, marginBottom: 6 });
          content.push(...markdownToPdfContent(budget));
        }
        if (timeline.trim()) {
          content.push({ text: 'Timeline', fontSize: 10, bold: true, color: MUTED, marginTop: 8, marginBottom: 6 });
          content.push(...markdownToPdfContent(timeline));
        }
      }

      if (questions.length > 0) {
        content.push({ text: 'Follow-up Questions', fontSize: 15, bold: true, color: INK, marginTop: 20, marginBottom: 10 });
        content.push({
          ol: questions.map((q) => ({ text: parseInline(q), fontSize: 10.5, color: BODY, lineHeight: 1.55, marginBottom: 6 })),
        });
      }

      if (content.length <= 3) {
        content.push({ text: 'No content has been generated for this proposal yet.', fontSize: 11, color: MUTED, italics: true });
      }
    }

    // ─────────────────────────────────────────────────────────────────────────
    // DOCUMENT DEFINITION
    // ─────────────────────────────────────────────────────────────────────────
    const docTitle = template ? `${template.name} — ${shortInfo}` : (shortInfo || 'Proposal');

    const docDefinition: any = {
      pageSize: 'A4',
      pageMargins: [56, 64, 56, 56],
      info: { title: docTitle },

      defaultStyle: {
        font: 'Roboto',
        fontSize: 10.5,
        color: BODY,
      },

      header: {
        margin: [56, 22, 56, 0],
        stack: [
          {
            columns: [
              { text: companyName, fontSize: 9, bold: true, color: INK },
              { text: template ? template.name.toUpperCase() : 'PROPOSAL', fontSize: 7.5, color: MUTED, alignment: 'right', characterSpacing: 0.8 },
            ],
          },
          { canvas: [{ type: 'line', x1: 0, y1: 8, x2: CONTENT_WIDTH, y2: 8, lineWidth: 2, lineColor: primary }] },
        ],
      },

      footer: (currentPage: number, pageCount: number) => ({
        margin: [56, 14, 56, 0],
        columns: [
          { text: 'Confidential — prepared for the recipient only', fontSize: 7.5, color: '#9ca3af' },
          { text: `${currentPage} / ${pageCount}`, fontSize: 7.5, color: '#9ca3af', alignment: 'right' },
        ],
      }),

      content,
    };

    // ── Generate ──────────────────────────────────────────────────────────────
    const pdfBuffer = await generatePDFBuffer(docDefinition);

    const safeTitle = (shortInfo || 'proposal')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .substring(0, 60);

    return new Response(pdfBuffer as any, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="proposal-${safeTitle}.pdf"`,
        'Content-Length': String(pdfBuffer.length),
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('[PDF Route] Error generating PDF:', error);
    return NextResponse.json({ error: 'Failed to generate PDF' }, { status: 500 });
  }
}
