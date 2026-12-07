import { countWords, readingMinutes } from '@/lib/article';
import pickPlan from './posts/pick-iptv-plan';
import stopBuffering from './posts/stop-iptv-buffering';

/**
 * Blog articles: exactly two. Each lives in ./posts/<slug>.js, written in the
 * light Markdown-style format parsed by lib/article.js.
 * If a slug ever changes, add a 301 in ./blog-redirects.mjs.
 */
export const posts = [stopBuffering, pickPlan].map((p) => ({
  ...p,
  wordCount: countWords(p.body),
  readMinutes: readingMinutes(p.body),
}));

export const getPost = (slug) => posts.find((p) => p.slug === slug);
