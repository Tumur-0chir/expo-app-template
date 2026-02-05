// API Configuration
// Set these in .env file with EXPO_PUBLIC_ prefix

export function getApiUrl(): string {
  return process.env.EXPO_PUBLIC_API_URL || 'http://localhost:4000';
}

export function getWsUrl(): string {
  return process.env.EXPO_PUBLIC_WS_URL || 'ws://localhost:4000';
}
