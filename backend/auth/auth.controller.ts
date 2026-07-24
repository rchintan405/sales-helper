import { AuthService } from './auth.service';

export class AuthController {
  static async signup(body: any) {
    try {
      const { email, password } = body || {};
      return await AuthService.signup(email, password);
    } catch (error: any) {
      return { error: 'Internal server error', status: 500 };
    }
  }

  static async login(body: any) {
    try {
      const { email, password } = body || {};
      return await AuthService.login(email, password);
    } catch (error: any) {
      return { error: 'Internal server error', status: 500 };
    }
  }

  static async me(userId: string) {
    try {
      return await AuthService.getUserProfile(userId);
    } catch (error: any) {
      return { error: 'Internal server error', status: 500 };
    }
  }
}
