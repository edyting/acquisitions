import arcjet, { shield, detectBot, slidingWindow } from '@arcjet/node';

const isProd = process.env.NODE_ENV === 'production';
const mode = isProd ? 'LIVE' : 'DRY_RUN';

const aj = arcjet({
  // Get your site key from https://app.arcjet.com and set it as an environment
  // variable rather than hard coding.
  key: process.env.ARCJET_KEY,
  rules: [
    // Shield protects your app from common attacks e.g. SQL injection
    shield({ mode }),
    // Create a bot detection rule
    detectBot({
      mode, // In development, DRY_RUN so requests are logged but not blocked
      // Block all bots except the following
      allow: [
        'CATEGORY:SEARCH_ENGINE',
        'CATEGORY:PREVIEW', // Link previews e.g. Slack, Discord
      ],
    }),
    // Rate limit: strict in production, very lenient in development
    slidingWindow({
      mode,
      interval: '2s',
      max: isProd ? 5 : 1000,
    }),
  ],
});

export default aj;
