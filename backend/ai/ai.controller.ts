import { AiService } from './ai.service';

export class AiController {
  static async estimate(body: any, userSettings?: any) {
    try {
      const { prompt, clientTier, devApproach, pricingModel, selectedModules, fileContent, isImage, attachments, templateType } = body || {};
      return await AiService.generateEstimate(
        prompt,
        clientTier,
        devApproach,
        pricingModel,
        selectedModules,
        'freelance_platform',
        userSettings,
        fileContent,
        isImage,
        [],
        undefined,
        Array.isArray(attachments) ? attachments : [],
        templateType
      );
    } catch (error: any) {
      return { error: 'Internal server error', status: 500 };
    }
  }
}
