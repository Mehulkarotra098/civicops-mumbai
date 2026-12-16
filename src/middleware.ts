// Turns crawlers away before any page is built. robots.txt already asks them to stay out, but not every crawler
// listens, and each crawled page is a full server render with database queries. Link-preview bots (WhatsApp,
// LinkedIn, X, Slack…) still get through so shared links keep their cards. Static files never reach this.
import { NextResponse, type NextRequest } from 'next/server';

const PREVIEW = /facebookexternalhit|facebookcatalog|whatsapp|linkedinbot|twitterbot|slackbot|telegrambot|discordbot/i;
const CRAWLER = /bot|crawl|spider|slurp|scrape|fetcher|gptbot|claude|perplexity|bytespider|ccbot|cohere|amazonbot|applebot|ahrefs|semrush|mj12|dotbot|petalbot|yandex|baidu|headless|python-requests|curl|wget|httpclient|go-http|axios|node-fetch/i;

export function middleware(req: NextRequest) {
  const ua = req.headers.get('user-agent') || '';
  if (!ua || (CRAWLER.test(ua) && !PREVIEW.test(ua))) {
    return new NextResponse('This hackathon demo is not open to crawlers.', {
      status: 403,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'public, max-age=86400' },
    });
  }
  return NextResponse.next();
}

export const config = {
  // pages and API only: never static assets, images, robots.txt, the icon or share images
  matcher: ['/((?!_next/|og/|pitch|robots\\.txt|icon\\.svg|favicon\\.ico|.*\\.(?:png|jpe?g|webp|svg|gif|ico|css|js|map|woff2?|txt|xml|webmanifest|pdf|html)$).*)'],
};
