import { NextResponse } from 'next/server';
import { ProposalsController } from '@/backend/proposals/proposals.controller';
import { cookies } from 'next/headers';
import { verifyJWT } from '@/backend/lib/jwt';

async function getUserIdFromRequest(request: Request) {
  // First try header
  let userId = request.headers.get('x-user-id');
  if (userId) return userId;
  
  let token = null;
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7);
  }
  console.log('[API/Proposals] Token exists:', !!token);
  if (!token) return null;
  
  try {
    const payload = await verifyJWT(token);
    if (!payload) return null;
    return payload.userId as string;
  } catch (error) {
    console.log('[API/Proposals] jwtVerify error:', error);
    return null;
  }
}

export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const { prompt, shortInfo, expectedBudget, timeline, clientTier, devApproach, pricingModel, templateType, modules } = await request.json();
    const result = await ProposalsController.createProposal({ prompt, shortInfo, expectedBudget, timeline, clientTier, devApproach, pricingModel, templateType, modules }, userId);

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({
      data: (result as any).data,
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const result = await ProposalsController.getUserProposals(userId);

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({
      data: (result as any).data,
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
