import { eq, and } from 'drizzle-orm';
import { db } from '../db';
import { proposals } from '../db/schema';

function cleanNullBytes(str: string | undefined | null): string {
  if (!str) return '';
  return str.replace(/\u0000/g, '');
}

function cleanNullBytesFromObject(obj: any): any {
  if (!obj) return obj;
  return JSON.parse(JSON.stringify(obj).replace(/\\u0000/g, ''));
}

export class ProposalsService {
  static async createProposal(data: {
    userId: string;
    prompt: string;
    shortInfo: string;
    expectedBudget?: string;
    timeline?: string;
    clientTier: string;
    devApproach: string;
    pricingModel: string;
    modules?: any;
  }) {
    try {
      const result = await db.insert(proposals).values({
        userId: data.userId,
        prompt: cleanNullBytes(data.prompt),
        shortInfo: cleanNullBytes(data.shortInfo),
        expectedBudget: cleanNullBytes(data.expectedBudget),
        timeline: cleanNullBytes(data.timeline),
        clientTier: cleanNullBytes(data.clientTier),
        devApproach: cleanNullBytes(data.devApproach),
        pricingModel: cleanNullBytes(data.pricingModel),
        modules: cleanNullBytesFromObject(data.modules),
      }).returning();
      
      return { data: result[0], status: 201 };
    } catch (error: any) {
      console.error('Failed to create proposal:', error);
      return { error: `Failed to create proposal: ${error.message || error}`, status: 500 };
    }
  }

  static async getProposalsByUserId(userId: string) {
    try {
      const result = await db.query.proposals.findMany({
        where: (proposals, { eq }) => eq(proposals.userId, userId),
        orderBy: (proposals, { desc }) => [desc(proposals.createdAt)],
      });
      return { data: result, status: 200 };
    } catch (error: any) {
      console.error('Failed to fetch proposals:', error);
      return { error: 'Failed to fetch proposals', status: 500 };
    }
  }
  static async getProposalById(id: string, userId: string) {
    try {
      const result = await db.query.proposals.findFirst({
        where: (proposals, { eq, and }) => and(eq(proposals.id, id), eq(proposals.userId, userId)),
      });
      if (!result) {
        return { error: 'Proposal not found', status: 404 };
      }
      return { data: result, status: 200 };
    } catch (error: any) {
      console.error('Failed to fetch proposal:', error);
      return { error: 'Failed to fetch proposal', status: 500 };
    }
  }

  static async deleteProposal(id: string, userId: string) {
    try {
      await db.delete(proposals)
        .where(and(eq(proposals.id, id), eq(proposals.userId, userId)));
      return { status: 200, data: { success: true } };
    } catch (error: any) {
      console.error('Failed to delete proposal:', error);
      return { error: 'Failed to delete proposal', status: 500 };
    }
  }
  static async updateProposal(id: string, userId: string, updates: Partial<{ modules: any; chatHistory: any }>) {
    try {
      const result = await db.update(proposals)
        .set({
          ...(updates.modules && { modules: cleanNullBytesFromObject(updates.modules) }),
          ...(updates.chatHistory && { chatHistory: cleanNullBytesFromObject(updates.chatHistory) }),
          updatedAt: new Date()
        })
        .where(and(eq(proposals.id, id), eq(proposals.userId, userId)))
        .returning();
      
      if (result.length === 0) {
        return { error: 'Proposal not found or unauthorized', status: 404 };
      }
      return { data: result[0], status: 200 };
    } catch (error: any) {
      console.error('Failed to update proposal:', error);
      return { error: `Failed to update proposal: ${error.message || error}`, status: 500 };
    }
  }
}
