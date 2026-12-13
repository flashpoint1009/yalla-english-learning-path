import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.p3101230f052d4b5ba76099f824b8d2c3',
  appName: 'yalla-english-learning-path',
  webDir: 'dist',
  // Development only: remove server before a signed store release.
  server: {
    url: 'https://3101230f-052d-4b5b-a760-99f824b8d2c3.lovableproject.com?forceHideBadge=true',
    cleartext: true
  }
};

export default config;
