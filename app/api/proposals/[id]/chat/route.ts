import { NextResponse } from 'next/server';
import { verifyJWT } from '@/backend/lib/jwt';
import { ProposalsService } from '@/backend/proposals/proposals.service';
import { AiService } from '@/backend/ai/ai.service';
import { SettingsService } from '@/backend/settings/settings.service';

async function getUserIdFromRequest(request: Request) {
  let token = null;
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7);
  }
  if (!token) return null;
  
  try {
    const payload = await verifyJWT(token);
    if (!payload) return null;
    return payload.userId as string;
  } catch (error) {
    return null;
  }
}

export const maxDuration = 60;

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const { message, selectedModules: requestedModules, proposalTemplate, proposalTemplateId, attachments } = await request.json();

    const hasAttachments = Array.isArray(attachments) && attachments.length > 0;
    if ((!message || !message.trim()) && !hasAttachments) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // 1. Fetch the existing proposal
    const proposalRes = await ProposalsService.getProposalById(id, userId);
    if (proposalRes.error || !proposalRes.data) {
      return NextResponse.json({ error: proposalRes.error || 'Not found' }, { status: proposalRes.status || 404 });
    }
    const proposal = proposalRes.data;

    // 2. Fetch user settings for context
    const settingsRes = await SettingsService.getSettings(userId);
    const userSettings = settingsRes.data;

    // 3. Build chat history array
    const currentChatHistory: { role: string, content: string }[] = Array.isArray(proposal.chatHistory) ? proposal.chatHistory as any : [];
    
    // If chat history is empty, initialize it with the original prompt and response
    if (currentChatHistory.length === 0) {
      currentChatHistory.push({ role: 'user', content: proposal.prompt });
      currentChatHistory.push({ role: 'assistant', content: JSON.stringify(proposal.modules) });
    }

    const historyWithNewMessage = [...currentChatHistory];

    // 4. Generate new modules with context
    let selectedModules = requestedModules;
    if (!selectedModules || !Array.isArray(selectedModules)) {
      selectedModules = Object.keys(proposal.modules || {}).filter(k => k !== 'shortInfo' && k !== 'clientName');
      if ((proposal.modules as any)?.expectedBudget && !selectedModules.includes('estimate')) {
        selectedModules.push('estimate');
      }
    }

    const aiRes = await AiService.generateEstimate(
      message,
      proposal.clientTier,
      proposal.devApproach,
      proposal.pricingModel,
      selectedModules.length > 0 ? selectedModules : ['estimate'],
      'freelance_platform',
      userSettings,
      undefined,
      false,
      historyWithNewMessage,
      proposalTemplate && Array.isArray(proposalTemplate.sections) ? proposalTemplate : undefined,
      hasAttachments ? attachments : []
    );

    if (aiRes.error || !aiRes.data) {
      return NextResponse.json({ error: aiRes.error || 'AI generation failed' }, { status: aiRes.status || 500 });
    }

    const newModules: any = aiRes.data;

    // Remember which template produced the proposal so the editor can preselect it
    if (proposalTemplateId && newModules.proposal) {
      newModules.proposalTemplateId = proposalTemplateId;
    }

    // Append the new interaction to the history. We store only an attachment
    // note (names) — never the raw base64/text payload — to keep chatHistory small.
    let storedMessage = message || '';
    if (hasAttachments) {
      const names = attachments
        .map((a: any) => a?.name)
        .filter((n: any): n is string => typeof n === 'string' && n.length > 0);
      if (names.length > 0) {
        const note = `[Attached: ${names.join(', ')}]`;
        storedMessage = storedMessage.trim() ? `${storedMessage.trim()}\n\n${note}` : note;
      }
    }
    historyWithNewMessage.push({ role: 'user', content: storedMessage });
    historyWithNewMessage.push({ role: 'assistant', content: JSON.stringify(newModules) });

    // 5. Save updated modules and chatHistory back to DB
    const updateRes = await ProposalsService.updateProposal(id, userId, {
      modules: newModules,
      chatHistory: historyWithNewMessage
    });

    if (updateRes.error) {
      return NextResponse.json({ error: updateRes.error }, { status: updateRes.status });
    }

    return NextResponse.json({ data: updateRes.data, status: 200 });

  } catch (error: any) {
    console.error('[API/Proposals/Chat] Error:', error);
    return NextResponse.json({ error: 'Failed to process chat' }, { status: 500 });
  }
}
