// Environment configuration types
export interface EnvConfig {
  apiBaseUrl: string;
  apiTimeout: number;
  appName: string;
  appVersion: string;
}

// Get environment configuration
export const env: EnvConfig = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'https://unavailed-devin-unencroaching.ngrok-free.dev/api/v1',
  apiTimeout: Number(process.env.NEXT_PUBLIC_API_TIMEOUT) || 30000,
  appName: process.env.NEXT_PUBLIC_APP_NAME || 'Alix',
  appVersion: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
};
