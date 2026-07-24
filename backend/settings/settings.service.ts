import { db } from '@/backend/db';
import { settings } from '@/backend/db/schema';
import { eq } from 'drizzle-orm';

export class SettingsService {
  static async getSettings(userId: string) {
    try {
      const userSettings = await db.query.settings.findFirst({
        where: eq(settings.userId, userId),
      });

      return { data: userSettings || null, status: 200 };
    } catch (error: any) {
      console.error('[SettingsService] getSettings error:', error);
      return { error: 'Failed to fetch settings', status: 500 };
    }
  }
}
