import { ProposalsService } from './proposals.service';

export class ProposalsController {
  static async createProposal(body: any, userId: string) {
    try {
      if (!userId) {
        return { error: 'Unauthorized', status: 401 };
      }

      const { prompt, shortInfo, expectedBudget, timeline, clientTier, devApproach, pricingModel, templateType, modules } = body;

      if (!prompt || !shortInfo) {
        return { error: 'Missing required fields (prompt, shortInfo)', status: 400 };
      }

      return await ProposalsService.createProposal({
        userId,
        prompt,
        shortInfo,
        expectedBudget,
        timeline,
        clientTier: clientTier || 'Medium Ticket',
        devApproach: devApproach || 'Custom Code',
        pricingModel: pricingModel || 'Fixed Per Project',
        templateType: templateType || 'General Proposal',
        modules,
      });
    } catch (error: any) {
      console.error('ProposalsController create error:', error);
      return { error: 'Internal server error', status: 500 };
    }
  }

  static async getUserProposals(userId: string) {
    try {
      if (!userId) {
        return { error: 'Unauthorized', status: 401 };
      }
      return await ProposalsService.getProposalsByUserId(userId);
    } catch (error: any) {
      console.error('ProposalsController get error:', error);
      return { error: 'Internal server error', status: 500 };
    }
  }
  static async getProposalById(id: string, userId: string) {
    try {
      if (!userId) {
        return { error: 'Unauthorized', status: 401 };
      }
      return await ProposalsService.getProposalById(id, userId);
    } catch (error: any) {
      console.error('ProposalsController getById error:', error);
      return { error: 'Internal server error', status: 500 };
    }
  }

  static async deleteProposal(id: string, userId: string) {
    try {
      if (!userId) {
        return { error: 'Unauthorized', status: 401 };
      }
      return await ProposalsService.deleteProposal(id, userId);
    } catch (error: any) {
      console.error('ProposalsController delete error:', error);
      return { error: 'Internal server error', status: 500 };
    }
  }

  static async updateProposalModules(id: string, userId: string, modules: any) {
    try {
      if (!userId) {
        return { error: 'Unauthorized', status: 401 };
      }
      if (!modules || typeof modules !== 'object') {
        return { error: 'Missing or invalid modules', status: 400 };
      }
      return await ProposalsService.updateProposal(id, userId, { modules });
    } catch (error: any) {
      console.error('ProposalsController updateModules error:', error);
      return { error: 'Internal server error', status: 500 };
    }
  }
}
