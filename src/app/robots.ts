// Search and AI crawlers stay out. Every record here is synthetic hackathon data (see README), and crawling the
// thousands of complaint, work-order and road pages ran a server render each time, using up the Vercel CPU allowance.
// Link-preview bots stay allowed so a shared link still shows its card on WhatsApp, LinkedIn, X and Slack.
import type { MetadataRoute } from 'next';

const PREVIEW_BOTS = ['facebookexternalhit', 'WhatsApp', 'LinkedInBot', 'Twitterbot', 'Slackbot', 'TelegramBot', 'Discordbot'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...PREVIEW_BOTS.map((userAgent) => ({ userAgent, allow: '/' })),
      { userAgent: '*', disallow: '/' },
    ],
  };
}
